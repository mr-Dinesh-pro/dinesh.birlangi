'use client';
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState,Fragment, type CSSProperties, type FormEvent} from 'react';
import {AnimatePresence,motion,useIsPresent,useReducedMotion} from 'motion/react';
import Dimension from './dimension';
import {WarpTunnel,useFlightSound,WARP_DURATION} from './warp-travel';
import KineticHeading from './kinetic-heading';
import {Bookends,frameCamera} from './bookends';
import {ComputerLab,DegreeCard} from './cinema-scenes';
import ToolsPlayground from './playground';
import {OPEN,CLOSE,PROJECT_MOTION_END,clamp,chapterProgress,screenProgress,smooth} from './journey';
import PortraitMorph from './portrait-morph';
import Workfolio, {fileProgress} from './workfolio';
import {ProjectArt, ResumeReveal} from './exhibits';
import ProjectExhibit from './project-folder';
import {profile,projects,chapters} from './content';

function Typed({text}:{text:string}){
 let n=0;const speed=Math.min(24,540/Math.max(1,text.length));
 return <><span className="sr-only">{text}</span><span aria-hidden="true" className="typed">{text.split(' ').map((word,i)=><Fragment key={i}>{i>0?' ':null}<span className="typed-word">{Array.from(word).map((ch,j)=><span key={j} style={{'--delay':(70+n++*speed)+'ms'} as CSSProperties}>{ch}</span>)}</span></Fragment>)}</span></>
}
function Eyes(){
 const group=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=group.current;if(!el)return;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const shell=el.closest('.mac-shell');
  const eyeballs=Array.from(el.querySelectorAll<HTMLElement>('.eye-orb'));
  let celebrate=0;
  const control=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('.chapter-6 button,.chapter-6 a,.chapter-6 summary');
  const facial=(target:EventTarget|null)=>control(target)?'happy':target instanceof Element&&!!target.closest('.chapter-6 .chapter-copy h2,.chapter-6 .chapter-copy .body-copy,.chapter-6 input,.chapter-6 textarea')?'surprised':'sad';
  const mood=(value:string)=>{if(!celebrate)el.dataset.mood=value;};
  const reset=()=>{eyeballs.forEach(eye=>{eye.style.setProperty('--ex','0px');eye.style.setProperty('--ey','0px');});mood('sad');};
  const point=(e:PointerEvent)=>{
   mood(facial(e.target));
   if(mq.matches)return;
   eyeballs.forEach(eye=>{const box=eye.getBoundingClientRect(),dx=e.clientX-box.left-box.width/2,dy=e.clientY-box.top-box.height/2;const scale=Math.min(.32,box.width*.23/Math.max(1,Math.hypot(dx,dy)));eye.style.setProperty('--ex',dx*scale+'px');eye.style.setProperty('--ey',dy*scale+'px');});
  };
  const focus=(e:FocusEvent)=>mood(facial(e.target));
  const click=(e:Event)=>{
   if(!control(e.target))return;
   clearTimeout(celebrate);el.dataset.mood='delighted';
   celebrate=window.setTimeout(()=>{celebrate=0;const active=shell?.querySelector('.contact-links a:hover,.contact-links button:hover,.contact-form summary:hover,.contact-form button:hover');mood(active?'happy':'sad');},650);
  };
  window.addEventListener('pointermove',point,{passive:true});window.addEventListener('pointerdown',point,{passive:true});document.addEventListener('pointerleave',reset);mq.addEventListener('change',reset);
  shell?.addEventListener('focusin',focus as EventListener);shell?.addEventListener('click',click,true);
  return()=>{clearTimeout(celebrate);window.removeEventListener('pointermove',point);window.removeEventListener('pointerdown',point);document.removeEventListener('pointerleave',reset);mq.removeEventListener('change',reset);shell?.removeEventListener('focusin',focus as EventListener);shell?.removeEventListener('click',click,true);};
 },[]);
 return <div ref={group} className="contact-mascot" data-mood="sad" aria-hidden="true"><div className="eyes">{[0,1].map(i=><div className="eye" key={i}><i className="eyebrow3d"/><div className="eye-orb"><div className="eye-pupil"><b/></div></div></div>)}</div><span className="mascot-smile"/></div>
}
function ContactIcon({kind}:{kind:'mail'|'github'|'linkedin'|'resume'}){
 return <span aria-hidden="true" className={'dock-icon dock-'+kind}><svg viewBox="0 0 24 24" focusable="false">
  {kind==='mail'&&<><rect x="2.6" y="5.6" width="18.8" height="12.8" rx="2.1" fill="none" stroke="currentColor" strokeWidth="1.55"/><path d="m3.3 7 8.7 6.4L20.7 7m-17 10 5-4m11.6 4-5-4" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/></>}
  {kind==='github'&&<path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.5-1.3-1.24-1.64-1.24-1.64-1.03-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.4-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.58 0-1.23.44-2.24 1.15-3.02-.12-.29-.5-1.44.1-2.99 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.64 0c2.14-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.99.72.78 1.15 1.79 1.15 3.02 0 4.34-2.64 5.29-5.15 5.57.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>}
  {kind==='linkedin'&&<path fill="currentColor" d="M5.35 3.6a2.04 2.04 0 1 0 0 4.08 2.04 2.04 0 0 0 0-4.08zM3.6 9.1h3.5v11.3H3.6zM9.4 9.1h3.36v1.55h.05a3.68 3.68 0 0 1 3.31-1.82c3.54 0 4.2 2.33 4.2 5.37v6.2h-3.5v-5.5c0-1.31-.02-3-1.82-3-1.82 0-2.1 1.43-2.1 2.9v5.6H9.4z"/>}
  {kind==='resume'&&<><path d="M6 2.7h8.3l4.1 4.2v13a1.35 1.35 0 0 1-1.35 1.35H6a1.35 1.35 0 0 1-1.35-1.35V4.05A1.35 1.35 0 0 1 6 2.7Z" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round"/><path d="M14.2 2.8v4.5h4.1M8 12.3h7M8 16.5h7" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"/></>}
 </svg></span>;
}
function ContactDock({openResume}:{openResume:(e:HTMLElement)=>void}){
 const links=[{kind:'mail',name:'Email me',href:'mailto:'+profile.email},{kind:'github',name:'GitHub',href:profile.github},{kind:'linkedin',name:'LinkedIn',href:profile.linkedin},{kind:'resume',name:'Resume',href:profile.resume}] as const;
 return <div className="contact-links contact-dock">{links.map(link=>link.kind==='resume'?<button key={link.kind} type="button" onClick={e=>openResume(e.currentTarget)}><ContactIcon kind={link.kind}/><span>{link.name}</span></button>:<a key={link.kind} href={link.href} {...(link.kind==='mail'?{}:{target:'_blank',rel:'noopener'})}><ContactIcon kind={link.kind}/><span>{link.name}</span></a>)}</div>
}

