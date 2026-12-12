'use client';
import {useEffect,useRef} from 'react';

export default function Dimension(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=canvas.current,stage=el?.parentElement,ctx=el?.getContext('2d',{alpha:true});
  if(!el||!stage||!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pointer={x:0,y:0,on:0},lens={x:0,y:0,on:0};
  let width=1,height=1,scale=1,radius=150,raf=0,prev=0,touchTimer=0;
  const wake=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(draw);};
  function size(){
   if(!el||!stage)return;
   width=stage.clientWidth;height=stage.clientHeight;
   scale=Math.min(devicePixelRatio||1,1.5);
   el.width=Math.round(width*scale);el.height=Math.round(height*scale);
   radius=Math.max(100,Math.min(270,Math.min(width,height)*.40));
   if(!pointer.on){pointer.x=lens.x=width/2;pointer.y=lens.y=height/2;}
   wake();
  }
  function draw(now:number){
   raf=0;if(!ctx||!stage||document.hidden)return;
   const k=1-Math.exp(-Math.min(34,prev?now-prev:17)/85);prev=now;
   lens.x+=(pointer.x-lens.x)*k;lens.y+=(pointer.y-lens.y)*k;
   lens.on=reduced.matches?0:lens.on+(pointer.on-lens.on)*k;
   if(Math.abs(pointer.on-lens.on)<.012)lens.on=reduced.matches?0:pointer.on;
   stage.style.setProperty('--mx',(((lens.x/Math.max(1,width))-.5)*lens.on).toFixed(3));
   stage.style.setProperty('--my',(((lens.y/Math.max(1,height))-.5)*lens.on).toFixed(3));
   ctx.setTransform(scale,0,0,scale,0,0);
   ctx.clearRect(0,0,width,height);
   const pitch=width<540?19:22;
   const reach=radius*radius;
   for(let layer=0;layer<2;layer++){
    const shift=layer?pitch*.53:pitch*.5,spacing=layer?pitch*2:pitch;
    const dot=layer?.85:1.45;
    ctx.beginPath();
    for(let row=-2;row<=height/spacing+2;row++)for(let col=-2;col<=width/spacing+2;col++){
     const px=col*spacing+shift,py=row*spacing+shift;
     const dx=px-lens.x,dy=py-lens.y,r2=dx*dx+dy*dy;
     let x=px,y=py;
     if(lens.on&&r2<reach){
      const fade=(1-r2/reach)**2*lens.on;
      const turn=fade*(layer?.54:.31),sink=1-fade*(layer?.70:.48);
      const c=Math.cos(turn),s=Math.sin(turn);
      x=lens.x+(dx*c-dy*s)*sink;
      y=lens.y+(dy*c+dx*s)*sink;
     }
     ctx.rect(x-dot/2,y-dot/2,dot,dot);
    }
    ctx.fillStyle=layer?'rgba(243,246,255,.17)':'rgba(250,251,255,.44)';
    ctx.fill();
   }
   if(!reduced.matches&&(Math.abs(pointer.on-lens.on)>.012||lens.on&&Math.hypot(pointer.x-lens.x,pointer.y-lens.y)>.25))wake();
   else prev=0;
  }
  function leave(){pointer.on=0;wake();}
  function point(e:PointerEvent){
   if(!stage||reduced.matches||e.pointerType==='touch'&&e.buttons===0)return;
   const box=stage.getBoundingClientRect();
   if(!pointer.on&&!lens.on){lens.x=e.clientX-box.left;lens.y=e.clientY-box.top;}
   pointer.x=e.clientX-box.left;pointer.y=e.clientY-box.top;pointer.on=1;
   if(e.pointerType==='touch'){clearTimeout(touchTimer);touchTimer=window.setTimeout(leave,550);}
   wake();
  }
  const observer=new ResizeObserver(size);observer.observe(stage);size();
  stage.addEventListener('pointermove',point,{passive:true});stage.addEventListener('pointerdown',point,{passive:true});
  stage.addEventListener('pointerleave',leave);stage.addEventListener('pointercancel',leave);
  document.addEventListener('visibilitychange',wake);reduced.addEventListener('change',leave);
  return()=>{
   cancelAnimationFrame(raf);clearTimeout(touchTimer);observer.disconnect();
   stage.removeEventListener('pointermove',point);stage.removeEventListener('pointerdown',point);
   stage.removeEventListener('pointerleave',leave);stage.removeEventListener('pointercancel',leave);
   document.removeEventListener('visibilitychange',wake);reduced.removeEventListener('change',leave);
   stage.style.removeProperty('--mx');stage.style.removeProperty('--my');
  };
 },[]);
 return <canvas ref={canvas} className="dimension warp-grid" aria-hidden="true"/>;
}
