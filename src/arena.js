import * as T from '../vendor/three.module.min.js';
import {createAthlete} from './athlete.js';
import {createGym,createBag} from './gym.js';
import {createRelic} from './relic.js';
import {createCompanions} from './companions.js';
import {zones,bestZone,goal,grow,clamp,altColor} from './rules.js';

function spotMap(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d'),grad=g.createRadialGradient(64,64,3,64,64,63);
  grad.addColorStop(0,'rgba(255,255,255,.92)');grad.addColorStop(.52,'rgba(255,255,255,.61)');grad.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=grad;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}
export function arena(canvas,opt,notice){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance',stencil:false});
  renderer.setClearColor(0x27395c,1);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.075,100);
  const hemi=new T.HemisphereLight(0xfffaff,0x899fca,1.98);
  const main=new T.DirectionalLight(0xffedcd,2.24),rim=new T.DirectionalLight(0x78cdff,2.34),red=new T.DirectionalLight(0xff9f64,1.28);
  main.position.set(4,8,7);rim.position.set(-5,5,-4);red.position.set(8,3,-6);
  scene.add(hemi,main,rim,red);
  const gym=createGym();scene.add(gym.root);
  const map=spotMap();
  const relic=createRelic();scene.add(relic.root);
  const sky=['#2654ca','#0769bb','#100e50','#36176a','#9e203d','#057caa','#26124f','#090f2c','#702573'];
  let lastSky=-1;
  const guys=[0,1,2].map(id=>{
    const pets=createCompanions();scene.add(pets.root);
    const model=createAthlete(id);scene.add(model.root);
    const bag=createBag();
    const cable=new T.Mesh(new T.CylinderGeometry(.019,.019,4.35,6),new T.MeshStandardMaterial({color:0xb8c9dd,metalness:.4,roughness:.48}));
    cable.position.y=2.175;
    const hanger=new T.Group();hanger.add(bag,cable);scene.add(hanger);hanger.visible=false;
    const shadow=new T.Mesh(new T.PlaneGeometry(2.45,1.32),new T.MeshBasicMaterial({map,color:0x040912,opacity:.87,transparent:true,depthWrite:false}));
    shadow.rotation.x=-Math.PI*.5;scene.add(shadow);
    const ring=new T.Mesh(new T.RingGeometry(.69,.733,36),new T.MeshBasicMaterial({color:new T.Color(altColor[id]),transparent:true,opacity:.92,depthWrite:false}));
    ring.rotation.x=-Math.PI*.5;scene.add(ring);
    const echo=new T.Mesh(new T.RingGeometry(.87,1,44),new T.MeshBasicMaterial({color:0xffe185,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide}));
    echo.rotation.x=-Math.PI*.5;scene.add(echo);
    return {model,shadow,ring,bag,hanger,pets,echo};
  });
  const pathMat=new T.MeshBasicMaterial({color:0xfff492,transparent:true,opacity:.94,depthWrite:false});
  const path=new T.InstancedMesh(new T.CircleGeometry(.066,9),pathMat,18);
  path.frustumCulled=false;scene.add(path);
  const mat=new T.Matrix4(),vec=new T.Vector3(),eye=new T.Vector3(),aim=new T.Vector3(),dest=new T.Vector3(),target=new T.Vector3(),plane=new T.Plane(new T.Vector3(0,1,0),0),caster=new T.Raycaster();
  let w=0,h=0,quality='',prevSize=0,downscale=1,calibrated=0,total=0;
  let init=true,lost=false;
  function fit(){
    const nw=canvas.clientWidth||innerWidth,nh=canvas.clientHeight||innerHeight;
    if(nw===w&&nh===h&&quality===opt.quality&&prevSize===downscale)return;
    w=nw;h=nh;quality=opt.quality;prevSize=downscale;
    const mp=quality==='high'?2.9:quality==='low'?.55:1.55;
    const maxDpr=quality==='high'?3:quality==='low'?1.1:2.1;
    const ratio=Math.max(.52,Math.min(devicePixelRatio||1,maxDpr,Math.sqrt(mp*1e6/(w*h)))*(quality==='auto'?downscale:1));
    renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.fov=quality==='low'?51:49;camera.updateProjectionMatrix();init=true;
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=performance.now()||1;notice('Восстанавливаю 3D…')});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;init=true;notice('Зал снова на месте')});
  function project(x,y,z){
    vec.set(x,y,z).project(camera);
    return {x:(1+vec.x)*.5*w,y:(1-vec.y)*.5*h,show:vec.z<1&&vec.z>0};
  }
  function locate(x,y){
    caster.setFromCamera({x:x/w*2-1,y:-y/h*2+1},camera);
    if(!caster.ray.intersectPlane(plane,vec)||Math.abs(vec.x)>10.25||Math.abs(vec.z)>7.55)return null;
    return {x:clamp(vec.x,-7.55,7.55),z:clamp(vec.z,-5.4,5.4)};
  }
  function render(g,t,dt,realDt){
    fit();if(lost)return;
    const duo=g.both||g.fight;
    const active=g.mine,mate=g.other,story=g.story,movie=story.movie;
    const stage=movie&&movie.i>=7?0:active.stage||0;
    if(lastSky!==stage){gym.setStage(stage);renderer.setClearColor(sky[stage],1);lastSky=stage}
    const untried=!active.intro&&!active.target&&!g.both&&!g.online;
    const intro=!duo&&(untried||active.pull>0);
    const y=movie?.t||0,fin=movie?.i===8;
    const dark=fin&&!movie.contact?clamp(y/1.94,0,1):0;
    hemi.intensity=1.98-dark*1.52;
    main.intensity=2.24-dark*1.58;
    red.intensity=1.28-dark*1.02;
    rim.intensity=2.34+dark*.74;
    relic.root.visible=!g.fight&&(!movie||movie.i>=7);
    if(relic.root.visible){
      relic.update({runes:movie?Math.min(8,movie.i===8&&!movie.contact?7:movie.i):active.rebirth,lift:movie?movie.lift||0:0,rise:movie?movie.rise||0:0,impact:fin&&!opt.reduced?movie.impact||0:0,try:active.pull||0},opt.reduced?0:t,dt);
    }
    const aspect=w/h,portrait=aspect<.9;
    let cx=active.x,cz=active.z,delX=0,delZ=0;
    if(duo){
      cx=(active.x+mate.x)/2;cz=(active.z+mate.z)/2;
      delX=Math.abs(active.x-mate.x);
      delZ=Math.abs(active.z-mate.z);
    }else if(g.seen){
      const dx=mate.x-active.x,dz=mate.z-active.z;
      const weight=.5*(1-clamp((Math.hypot(dx,dz)-2.8)/2.75,0,1));
      cx+=dx*weight;cz+=dz*weight;
    }
    const tight=!duo&&g.working,duel=!!g.fight;
    const offset=clamp(Math.abs(cx)/7,0,1);
    let far=portrait?(tight?6.58:7.88):(tight?5.84:6.82);
    let lift=portrait?(tight?3.77:4.12):(tight?3.5:3.88);
    if(duo){
      const fitWidth=(delX+3.45)/(.91*aspect);
      far=Math.max(duel?6.65:7.4,fitWidth,6.65+delZ*.66);
      lift=duel?3.64+Math.max(far-8,0)*.20:Math.max(4.5,far*.56+delZ*.19);
      if(duel&&portrait){far=clamp(5.85/aspect,8.35,15);lift=4.28}
      far=Math.min(far,29);lift=Math.min(lift,14.4);
    }
    if(portrait&&!duo&&g.seen){
      const dist=Math.hypot(active.x-mate.x,active.z-mate.z);
      const common=1-clamp((dist-2.85)/2.6,0,1);
      const fit=Math.min(13.45, (.94*(Math.abs(active.x-mate.x)+(tight||mate.duration||mate.rx&&mate.rx.action==='curl'?2.98:1.88)))/(.915*aspect));
      const extra=Math.max(0,fit-far)*common;
      far+=extra;lift+=extra*.28;
    }
    if(!duel&&portrait&&aspect<.49){far+=Math.min(1.05,(.49-aspect)*9)}
    // Keep phones grounded at pad height; on desktop look slightly inward at the edges.
    const boxing=active.action==='punch'&&!duo;
    if(boxing){cx+=Math.sin(active.yaw)*.56;cz+=.19}
    const inset=duo?0:Math.sign(cx)*offset*(portrait?.13:.64);
    dest.set(cx-inset,lift,cz+far);
    const breathe=opt.reduced?0:Math.sin(t*.86)*.025;
    target.set(cx-inset*.44,duel?1.13:1.07+breathe,cz-(duel?0:portrait?.18:.44));
    if(active.action==='rebirth'&&!opt.reduced){target.y+=.36*Math.sin(active.phase*Math.PI);dest.x+=.55*Math.sin(active.phase*Math.PI)}
    if(!duo){
      const theta=story.angle+(tight&&!opt.reduced&&Math.abs(story.angle)<.15?(boxing?.31:-.39):0);
      if(tight&&story.peek>t&&!opt.reduced){far*=.7;lift*=.758}
      const height=clamp(lift+story.elevation,1.56,8.35);
      dest.set(cx-inset+Math.sin(theta)*far,height,cz+Math.cos(theta)*far);
      if(!tight&&!g.working){target.y=1.31;target.z=cz-.34}
    }
    if(intro||movie){
      const r=portrait?1.12:1;
      const sweep=opt.reduced?0:movie?(fin||movie.i===7?clamp((y-1.4)/3,0,1):clamp(y/2.1,0,1)):0;
      const a=.43*(1-sweep),d=(portrait?6.75:5.48)+(fin?1.6*sweep:.3*sweep);
      dest.set(-.25+Math.sin(a)*d,(2.51+(portrait?.21:0))*(1-sweep)+(fin?.83:1.75)*sweep,Math.cos(a)*d+.3);
      target.set(-.27+.27*sweep,1.23+(fin?.47:.09)*sweep,.23+.21*sweep);
    }
    if(init||opt.reduced){eye.copy(dest);aim.copy(target);init=false}
    const q=1-Math.exp(-dt*7.85);
    eye.lerp(dest,q);aim.lerp(target,q);
    camera.position.copy(eye);camera.lookAt(aim);camera.updateMatrixWorld();
    gym.update(opt.reduced?0:t,dt,camera,g.players,dark,fin?clamp((y-5)/2.8,0,1):0);
    for(let i=g.players.length;i<guys.length;i++){
      const v=guys[i];for(const k of [v.model.root,v.shadow,v.ring,v.hanger,v.pets.root,v.echo])k.visible=false
    }
    for(const p of g.players){
      const {model,shadow,ring,hanger,bag,pets,echo}=guys[p.id];
      const show=movie?p===movie.p:intro?p===active:duel?p.id<2:g.visible(p);
      pets.root.visible=show&&!duel&&!!p.orbit?.length;
      echo.visible=false;
      model.root.visible=shadow.visible=ring.visible=show;
      if(!show){hanger.visible=false;continue}
      p.growth=grow(p);p.reduced=!!opt.reduced;p.outerLift=duel;
      const hop=1.13*Math.sin(Math.PI*(p.jump||0));
      model.root.position.set(p.x,hop,p.z);model.root.rotation.y=p.yaw;
      const flash=p.pulse==null?2:t-p.pulse;
      if(movie&&movie.p===p){
        const costume=movie.i===8?(movie.contact||y>=5?8:7):y<1?movie.i-1:movie.i;
        const actor={...p,skin:costume,step:10,form:movie.i,strike:fin&&movie.fire?clamp((y-8)/1.53,0,1):0,pull:0};
        if(movie.i>=7)relic.pose(model,actor,movie.lift||0,t,dt);
        else model.update(actor,t,dt);
      }else model.update(p,t,dt);
      if(pets.root.visible){
        pets.root.position.set(p.x,hop*.44,p.z);
        pets.update({pets:p.orbit,yaw:p.yaw,hit:clamp(1-(t-p.lastRep)*2.1,0,1),ascend:p.ascend||0,combo:p.streak},opt.reduced?0:t,dt)
      }
      if(!opt.reduced&&!duel&&flash>=0&&flash<.74){
        echo.visible=true;echo.position.set(p.x,.079,p.z);echo.scale.setScalar(.3+flash*4);
        echo.material.opacity=.88-flash*1.18
      }
      const bagOn=p.action==='punch'&&!duel;
      if(bagOn){
        const hit=model.punchPoint(vec);
        const x=hit.x+Math.sin(p.yaw)*.35,z=hit.z+Math.cos(p.yaw)*.35;
        const k=hanger.visible?1-Math.exp(-dt*12):1;
        hanger.position.set(hanger.position.x+(x-hanger.position.x)*k,2.86,hanger.position.z+(z-hanger.position.z)*k);
        hanger.rotation.y=p.yaw;
        const f=clamp((p.phase-.443)/.557,0,1);
        bag.rotation.x=opt.reduced?0:-(.18+.21*p.growth)*Math.sin(Math.PI*f)*(1.09-.76*f);
        bag.rotation.y=Math.PI;
      }
      hanger.visible=bagOn;
      const scale=1+p.growth*.27;
      const pos=model.root.position;
      shadow.position.set(pos.x,.056,pos.z+.05);shadow.scale.setScalar(scale);
      ring.position.set(pos.x,.061,pos.z);ring.scale.setScalar(scale);
      if(movie)ring.visible=pets.root.visible=false;
      ring.material.opacity=p.id===g.me||duo?.88:.5;
    }
    const where=active.target||(active.intro&&!g.working&&!movie&&!g.both&&active.action==='idle'&&active.rebirth<8?zones[active.power>=goal(active)?4:bestZone(active)]:null);
    path.visible=!!(where&&!duo&&!movie&&!intro);
    if(path.visible){
      let dx=where.x-active.x,dz=where.z-active.z,len=Math.hypot(dx,dz),n=0;
      for(let d=.97+(opt.reduced?0:(t*.95)%.45);d<len&&n<18;d+=.45){
        mat.makeRotationX(-Math.PI/2);mat.setPosition(active.x+d*dx/len,.078,active.z+d*dz/len);path.setMatrixAt(n++,mat);
      }
      path.count=n;path.instanceMatrix.needsUpdate=true;
    }
    renderer.render(scene,camera);
    if(realDt>0&&realDt<.3&&opt.quality==='auto'&&downscale>.65&&!g.paused){
      ++calibrated;total+=realDt;
      if(calibrated>=90){
        if(total>3.78)downscale=Math.max(.64,downscale*.82);
        calibrated=0;total=0;
      }
    }
  }
  function dispose(){
    for(const g of guys){g.model.dispose();g.pets.dispose();g.echo.geometry.dispose();g.echo.material.dispose();g.shadow.geometry.dispose();g.shadow.material.dispose();g.ring.geometry.dispose();g.ring.material.dispose();g.hanger.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
    relic.dispose();gym.dispose();path.geometry.dispose();pathMat.dispose();map.dispose();renderer.dispose();
  }
  return {render,project,locate,dispose,needsFallback:()=>!!lost&&performance.now()-lost>2000,reset:()=>init=true,mode:'3D',stats:()=>({draws:renderer.info.render.calls,tris:renderer.info.render.triangles})};
}
