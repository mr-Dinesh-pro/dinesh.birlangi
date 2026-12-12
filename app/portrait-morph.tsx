'use client';

/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef} from 'react';

type Grain={x:number;y:number;rgb:string;phase:number;size:number};
export default function PortraitMorph({base,subject,cutout=false,revealColor=false}:{base?:string;subject:string;cutout?:boolean;revealColor?:boolean}){
 const figure=useRef<HTMLElement>(null),image=useRef<HTMLImageElement>(null),output=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const host=figure.current,fg=image.current,canvas=output.current;
  if(!host||!fg||!canvas)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const layer=document.createElement('canvas'),copy=layer.getContext('2d',{willReadFrequently:true});if(!copy)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let grains:Grain[]=[],w=0,h=0,scale=1,px=-1000,py=-1000,raf=0,impulse=0,prev=0,energy=0,hover=false,touchId:number|null=null,coarse=false;
  function paint(){
   if(!ctx)return;
   ctx.clearRect(0,0,w,h);if(!revealColor)ctx.drawImage(layer,0,0);
  }
  function fit(){
   if(!fg||!host||!canvas||!copy||!fg.complete||!fg.naturalWidth)return;
   const dw=host.clientWidth,dh=host.clientHeight;if(!dw||!dh)return;
   coarse=matchMedia('(pointer: coarse)').matches;
   scale=Math.min(coarse?1.05:1.32,(coarse?650:820)/Math.max(dw,dh));
   w=Math.max(1,Math.round(dw*scale));h=Math.max(1,Math.round(dh*scale));
   layer.width=canvas.width=w;layer.height=canvas.height=h;
   const resize=(cutout?Math.min:Math.max)(w/fg.naturalWidth,h/fg.naturalHeight), iw=fg.naturalWidth*resize,ih=fg.naturalHeight*resize;
   copy.drawImage(fg,(w-iw)*.5,(h-ih)*(cutout?1:.56),iw,ih);
   const data=copy.getImageData(0,0,w,h).data;
   grains=[];
   let step=Math.max(4,Math.round(Math.sqrt(w*h/14000)));
   if(coarse)step++;
   for(let y=3;y<h-2;y+=step)for(let x=3;x<w-2;x+=step){
    const i=(y*w+x)*4,a=data[i+3];if(a<74)continue;
    const n=(Math.sin(x*69.3+y*93.7)*17042.196)%1,phase=Math.abs(n);
    grains.push({x:x+phase*1.5,y:y-phase*1.5,rgb:'rgba('+data[i]+','+data[i+1]+','+data[i+2]+','+(a/255).toFixed(2)+')',phase,size:1+phase*step*.65});
   }
   if(raf)cancelAnimationFrame(raf);raf=0;energy=0;if(host)host.dataset.morph='settled';host.dataset.canvas='ready';paint();
  }
  function frame(now:number){
   raf=0;if(!ctx||!host)return;
   const dt=prev?Math.min(66,now-prev):16;prev=now;
   const active=touchId!==null||(revealColor&&hover)||now-impulse<105;
   energy+=( (active?1:0)-energy)*(1-Math.exp(-dt/(active?46:135)));
   if(motion.matches||(!active&&energy<.012)){energy=0;host.dataset.morph='settled';paint();return;}
   host.dataset.morph='moving';paint();
   const radius=Math.min(w,h)*(touchId===null?.24:.29);
   const hole=ctx.createRadialGradient(px,py,0,px,py,radius*1.18);
   hole.addColorStop(0,'rgba(0,0,0,'+Math.min(revealColor?1:.97,energy*1.27)+')');
   hole.addColorStop(.42,'rgba(0,0,0,'+Math.min(.92,energy*1.02)+')');
   hole.addColorStop(1,'rgba(0,0,0,0)');
   if(revealColor){
    ctx.fillStyle=hole;ctx.fillRect(px-radius*1.18,py-radius*1.18,radius*2.36,radius*2.36);
    ctx.globalCompositeOperation='source-in';ctx.drawImage(layer,0,0);ctx.globalCompositeOperation='source-over';
   }else{
    ctx.globalCompositeOperation='destination-out';ctx.fillStyle=hole;ctx.fillRect(px-radius*1.18,py-radius*1.18,radius*2.36,radius*2.36);ctx.globalCompositeOperation='source-over';
   }
   for(const g of grains){
    const dx=g.x-px,dy=g.y-py,dist=Math.hypot(dx,dy);
    if(dist>=radius)continue;
    const local=(1-dist/radius)*energy,dir=Math.atan2(dy,dx),twirl=now*.0033+g.phase*9;
    const push=local*radius*(.30+g.phase*.62);
    const x=g.x+Math.cos(dir)*push+Math.sin(twirl)*local*radius*.17,y=g.y+Math.sin(dir)*push+Math.cos(twirl)*local*radius*.13;
    ctx.globalAlpha=Math.min(1,local*2.2);ctx.fillStyle=g.rgb;
    const size=Math.max(1,g.size*(.55+local*.8));
    ctx.beginPath();ctx.arc(x,y,size*.56,0,2*Math.PI);ctx.fill();
   }
   ctx.globalAlpha=1;raf=requestAnimationFrame(frame);
  }
  const track=(e:PointerEvent)=>{
   if(!grains.length||motion.matches)return;
   if(e.pointerType==='touch'){
    if(e.type==='pointerdown'&&touchId===null)touchId=e.pointerId;
    if(e.pointerId!==touchId)return;
   }else if(touchId!==null)return;else if(revealColor)hover=true;
   const b=host.getBoundingClientRect();if(!b.width||!b.height)return;
   px=(e.clientX-b.left)*w/b.width;py=(e.clientY-b.top)*h/b.height;
   impulse=performance.now();if(!raf){prev=0;raf=requestAnimationFrame(frame);}
  };
  const end=(e:PointerEvent)=>{
   if(e.pointerType==='touch'){
    if(e.pointerId!==touchId)return;
    touchId=null;
    impulse=e.type==='pointercancel'?-99999:performance.now()-46;
   }else if(e.type==='pointerleave'){hover=false;impulse=-99999;}
  };
  const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;touchId=null;hover=false;energy=0;host.dataset.morph='settled';paint();};
  fg.addEventListener('load',fit);const ro=new ResizeObserver(fit);ro.observe(host);fit();
  const startEvents=['pointerdown','pointermove'] as const,endEvents=['pointerleave','pointerup','pointercancel','lostpointercapture'] as const;
  startEvents.forEach(name=>host.addEventListener(name,track,{passive:true}));
  endEvents.forEach(name=>host.addEventListener(name,end,{passive:true}));
  motion.addEventListener('change',stop);
  return()=>{stop();ro.disconnect();fg.removeEventListener('load',fit);startEvents.forEach(name=>host.removeEventListener(name,track));endEvents.forEach(name=>host.removeEventListener(name,end));motion.removeEventListener('change',stop);};
 },[cutout,revealColor]);

 return <figure ref={figure} className={'hero-portrait portrait-morph'+(cutout?' subject-only':'')+(revealColor?' color-reveal':'')} data-morph="settled">
  <img className="portrait-base" src={base??subject} alt={cutout?"Portrait cutout of Dinesh Birlangi":"Black-and-white portrait of Dinesh Birlangi"} fetchPriority={cutout?undefined:"high"} draggable={false}/>
  <img ref={image} className="portrait-cutout" src={subject} alt="" aria-hidden="true" draggable={false}/>
  <canvas ref={output} aria-hidden="true"/>
  <figcaption><span className="portrait-credit">DINESH BIRLANGI · PORTRAIT</span><span className="portrait-touch-note">{revealColor?'Touch the portrait to reveal color':'Touch or drag across the portrait'}</span></figcaption>
 </figure>;
}