const sceneVariants={
 enter:(d:number)=>({opacity:0,x:d*13,y:4}),
 center:{opacity:1,x:0,y:0},
 exit:(d:number)=>({opacity:0,x:d*-9,y:0})
};
function ChapterFrame({children,direction,chapter,reduce}:{children:React.ReactNode;direction:number;chapter:number;reduce:boolean}){
 const present=useIsPresent();
 return <motion.section aria-label={chapter===-1?'Project index':chapters[chapter]} className={'chapter-layer '+(chapter===-1?'chapter-index':'chapter-'+chapter)} inert={!present} aria-hidden={!present||undefined} data-exiting={!present}
 variants={sceneVariants} custom={direction} initial={reduce?false:'enter'} animate="center" exit="exit" transition={reduce?{duration:0}:{duration:.4,ease:[.24,.68,.23,1]}}>
 {children}</motion.section>
}
const order=[0,2,7,8,3,4,5,1,6];
const starts=[0,.077,.163,.25,.343,.585,.739,.837,.931];
const pct=[0,.115,.197,.29,.355,.602,.786,.882,1];
const projectStart=.602,projectReveal=PROJECT_MOTION_END+.004;

const names=['Dinesh Birlangi','From idea to interface.','Engineered by philosophy, not just books.','Building in practice.','Personal projects.','Tools I play with.','Connect with me.','Services I provide.','How I get there.'];
export default function Home(){
 const journey=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),modal=useRef<HTMLDialogElement>(null),resumeModal=useRef<HTMLDialogElement>(null),atRef=useRef(0),navigationFrame=useRef(0),navTarget=useRef<number|null>(null);
 const [view,setView]=useState<{chapter:number;direction:number;warp?:boolean}>({chapter:0,direction:1}),[selection,setSelection]=useState(0),[index,setIndex]=useState(false),[opened,setOpened]=useState<number|null>(null),[warpLive,setWarpLive]=useState(false);
 const reduce=!!useReducedMotion();
 const [phase,setPhase]=useState<'opening'|'inside'|'closing'>('opening'),[introReady,setIntroReady]=useState(false),[award,setAward]=useState(false);
 const phaseRef=useRef<'opening'|'inside'|'closing'>('opening'),focusAfter=useRef<string|null>(null),completedAt=useRef(0),lastWheel=useRef(0),replay=useRef<(()=>void)|null>(null),loopFrame=useRef(0);
 const focusOrigin=useRef<HTMLElement|null>(null);
 const {chapter,direction,warp}=view; const position=order.indexOf(chapter);
 const flight=useFlightSound(),cue=useRef(flight.cue),lastScene=useRef('opening:0');
 useEffect(()=>{cue.current=flight.cue;});
 useEffect(()=>{
  const scene=phase+':'+chapter;if(lastScene.current===scene)return;
  const oldPhase=lastScene.current.split(':')[0];lastScene.current=scene;
  if(warp&&phase==='inside'&&!reduce){cue.current(WARP_DURATION/1000);return;}
  if(phase!==oldPhase||phase==='inside')cue.current(phase!==oldPhase ? .96 : .49,true);
 },[phase,chapter,warp,reduce]);
 function cancelNavigation(){
  cancelAnimationFrame(navigationFrame.current);navigationFrame.current=0;navTarget.current=null;
 }
 function seekNative(targetFraction:number,targetChapter:number,cinema:boolean|'folder'=false){
  if(!journey.current)return;
  cancelNavigation();
  const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const target=Math.round(targetFraction*max);
  setIndex(false);
  const from=scrollY,delta=target-from;
  if(reduce||Math.abs(delta)<3){scrollTo({top:target,behavior:'instant'});return;}
  navTarget.current=targetChapter;
  const begin=performance.now(),duration=cinema==='folder'?1900:cinema?950:Math.min(530,260+Math.abs(delta)*.13);
  const step=(now:number)=>{
   const p=Math.min(1,(now-begin)/duration);
   const eased=cinema?smooth(0,1,p):1-Math.pow(1-p,3);
   scrollTo({top:Math.round(from+delta*eased),behavior:'instant'});
   if(p<1){navigationFrame.current=requestAnimationFrame(step);return;}
   cancelNavigation();
  };
  navigationFrame.current=requestAnimationFrame(step);
 }
 function absolute(i:number,reveal=false,positionOverride?:number){
  const target=positionOverride??(i===4?(reveal?projectReveal:projectStart):pct[order.indexOf(i)]);
  seekNative(i===0?OPEN+.003:i===6?CLOSE-.003:screenProgress(target),i,i===4&&reveal?'folder':false);
 }
 function enterContact(){
  focusAfter.current='.chapter-6 h2';
  absolute(6);
 }
 function restartLoop(){
  if(loopFrame.current)return;
  cancelNavigation();completedAt.current=0;setAward(false);
  setIntroReady(false);
  scrollTo({top:0,behavior:'instant'});
  focusAfter.current='.chapter-0 .main-button';
  loopFrame.current=requestAnimationFrame(()=>{loopFrame.current=0;seekNative(OPEN+.006,0,true);});
 }
 useEffect(()=>{replay.current=restartLoop;});
 function bookAction(){
  if(phase==='closing')restartLoop();
  else{focusAfter.current='.chapter-0 .main-button';seekNative(OPEN+.006,0,true);}
 }
 function closeBook(){
  focusAfter.current='[data-book-action]';
  seekNative(1,6,true);
 }
 useEffect(()=>{
  let af=0,visual:number|null=null,last=0;
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const update=(now:number)=>{
   af=0;const j=journey.current;if(!j)return;
   const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
   const raw=clamp(scrollY/max),p=chapterProgress(raw);
   const elapsed=last?now-last:16;const dt=elapsed>84?16:Math.min(24,elapsed);last=now;
   if(visual===null||mq.matches||Math.abs(raw-visual)>.17||(raw>OPEN+.018&&raw<CLOSE-.018&&visual>OPEN+.018&&visual<CLOSE-.018))visual=raw;
   else{
    const difference=raw-visual;
    visual=Math.abs(difference)<.00038?raw:visual+difference*(1-Math.exp(-dt/102));
   }
   const edge=visual;
   const mode=edge<OPEN?'opening':edge>CLOSE?'closing':'inside';
   if(edge!==raw)sync();
   const oldPhase=phaseRef.current;
   if(mode!==oldPhase){phaseRef.current=mode;setPhase(mode);}
   if(edge>=.996&&!completedAt.current){completedAt.current=performance.now();setAward(true);}
   if(mode!=='closing'&&completedAt.current){completedAt.current=0;setAward(false);}
   setIntroReady(edge>=OPEN*.997);
   const host=stage.current;
   if(host){
    const reduceMotion=mq.matches;
    const a=mode==='opening'?edge/OPEN:mode==='closing'?1-(edge-CLOSE)/(1-CLOSE):1;
    const front=smooth(.025,.56,a),lid=smooth(.26,.68,a);
    const blend=reduceMotion?(mode==='inside'?1:0):smooth(.962,1,a);
    host.style.setProperty('--progress',String(raw));
    host.style.setProperty('--ui-alpha',String(blend));
    host.style.setProperty('--book-alpha',String(1-blend));
    host.style.setProperty('--book-x',(50+front*24)+'deg');
    host.style.setProperty('--book-z',(-3.5+front*3.5)+'deg');
    host.style.setProperty('--book-lid',(reduceMotion?0:lid*106)+'deg');
    host.style.setProperty('--book-controls',String(1-smooth(.47,.76,a)));
    host.style.setProperty('--book-screen',String(smooth(.58,.77,a)));
    host.style.setProperty('--hardware',String(1-smooth(.82,.96,a)));
    host.style.setProperty('--book-lift',(front*-8)+'%');
    if(!reduceMotion&&mode!=='inside')frameCamera(host,a);
   }
   let next=0;for(let i=1;i<pct.length;i++)if(p>=starts[i])next=i;
   if(navTarget.current!==null&&order[next]!==navTarget.current)return;
   if(next!==atRef.current){
    const previous=order[atRef.current],incoming=order[next],d=next>atRef.current?1:-1;
    const warp=previous===1&&incoming===6&&mode==='inside'&&!mq.matches;
    atRef.current=next;setWarpLive(warp);setView({chapter:incoming,direction:d,warp});
   }
  };
  const sync=()=>{if(!af)af=requestAnimationFrame(update);};
  const interrupt=()=>{if(navigationFrame.current){cancelNavigation();sync();}};
  const navKeys=(e:KeyboardEvent)=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key))interrupt();};
  sync();addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);
  const bottom=()=>scrollY>=document.documentElement.scrollHeight-innerHeight-3;
  const armed=()=>!!completedAt.current&&performance.now()-completedAt.current>950&&bottom()&&!document.querySelector('dialog[open]');
  const wheel=(e:WheelEvent)=>{interrupt();const now=performance.now(),fresh=now-lastWheel.current>285;lastWheel.current=now;if(e.deltaY>0&&fresh&&armed()){e.preventDefault();replay.current?.();}};
  let gesture:number|null=null;
  const touchStart=(e:TouchEvent)=>{interrupt();gesture=armed()&&e.touches.length===1?e.touches[0].clientY:null;};
  const touchEnd=(e:TouchEvent)=>{if(gesture!==null&&gesture-(e.changedTouches[0]?.clientY??gesture)>26&&armed())replay.current?.();gesture=null;};
  const loopKey=(e:KeyboardEvent)=>{navKeys(e);if(e.repeat||!['ArrowDown','PageDown',' '].includes(e.key)||!armed()||(e.target instanceof Element&&e.target.closest('a,button,input,textarea,select,summary')))return;e.preventDefault();replay.current?.();};
  addEventListener('wheel',wheel,{passive:false});addEventListener('touchstart',touchStart,{passive:true});addEventListener('touchend',touchEnd,{passive:true});addEventListener('keydown',loopKey);
  const v=window.visualViewport;v?.addEventListener('resize',sync);
  return()=>{cancelAnimationFrame(af);removeEventListener('scroll',sync);removeEventListener('resize',sync);v?.removeEventListener('resize',sync);removeEventListener('wheel',wheel);removeEventListener('touchstart',touchStart);removeEventListener('touchend',touchEnd);removeEventListener('keydown',loopKey);cancelAnimationFrame(loopFrame.current);cancelNavigation();};
 },[]);
 useEffect(()=>{
  const selector=focusAfter.current;if(!selector)return;
  const expected=selector==='[data-book-action]'?phase!=='inside':phase==='inside'&&chapter===(selector==='.chapter-6 h2'?6:0);
  if(!expected)return;
  const id=window.setTimeout(()=>{stage.current?.querySelector<HTMLElement>(selector)?.focus({preventScroll:true});focusAfter.current=null;},selector==='.chapter-6 h2'&&warp&&!reduce?WARP_DURATION+35:120);
  return()=>clearTimeout(id);
 },[phase,chapter,warp,reduce]);
 function openProject(i:number,e:HTMLElement){focusOrigin.current=e;setSelection(i);setOpened(i);modal.current?.showModal();}
 function openResume(e:HTMLElement){focusOrigin.current=e;resumeModal.current?.showModal();}
 function restoreFocus(){focusOrigin.current?.focus({preventScroll:true});}
 function compose(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const f=new FormData(e.currentTarget);
  const subject=encodeURIComponent(String(f.get('subject')||'Portfolio enquiry'));
  const body=encodeURIComponent(String(f.get('message')||''));
  location.href='mailto:'+profile.email+'?subject='+subject+'&body='+body;
 }
 const active=opened===null?null:projects[opened];
 return <main ref={journey} className="journey rev">
 <a className="skip" href="#portfolio-menu" onClick={e=>{e.preventDefault();absolute(4)}}>Skip to projects</a>
 <div ref={stage} className="stage" data-chapter={chapter} data-index={index?'yes':'no'} data-phase={phase} data-intro-ready={introReady}>
  <Dimension/><div className="atmosphere" aria-hidden="true"/>
  <Bookends phase={phase} run={bookAction} sound={flight.on} toggle={flight.toggle} award={award}/>
  <div className="site-interface" inert={phase!=='inside'} aria-hidden={phase!=='inside'||undefined}>
  <header className="topbar" id="portfolio-menu">
   <nav aria-label="Portfolio"><button className="icon brand" type="button" aria-label="Home" onClick={()=>absolute(0)}><img src="mark.svg" width="17" height="17" alt=""/></button><button aria-current={!index&&chapter===4?'page':undefined} onClick={()=>absolute(4)}>Work</button><button aria-current={!index&&chapter===1?'page':undefined} onClick={()=>absolute(1)}>About</button></nav>
   <b className="wordmark">DINESH BIRLANGI</b>
   <div className="top-actions"><button onClick={()=>absolute(6)} aria-current={!index&&chapter===6?'page':undefined}>Contact</button><button className="icon sound" aria-label="Space sound" aria-pressed={flight.on} onClick={flight.toggle}>{flight.on?'◀))':'◀×'}</button></div>
  </header>

  <div className="window-deck">
   <div className={'mac-shell shared-shell '+(index?'shared-index':'active-'+chapter)}>
    {!index&&chapter===6&&<Eyes/>}
    <div className="mac-lid">
      <div className="window-chrome">
       <span className="dots" aria-hidden="true"><i/><i/><i/></span>
       <span className="active-tab"><img src="mark.svg" width="13" height="13" alt=""/>{index?'Project index':chapters[chapter]}</span>
       {index?<button className="window-dismiss" onClick={()=>setIndex(false)} aria-label="Close project index">×</button>:<span className="chapter-number">{String(position+1).padStart(2,'0')} / {String(order.length).padStart(2,'0')}</span>}
      </div>
      <div className="chapter-bay" data-warp-transition={warpLive&&phase==='inside'&&!index&&!reduce}>
       <AnimatePresence initial={false} mode="sync" custom={direction}>
        {index?<ChapterFrame key="index" chapter={-1} direction={direction} reduce={reduce}>
         <div className="window-body index-body"><p className="kicker">THE ARCHIVE</p><h2>Project index.</h2><div className="index-grid">{projects.map((p,i)=><button key={p.name} onClick={e=>openProject(i,e.currentTarget)}><span>{String(i+1).padStart(2,'0')}</span><strong>{p.name}</strong><small>{p.kind}</small></button>)}</div></div>
        </ChapterFrame>:<ChapterFrame key={chapter} chapter={chapter} direction={direction} reduce={reduce}>
     <div className={'window-body chapter-body chapter-body-'+chapter}>
      {chapter===0&&<PortraitMorph base={profile.portrait} subject={profile.portraitColor}/>}
      {chapter===3?<Workfolio seek={i=>absolute(3,false,fileProgress(i))} next={()=>absolute(4)}/>:chapter===4?
        <ProjectExhibit current={selection} select={setSelection} open={openProject} reveal={()=>absolute(4,true)} index={()=>setIndex(true)}/>:<>
      <div className="chapter-copy" key={chapter===0&&introReady?'intro-typing':'copy'}>
       <p className={chapter===1||chapter===2||chapter===7||chapter===8?'kicker script-kicker':'kicker'}>{chapter===0?'WELCOME TO MY PORTFOLIO':chapters[chapter].toUpperCase()}</p>
       {chapter===0?<><h1><Typed text={names[0]}/></h1><p className="role"><Typed text={profile.role}/></p><button className="main-button" onClick={()=>absolute(order[1])}>Enter experience</button></>:chapter===2?<KineticHeading text={names[2]} start={screenProgress(starts[1])} end={screenProgress(pct[1])}/>:<h2 tabIndex={chapter===6?-1:undefined}><Typed text={names[chapter]}/></h2>}
       {chapter===1&&<><p className="body-copy about-bio">{profile.bio}</p><p className="about-foundations">{profile.foundations}</p><button className="warp-action" type="button" onClick={enterContact}>Warp to contact <span aria-hidden="true">↗</span></button></>}
       {chapter===2&&<div className="edu-summary"><span className="script-note">Class of 2026 🎓</span><p>Dadi Institute of Engineering and Technology</p><small>Computer Science · Data Science / 2022–2026</small></div>}
       {chapter===7&&<p className="body-copy">Web interfaces, AI, APIs, and video editing. Choose a service to see what it covers.</p>}
       {chapter===8&&<p className="body-copy">From research and prototyping through editing, review, and final delivery.</p>}

       {chapter===6&&<><p className="body-copy"><Typed text="Have an idea? Let’s talk about what we can build."/></p><ContactDock openResume={openResume}/><details className="contact-form"><summary>Write a message</summary><form onSubmit={compose}><label>Subject<input name="subject" maxLength={100}/></label><label>Message<textarea name="message" rows={2} maxLength={1800} required/></label><button type="submit">Open email draft</button></form></details><button type="button" className="close-book" onClick={closeBook}>Close MacBook <span aria-hidden="true">↓</span></button></>}
      </div>
      {chapter===1&&<div className="about-portrait-frame"><PortraitMorph subject={profile.aboutCutout} cutout revealColor/></div>}
      {(chapter===7||chapter===8)&&<ComputerLab mode={chapter===7?'build':'process'}/>}
      {chapter===2&&<DegreeCard/>}
      {chapter===5&&<ToolsPlayground/>}
      </>}

     </div>
        </ChapterFrame>}
       </AnimatePresence>
       {warpLive&&phase==='inside'&&!index&&!reduce&&<WarpTunnel onFinish={()=>setWarpLive(false)}/>}
      </div>
    </div>
    <span className="hinge" aria-hidden="true"/>
   </div>
  </div>
  <footer className="bottombar">
   <span className="nav-caption">{chapter===6?'DESIGNED & DEVELOPED BY DINESH':'SCROLL TO EXPLORE'}</span>
   <select className="mobile-chapters" aria-label="Jump to chapter" value={chapter} onChange={e=>absolute(Number(e.currentTarget.value))}>{order.map((i,j)=><option key={i} value={i}>{String(j+1).padStart(2,'0')} · {i===8?'Process':chapters[i]}</option>)}</select>
   <div className="steps" aria-label="Journey chapters">{order.map(i=><button key={i} title={chapters[i]} aria-label={chapters[i]} aria-current={!index&&chapter===i?'step':undefined} onClick={()=>absolute(i)}/>)}</div>
   <div className="view-switch">{chapter>0&&!index&&<button aria-label="Previous chapter" onClick={()=>absolute(order[position-1])}>‹</button>}{position<order.length-1&&!index&&<button aria-label="Next chapter" onClick={()=>absolute(order[position+1])}>›</button>}<button aria-pressed={index} onClick={()=>setIndex(!index)}>{index?'Overview':'Index'}</button></div>
  </footer>
  </div>
 </div>
 <dialog ref={modal} onClose={restoreFocus} className="project-dialog" onClick={e=>{if(e.target===e.currentTarget)modal.current?.close();}} aria-label={active?.name??'Project details'}>{active&&<div className="project-detail">
   <div className="detail-top"><span className="dots"><i/><i/><i/></span><span>{active.kind}</span><button autoFocus onClick={()=>modal.current?.close()} aria-label="Close project">×</button></div>
   <ProjectArt p={active}/>
   <div className="detail-copy"><p className="kicker">PROJECT {String((opened??0)+1).padStart(2,'0')}</p><h2>{active.name}</h2><p>{active.desc}</p>{active.highlights&&<div className="project-highlights" aria-label="Project highlights">{active.highlights.map(item=><p key={item}>{item}</p>)}</div>}<ul>{active.stack.map(t=><li key={t}>{t}</li>)}</ul><div className="detail-controls">
    <button aria-label="Previous detail" onClick={()=>{const i=((opened??0)+projects.length-1)%projects.length;setOpened(i);setSelection(i)}}>Previous</button>
    {active.demo&&<a href={active.demo} target="_blank" rel="noopener">Live demo</a>}{active.repo&&<a href={active.repo} target="_blank" rel="noopener">GitHub</a>}
    <button aria-label="Next detail" onClick={()=>{const i=((opened??0)+1)%projects.length;setOpened(i);setSelection(i)}}>Next</button>
   </div></div>
  </div>}</dialog>
 <dialog ref={resumeModal} onClose={restoreFocus} className="project-dialog resume-dialog" onClick={e=>{if(e.target===e.currentTarget)resumeModal.current?.close();}} aria-label="Résumé preview"><ResumeReveal close={()=>resumeModal.current?.close()}/></dialog>
 </main>
}
