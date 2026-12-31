// Public coordinates shared by the map, the simulation and the 3D builders.
// A barrier is an axis-aligned footprint described by its *centre* and size.
const districts=[
  ['Переулок граффити','Площадь метро','Гонка по крышам'],
  ['Доки','Грузовые краны','Полётная палуба'],
  ['Джунгли','Горная шахта','Дворец водопада'],
  ['Ангары','Сборочная линия','Высотный реактор'],
  ['Лаборатория','Карьер и дамба','Кратер вулкана'],
  ['Монастырь','Зеркальные улицы','Библиотека времени'],
  ['Радужный мост','Рынок кузнецов','Золотой дворец'],
  ['Источник памяти','Внутри ствола','Чертог нитей']
];
const lengths=[320,380,420,460,505,555,620,700];
export function plazaMap(world=0,length=lengths[world]){
  const points=[],barriers=[];
  const point=(x,z,name,type)=>points.push({x,z,name,type});
  const wall=(x,z,w,d,low=false)=>barriers.push(low?{x,z,w,d,low:true}:{x,z,w,d});
  point(-9,0,'Яйца','egg');
  point(9,0,'Кузница','forge');
  point(14.36,3.55,'Рекорды друзей','record');
  // The door stays clear between the inner faces at x=-5.5 and +5.5.
  for(const s of [-1,1]){
    wall(s*6.66,-11,2.32,1.98);
    wall(s*8.755,-11,1.923,1.783);
    wall(s*19.74,-6.8,7.44,6.42);
    wall(s*20.55,13.21,6.26,9.12);
    wall(s*12.64,20.65,7.12,3.9);
    // Station assemblies are culled separately if they cover the athlete.
    // They block feet but must not push the follow camera into the player.
    for(const lane of [6,11])wall(s*lane,11.93,3.72,1.04,true);
    for(const [x,z] of [[15.747,-1.8],[21.084,1.235],[16.77,17.92],[6.682,20.852]])wall(s*x,z,1.31,1.31);
    wall(s*4.249,21.511,3.08,.757,true);
    wall(s*19.36,4.513,.757,3.08,true);
  }
  wall(-9,-1.92,7.1,.42);
  wall(9,-2.14,6.52,.46);
  wall(14.99,2.47,3.18,.74);
  wall(12.832,1.117,1.971,1.13,true);
  if(world!==0&&world!==5){
    for(const s of [-1,1])wall(s*22.38,-23.648,world===2||world===4?5.67:3.71,world===2||world===4?5.31:2.791);
  }
  // These are the roadside cars, stands, freight stacks or crystals.
  const chunks=Math.ceil(length/135);
  for(let k=0;k<chunks*3;k++){
    const step=length/(chunks*3),z=-12-(k+.5)*step,zc=-12-(Math.floor(k/chunks)+.5)*length/3;
    if(Math.abs(z-zc)>11){
      const size=[[2.311,4.753],[2.25,4.53],[2.152,2.171],[2.076,2.076],[2.152,2.171],[2.397,4.454],[2.398,4.454],[2.152,2.171]][world];
      for(const s of [-1,1])wall(s*20,z,...size,world===0||world===2||world===4||world===7);
    }
  }
  const side=world%2===0?-1:1;
  for(let i=0;i<3;i++){
    const z=-12-(2*i+1)*length/6;
    point(11*side,z,districts[world][i],'district');
    point(-11*side,z+length/12,['Обход','Второй путь','Смотровая'][i],'side');
    // Keep an unbroken boulevard 7..14.5 and the entrances to the
    // side courtyards clear. Only the two solid wings block movement.
    for(const s of [-1,1]){
      wall(s*19.77,z+7.86,7.31,7.24,world!==5&&world!==6);
      wall(s*19.77,z-7.86,7.31,7.24);
      if(world===6&&i===2)wall(s*23.38,z,2.911,4.319,true);
    }
  }
  point(20*side,-12-length*.5,'Тайник','secret');
  return {points,barriers};
}

import {T,release} from './plaza-forms.js';
import {atmosphere} from './plaza-art.js';
import {plazaHall} from './plaza-hall.js';
import {neighborhoods} from './plaza-routes.js';

export function createPlaza(scene,world=0,length=lengths[world]){
  const oldColor=scene.background,oldFog=scene.fog;
  const root=new T.Group();
  root.name='Площадь • '+(world+1);
  const sky=atmosphere(scene,world);
  const color=scene.background,fog=scene.fog;
  const hall=plazaHall(world),street=neighborhoods(world,length);
  root.add(sky,hall.group,street.group);
  scene.add(root);
  let live=true;
  const origin={x:0,z:5};
  function update(t,dt,p,camera,players){
    if(!live)return;
    const player=p?.position??p??origin;
    const eye=camera?.position;
    hall.group.visible=player.z>-168;
    if(hall.group.visible)hall.update(t,player,eye,players);
    street.update(player,eye);
  }
  function dispose(){
    if(!live)return;
    live=false;
    release(root);
    if(scene.background===color)scene.background=oldColor;
    if(scene.fog===fog)scene.fog=oldFog;
  }
  update(0,0,origin);
  return {root,update,dispose,...plazaMap(world,length)};
}
