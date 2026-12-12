'use client';

import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react';
import {projects} from './content';
import {ProjectArt} from './exhibits';
import {PROJECT_MOTION_END,PROJECT_MOTION_START,chapterProgress,clamp,smooth} from './journey';

const n=projects.length;
const fmt=(v:number)=>String(v).padStart(2,'0');
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const px=(v:number)=>v.toFixed(2)+'px';
const deg=(v:number)=>v.toFixed(2)+'deg';

export default function ProjectExhibit({current,select,open,index,reveal}:{current:number;select:(n:number)=>void;open:(i:number,e:HTMLElement)=>void;index:()=>void;reveal:()=>void}){
 const scene=useRef<HTMLDivElement>(null),deck=useRef<HTMLDivElement>(null),folder=useRef<HTMLDivElement>(null);
 const currentRef=useRef(current),wake=useRef<()=>void>(()=>{}),focusAfter=useRef(false);
 const touch=useRef<{id:number;x:number;y:number}|null>(null),noClick=useRef(0);
 const [ready,setReady]=useState(false);
 const selected=projects[current];
 useEffect(()=>{currentRef.current=current;wake.current();},[current]);
 useEffect(()=>{
  const el=scene.current,track=deck.current,tray=folder.current;
  if(!el||!track||!tray)return;
  const slots=[...track.querySelectorAll<HTMLElement>('[data-flight]')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'), portrait=matchMedia('(max-width: 640px)'), compact=matchMedia('(max-width: 640px), (max-height: 465px) and (orientation: landscape)');
  let width=1,height=1,cardW=1,cardH=1,raf=0,last=0,t:number|null=null,wasReady=false;
  function draw(now:number){
   raf=0;if(!el||!tray)return;
   const p=chapterProgress(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
   const goal=clamp((p-PROJECT_MOTION_START)/(PROJECT_MOTION_END-PROJECT_MOTION_START));
   const delta=last&&now-last<90?Math.min(24,now-last):16;last=now;
   if(t===null)t=goal===1?1:0;
   if(reduce.matches||Math.abs(t-goal)<.002)t=goal;
   else t+=(goal-t)*(1-Math.exp(-delta/100));
   const progress=t, arrived=progress>=.998;
   if(arrived!==wasReady){wasReady=arrived;setReady(arrived);}
   if(arrived&&focusAfter.current)requestAnimationFrame(()=>{
    if(!focusAfter.current)return;
    focusAfter.current=false;el.querySelector<HTMLElement>('.folder-current')?.focus({preventScroll:true});
   });
   el.dataset.phase=progress<.02?'closed':progress<.31?'gliding':progress<.49?'turning':arrived?'open':'releasing';
   el.style.setProperty('--copy-alpha',String(1-smooth(.03,.36,progress)));
   el.style.setProperty('--copy-offset',px(-38*smooth(.03,.45,progress)));
   el.style.setProperty('--tools-alpha',String(smooth(.82,1,progress)));

   const narrow=compact.matches;
   const glide=smooth(0,.36,progress),turn=smooth(.31,.51,progress),lid=smooth(.39,.60,progress);
   const fx=mix(width*(portrait.matches?.5:.744),width*.5,glide);
   const fy=mix(height*(portrait.matches?.30:.515),height*.55,glide);
   const rz=mix(-7,8,turn),ry=mix(-17,32,turn);
   tray.style.setProperty('--fx',px(fx));tray.style.setProperty('--fy',px(fy));
   tray.style.setProperty('--folder-yaw',deg(ry));tray.style.setProperty('--folder-roll',deg(rz));
   tray.style.setProperty('--front-fold',deg(lid*-58));tray.style.setProperty('--front-slide',px(lid*cardH*.22));
   tray.style.opacity=String(1-smooth(.74,.94,progress));

   const validX=cardW*.55+8,validY=cardH*.56+3;
   const left=validX+width*.024,right=width-validX-width*.024;
   const lower=height-validY-height*.035,upper=validY+height*.028;
   const focus=currentRef.current;
   slots.forEach((slot,i)=>{
    const q=smooth(.47+i*.034,.69+i*.034,progress);
    const lift=Math.sin(q*Math.PI)*(narrow?cardH*.16:cardH*.25);
    const outX=narrow?width*.5+(i-focus)*(cardW*.96+11):mix(left,right,i/(n-1));
    const outY=narrow?height*.51:mix(lower,upper,i/(n-1));
    const bx=fx+(i-3)*1.2,by=fy-i*Math.min(3,cardH*.017);
    slot.style.setProperty('--x',px(mix(bx,outX,q)));
    slot.style.setProperty('--y',px(mix(by,outY,q)-lift));
    slot.style.setProperty('--yaw',deg(mix(ry,narrow?0:-12,q)));
    slot.style.setProperty('--roll',deg(mix(rz,narrow?0:9.5,q)));
    slot.style.setProperty('--depth',px(Math.sin(q*Math.PI)*20-i*(1-q)*1.8));
    slot.style.setProperty('--card-scale',String(mix(.97,1,q)));
    slot.style.zIndex=String(q>.08?140+n-i:50+n-i);
    const dim=narrow?smooth(1,1.85,Math.abs(i-focus))*q:0;
    slot.style.opacity=String((1-dim)*(i>3?smooth(.42,.72,q):1));
    slot.dataset.release=q.toFixed(3);
    slot.dataset.near=String(!narrow||Math.abs(i-focus)<=1||!arrived);
   });
   if(progress!==goal)queue();
  }
  function queue(){if(!raf)raf=requestAnimationFrame(draw);}
  function fit(){
   if(!track||!el)return;
   width=Math.max(1,track.clientWidth);height=Math.max(1,track.clientHeight);
   cardW=portrait.matches?Math.min(width*.71,height*.53,280):compact.matches?Math.min(width*.37,height*.76,250):Math.min(width*.34,height*.66,355);
   cardH=cardW;
   el.style.setProperty('--file-w',px(cardW));el.style.setProperty('--file-h',px(cardH));
   queue();
  }
  const observer=new ResizeObserver(fit);observer.observe(track);fit();
  wake.current=queue;
  addEventListener('scroll',queue,{passive:true});compact.addEventListener('change',fit);reduce.addEventListener('change',queue);
  return()=>{cancelAnimationFrame(raf);wake.current=()=>{};observer.disconnect();removeEventListener('scroll',queue);compact.removeEventListener('change',fit);reduce.removeEventListener('change',queue);};
 },[]);
 function start(){focusAfter.current=true;reveal();}
 function move(step:number){
  const compact=matchMedia('(max-width: 640px), (max-height: 465px) and (orientation: landscape)').matches;
  select(compact?Math.max(0,Math.min(n-1,current+step)):(current+step+n)%n);
 }
 function down(e:PointerEvent<HTMLDivElement>){
  if(!ready||e.pointerType==='mouse'||!matchMedia('(max-width: 640px), (max-height: 465px) and (orientation: landscape)').matches)return;
  touch.current={id:e.pointerId,x:e.clientX,y:e.clientY};
 }
 function up(e:PointerEvent<HTMLDivElement>){
  const from=touch.current;touch.current=null;
  if(!from||from.id!==e.pointerId)return;
  const dx=e.clientX-from.x,dy=e.clientY-from.y;
  if(Math.abs(dx)>37&&Math.abs(dx)>Math.abs(dy)*1.35){noClick.current=performance.now()+350;move(dx<0?1:-1);}
 }
 return <div className="folder-exhibit" ref={scene} data-ready={ready} data-phase="closed">
  <div className="folder-kicker" aria-hidden="true"><span>PROJECT EXHIBITION</span><span className="folder-desktop-hint">SCROLL DOWN FOR SKILLS ↓</span><span className="folder-mobile-hint">SWIPE TO BROWSE ↔</span></div>
  <div className="folder-track" ref={deck} onPointerDown={down} onPointerUp={up} onPointerCancel={()=>{touch.current=null;}} onKeyDown={e=>{
   if(!ready||!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
  }}>
   <div className="project-pocket" ref={folder} inert={ready} aria-hidden={ready||undefined}>
    <span className="pocket-back file-profile" aria-hidden="true"/>
    <button className="pocket-front file-profile" type="button" onClick={start} aria-label="Open Project Folder">
     <span className="folder-tab">PROJECTS</span>
     <span className="folder-front-copy"><svg viewBox="0 0 30 25" width="25" height="22" fill="none" aria-hidden="true"><path d="M3 4h8l3 4h13v14H3V4Zm0 5h23" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg><strong>Project Folder</strong><small>{n} FILES · SCROLL TO OPEN</small></span>
    </button>
   </div>
   {projects.map((project,i)=><div key={project.name} className="folder-flight" data-flight={i} data-selected={i===current} inert={!ready} aria-hidden={!ready||undefined} style={{'--tint':project.tint,'--seed':i} as CSSProperties}>
    <button className="folder-project file-profile" type="button" aria-label={'Open '+project.name} onClick={e=>{if(performance.now()>noClick.current)open(i,e.currentTarget);}}>
     <span className="folder-tab">FILE {fmt(i+1)}</span>
     <span className="folder-card-body">
      <ProjectArt p={project}/>
      <span className="folder-file-caption"><span><small>{project.kind}</small><strong>{project.name}</strong></span><svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M4 12 12 4M4.5 4H12v7.5"/></svg></span>
     </span>
    </button>
   </div>)}
  </div>
  <div className="folder-intro" inert={ready} aria-hidden={ready||undefined}>
   <p className="kicker">PROJECTS</p><h2>Personal projects.</h2>
   <p className="body-copy">Independent builds and experiments in web development, AI, and data.</p>
   <button className="gallery-reveal" type="button" onClick={start}>Reveal projects <span aria-hidden="true">↓</span></button>
  </div>
  <div className="folder-controls gallery-controls" inert={!ready} aria-hidden={!ready||undefined}>
    <button aria-label="Previous project" type="button" onClick={()=>move(-1)}>‹</button>
    <button className="gallery-current folder-current" type="button" onClick={e=>open(current,e.currentTarget)}><small>{fmt(current+1)} / {fmt(n)}</small><strong>{selected.name}</strong></button>
    <button aria-label="Next project" type="button" onClick={()=>move(1)}>›</button>
    <button className="gallery-index" type="button" onClick={index}>Index</button>
  </div>
 </div>;
}
