'use client';
import {useEffect,useRef,useState,type CSSProperties} from 'react';

const tools=[['React',0],['Next.js',0],['Tailwind CSS',0],['TypeScript',0],['Python',1],['SQL',1],['Pandas',1],['Whisper',1],['Git',2],['GitHub',2],['Docker',2],['Vercel',2]] as const;
const editTools=[['CapCut',0],['Edits',1],['After Effects',2],['Claude',2]] as const;
const allTools=[...tools,...editTools] as const;
function SkillIcon({name}:{name:string}){
 const paths:Record<string,string>={
 'React':'M4 12c0-5 16-5 16 0S4 17 4 12Zm2-7c4-2 12 12 8 14S2 7 6 5Zm12 0c4 2-4 16-8 14S14 3 18 5Z',
 'Next.js':'M6 17V7l11 12m-1-3V7M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z',
 'Tailwind CSS':'M3 11c2-6 7-7 11-3 2 2 4 2 7-1m-3 6c-2 6-7 7-11 3-2-2-4-2-7 1',
 'Python':'M12 3H7a3 3 0 0 0-3 3v2h9m-9 0H3v6a3 3 0 0 0 3 3h2v-4h8a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-4Zm8 5h1v7a4 4 0 0 1-4 4h-1v2H9a2 2 0 0 1-2-2v-1M9 5h.1m5 14h.1',
 'SQL':'M5 7c0-4 14-4 14 0s-14 4-14 0Zm0 0v10c0 4 14 4 14 0V7M5 12c0 4 14 4 14 0',
 'Git':'m12 2 10 10-10 10L2 12 12 2Zm-3 7 6 6M9 9v6m0-6h.1m0 6h.1m6 0h.1',
 'GitHub':'M12 21c-5 0-9-4-9-9s4-9 9-9 9 4 9 9c0 4-2.6 7.3-6 8.5v-3c0-1-.3-1.6-.8-2 3.4-.5 4.4-2.1 4.4-4 0-1-.4-1.8-1-2.5.1-.5.2-1.5-.2-2.5 0 0-1-.1-2.6 1A11 11 0 0 0 12 7a11 11 0 0 0-2.7.5C7.6 6.4 6.7 6.5 6.7 6.5c-.4 1-.3 2-.2 2.5-.7.7-1 1.5-1 2.5 0 1.9 1 3.5 4.4 4-.5.4-.8 1-.8 2V21',
 'Docker':'M2 12h15l3-3 2 1-2 4c-3 6-11 6-15 3l-3-5Zm4-1V8h3v3m1 0V8h3v3m1 0V8h3v3m-7-4V4h3v3',
 'Vercel':'M12 4 2 21h20L12 4Z',
 'CapCut':'M4 5h16v3L4 17v3h16v-3L4 8m0 11 16-12',
 'Edits':'M5 4h14v16H5V4Zm6 4 6 4-6 4V8Zm-8 1h3m-3 6h3m13-6h2m-2 6h2',
 'Claude':'M12 2v20M3 7l18 10M3 17 21 7M6 3l12 18M6 21 18 3',
 'Whisper':'M2 12h3l2-5 3 10 3-12 3 13 2-6h4',
 'Pandas':'M5 5v12m5-13v6m0 3v7m4-16v12m5-9v5m0 4v4',
 };
 if(name==='React')return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.45"><ellipse cx="12" cy="12" rx="11" ry="4"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-60 12 12)"/></g><circle cx="12" cy="12" r="1.75" fill="currentColor"/></svg>;
 if(name==='Python')return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776ab" d="M12 1c-5 0-5 2-5 4v2h6v1H5c-3 0-4 2-4 5s1 5 4 5h2v-3c0-3 2-4 4-4h5c2 0 3-1 3-3V5c0-3-3-4-7-4Z"/><path fill="#ffd343" d="M12 23c5 0 5-2 5-4v-2h-6v-1h8c3 0 4-2 4-5s-1-5-4-5h-1v3c0 3-2 4-4 4H9c-2 0-4 1-4 3v3c0 3 3 4 7 4Z"/><circle cx="9.5" cy="4.6" r="1" fill="white"/><circle cx="15" cy="19.4" r="1" fill="#69520e"/></svg>;
 if(name==='Claude')return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m11 2 2-.3.4 7.2L18.7 4l1.3 1.7-4.9 5.6 7.4-1 .2 2.2-7.4.9 5.9 4-1.4 1.8-6.1-4.2.7 7.3-2.4.2-.6-7-3.6 6.3-2-1.2 3.6-6.3-6.4 3.1-1-2.1 6.7-3.1-7.2-1.4.5-2.1 7.1 1.5-4.1-5.7 1.8-1.4 4.3 5.9Z" fill="currentColor"/></svg>;
 if(name==='After Effects'||name==='TypeScript')return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill={name==='After Effects'?'#00005b':'#3178c6'}/><text fill={name==='After Effects'?'#9999ff':'#fff'} x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="700">{name==='After Effects'?'Ae':'TS'}</text></svg>;
 return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={paths[name]} fill={name==='Vercel'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

const tones:Record<string,string>={
 'React':'#087ea4','Tailwind CSS':'#0891b2','SQL':'#4775a5','Pandas':'#150458','Git':'#e84d31','Docker':'#086dd7','Claude':'#cf694c',
};
type Body={node:HTMLButtonElement;homeX:number;homeY:number;x:number;y:number;w:number;h:number;vx:number;vy:number;angle:number;spin:number;launch:number;airborne:number};
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));

