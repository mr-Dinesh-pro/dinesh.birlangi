'use client';

import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {experience} from './content';
import {chapterProgress} from './journey';

const first=.355,last=.562;
const count=experience.length;
const number=(i:number)=>String(i+1).padStart(2,'0');
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
export const fileProgress=(i:number)=>first+clamp(i,0,count-1)/(count-1)*(last-first);

const details=[
 ['Preprocessed data before training models.','Used visualization to explore patterns and compare results.'],
 ['Completed six weeks of applied technical training.'],
 ['Focused on intelligent automation workflows in a virtual internship.'],
 ['Focused on data-science workflows through the Altair virtual internship.'],
 ['Completed applied training in Python full-stack development.'],
 ['Worked on generative AI model development and deployment.','Used Google Colab for experiments and machine learning workflows.'],
 ['Interned with an AI startup focused on agriculture.'],
 ['Built website generation and customization workflows.','Integrated APIs and worked on usage tracking and credits.','Built bilingual Next.js interfaces for English and right-to-left Arabic.'],
] as const;
function FileArt({variant}:{variant:number}){
 const paths=[
  'M5 82 29 63 48 71 75 37 91 48 128 19 163 28 195 7 M5 91h190M5 70h190M5 49h190M5 28h190M5 9h190',
  'M6 91V73h22v18m10 0V62h22v29m10 0V50h22v41m10 0V40h22v51m10 0V27h22v64m10 0V11h22v80M7 92h187',
  'M19 25h51v44H19zM123 25h53v44h-53zM70 46h53m-26 0v40m0-40V9m-12 77h24M32 40h25m-25 11h16m89-11h25m-25 11h16',
  'M26 72 56 15 92 83 132 10l44 65M26 72l66 11 84-8M56 15l76-5 44 65m-84 8L132 10M26 72l150 3',
  'M17 16h166v69H17zM17 31h166m-21 0v54m-82-47-24 20 24 20m42-40 24 20-24 20m-16-44-11 48',
  'M5 51c13-62 23 64 37 0s24 50 38 0 25-49 38 0 26-68 39 0 25-49 37 0M6 68h188M6 32h188',
  'M98 90C85 53 43 28 23 17c-12 55 21 73 70 65m7 8c19-43 49-61 79-76 7 51-17 65-74 70m-5 5 1-71m-56 28 35 32m70-33-31 28',
  'M174 30 104 4 29 30l75 28 70-28Zm0 18-70 28-75-28m145 19-70 28-75-28M104 58v37m0-91v31',
 ];
 return <svg viewBox="0 0 200 100" fill="none" aria-hidden="true"><path d={paths[variant]} stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Workfolio({seek,next}:{seek:(i:number)=>void;next:()=>void}){
 const ribbon=useRef<HTMLDivElement>(null), dialog=useRef<HTMLDialogElement>(null), opener=useRef<HTMLButtonElement|null>(null);
 const [active,choose]=useState(0),[opened,show]=useState<number|null>(null);
 const file=opened===null?null:experience[opened];
 const open=(i:number,button:HTMLButtonElement)=>{opener.current=button;show(i);dialog.current?.showModal();};
 useEffect(()=>{
  const rail=ribbon.current;if(!rail)return;
  const cards=[...rail.querySelectorAll<HTMLElement>('[data-file]')];
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0,previous=-1;
  const sync=()=>{
   raf=0;
   const p=chapterProgress(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));
   const position=clamp((p-first)/(last-first),0,1)*(count-1);
   const index=Math.round(position);
   if(index!==previous){previous=index;choose(index);}
   rail.dataset.fileIndex=String(index);
   rail.style.setProperty('--filing',String(position/(count-1)));
   for(let i=0;i<cards.length;i++){
    const d=i-(motion.matches?index:position), gap=Math.abs(d);
    const style=cards[i].style;
    style.setProperty('--slot',String(clamp(d,-2.4,2.4)));
    style.setProperty('--gap',String(Math.min(gap,2.5)));
    style.setProperty('--yaw',`${clamp(d*-59,-76,76)}deg`);
    style.setProperty('--lean',`${clamp(d*11,-17,17)}deg`);
    style.setProperty('--veil',String(clamp(1-(gap-.34)*.51,0,1)));
    style.zIndex=String(100-Math.round(gap*10));
    cards[i].dataset.show=String(gap<1.83&&(!motion.matches||i===index));
   }
  };
  const queue=()=>{if(!raf)raf=requestAnimationFrame(sync);};
  sync();
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);motion.addEventListener('change',queue);
  return()=>{cancelAnimationFrame(raf);removeEventListener('scroll',queue);removeEventListener('resize',queue);motion.removeEventListener('change',queue);};
 },[]);
 return <div className="workfolio">
  <div className="folio-title">
   <div><p className="kicker">EXPERIENCE / CAREER FILES</p><h2>Workfolio.</h2></div>
   <p className="folio-instruction">Scroll to turn the files <span aria-hidden="true">↓</span></p>
  </div>
  <div ref={ribbon} className="file-ribbon" aria-label="Experience files">
   <span className="folio-watermark" aria-hidden="true">WORK<br/>IN MOTION</span>
   {experience.map((file,i)=><article key={file.org} aria-hidden={i!==active||undefined} className="folio-file" data-file={i} data-current={i===active} data-show={i<=1} style={{'--ink':file.ink,'--paper':file.paper,'--slot':i,'--gap':i,'--yaw':i===0?'0deg':'-54deg','--lean':i===0?'0deg':'11deg','--veil':i===0?1:.66} as CSSProperties}>
    <div className="folio-artwork">
      <header><span>FIELD NOTES / {number(i)}</span><span>{file.kind}</span></header><FileArt variant={i}/><span className="folio-art-index" aria-hidden="true">{number(i)}</span>
    </div>
    <div className="folio-copy">
      {file.period&&<p className={'folio-period'+(file.period==='Present'?' is-present':'')}>{file.period}</p>}
      <h3>{file.org}</h3><p className="folio-role">{file.role}</p><p className="folio-summary">{file.summary}</p>
      <ul>{file.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
    </div>
    {i===active&&<button type="button" className="folio-file-hit" aria-label={'View experience details: '+file.org} onClick={e=>open(i,e.currentTarget)}><span>View details ↗</span></button>}
   </article>)}
  </div>
  <div className="folio-nav">
   <button className="folio-arrow" type="button" aria-label="Previous experience file" aria-disabled={!active} onClick={()=>{if(active)seek(active-1);}}>‹</button>
   <div className="folio-pick"><select aria-label="Choose an experience file" value={active} onChange={e=>seek(Number(e.currentTarget.value))}>{experience.map((file,i)=><option value={i} key={file.org}>{number(i)} · {file.org}</option>)}</select><div className="folio-meter" aria-hidden="true"><i style={{width:`${(active+1)/count*100}%`}}/></div></div>
   <button className="folio-arrow" type="button" aria-label="Next experience file" aria-disabled={active===count-1} onClick={()=>{if(active<count-1)seek(active+1);}}>›</button>
   <button type="button" className="folio-projects" onClick={next}>Projects <span aria-hidden="true">↗</span></button>
  </div>
  <dialog className="project-dialog folio-dialog" ref={dialog} aria-label={file?'Experience details: '+file.org:'Experience details'} onClose={()=>opener.current?.focus({preventScroll:true})} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
   {file&&opened!==null&&<div className="project-detail folio-detail" style={{'--ink':file.ink} as CSSProperties}>
    <header className="detail-top"><span className="dots" aria-hidden="true"><i/><i/><i/></span><span>CAREER FILE / {number(opened)}</span><button type="button" autoFocus aria-label="Close experience details" onClick={()=>dialog.current?.close()}>×</button></header>
    <div className="folio-detail-art"><FileArt variant={opened}/></div>
    <div className="detail-copy"><p className="kicker">{file.kind}{file.period?' · '+file.period:''}</p><h2>{file.org}</h2><p className="folio-dialog-role">{file.role}</p><p>{file.summary}</p><div className="folio-expanded"><h3>Focus areas</h3>{details[opened].map(line=><p key={line}>{line}</p>)}</div><ul>{file.tags.map(tag=><li key={tag}>{tag}</li>)}</ul></div>
   </div>}
  </dialog>
 </div>;
}
