import * as T from '../vendor/three.module.min.js';

// Miniatures face +Z. One indexed, vertex-coloured mesh per occupied slot.
// The two local morphs move appendages and eyelids without extra draw calls.
const {sin,cos,min,max,abs,PI}=Math, TAU=PI*2;
const ink=0x14162d, cream=0xfff1cf, snow=0xfffeff, gold=0xffb521, sun=0xffed75,
  pink=0xff829f, mint=0x42ffdb, aqua=0x39e9ff, purple=0xad63ff, fire=0xff5221;
const clamp=n=>min(1,max(0,n));
const coats=[0,0xffae51,0xff661e,0x6979ac,0x28d7ac,0xb08cfa,0xffcc18,0xa65a43,
  0xfff2ee,0x419bea,0x9bd944,0x85a4ce,0xff5934,0x37316a];
const trims=[0,0x935032,0x562b35,0x343e75,0x127c82,0x6945b7,0x462844,0x502e47,
  0xff94ad,0x2353ae,0x257265,0x344c7b,0xbe224c,0x181632];
// Each species has its own cadence, lift, and gait. Angles are in radians.
const tempo=[0,10,5.1,2.1,7.8,3.8,32,5.3,6.6,7.1,3.1,4.6,9.3,6.4];
const lift=[0,.087,.07,.032,.105,.052,.096,.064,.125,.043,.037,.052,.118,.079];

function model(code) {
  const id=code&15, rare=code>16, coat=coats[id], trim=trims[id];
  const pos=[], normal=[], tint=[], index=[], flight=[], wingNormals=[], blink=[];
  const rgb=new T.Color(), q=new T.Vector3(), n=new T.Vector3(), turn=new T.Euler();
  let hinge=null, eyeY=null;
  function vertex(x,y,z,nx,ny,nz,col) {
    pos.push(x,y,z); normal.push(nx,ny,nz);
    rgb.setHex(col); tint.push(rgb.r,rgb.g,rgb.b);
    blink.push(x,eyeY===null?y:eyeY+(y-eyeY)*.11,z);
    if(hinge){
      const [cx,cy,a]=hinge, s=sin(a), c=cos(a);
      flight.push(cx+c*(x-cx)-s*(y-cy),cy+s*(x-cx)+c*(y-cy),z);
      wingNormals.push(c*nx-s*ny,s*nx+c*ny,nz);
    }else{
      flight.push(x,y,z); wingNormals.push(nx,ny,nz);
    }
  }
  // Bevels use exact face tangents and shared smooth corner normals.
  function box(col,x,y,z,w,h,d,r=0,rz=0,rx=0,ry=0) {
    const half=[w/2,h/2,d/2], m=r?4:2;
    r=min(r,...half)*.98;
    const rotation=new T.Quaternion().setFromEuler(turn.set(rx,ry,rz));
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
        if(r) q.x+=n.x*r-v[0],q.y+=n.y*r-v[1],q.z+=n.z*r-v[2];
        q.applyQuaternion(rotation); n.applyQuaternion(rotation);
        const t=pos.length/3;
        vertex(x+q.x,y+q.y,z+q.z,n.x,n.y,n.z,col);
        if(i&&j) index.push(t-m-1,t-m,t,t-m-1,t,t-1);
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
    if(id===1)box(0xba6536,-.179,.092,.27,.25,.264,.217,.092,-.16);
    if(id===5)for(let i=-1;i<=1;i++)box(trim,i*.111,.34,.075,.05,.024,.285,.009);
    if(id===11)diamond(cream,0,.233,.366,.079,.102,.036);
    both(s=>box(cream,s*.073,-.077,.371,.167,.134,.112,.049));
    box(id===8||id===5?pink:ink,0,-.027,.429,.1,.063,.053,.024);
    if(id===1||id===8)box(id===1?pink:snow,0,-.157,.387,.085,.082,.046,.017);
    hinge=[0,-.1,.81];
    if(id===8)box(snow,0,-.05,-.515,.223,.223,.2,.091);
    else{
      box(coat,.102,-.007,-.541,.163,.308,.162,.055,-.52);
      box(id===5?trim:cream,.204,.142,-.578,.149,.143,.161,.048,-.55);
    }
    hinge=null;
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
        box(cream,s*.176,.081,.345,.328,.307,.098,.047,s*.074);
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
      hinge=[.31*s,.043,s*.96];
      if(id===6){
        box(0xa6f6ff,s*.498,.256,-.234,.23,.493,.103,.049,-s*.66);
        box(0xf3ffff,s*.499,.072,-.282,.195,.375,.094,.042,-s*1.29);
      }else if(id===4){
        gem(trim,-.247,.078,[[.283,.003],[.514,.29],[.765,.374],[.616,-.043]],s);
        gem(0x77ffd7,-.191,.046,[[.366,.017],[.524,.219],[.7,.324],[.59,.01]],s);
        gem(trim,-.228,.061,[[.367,.034],[.61,.031],[.499,-.124]],s);
      }else{
        for(let j=0;j<3;j++){
          const color=id===12?[sun,gold,fire][j]:id===13?[aqua,purple,trim][j]:[cream,coat,trim][j];
          gem(color,-.232+j*.053,.065,[[.278,.113-j*.068],[.765-j*.048,.395-j*.181],
            [.639-j*.067,.116-j*.128],[.292,-.083-j*.047]],s);
        }
      }
      hinge=null;
    });
  }
  if(id===9){
    box(cream,0,-.116,.102,.744,.212,.612,.094);
    gem(trim,-.156,.116,[[-.128,.208],[.063,.538],[.143,.224]]);
    box(ink,0,-.086,.405,.363,.087,.038,.018);
    for(let i=-1;i<=1;i++)gem(snow,.43,.018,[[i*.101-.038,-.045],[i*.101+.038,-.045],[i*.101,-.111]]);
    both(s=>gem(coat,-.065,.16,[[.21,.062],[.655,-.118],[.286,-.139]],s));
    hinge=[0,-.054,.72];
    gem(trim,-.51,.121,[[-.13,-.242],[.084,-.072],[.162,.237],[-.073,.043]]);
    hinge=null;
  }
  if(id===10){
    box(trim,0,.03,-.315,.803,.532,.554,.136);
    box(gold,0,-.127,-.309,.853,.078,.602,.033);
    for(let j=-1;j<=1;j++){
      box(0x54b063,j*.219,.286,-.299,.196,.066,.329,.029);
      diamond(0x65ce6d,j*.19,-.014,-.584,.091,.119,.039);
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
      box(snow,ex-.015,ey+.033,ez+.032,.045,.045,.016,.007);
    }
    eyeY=null;
    if(fierce)box(trim,ex,ey+.1,ez,.166,.037,.047,.01,s*.24);
    else box(pink,s*.276,-.026,face+.007,.076,.034,.025,.012);
  });
  if(id===6||id===10){
    both(s=>box(ink,s*.027,-.058,.379,.077,.022,.023,0,s*.41));
  }
  if(id===13||rare){
    const c=rare?sun:aqua;
    diamond(c,0,.224,.377,.058,.081,.027);
    diamond(c,0,-.05,-.594,.065,.09,.04);
    both(s=>box(c,s*.083,-.045,-.585,.034,.157,.041,.013,-s*.52));
  }
  if(rare){
    // Gilded circlet, a cut jewel, and three prongs. Visible from both sides.
    const y=id===8?.868:id===3||id===12||id===13?.773:.661;
    box(gold,0,y,0,.397,.05,.289,.019);
    for(let j=-1;j<=1;j++)
      gem(j?gold:sun,.09,.056,[[j*.121-.07,y],[j*.173,y+.142-abs(j)*.04],[j*.121+.07,y]]);
    diamond(mint,0,y+.021,.153,.045,.055,.019);
    both(s=>diamond(sun,s*.449,.383,.082,.035,.086,.038));
  }
  const geo=new T.BufferGeometry();
  const attr=a=>new T.Float32BufferAttribute(a,3);
  geo.setAttribute('position',attr(pos));
  geo.setAttribute('color',attr(tint));
  geo.setAttribute('normal',attr(normal));
  geo.setIndex(index);
  geo.morphAttributes.position=[attr(flight),attr(blink)];
  geo.morphAttributes.normal=[attr(wingNormals),geo.attributes.normal];
  geo.computeBoundingSphere();
  return geo;
}

