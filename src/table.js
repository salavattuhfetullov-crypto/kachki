import * as T from '../vendor/three.module.min.js';
export const tile=216,grid=10;
export function wideCam(){
  const c=new T.PerspectiveCamera(36,1.6,.1,95);
  c.position.set(0,8.3,18.55);c.lookAt(0,1.33,.35);c.updateMatrixWorld();return c;
}
export const sequence=[],offsets=[];
for(const growth of [0,.9]){
  const block={};offsets.push(block);
  for(const [name,n] of Object.entries({idle:1,run:6,curl:6,punch:7,squat:6,barbell:6,duel:6,win:3,lose:1,rebirth:5})){
    block[name]=[sequence.length,n];
    for(let i=0;i<n;i++)sequence.push([name,n===1?.7:(i+.45)/n,growth,name==='punch'?1.09:0,name==='run'?i*.075:2+i*.065])
  }
}
sequence.push(['bag',0,0,0,0]);
