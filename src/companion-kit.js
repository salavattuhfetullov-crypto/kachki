import * as T from '../vendor/three.module.min.js';
import {species, sculpt} from './companion-species.js';

// +Z is the face. One indexed mesh and two small morph targets per species.
// The geometry pool only retains forms currently used in a squad or hatch.
const {sin,cos,min,max,abs,PI}=Math, TAU=2*PI;
const ink=0x14162d, cream=0xfff1cf, snow=0xfffeff, gold=0xffb521, sun=0xffed75,
  pink=0xff829f, mint=0x42ffdb, aqua=0x39e9ff, purple=0xad63ff, fire=0xff5221;

export const validCode = v => Number.isInteger(v) && ((v>=1 && v<=48) || (v>=65 && v<=112));
export const traits = code => species[code & 63];

function model(code) {
  const id=code&63, rare=code>64, [coat,trim,,,accent]=species[id];
  const glass=id===6||id===45;
  const gleam=new T.Color(accent);
  const pos=[], normal=[], tint=[], index=[], flight=[], wingNormals=[], blink=[];
  const rgb=new T.Color(), q=new T.Vector3(), n=new T.Vector3(), turn=new T.Euler();
  const rot=new T.Quaternion(), colors=new Map();
  let hinge=null, eyeY=null, opacity=1, high=0;
  function vertex(x,y,z,nx,ny,nz,col) {
    pos.push(x,y,z); normal.push(nx,ny,nz);
    let color=colors.get(col);
    if(!color){
      rgb.setHex(col);
      // A subtle pearlescent finish on evolved coats, stronger on edges.
      if(rare && col===coat)rgb.lerp(gleam,.22);
      const k=rare && col===coat ? 1.2 : (col===sun||col===mint||col===aqua?1.18:1);
      color=[rgb.r*k,rgb.g*k,rgb.b*k];
      colors.set(col,color);
    }
    const edge=rare && col===coat ? .123*max(0,ny) : 0;
    tint.push(color[0]+edge, color[1]+.76*edge, color[2]+.32*edge);
    if(glass)tint.push(opacity);
    blink.push(x,eyeY===null?y:eyeY+(y-eyeY)*.11,z);
    if(hinge){
      const [cx,cy,a]=hinge, s=sin(a), c=cos(a);
      const yp=cy+s*(x-cx)+c*(y-cy);
      flight.push(cx+c*(x-cx)-s*(y-cy),yp,z);
      wingNormals.push(c*nx-s*ny,s*nx+c*ny,nz);
      high=max(high,yp);
    }else{
      flight.push(x,y,z); wingNormals.push(nx,ny,nz);
    }
    high=max(high,y);
  }
  // Chamfered parts use 24 vertices. Large, rounded head and body use a
  // denser tangent grid. Very small details have flat, crisp silhouettes.
  function bevel(col,x,y,z,half,r){
    const base=pos.length/3;
    for(let i=0;i<8;i++){
      const ax=i&1?1:-1, ay=i&2?1:-1, az=i&4?1:-1;
      for(let j=0;j<3;j++){
        q.set(ax*(half[0]-(j===0?0:r)),ay*(half[1]-(j===1?0:r)),az*(half[2]-(j===2?0:r))).applyQuaternion(rot);
        n.set(ax*(j===0?1:.09),ay*(j===1?1:.09),az*(j===2?1:.09)).normalize().applyQuaternion(rot);
        vertex(x+q.x,y+q.y,z+q.z,n.x,n.y,n.z,col);
      }
    }
    function tri(i,j,k){
      const a=3*i,b=3*j,c=3*k;
      const ux=pos[b]-pos[a],uy=pos[b+1]-pos[a+1],uz=pos[b+2]-pos[a+2];
      const vx=pos[c]-pos[a],vy=pos[c+1]-pos[a+1],vz=pos[c+2]-pos[a+2];
      if((uy*vz-uz*vy)*normal[a]+(uz*vx-ux*vz)*normal[a+1]+(ux*vy-uy*vx)*normal[a+2]>0)
        index.push(i,j,k);
      else index.push(i,k,j);
    }
    const quad=(i,j,k,l)=>{tri(i,j,k);tri(i,k,l)};
    for(let corner=0;corner<8;corner++){
      const h=base+3*corner;
      tri(h,h+1,h+2);
      for(let axis=0;axis<3;axis++){
        const u=(axis+1)%3,v=(axis+2)%3;
        if(!(corner&(1<<axis))){
          const t=h+3*(1<<axis);
          quad(h+u,t+u,t+v,h+v);
        }
        if(!(corner&((1<<u)|(1<<v)))){
          const t=h+axis,du=3*(1<<u),dv=3*(1<<v);
          quad(t,t+du,t+du+dv,t+dv);
        }
      }
    }
  }
  function box(col,x,y,z,w,h,d,r=0,rz=0,rx=0,ry=0) {
    const half=[w/2,h/2,d/2];
    r=r<.013?0:min(r,...half)*.98;
    rot.setFromEuler(turn.set(rx,ry,rz));
    if(r && r<.097) return bevel(col,x,y,z,half,r);
    const m=r?4:2;
    const a=[0,0,0], v=[0,0,0];
    for(let k=0;k<3;k++) for(let sign=-1;sign<=1;sign+=2){
      const u=(k+1)%3,b=(k+2)%3;
      for(let j=0;j<m;j++) for(let i=0;i<m;i++){
        a[k]=sign*half[k];
        a[u]=sign*(i===0?-half[u]:i===m-1?half[u]:i===1?r-half[u]:half[u]-r);
        a[b]=j===0?-half[b]:j===m-1?half[b]:j===1?r-half[b]:half[b]-r;
        for(let l=0;l<3;l++) v[l]=r?a[l]-max(r-half[l],min(half[l]-r,a[l])):l===k?sign:0;
        n.fromArray(v).normalize();
        q.fromArray(a);
        if(r) q.set(q.x+n.x*r-v[0],q.y+n.y*r-v[1],q.z+n.z*r-v[2]);
        q.applyQuaternion(rot); n.applyQuaternion(rot);
        const t=pos.length/3;
        vertex(x+q.x,y+q.y,z+q.z,n.x,n.y,n.z,col);
        if(i&&j) index.push(t-m-1,t-m,t,t-m-1,t,t-1);
      }
    }
  }
  function ball(col,x,y,z,rx,ry=rx,rz=rx,segments=8){
    const bands=segments>8?6:4, base=pos.length/3;
    for(let j=0;j<=bands;j++){
      const phi=PI*(j/bands-.5);
      for(let i=0;i<segments;i++){
        const a=i/segments*TAU, X=sin(a)*cos(phi),Y=sin(phi),Z=cos(a)*cos(phi);
        n.set(X/rx,Y/ry,Z/rz).normalize();
        vertex(x+X*rx,y+Y*ry,z+Z*rz,n.x,n.y,n.z,col);
        if(j){
          const c=base+j*segments+i,d=base+j*segments+(i+1)%segments;
          if(j!==1)index.push(c-segments,d-segments,d);
          if(j!==bands)index.push(c-segments,d,c);
        }
      }
    }
  }
  const axis=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3();
  function rod(col,a,b,r,end=r,sides=6){
    axis.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const len=axis.length();
    if(len<.00001)return;
    axis.multiplyScalar(1/len);
    if(abs(axis.y)<.85)u.set(0,1,0);else u.set(0,0,1);
    u.cross(axis).normalize();v.crossVectors(axis,u);
    const base=pos.length/3;
    for(let j=0;j<2;j++){
      const center=j?b:a,rad=j?end:r;
      for(let i=0;i<sides;i++){
        const theta=TAU*i/sides;
        q.copy(u).multiplyScalar(cos(theta)).addScaledVector(v,sin(theta));
        n.copy(q).addScaledVector(axis,(r-end)/len).normalize();
        vertex(center[0]+rad*q.x,center[1]+rad*q.y,center[2]+rad*q.z,n.x,n.y,n.z,col);
      }
    }
    for(let i=0;i<sides;i++){
      const l=base+i,h=base+(i+1)%sides;
      index.push(l,h,h+sides);
      if(end>0)index.push(l,h+sides,l+sides);
    }
    // End faces need axial normals, otherwise a tapered horn lights its
    // flat base from behind. Keep these vertices separate from the barrel.
    for(let j=0;j<(end>0?2:1);j++){
      const start=pos.length/3,sign=j?1:-1;
      for(let i=0;i<sides;i++){
        const k=3*(base+j*sides+i);
        vertex(pos[k],pos[k+1],pos[k+2],sign*axis.x,sign*axis.y,sign*axis.z,col);
        if(i>1){
          if(j)index.push(start,start+i-1,start+i);
          else index.push(start,start+i,start+i-1);
        }
      }
    }
  }
  // Tube in the XY plane, with optional pitch and yaw.
  function hoop(col,x,y,z,rx,ry,tube,pitch=0,yaw=0,start=0,end=TAU){
    const steps=max(4,Math.ceil((end-start)*2)),base=pos.length/3;
    rot.setFromEuler(turn.set(pitch,yaw,0));
    for(let i=0;i<=steps;i++){
      const a=start+(end-start)*i/steps;
      for(let j=0;j<4;j++){
        const b=PI*.5*j;
        n.set(cos(a)*cos(b),sin(a)*cos(b),sin(b));
        q.set(rx*cos(a),ry*sin(a),0).addScaledVector(n,tube).applyQuaternion(rot);
        n.applyQuaternion(rot);
        vertex(x+q.x,y+q.y,z+q.z,n.x,n.y,n.z,col);
        if(i){
          const l=base+4*i+j,h=base+4*i+(j+1)%4;
          index.push(l-4,l,h,l-4,h,h-4);
        }
      }
    }
  }
  // Convex cut gems, ears and feathers. Mirror the winding with the profile.
  function gem(col,z,d,points,side=1) {
    const p=points.map(([x,y])=>[x*side,y]);
    let area=0,cx=0,cy=0;
    for(let i=0;i<p.length;i++){
      const [x,y]=p[i], [u,v]=p[(i+1)%p.length];
      area+=x*v-y*u;cx+=x;cy+=y;
    }
    if(area<0)p.reverse();
    cx/=p.length;cy/=p.length;
    for(let i=0;i<p.length;i++){
      const [x,y]=p[i], [u,v]=p[(i+1)%p.length];
      for(const s of [-1,1]){
        n.set((v-y)*d,(x-u)*d,((u-x)*(cy-y)-(v-y)*(cx-x))*s).normalize();
        const t=pos.length/3;
        vertex(x,y,z,n.x,n.y,n.z,col);
        vertex(u,v,z,n.x,n.y,n.z,col);
        vertex(cx,cy,z+s*d,n.x,n.y,n.z,col);
        if(s===1)index.push(t,t+1,t+2);else index.push(t+1,t,t+2);
      }
    }
  }
  const both=fn=>{fn(-1);fn(1)};
  const diamond=(col,x,y,z,w,h,d)=>gem(col,z,d,[[x-w,y],[x,y+h],[x+w,y],[x,y-h]]);
  if(id<=13){
    const bird=id===7||id===12||id===13, flying=bird||id===4||id===6;
    const fierce=id===3||id===4||id===9||id===11||id===13;
    const eye=id===7?.21:.188, face=.366;
    // Head, chubby body and collar. Detail the back as well for the chase camera.
    box(coat,0,.052,.044,.78,.59,.65,.153);
    box(id===10?0xf9d864:coat,0,-.115,-.214,.65,.46,.58,.135);
    if(id!==6&&id!==9&&id!==10){
      box(rare?gold:trim,0,-.17,-.021,.705,.092,.55,.033);
      diamond(rare?sun:aqua,0,-.17,.264,.063,.071,.036);
    }
    if(id===1||id===2||id===5||id===8||id===11){
      both(s=>{
        if(id===1){
          box(trim,s*.367,.127,.013,.19,.433,.33,.079,s*.22);
          box(0xc06933,s*.385,.034,.165,.132,.178,.044,.02,s*.22);
        }else if(id===8){
          hinge=[s*.17,.26,s*.24];
          box(cream,s*.18,.501,-.021,.192,.51,.177,.084,-s*.13);
          box(pink,s*.18,.507,.064,.112,.361,.035,.017,-s*.13);
          hinge=null;
        }else{
          gem(id===11?trim:coat,.046,.169,[[.056,.26],[.339,.579],[.382,.215]],s);
          gem(id===11?cream:pink,.157,.068,[[.148,.31],[.313,.504],[.333,.282]],s);
        }
        if(id===2||id===11){
          gem(cream,.257,.117,[[.07,-.127],[.475,.018],[.363,-.137],[.16,-.198]],s);
          gem(coat,.102,.107,[[.283,.11],[.472,.142],[.357,-.03]],s);
        }
        if(id===5||id===11){
          for(let j=0;j<2;j++)box(trim,s*.387,.105-j*.093,0,.027,.039,.232,0,0,.23*s);
        }
      });
      if(id===1)ball(0xba6536,-.179,.092,.335,.128,.139,.054,10);
      if(id===5)for(let i=-1;i<=1;i++)box(trim,i*.111,.34,.075,.05,.024,.285,.009);
      if(id===11)diamond(cream,0,.233,.366,.079,.102,.036);
      both(s=>box(cream,s*.073,-.077,.371,.167,.134,.112,.049));
      box(id===8||id===5?pink:ink,0,-.027,.429,.1,.063,.053,.024);
      if(id===1||id===8)box(id===1?pink:snow,0,-.157,.387,.085,.082,.046,.017);
      if(id===5)both(s=>{for(let j=0;j<2;j++)rod(cream,[s*.105,-.077,.415],[s*.485,-.015-j*.112,.428],.012,.003,4)});
      if(id===11)gem(0xe4f6ff,.086,.14,[[-.116,.294],[.05,.48],[.139,.295]]);
      hinge=[0,-.1,id===5?.47:.81];
      if(id===8)ball(snow,0,-.043,-.533,.139,.133,.125,10);
      else if(id===2){
        // Broad brush with a long, pointed white tip, readable from behind.
        rod(coat,[0,-.146,-.431],[.284,.021,-.683],.103,.168,8);
        rod(coat,[.284,.021,-.683],[.389,.232,-.699],.168,.12,8);
        ball(coat,.277,.038,-.672,.154,.153,.157);
        rod(cream,[.386,.187,-.692],[.329,.454,-.739],.142,.007,8);
        gem(cream,-.692,.121,[[.237,.246],[.479,.239],[.375,.104]]);
      }else if(id===5){
        rod(coat,[0,-.122,-.432],[.318,-.152,-.642],.053,.066);
        hoop(coat,.314,.013,-.639,.171,.171,.066,0,0,-1.62,1.66);
        hoop(trim,.314,.013,-.639,.17,.17,.063,0,0,1.6,2.77);
        ball(trim,.154,.076,-.639,.064);
      }else if(id===11){
        gem(trim,-.539,.131,[[-.081,-.126],[.163,.165],[.364,.086],[.153,-.163]]);
        gem(0xe4f6ff,-.584,.107,[[.094,.083],[.462,.212],[.267,.003]]);
      }else{
        box(coat,.102,-.007,-.541,.163,.308,.162,.055,-.52);
        box(cream,.204,.167,-.578,.149,.143,.161,.048,-.55);
      }
      hinge=null;
      if(id===1){
        box(0xe35938,0,.022,-.36,.652,.085,.134,.033);
        box(0xe35938,0,.034,-.502,.58,.059,.044,.019);
        diamond(sun,-.161,.016,-.542,.061,.071,.029);
      }
    }
    if(id===3){
      box(trim,0,.024,.351,.661,.262,.074,.035);
      both(s=>{
        box(trim,s*.402,-.031,0,.182,.394,.337,.036,-s*.15);
        box(coat,s*.462,-.171,.134,.236,.241,.287,.058);
        box(mint,s*.46,-.13,.278,.154,.038,.023);
        gem(aqua,-.16,.144,[[.041,.272],[.26,.545],[.291,.264]],s);
      });
      hinge=[0,.55,.48];
      diamond(mint,0,.52,.008,.094,.147,.076);
      hinge=null;
      diamond(mint,0,.203,.372,.059,.078,.023);
      box(trim,0,-.126,-.497,.486,.263,.061,.022);
      diamond(aqua,0,-.123,-.533,.09,.109,.032);
    }
    if(id===4){
      both(s=>{
        gem(gold,-.074,.12,[[.081,.247],[.369,.545],[.309,.212]],s);
        gem(trim,.073,.072,[[.298,.162],[.548,.236],[.36,-.021]],s);
        box(trim,s*.101,-.063,.491,.049,.043,.028,.012);
      });
      box(0x9af5b3,0,-.09,.397,.418,.191,.184,.073);
      for(let i=0;i<3;i++)diamond(sun,0,.365-i*.066,.137-i*.242,.068,.091,.068);
      rod(coat,[0,-.148,-.372],[.175,-.032,-.708],.124,.068);
      rod(trim,[.175,-.032,-.708],[.253,.138,-.772],.075,.017);
      gem(gold,-.738,.073,[[.101,.031],[.299,.207],[.269,.012]]);
      both(s=>gem(cream,.416,.03,[[.113,-.157],[.146,-.235],[.179,-.157]],s));
    }
    if(id===6){
      for(let i=0;i<2;i++)box(trim,0,-.042,-.209-i*.188,.685,.546,.111,.052);
      both(s=>{
        box(trim,s*.139,.394,.056,.037,.204,.039,0,-s*.4);
        box(gold,s*.18,.491,.056,.112,.106,.106,.044);
      });
      box(trim,0,-.115,-.547,.124,.121,.189,.04);
    }
    if(bird){
      both(s=>{
        if(id===7){
          ball(cream,s*.176,.081,.331,.181,.17,.073,10);
          gem(trim,.172,.12,[[.024,.249],[.398,.432],[.326,.203]],s);
        }else{
          gem(id===12?sun:purple,.248,.076,[[.026,.211],[.424,.347],[.23,.169]],s);
        }
        for(let i=0;i<2;i++)
          box(i?trim:coat,s*(.092+.101*i),-.116,-.55,.14,.091,.343-i*.1,.04,s*.09,-.31,-s*.29);
      });
      gem(id===13?gold:0xff9b19,.395,.126,[[-.105,.035],[0,.087],[.105,.035],[0,-.127]]);
      if(id!==7){
        for(let i=-1;i<=1;i++)
          gem(id===12?(i?gold:sun):(i?purple:aqua),-.067,.12,
            [[i*.133-.08,.283],[i*.236,.576-.084*abs(i)],[i*.133+.08,.28]]);
      }
    }
    if(flying){
      both(s=>{
        hinge=[.31*s,.043,s*(id===6?.87:.65)];
        if(id===6){
          opacity=.58;
          box(0xa6f6ff,s*.498,.256,-.234,.23,.493,.103,.049,-s*.66);
          box(0xf3ffff,s*.499,.072,-.282,.195,.375,.094,.042,-s*1.29);
          opacity=1;
          rod(cream,[s*.345,.073,-.207],[s*.581,.398,-.164],.013,.003,5);
        }else if(id===4){
          gem(trim,-.247,.078,[[.253,.003],[.514,.29],[.837,.316],[.666,-.091]],s);
          gem(0x77ffd7,-.191,.046,[[.366,.017],[.524,.219],[.766,.274],[.64,-.036]],s);
          gem(trim,-.228,.061,[[.34,.034],[.65,.031],[.505,-.165]],s);
          rod(gold,[.283*s,.029,-.299],[.544*s,.262,-.304],.027,.017);
          rod(sun,[.514*s,.221,-.267],[.637*s,-.056,-.269],.017,.006);
        }else{
          for(let j=0;j<3;j++){
            const color=id===12?[sun,gold,fire][j]:id===13?[0x261953,trim,0x15122e][j]:[cream,coat,trim][j];
            gem(color,-.232+j*.053,.065,[[.278,.113-j*.068],[.765-j*.048,.395-j*.181],
              [.639-j*.067,.116-j*.128],[.292,-.083-j*.047]],s);
          }
        }
        hinge=null;
      });
    }
    if(bird){
      for(let j=-1;j<=1;j++){
        const col=id===12?(j?gold:sun):id===7?(j?trim:cream):(j?0x372963:0x6151a4);
        gem(col,-.606,.078,[[j*.1-.076,-.057],[j*.1+.076,-.057],
          [j*.239,-.383+.085*abs(j)]]);
        if(id===12)gem(fire,-.629,.061,[[j*.1-.08,-.034],[j*.1+.08,-.034],[j*.164,-.224]]);
      }
    }
    if(id===9){
      box(cream,0,-.116,.102,.744,.212,.612,.094);
      gem(trim,-.156,.116,[[-.128,.208],[.063,.538],[.143,.224]]);
      box(ink,0,-.086,.405,.363,.087,.038,.018);
      for(let i=-1;i<=1;i++)gem(snow,.43,.018,[[i*.101-.038,-.045],[i*.101+.038,-.045],[i*.101,-.111]]);
      both(s=>gem(coat,-.065,.16,[[.21,.062],[.655,-.118],[.286,-.139]],s));
      hinge=[0,-.054,.72];
      rod(coat,[0,-.072,-.412],[.106,-.074,-.679],.154,.071,7);
      gem(trim,-.68,.084,[[.012,-.079],[.243,.245],[.189,-.093]]);
      gem(0x78edff,-.68,.062,[[.019,-.068],[.176,-.084],[.234,-.312]]);
      hinge=null;
    }
    if(id===10){
      box(trim,0,.03,-.315,.803,.532,.554,.136);
      box(gold,0,-.127,-.309,.853,.078,.602,.033);
      for(let j=-1;j<=1;j++){
        box(0x54b063,j*.219,.286,-.299,.196,.066,.329,.029);
        rod(0x65ce6d,[j*.218,.021,-.575],[j*.218,.021,-.617],.119,.116,6);
      }
      both(s=>{
        hinge=[s*.294,-.108,s*.7];
        box(coat,s*.412,-.145,-.113,.316,.113,.174,.05,-s*.43);
        hinge=null;
      });
    }
    both(s=>{
      if(!flying&&id!==9&&id!==3){
        box(cream,s*.207,-.321,.055,.167,.129,.19,.051);
        box(coat,s*.187,-.294,-.32,.161,.129,.174,.047);
      }else if(bird||id===6||id===4){
        box(id===6?trim:gold,s*.133,-.318,-.06,.107,.095,.134,.036);
      }
      const ex=s*eye, ey=id===4?.109:.073;
      const ez=id===7?.403:id===1||id===3?.396:face+.014;
      eyeY=ey;
      if(id===3){
        box(mint,ex,ey-.027,ez,.171,.071,.032,.014,s*.18);
      }else{
        box(ink,ex,ey,ez,id===7?.171:.109,id===7?.195:.15,.059,.028);
        box(id===13?aqua:id===12?sun:0x51639d,ex,ey-.036,ez+.031,.066,.039,.012,.005);
        box(snow,ex-.015,ey+.033,ez+.032,.045,.045,.016);
      }
      eyeY=null;
      if(fierce)box(trim,ex,ey+.1,ez,.166,.037,.047,.01,s*.24);
      else box(pink,s*.276,-.026,face+.007,.076,.034,.025,.012);
    });
    if(id===6||id===10){
      both(s=>box(ink,s*.027,-.058,.379,.077,.022,.023,0,s*.41));
    }
  }else{
    sculpt(id,{coat,trim,rare,box,ball,gem,rod,hoop,diamond,both,
      joint(x,y,a){hinge=[x,y,a]},
      still(){hinge=null},
      lids(y){eyeY=y},
      glass(value){opacity=value}
    });
  }
  if(id===13 || rare){
    const c=rare?sun:aqua;
    if(id<=13)diamond(c,0,.224,.377,.058,.081,.027);
    diamond(c,0,-.05,-.594,.065,.09,.04);
    both(s=>box(c,s*.083,-.045,-.585,.034,.157,.041,.013,-s*.52));
  }
  if(rare){
    // Gilded circlet, a cut jewel, and three prongs. Visible from both sides.
    const y=max(.583,high+.09);
    hoop(gold,0,y,0,.22,.165,.029,PI*.5);
    if([3,4,13,17,21,27,31,32,35,38,40,43,47,48].includes(id)){
      both(s=>{
        gem(sun,.109,.047,[[.068,y+.009],[.291,y+.149],[.172,y-.008]],s);
        gem(gold,.046,.039,[[.104,y],[.314,y+.076],[.19,y-.033]],s);
      });
      diamond(accent,0,y+.071,.092,.064,.104,.052);
      diamond(snow,0,y+.071,.141,.029,.045,.021);
    }else{
      for(let j=-1;j<=1;j++)
        gem(j?gold:sun,.12,.068,[[j*.121-.07,y],[j*.173,y+.142-abs(j)*.04],[j*.121+.07,y]]);
      diamond(accent,0,y+.021,.176,.045,.055,.019);
    }
    both(s=>{
      diamond(sun,s*.449,.383,.082,.035,.086,.038);
      diamond(snow,s*.449,.383,.086,.072,.022,.021);
    });
  }
  const geo=new T.BufferGeometry();
  const attr=a=>new T.Float32BufferAttribute(a,3);
  geo.setAttribute('position',attr(pos));
  geo.setAttribute('color',new T.Float32BufferAttribute(tint,glass?4:3));
  geo.setAttribute('normal',attr(normal));
  geo.setIndex(index);
  geo.morphAttributes.position=[attr(flight),attr(blink)];
  geo.morphAttributes.normal=[attr(wingNormals),geo.attributes.normal];
  geo.userData.top=high;
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

// Sharing is per live formation, including hatch previews. Each mesh keeps
// independent weights, so two copies of a pet can still blink out of phase.
const live=new Map(), looks=new Map();
export function makePet(code) {
  if(!validCode(code))return null;
  let shape=live.get(code);
  if(!shape){
    shape={geo:model(code),users:0};
    live.set(code,shape);
  }
  const glass=shape.geo.attributes.color.itemSize===4;
  let look=looks.get(glass);
  if(!look){
    look={material:new T.MeshLambertMaterial({vertexColors:true,transparent:glass}),users:0};
    looks.set(glass,look);
  }
  const mesh=new T.Mesh(shape.geo,look.material);
  shape.users++;look.users++;
  mesh.userData.code=code;
  mesh.name='Pet-'+code;
  return mesh;
}
export function freePet(mesh){
  if(!mesh||mesh.userData.released)return;
  mesh.userData.released=true;
  mesh.removeFromParent();
  const code=mesh.userData.code,shape=live.get(code);
  const glass=mesh.geometry.attributes.color.itemSize===4,look=looks.get(glass);
  if(--shape.users===0){shape.geo.dispose();live.delete(code)}
  if(--look.users===0){look.material.dispose();looks.delete(glass)}
}
