import QR from '../vendor/qrcode.mjs';
import {esc,list} from './social-core.js';

// The QR stays on the device. Only the invitation URL is encoded.
export function qr(link){
  if(!link)return '';
  try{
    const code=QR(0,'M');
    code.addData(link,'Byte');code.make();
    const n=code.getModuleCount();
    let d='';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
    return `<svg class="soc-qr" role="img" aria-label="QR-код приглашения" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path fill="#041028" d="${d}"/></svg>`;
  }catch{return ''}
}

// A small illuminated gym with a progress-dependent roof and a barbell sign.
export function gym(hall={}){
  const lamps=[hall.forge,hall.station,hall.road].map((n,i)=>
    `<path fill="${n?'#ffde52':'#4794ef'}" d="M${57+i*26} 67h18v19h-18z"/>`).join('');
  return `<svg class="soc-gym" viewBox="0 0 188 106" aria-hidden="true">
   <path fill="#1e62ba" d="M5 89V51h14V32h21v10h107V22h15v17h14v18h9v32Z"/>
   <path fill="#093d8b" d="M3 95V70h14V56h29v19h97V62h25V47h10v20h7v28Z"/>
   <g stroke="#7cfaff" stroke-width="3"><path d="M9 49h6m10-9h9m119-11h4m-4 7h4M16 77h13m131 4h16"/></g>
   <path fill="#041538" d="M4 94 82 81l102 13-65 11H39Z"/>
   <g stroke="#071535" stroke-width="3.5" stroke-linejoin="round">
    <path fill="#1763c7" d="M41 49h106v41H41Z"/><path fill="#128fe4" d="m41 49 15-21h80l11 21Z"/>
    <path fill="#62d8ff" d="M34 47h120v10H34Z"/><path fill="#071f51" d="M49 61h91v29H49Z"/>
    ${lamps}<path fill="#113c74" d="M31 87h125v7H31Z"/>
    <path fill="#f3a322" d="M72 9h43l13 17-11 20H71L60 27Z"/>
    <path fill="#ffe857" d="M72 8h43l12 15-13 17H74L61 24Z"/>
    <path fill="#ebfaff" d="M77 21h34v6H77Z"/><path fill="#3173ff" d="M74 15h9v18h-9zm32 0h9v18h-9z"/>
   </g><path fill="#fcffcf" d="M42 49h105v3H42ZM74 9h37v3H74Z"/>
   <path fill="#fffbb5" d="m45 8 2 7 6 2-6 2-2 7-2-7-7-2 7-2zm96-3 2 5 5 2-5 2-2 6-2-6-5-2 5-2z"/>
  </svg>`;
}

// Reconstruct the recorded trace with one uniform scale. No synthetic results.
export function ghostPath(ghost){
  const points=list(ghost?.trace).slice(0,64).filter(p=>Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1]));
  if(points.length<2)return '';
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys);
  const dx=Math.max(...xs)-minX,dy=Math.max(...ys)-minY;
  if(!Number.isFinite(dx+dy)||dx+dy===0)return '';
  const k=Math.min(218/(dx||.00001),74/(dy||.00001));
  const coords=points.map(([x,y])=>[(120+(x-minX-dx/2)*k).toFixed(2),(48+(y-minY-dy/2)*k).toFixed(2)]);
  const dot=(p,c)=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${c}" stroke="#082040" stroke-width="2"/>`;
  const d='M'+coords.map(a=>a.join(' ')).join(' L');
  return `<svg viewBox="0 0 240 96" class="soc-trace" role="img" aria-label="След игрока ${esc(ghost.name)}">
    <path d="M0 24h240M0 48h240M0 72h240M60 0v96M120 0v96M180 0v96" stroke="#214773"/>
    <path d="${d}" stroke="#237cca" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" stroke="#91ffed" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    ${dot(coords[0],'#70f3ff')+dot(coords[coords.length-1],'#ffda4b')}
    <circle r="4" fill="white" class="soc-ghost"><animateMotion dur="4s" repeatCount="indefinite" path="${d}"/></circle>
  </svg>`;
}
