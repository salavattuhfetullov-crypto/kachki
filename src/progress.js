// Online worlds never borrow a guest slot. A write belongs to one identity,
// one slot and one open session. Keep the latest ordinary training batch.
import {cloud} from './cloud.js'
import {openSocial} from './social.js'
import {primary,read,clean} from './rules.js'
import {initPets} from './pet-state.js'
export const copy=x=>JSON.parse(JSON.stringify(x))
const userKey=()=>[cloud.base,cloud.user?.id,cloud.slot].join('|')
export class Progress{
  constructor(g){this.g=g;this.rev=0;this.ready=Promise.resolve()}
  init(){
    this.ready=cloud.init().catch(()=>null)
    window.addEventListener('online',()=>{if(this.g.persistent)this.flush()})
    document.addEventListener('visibilitychange',()=>{if(this.g.persistent&&document.hidden)this.flush()})
  }
  setup(){
    this.rev++;this.signature=userKey();this.writer=null;this.dirty=false;this.err='';this.locked=false
    this.last=this.g.persistent?JSON.stringify(clean(cloud.profile)):'';this.next=null
  }
  isOwner(){return this.g.persistent&&cloud.authenticated&&this.signature===userKey()}
  offline(){return this.g.persistent&&(!this.isOwner()||!cloud.online||cloud.stale||!navigator.onLine||this.locked)}
  status(){return this.offline()||this.err?'Нет связи':this.dirty||this.writer||cloud.status==='syncing'?'Синхронизация':'Сохранено'}
  queue(p){
    if(!this.isOwner()||p!==this.g.mine||this.locked)return false
    this.dirty=true
    if(!this.timer&&!this.writer)this.timer=setTimeout(()=>{this.timer=0;this.flush()},2250)
    return true
  }
  flush(){
    if(!this.g.persistent)return Promise.resolve(true)
    if(!this.isOwner()||cloud.stale||this.locked)return Promise.resolve(false)
    if(this.timer)clearTimeout(this.timer);this.timer=0
    if(this.writer)return this.writer.then(ok=>ok&&this.dirty?this.flush():ok)
    const p=this.g.mine, rev=this.rev
    if(!p)return Promise.resolve(false)
    const data=JSON.stringify(clean(p))
    this.dirty=false
    if(this.last===data)return Promise.resolve(true)
    this.writer=cloud.save(JSON.parse(data)).then(()=>{
      if(rev===this.rev){this.last=data;this.err=''}
      return true
    }).catch(e=>{
      if(rev===this.rev){
        if(!this.err)this.g.ui.toast(e.message||'Нет связи с миром',4000)
        this.err=e.message||'Нет связи';this.dirty=true
        if(cloud.stale||e.status===409||e.status===400||e.status===422)this.locked=true
      }
      return false
    }).finally(()=>{
      if(rev!==this.rev)return
      this.writer=null
      if(this.dirty&&!this.timer&&!this.locked)this.timer=setTimeout(()=>{this.timer=0;this.flush()},this.err?7000:2100)
    })
    return this.writer
  }
  end(){
    this.flush();if(this.timer)clearTimeout(this.timer)
    this.timer=0;this.rev++;this.writer=null;this.dirty=false
  }
  confirmed(profile,inventory=false){
    if(!this.isOwner()||!profile||!this.g.mine)return
    const p=this.g.mine, x=clean(copy(profile))
    if(inventory){p.pets=x.pets;p.coins=x.coins;p.trophies=x.trophies;p.metal=x.metal}
    else Object.assign(p,x)
    initPets(p);this.g.story.petSync(p);this.err='';this.locked=false
    this.last=JSON.stringify(x);this.dirty=false
    this.g.requestSync()
  }
  async change(method,...args){
    if(this.offline()||!(await this.flush()))throw Error('Для этой операции нужна связь с сервером')
    const rev=this.rev
    const out=await cloud[method](...args)
    if(rev!==this.rev)throw Error('Мир сменился. Загрузи профиль ещё раз')
    this.confirmed(cloud.profile,true)
    return out
  }
  async social(mode='worlds',pet=null,code=''){
    const g=this.g,s=g.story
    if(s.busy||g.fight||this.entering)return
    this.entering=true
    const home=g.mode==='home',id=g.runId
    if(!home)s.lock()
    else g.ui.close()
    try{
      await this.ready
      if(id!==g.runId)return
      if(!home&&g.persistent&&this.isOwner()&&!cloud.stale&&!this.locked)await this.flush()
      const current=this.signature
      const finish=()=>{
        s.cleanup=null
        if(!home&&g.runId===id){
          s.unlock()
          if(g.persistent&&(current!==userKey()||!cloud.authenticated)){
            this.signature=null;g.leave()
          }
        }
      }
      this.finishSocial=openSocial(mode,{
        p:g.mine||cloud.profile,pet,code,localProfile:read(primary()),
        note:t=>g.ui.toast(t),save:()=>this.flush(),
        updated:x=>{if(g.runId===id)this.confirmed(x)},
        play:w=>g.start('world',w.code),
        quickJoin:code=>g.start('join',code),close:finish
      })
      if(!home)s.cleanup=this.finishSocial
    }catch(e){if(!home)s.unlock();g.ui.toast(e.message||'Не удалось открыть список миров')}
    finally{this.entering=false}
  }
}
