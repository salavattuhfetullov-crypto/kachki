// Wire data is untrusted. Only markup from known renderers may bypass esc().
export const esc = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const list = v => Array.isArray(v) ? v : [];
export const clone = v => JSON.parse(JSON.stringify(v));
export const same = (a,b) => a != null && b != null && String(a)!=='' && String(a) === String(b);
export const count = v => Number.isFinite(+v) ? Math.max(0,Math.floor(+v)) : 0;
export const number = v => count(v).toLocaleString('ru-RU');
export const owner = (w,id) => !!w && same(w.ownerId,id) && (!w.role || w.role==='owner');
export const target = name => ['login','worlds','new','enter','inbox','friends','gift','hall'].includes(name) ? name : 'worlds';
export const signed = c => !!(c.enabled && c.authenticated && c.user?.id);
export const connected = c => !!(c.enabled && c.online && c.status!=='offline' && !c.stale &&
  (globalThis.navigator?.onLine!==false || /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(c.base)));
export const ready = c => signed(c) && connected(c) && c.status!=='syncing';
export const identity = c => JSON.stringify([c.base||'',c.user?.id??null,c.slot??0]);
export const codeOf = v => {
  const x = String(v??'').trim();
  return /^[a-z0-9]{4}[\s-]?[a-z0-9]{4}$/i.test(x) ? x.replace(/[\s-]/,'').toUpperCase() : '';
};
export const pageSize=8;
export function chunk(xs,index){
  const pages=Math.max(1,Math.ceil(xs.length/pageSize));
  const page=Math.min(pages-1,count(index)),offset=page*pageSize;
  return {page,pages,offset,rows:xs.slice(offset,offset+pageSize)};
}
export const pretty = v => {const k=codeOf(v);return k ? k.slice(0,4)+' '+k.slice(4) : ''};
export function endpoint(value){
  const text=String(value??'').trim();
  if(/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\]):8787\/?$/i.test(text))return new URL(text).origin;
  if(!/^https:\/\/[^/?#\\]+\/?$/i.test(text) || /[\s@\\]/.test(text))
    throw Error('Укажи адрес своего сервера с https:// без пути, кода и пароля.');
  let url;
  try{url=new URL(text)}catch{throw Error('Проверь имя и порт сервера HTTPS.')}
  if(!url.hostname || url.username || url.password || url.protocol!=='https:')throw Error('Нужен адрес HTTPS.');
  return url.origin;
}
export function invite(code,location){
  const k=codeOf(code);
  if(!k || !location || !/^https?:$/.test(location.protocol))return '';
  const page = new URL(location.origin);
  page.pathname=location.pathname;
  page.pathname=page.pathname.replace(/\/index\.html$/i,'/');
  page.hash='world='+k;
  return page.href;
}
const dateFmt = new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
export const when = at => +at > 0 && +at < 8.64e15 ? dateFmt.format(new Date(+at)) : '—';
export function remaining(at,now=Date.now()){
  const m=Math.ceil((Number(at)-now)/60000);
  if(!Number.isFinite(m) || m<=0)return 'Срок истёк';
  return m>=60 ? Math.floor(m/60)+' ч '+m%60+' мин' : m+' мин';
}
export const seatOf = (world,id) => list(world?.members).find(p=>same(p.id,id));
export function inspectPet(c,profile,pet){
  const matches=list(profile?.pets?.list).filter(x=>same(x.id,pet?.id));
  if(matches.length!==1)return {error:'Этой копии нет в выбранном профиле. Открой питомцев заново.'};
  const item=matches[0];
  if(item.reserved || list(c.reserved).some(id=>same(id,item.id)) || c.isReserved?.(item.id))
    return {error:'Эта копия уже зарезервирована. Проверь исходящие подарки.'};
  if((pet.species!=null && +item.species!==+pet.species) ||
     (pet.shiny!=null && !!pet.shiny!==!!item.shiny) ||
     (pet.level!=null && +pet.level!==+item.level))
    return {error:'Питомец изменился. Открой его карточку заново.'};
  return {item, locked:!!item.locked, active:list(profile.pets.active).some(id=>same(id,item.id))};
}
export function unfasten(profile,id){
  const next=clone(profile),bag=next.pets;
  const item=bag.list.find(x=>same(x.id,id));
  item.locked=false;
  bag.active=list(bag.active).filter(x=>!same(x,id));
  return next;
}
export function canRespond(g,user,action,now=Date.now()){
  if(!g?.id || !g.from?.id || !g.to?.id || same(g.from.id,g.to.id) || g.status!=='pending' ||
      !Number.isFinite(+g.expiresAt) || +g.expiresAt<=now)return false;
  if(action==='cancel')return same(g.from?.id,user);
  return (action==='accept'||action==='decline') && same(g.to?.id,user);
}
export function viewport(rect,view,w,h,rotated){
  if(!rect?.width || !rect.height || !view || !w || !h)return null;
  const unit=v=>Math.min(1,Math.max(0,v));
  const l=unit((view.offsetLeft-rect.left)/rect.width),t=unit((view.offsetTop-rect.top)/rect.height);
  const r=unit((view.offsetLeft+view.width-rect.left)/rect.width),b=unit((view.offsetTop+view.height-rect.top)/rect.height);
  const [x,y,width,height]=rotated?[t,1-r,b-t,r-l]:[l,t,r-l,b-t];
  return width>0 && height>0 ? [x*w,y*h,width*w,height*h].map(Math.round) : null;
}

// Retain the operation key across an ambiguous network failure, including a
// close/reopen of the same screen. No passwords, gift bodies or tokens here.
const operations=new Map();
export async function once(c,key,call){
  const scope=identity(c)+'|'+JSON.stringify(key);
  let entry=operations.get(scope);
  if(!entry){
    const random=new Uint8Array(16);
    globalThis.crypto.getRandomValues(random);
    entry={id:Array.from(random,n=>n.toString(16).padStart(2,'0')).join('')};
    operations.set(scope,entry);
  }
  if(entry.running)return entry.running;
  entry.running=Promise.resolve().then(()=>call(entry.id));
  try{
    const value=await entry.running;
    operations.delete(scope);
    return value;
  }catch(error){
    if(error?.status>=400&&error.status<500&&error.status!==408&&error.status!==429)
      operations.delete(scope);
    throw error;
  }finally{entry.running=null}
}
