'use client';
import {useEffect,useRef} from 'react';

export default function PartyBurst(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const el=canvas.current,ctx=el?.getContext('2d');
  if(!el||!ctx||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const w=el.clientWidth,h=el.clientHeight,pixel=Math.min(devicePixelRatio||1,1.5);
  if(w<1||h<1)return;
  el.width=Math.round(w*pixel);el.height=Math.round(h*pixel);
  ctx.scale(pixel,pixel);
  const hues=['#ef5469','#ffc94a','#67d7be','#6898f4','#ff864b','#c18dfa','#f6ec97','#4ed6f4'];
  const emoji=['🎉','🥳','🎊'];
  let seed=217;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const pieces=Array.from({length:68},(_,i)=>{
   const side=i%2?1:-1,isEmoji=i<9,ribbon=!isEmoji&&i%5===0;
   const angle=.46+rand()*1.05,speed=.5+rand()*.5;
   return {x:w*(side===1?.14:.86),y:h*(.73+rand()*.085),vx:side*Math.cos(angle)*speed*w*.73,
    vy:-Math.sin(angle)*speed*h*(isEmoji?1.03:1.24),spin:(rand()-.5)*(isEmoji?2.9:14),
    tilt:(rand()-.5)*(isEmoji?.7:6),size:isEmoji?(w<520?24:34)+rand()*11:4+rand()*5,
    wait:rand()*.19,phase:rand()*6.28,life:1.34+rand()*.66,color:hues[i%hues.length],emoji:isEmoji?emoji[(i/2|0)%emoji.length]:'',ribbon};
  });
  const start=performance.now();
  let raf=0;
  function draw(now:number){
   if(!ctx)return;
   const age=(now-start)/1000;
   ctx.clearRect(0,0,w,h);
   if(age>2.2)return;
   for(const p of pieces){
    const t=age-p.wait;if(t<0||t>p.life)continue;
    const glide=(1-Math.exp(-1.03*t))/1.03,drop=(1.39*h*t*t)*.5;
    const x=p.x+p.vx*glide+Math.sin(p.phase+t*8)*t*9,y=p.y+p.vy*glide+drop;
    if(y>h+40)continue;
    const alpha=Math.min(t*36,1,(p.life-t)*4);
    ctx.save();ctx.globalAlpha=Math.max(0,alpha);ctx.translate(x,y);ctx.rotate(p.tilt+p.spin*t);
    if(p.emoji){
     ctx.font=p.size+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
     ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.emoji,0,0);
    }else{
     ctx.fillStyle=p.color;ctx.strokeStyle=p.color;
     const flutter=Math.cos(p.phase+t*12);
     if(p.ribbon){
      ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-p.size,0);
      ctx.bezierCurveTo(-p.size*.3,p.size*flutter,p.size*.4,-p.size*flutter,p.size,0);ctx.stroke();
     }else{
      const face=.18+.82*Math.abs(flutter);
      ctx.fillRect(-p.size/2,-p.size*.43*face,p.size,p.size*.86*face);
     }
    }
    ctx.restore();
   }
   raf=requestAnimationFrame(draw);
  }
  raf=requestAnimationFrame(draw);
  return()=>cancelAnimationFrame(raf);
 },[]);
 return <canvas className="end-confetti party-burst" ref={canvas} aria-hidden="true"/>;
}
