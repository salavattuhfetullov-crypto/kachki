import * as T from '../vendor/three.module.min.js';
import {createAthlete} from './athlete.js';
import {createGym,createBag} from './gym.js';
import {createRelic} from './relic.js';
import {createCompanions} from './companions.js';
import {zones,bestZone,goal,grow,clamp,altColor} from './rules.js';
import {createPlaza} from './plaza.js'
import {createCourse,routeBest} from './course.js'
import {createCinema} from './cinema-sky.js'
import {threshold} from './balance.js'
import {chapter,fmt} from './rules.js'
import {cloud} from './cloud.js'
function gateTitle(scene,w){
  const c=document.createElement('canvas');c.width=1024;c.height=216
  const ctx=c.getContext('2d'),texture=new T.CanvasTexture(c)
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
  const mesh=new T.Mesh(new T.PlaneGeometry(10.27,2.13),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false,fog:false}))
  mesh.position.set(0,9.12,-9.897);scene.add(mesh);let last=-1
  const draw=p=>{
    const n=routeBest(p,w)
    if(last===n)return;last=n
    ctx.clearRect(0,0,c.width,c.height);ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.lineJoin='round';ctx.lineWidth=19;ctx.strokeStyle='#06133e'
    ctx.font='1000 italic 142px Arial Black,Arial,sans-serif'
    const name='ЭТАП '+(5*w+1)
    ctx.strokeText(name,510,91);ctx.fillStyle='#ffcb22';ctx.fillText(name,510,91)
    ctx.font='900 41px Arial,sans-serif';ctx.lineWidth=7
    const sub='СИЛА  '+fmt(threshold(w,2))+'    •    РЕКОРД  '+n+'/5'
    ctx.strokeText(sub,512,182);ctx.fillStyle='#fff';ctx.fillText(sub,512,182)
    texture.needsUpdate=true
  }
  return {mesh,draw,dispose(){mesh.removeFromParent();mesh.material.dispose();mesh.geometry.dispose();texture.dispose()}}
}
function spotMap(){
  const c=document.createElement('canvas');c.width=c.height=128;
  const g=c.getContext('2d'),grad=g.createRadialGradient(64,64,3,64,64,63);
  grad.addColorStop(0,'rgba(255,255,255,.92)');grad.addColorStop(.52,'rgba(255,255,255,.61)');grad.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=grad;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);
}
export function arena(canvas,opt,notice){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:opt.quality!=='low',powerPreference:'high-performance',stencil:false});
  renderer.setClearColor(0x27395c,1);renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.08,238);
  const hemi=new T.HemisphereLight(0xfffaff,0x899fca,1.98);
  const main=new T.DirectionalLight(0xffedcd,2.24),rim=new T.DirectionalLight(0x78cdff,2.34),red=new T.DirectionalLight(0xff9f64,1.28);
  main.position.set(4,8,7);rim.position.set(-5,5,-4);red.position.set(8,3,-6);
  scene.add(hemi,main,rim,red);
  let gym=null,plaza=null,road=null,cinema=null,gate=null,world=-1,retro=false;
  const route=new T.Group();scene.add(route);
  const marker=new T.Mesh(new T.OctahedronGeometry(.245,0),new T.MeshBasicMaterial({color:0xffe738,fog:false}))
  marker.visible=false;scene.add(marker)
  const ghost=new T.Mesh(new T.CapsuleGeometry(.43,1,3,7),new T.MeshBasicMaterial({color:0x70fdff,transparent:true,opacity:.32,depthWrite:false}))
  ghost.visible=false;scene.add(ghost)
  function unzone(){
    plaza?.dispose();road?.dispose();gate?.dispose()
    plaza=null;road=null;gate=null;world=-1;route.clear()
  }
  function zone(i,L,old){
    unzone();world=i;retro=old;init=true
    if(!old){plaza=createPlaza(scene,i,L);road=createCourse(route,i,L);gate=gateTitle(scene,i)}
    if(gym)gym.root.visible=old
  }
  function needGym(){
    if(!gym){gym=createGym();scene.add(gym.root)}
    return gym
  }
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
    camera.aspect=w/h;camera.fov=58;camera.updateProjectionMatrix();init=true;
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=performance.now()||1;notice('Восстанавливаю 3D…')});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;init=true;notice('Зал снова на месте')});
  function project(x,y,z){
    vec.set(x,y,z).project(camera);
    return {x:(1+vec.x)*.5*w,y:(1-vec.y)*.5*h,show:vec.z<1&&vec.z>0};
  }
  function locate(x,y){
    caster.setFromCamera({x:x/w*2-1,y:-y/h*2+1},camera);
    if(!caster.ray.intersectPlane(plane,vec)||Math.abs(vec.x)>25||vec.z>24||vec.z< -760)return null;
    return {x:vec.x,z:vec.z};
  }
  function render(g,t,dt,realDt){
    fit();if(lost)return;
    const light=quality==='low'||quality==='auto'&&downscale<.88;
    const duo=g.both||g.fight;
    const active=g.mine,mate=g.other,story=g.story,movie=story.movie;
    const stage=chapter(active),c=g.campaign,duel=!!g.fight,old=duel||retro,lit=old||!!movie
    if(old){needGym();if(lastSky!==stage){gym.setStage(stage);renderer.setClearColor(sky[stage],1);lastSky=stage}}
    if(gym)gym.root.visible=old&&!movie
    hemi.visible=main.visible=rim.visible=red.visible=lit
    route.visible=!lit
    if(plaza)plaza.root.visible=!lit
    if(gate){gate.mesh.visible=!lit&&active.z>-66;gate.draw(active)}
    if(c.boss?.root&&lit)c.boss.root.visible=false
    const intro=!duo&&active.pull>0;
    const y=movie?.t||0,fin=movie?.i===8;
    const sceneTime=movie?y:t,sceneDelta=movie?.wait?0:dt;
    const dark=fin&&!movie.contact?clamp(y/1.94,0,1):0;
    hemi.intensity=1.98-dark*1.52;
    main.intensity=2.24-dark*1.58;
    red.intensity=1.28-dark*1.02;
    rim.intensity=2.34+dark*.74;
    if(movie&&!cinema)cinema=createCinema(scene)
    if(cinema){cinema.root.visible=!!movie;if(movie)cinema.update(movie,active,movie.t,dt,!!opt.reduced)}
    relic.root.position.z=movie||retro?0:14
    relic.root.visible=!g.fight&&(movie?movie.i>=7:active.z> -34);
    if(relic.root.visible){
      relic.update({runes:movie?Math.min(8,movie.i===8&&!movie.contact?7:movie.i):active.rebirth,lift:movie?movie.lift||0:0,rise:movie?movie.rise||0:0,impact:fin&&!opt.reduced?movie.impact||0:0,try:active.pull||0},opt.reduced?0:sceneTime,sceneDelta);
    }
    const aspect=w/h,portrait=aspect<.9
    let x=active.x,z=active.z,a=story.angle+c.autoCam,ground=clamp(active.y||0,-.8,4)
    if(duo){
      x=(x+mate.x)/2;z=(z+mate.z)/2
      const gap=Math.min(36,Math.hypot(active.x-mate.x,active.z-mate.z))
      const far=duel?6.6:Math.max(10,6+gap*.68)
      dest.set(x,duel?3.5:Math.max(5.6,far*.64),z+far)
      target.set(x,duel?1.12:2,z-(duel?0:1.75))
    }else{
      const combat=c.duel?.active,work=active.training!=null,mask=active.tread
      if(work&&!opt.reduced)a+=.25
      const left=Math.sin(a),back=Math.cos(a),zoom=c.zoom
      const ride=work||mask||c.hatch,focus=!!c.hatch,racing=!!c.roadState?.inRun&&!combat
      if(focus){x+=.91;z-=.78}
      const span=retro?7.2:combat?10.3:ride?6.85:racing?8.85:8.1
      let far=span*zoom,eyes=ground+clamp((retro?4:ride?3.75:racing?5.95:4.34)*zoom+story.elevation,1.65,11.8)
      const ahead=retro?.52:ride?.63:combat?4.6:racing?3.95:1.9
      const look=retro?1.26:ride?1.55:combat?2.45:racing?1.18:2.10
      if(!retro)for(const b of c.barriers){
        if(b.low)continue
        if(Math.abs(x-b.x)>far+b.w||Math.abs(z-b.z)>far+b.d)continue
        const u=(b.x-b.w*.5-x)/(left||1e-6),v=(b.x+b.w*.5-x)/(left||1e-6)
        const m=(b.z-b.d*.5-z)/(back||1e-6),n=(b.z+b.d*.5-z)/(back||1e-6)
        const t0=Math.max(Math.min(u,v),Math.min(m,n)),t1=Math.min(Math.max(u,v),Math.max(m,n))
        if(t1>=t0&&t0>0&&t0<far){const r=Math.max(2.6,t0-.46);eyes=ground+(eyes-ground)*(.55+.45*r/far);far=r}
      }
      dest.set(x+left*far,eyes,z+back*far)
      target.set(x-left*ahead,ground+(1.15+(look-1.15)*Math.min(1,far/span)),z-back*ahead)
    }
    if(intro||movie){
      const o=movie?0:relic.root.position.z,rt=fin||movie?.i===7
      const sweep=opt.reduced?0:movie?(rt?clamp((y-1.7)/2.5,0,1):clamp(y/3.2,0,1)):0
      const az=.48-.77*sweep,d=(portrait?6.9:5.6)+(rt?2.05*sweep:1.04*sweep)
      dest.set(-.25+Math.sin(az)*d,(2.51+(portrait?.21:0))*(1-sweep)+(fin?.96:1.82)*sweep,o+Math.cos(az)*d+.3)
      target.set(-.27+.27*sweep,1.23+(fin?.47:.09)*sweep,o+.23+.21*sweep)
      if(movie&&!fin){
        const beat=[0,4.13,4.02,4.51,5.02,3.78,6.16,6.15][movie.i];
        const move=clamp((y-(movie.i===7?4.7:.6))/(movie.i===7?2.36:Math.max(1.65,beat-.92)),0,1);
        const focus=opt.reduced?(rt?0:.46):move*move*(3-2*move);
        const azimuth=opt.reduced?0:(.26-.47*focus)*(movie.i%2?1:-1);
        const distance=(portrait?6.5:5.16)+(movie.i===5?.63:0);
        const center=movie.i===7?-.99:0;
        dest.lerp(vec.set(center+distance*Math.sin(azimuth),movie.i===5?1.92:1.55,distance*Math.cos(azimuth)+(rt?-.24:.72)),focus);
        target.lerp(vec.set(center,rt?1.42:movie.i===5?1.65:1.29,rt?-.38:.6),focus)
      }
      if(fin&&movie.contact){
        const near=opt.reduced?0:clamp((y-7.5)*2.3,0,1)*(1-clamp((y-8.85)/1.45,0,1))
        dest.lerp(vec.set(-.48,2.10,2.67),near);target.lerp(vec.set(-.88,1.87,-.35),near)
      }
    }
    if(init||opt.reduced||eye.distanceToSquared(dest)>900){eye.copy(dest);aim.copy(target);init=false}
    const q=1-Math.exp(-dt*(movie?8.8:12.45))
    eye.lerp(dest,q);aim.lerp(target,q)
    camera.position.copy(eye);camera.lookAt(aim);camera.updateMatrixWorld()
    if(old&&!movie)gym.update(opt.reduced?0:t,dt,camera,g.players,dark,0)
    if(!lit&&plaza){plaza.update(t,dt,active,camera,c.actors());road.update(t,dt,active,camera)}
    const trail=cloud.currentWorld&&g.persistent&&cloud.currentWorld.record?.trace||c.ghost
    ghost.visible=!!(!lit&&!opt.reduced&&c.roadState?.inRun&&trail?.length>2&&!c.hideOthers&&!c.duel?.active)
    if(ghost.visible){
      const i=((t-c.started||0)*430/c.length)%trail.length,j=Math.floor(i),A=trail[j],B=trail[j+1]||A
      if(!A||!Array.isArray(A))ghost.visible=false
      else ghost.position.set(A[0]+(B[0]-A[0])*(i-j),1.2,A[1]+(B[1]-A[1])*(i-j))
    }
    marker.visible=!!(!lit&&c.duel?.active&&c.duel.target&&!c.duel.done)
    if(marker.visible){marker.position.set(c.duel.target.x,2.05+(opt.reduced?0:Math.sin(t*5)*.11),c.duel.target.z);marker.rotation.y=t*1.7}
    for(let i=g.players.length;i<guys.length;i++){
      const v=guys[i];for(const k of [v.model.root,v.shadow,v.ring,v.hanger,v.pets.root,v.echo])k.visible=false
    }
    for(const p of g.players){
      const {model,shadow,ring,hanger,bag,pets,echo}=guys[p.id];
      const show=movie?p===movie.p:intro?p===active:duel?p.id<2:g.visible(p)&&chapter(p)===stage&&!!p.retro===retro&&(p===active||g.both||Math.hypot(p.x-active.x,p.z-active.z)<60)
      pets.root.visible=show&&!duel&&!!p.orbit?.length;
      echo.visible=false;
      model.root.visible=ring.visible=show;
      shadow.visible=show&&(!light||p===active||!!movie);
      if(!show){hanger.visible=false;continue}
      model.root.scale.setScalar(!movie&&!retro&&!duel&&p.training==null&&p.z>=-7?1.095:1);p.growth=grow(p);p.reduced=!!opt.reduced;p.outerLift=duel;p.aura=p===active?!c.hideAura:!c.hideOthers&&!light;p.world=chapter(p)
      const hop=duel||movie?0:1.47*(p.jump||0)
      const floor=movie||duel?0:(p.y||0)+(p.tread?.22:p.training!=null&&!retro?.18:0)
      model.root.position.set(p.x,floor+hop,p.z);model.root.rotation.y=p.yaw;
      const flash=p.pulse==null?2:t-p.pulse;
      if(movie&&movie.p===p){
        const costume=movie.i===8?(movie.contact?8:7):y<Math.min(1.4,movie.len*.32)?movie.i-1:movie.i
        const actor={...p,skin:costume,step:10,form:movie.i,strike:fin&&movie.fire?clamp((y-7)/1.53,0,1):0,pull:0,weapon:-1};
        if(movie.i>=7)relic.pose(model,actor,movie.lift||0,sceneTime,sceneDelta);
        else model.update(actor,sceneTime,sceneDelta);
      }else model.update(p,t,dt);
      if(pets.root.visible){
        pets.root.position.set(p.x,floor+hop*.44,p.z)
        pets.update({pets:p.orbit,yaw:p.yaw,hit:clamp(1-(t-p.lastRep)*2.1,0,1),ascend:p.ascend||0,combo:p.streak,run:p.speed,track:p.z< -11,hiddenFX:!movie&&(light||p!==active&&c.hideOthers)},opt.reduced?0:sceneTime,sceneDelta)
      }
      if(!opt.reduced&&!duel&&(!light||p===active)&&flash>=0&&flash<.74){
        echo.visible=true;echo.position.set(p.x,floor+.079,p.z);echo.scale.setScalar(.3+flash*4);
        echo.material.opacity=.88-flash*1.18
      }
      const bagOn=!duel&&!movie&&(p.training===1&&(retro||stage===0)||!retro&&p.training===3&&stage===2);
      if(bagOn){
        const hit=model.punchPoint(vec,true);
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
      shadow.position.set(pos.x,floor+.056,pos.z+.05);shadow.scale.setScalar(scale)
      ring.position.set(pos.x,floor+.061,pos.z);ring.scale.setScalar(scale)
      if(movie||!p.rebirth&&p===active||light&&p!==active)ring.visible=false
      ring.material.opacity=p.id===g.me||duo?.88:.5;
    }
    const where=active.target||(!c.duel?.done&&c.duel?.active?c.duel.target:null)
    path.visible=!!(where&&!duo&&!movie&&!intro)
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
    unzone();cinema?.dispose();for(const obj of [ghost,marker]){obj.geometry.dispose();obj.material.dispose()}
    for(const g of guys){g.model.dispose();g.pets.dispose();g.echo.geometry.dispose();g.echo.material.dispose();g.shadow.geometry.dispose();g.shadow.material.dispose();g.ring.geometry.dispose();g.ring.material.dispose();g.hanger.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
    relic.dispose();gym?.dispose();path.geometry.dispose();pathMat.dispose();map.dispose();renderer.dispose();
  }
  return {render,project,locate,dispose,scene,zone,unzone,
    lower:()=>{if(downscale>.68)downscale=Math.max(.65,downscale*.95)},
    petLabels:i=>guys[i]?.pets?.root.visible?guys[i].pets.labels():null,
    needsFallback:()=>!!lost&&performance.now()-lost>2000,reset:()=>init=true,mode:'3D',stats:()=>({draws:renderer.info.render.calls,tris:renderer.info.render.triangles})};
}