export default function ToolsPlayground(){
 const field=useRef<HTMLDivElement>(null);
 const [dropped,setDropped]=useState(false);
 const controls=useRef({drop:()=>{},reset:()=>{},jump:(_index:number)=>{void _index;}});
 useEffect(()=>{
  const area=field.current;
  if(!area)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let chips:Body[]=[],w=0,h=0,frame=0,last=0,start=0,sleep=0,active=false,armed=true;
  function draw(){
   for(const b of chips){const jumping=b.airborne!==0;b.node.parentElement?.toggleAttribute('data-airborne',jumping);b.node.style.transform=active?`translate3d(${(b.x-b.homeX).toFixed(2)}px,${(b.y-b.homeY).toFixed(2)}px,0) rotate(${b.angle.toFixed(2)}deg)`:'';}
  }
  function measure(){
   if(!area)return;
   w=area.clientWidth;h=area.clientHeight;
   chips=Array.from(area.querySelectorAll<HTMLButtonElement>('.scatter-chip'),(node,i)=>{
    const slot=node.parentElement!,old=chips[i];
    const homeX=slot.offsetLeft+node.offsetLeft+node.offsetWidth/2,homeY=slot.offsetTop+node.offsetTop+node.offsetHeight/2;
    const bw=node.offsetWidth,bh=node.offsetHeight;
    return {node,homeX,homeY,w:bw,h:bh,x:old&&active?clamp(old.x,bw/2,w-bw/2):homeX,y:old&&active?clamp(old.y,bh/2,h-bh/2):homeY,vx:0,vy:0,angle:active?(old?.angle??0):0,spin:0,launch:0,airborne:0};
   });
   draw();
   if(active){sleep=0;kick();}
  }
  function solve(dt:number,elapsed:number){
   for(let i=0;i<chips.length;i++){
    const b=chips[i];if(elapsed<i*23)continue;
    if(b.launch&&elapsed>=b.launch){
     b.launch=0;b.airborne=elapsed+410;
     b.vy=-Math.min(518,Math.sqrt(2*1280*Math.max(8,b.y-b.h/2-4)));
     b.vx=clamp(b.vx*.5+(i%2?-43:43),-95,95);b.spin=i%2?-73:73;
    }
    if(b.airborne&&elapsed>=b.airborne)b.airborne=0;
    b.vy=Math.min(860,b.vy+1280*dt);
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.angle+=b.spin*dt;
    b.vx*=Math.pow(.62,dt);b.spin*=Math.pow(.17,dt);
    if(b.angle<-28||b.angle>28){b.angle=clamp(b.angle,-28,28);b.spin*=-.3;}
    const bx=b.w/2+2,by=b.h/2+Math.abs(Math.sin(b.angle*Math.PI/180))*b.w*.38+2;
    if(b.x<bx||b.x>w-bx){b.x=clamp(b.x,bx,w-bx);b.vx*=-.3;b.spin*=.75;}
    if(b.y>h-by){b.y=h-by;b.vy=b.vy>70?-b.vy*.24:0;b.vx*=.79;b.spin*=.84;}
    if(b.y<by){b.y=by;b.vy=Math.abs(b.vy)*.35;}
   }
   for(let i=0;i<chips.length;i++)for(let j=i+1;j<chips.length;j++){
    if(elapsed<j*23)continue;
    const a=chips[i],b=chips[j],x=b.x-a.x,y=b.y-a.y;
    if(a.airborne&&a.vy<0||b.airborne&&b.vy<0)continue;
    const overlapX=(a.w+b.w)*.42-Math.abs(x),overlapY=(a.h+b.h)*.40-Math.abs(y);
    if(overlapX<=0||overlapY<=0)continue;
    if(overlapY<=overlapX){
     const top=y>=0?a:b,lower=y>=0?b:a;
     const move=lower.y>h-lower.h*.68?0:.26;
     top.y-=overlapY*(1-move);lower.y+=overlapY*move;
     if(top.vy>lower.vy){const impact=top.vy-lower.vy;top.vy-=impact*.86;lower.vy+=impact*.12;}
    }else{
     const sign=Math.sign(x)||1;a.x-=sign*overlapX*.45;b.x+=sign*overlapX*.45;
     if((a.vx-b.vx)*sign>0){const impulse=(a.vx-b.vx)*.42;a.vx-=impulse;b.vx+=impulse;}
    }
   }
   for(const b of chips){
    b.x=clamp(b.x,b.w/2+1,w-b.w/2-1);b.y=clamp(b.y,b.h/2+1,h-b.h/2-1);
   }
  }
  function tick(now:number){
   frame=0;
   const dt=Math.min(.032,(now-(last||now-16))/1000);last=now;
   const animate=active&&now<sleep;
   if(animate){solve(dt/2,now-start);solve(dt/2,now-start);draw();kick();}else last=0;
  }
  function kick(){if(!frame)frame=requestAnimationFrame(tick);}
  function drop(){
   if(active||!area||!h)return;
   active=true;armed=true;setDropped(true);start=performance.now();
   if(reduced.matches){
    chips.forEach((b,i)=>{b.angle=(i*29%37)-18;b.x=clamp(b.homeX+(i%2?11:-11),b.w/2+3,w-b.w/2-3);b.y=Math.max(b.h/2+3,h-b.h/2-5-(i%5)*14);});
    draw();return;
   }
   chips.forEach((b,i)=>{b.vx=((i*37)%141)-70;b.vy=-((i*19)%106);b.spin=((i*83)%200)-100;});
   sleep=start+2400;kick();
  }
  function reset(){
   active=false;armed=false;setDropped(false);
   for(const b of chips){b.x=b.homeX;b.y=b.homeY;b.vx=b.vy=b.spin=b.angle=b.launch=b.airborne=0;}
   draw();
  }
  function jump(i:number){
   const b=chips[i];if(!b)return;
   const first=!active;if(first)drop();
   if(reduced.matches)return;
   const now=performance.now(),elapsed=now-start;
   b.launch=first||elapsed<350?Math.max(elapsed+16,460+i*23):elapsed+1;
   sleep=now+1700;kick();
  }
  controls.current={drop,reset,jump};
  const point=(event:PointerEvent)=> {
   if(reduced.matches||!area||event.pointerType==='touch'&&event.buttons===0||!(event.target instanceof Element))return;
   const overChip=event.target.closest('.scatter-chip');
   if(!active&&!overChip)armed=true;
   if(!active&&armed&&event.pointerType==='mouse'&&overChip)drop();
   if(!active)return;
   const rect=area.getBoundingClientRect(),x=(event.clientX-rect.left)*w/rect.width,y=(event.clientY-rect.top)*h/rect.height;
   const speed=event.pointerType==='mouse'?Math.hypot(event.movementX,event.movementY):8;
   for(const b of chips){
    const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy);
    if(d>=90)continue;
    const f=(1-d/90)*Math.min(68,20+speed*2);
    b.vx=clamp(b.vx+(d>1?dx/d:.65)*f,-420,420);
    b.vy=clamp(b.vy-f*(.76+Math.max(0,-dy/90)),-550,650);
    b.spin=clamp(b.spin+Math.sign(dx||1)*f*.8,-180,180);
    sleep=performance.now()+1650;kick();
   }
  };
  const leave=()=>{if(!active)armed=true;};
  const observer=new ResizeObserver(measure);observer.observe(area);measure();
  area.addEventListener('pointermove',point,{passive:true});area.addEventListener('pointerleave',leave);
  return()=>{
   observer.disconnect();cancelAnimationFrame(frame);
   area.removeEventListener('pointermove',point);area.removeEventListener('pointerleave',leave);
  };
 },[]);
 return <div className="toolbox scatter-toolbox">
   <div className="tool-well scatter-well">
    <div className="toolbox-bar"><h3>Gravity playground</h3><div><button type="button" onClick={()=>controls.current.drop()} disabled={dropped}>Drop</button><button type="button" onClick={()=>controls.current.reset()}>Reset</button></div></div>
    <div className="scatter-field" ref={field} data-scattered={dropped} aria-label="Tech and video editing tools">
     {allTools.map(([name,group],i)=><div className="scatter-slot" key={name} style={{'--chip-index':i,'--tool-color':tones[name]||'#171820'} as CSSProperties}><button className="scatter-chip" data-group={group} type="button" onClick={()=>controls.current.jump(i)}><SkillIcon name={name}/><span>{name}</span></button></div>)}
    </div>
   </div>
   <p className="play-help" aria-live="polite">{dropped?'Tap a tool to make it jump. Sweep to nudge, or Reset to line them up.':'Hover to drop the tools, or tap one to make it jump.'}</p>
  </div>;
}