export function createCompanions() {
  const root=new T.Group();
  root.name='Companions';
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  const slots=[null,null,null];
  let closed=false;
  function drop(i){
    const mesh=slots[i];
    if(!mesh)return;
    root.remove(mesh);
    mesh.geometry.dispose();
    slots[i]=null;
  }
  function update(s,t,dt){
    if(closed)return;
    const pets=s.pets||[], yaw=s.yaw||0, hit=clamp(s.hit||0), a=clamp(s.ascend||0);
    const rise=sin(a*PI), boost=clamp((s.combo||0)/18);
    for(let i=0;i<3;i++){
      const code=pets[i]|0,id=code&15;
      let m=slots[i];
      if(m&&m.userData.code!==code){drop(i);m=null;}
      if(id<1||id>13||code<1||code>29)continue;
      if(!m){
        m=slots[i]=new T.Mesh(model(code),mat);
        m.userData.code=code;m.name='Pet-'+code;
        root.add(m);
      }
      const beat=t*(3.28+id*.058)+i*2.35+id*.53;
      const gait=t*tempo[id]+i*1.88;
      const bob=id===8?abs(sin(beat)) * 1.5-.55:sin(beat);
      const bank=id===9?.25*sin(gait):id===7?.31*cos(beat*.68):id===6?.19*sin(beat*2):0;
      const nod=id===1?.12*abs(cos(beat)):id===11?-.14*hit:id===10?.08*sin(gait):0;
      const side=i===1?1:-1, rear=i===2;
      const angle=yaw+(rear?PI:side*1.98)+TAU*a+.068*sin(beat*.55);
      const r=(rear?1.31:1.04)+.042*cos(beat)+.19*rise+.1*hit;
      const bounce=hit*((id===3?.085:.148)+.076*boost)+.089*boost*sin(hit*PI);
      m.position.set(sin(angle)*r,(rear?.53:.84)+lift[id]*bob+bounce+rise*(1.46+i*.24),cos(angle)*r);
      m.rotation.set(.05*cos(beat)-.21*hit+nod,yaw+TAU*a+(rear?0:-side*.22)+.13*sin(beat*.64)+bank,
        .065*sin(beat)+side*(.21*hit+.25*rise+.16*boost*sin(hit*TAU)),'YXZ');
      m.scale.setScalar((code>16?.494:.448)*(1+.09*hit+.075*rise));
      m.morphTargetInfluences[0]=.5+.5*sin(gait+hit*1.3);
      const blink=(t+id*.63+i*.94)%3.78;
      m.morphTargetInfluences[1]=max(0,1-abs(blink-.079)/.078);
    }
  }
  function dispose(){
    if(closed)return;
    closed=true;
    for(let i=0;i<3;i++)drop(i);
    mat.dispose();
  }
  return {root,update,dispose};
}
