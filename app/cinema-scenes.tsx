'use client';
/* eslint-disable @next/next/no-img-element */
import {useEffect,useState,type CSSProperties} from 'react';

export function DegreeCard(){
 return <figure className="degree-card">
   <div className="degree-image">
    <img className="degree-base" src="images/graduation-hd.webp" width="1542" height="2048" alt="Dinesh Birlangi holding his graduation folder in front of Dadi Institute of Engineering and Technology" />
    <img className="degree-subject" src="images/graduation-color.webp" width="1542" height="2048" alt="" aria-hidden="true"/>
   </div>
   <figcaption><small className="script-note">My graduation day</small><strong>B.Tech.</strong><span>Computer Science · Data Science</span></figcaption>
 </figure>;
}

const services=[['Web applications','Responsive interfaces, dashboards, and product workflows.'],['AI integrations','Website generation, language models, and speech workflows.'],['Data & APIs','API integrations, data pipelines, and usage dashboards.'],['Video editing','Short-form videos and product demos. I shape the story with cuts, pacing, captions, sound, and color, then export for the intended platform.']];
const process=[['01 · Research','Read the brief and identify the audience, goals, and constraints.'],['02 · Prototype','Build a rough product flow or assemble a first cut. Get feedback before polishing.'],['03 · Review','Test the product or watch down the rough cut. Review the details and collect feedback.'],['04 · Edit & finish','Select footage, refine the pacing, sync sound, grade color, add captions, and export the final cut.']];
const scenes=['Selects','Rough cut','Color & captions','Final export'];
function EditingTimeline(){
 const [time,setTime]=useState(0),[play,setPlay]=useState(false);
 useEffect(()=>{
  if(!play)return;
  const start=performance.now(),base=time;
  let frame=0;
  const tick=(now:number)=>{
   const next=Math.min(24,base+(now-start)/1000);
   setTime(next);
   if(next<24)frame=requestAnimationFrame(tick);else setPlay(false);
  };
  frame=requestAnimationFrame(tick);
  return()=>cancelAnimationFrame(frame);
  // The starting playhead is captured once, then the RAF advances it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
 },[play]);
 const section=Math.min(3,Math.floor(time/6));
 return <div className="edit-timeline" data-scene={section}>
  <div className="edit-monitor"><div className="edit-vignette"/><span>VIEWER / 0{section+1}</span><b>{scenes[section]}</b></div>
  <div className="edit-tracks" style={{'--edit-pos':time/24*100+'%'} as CSSProperties} aria-hidden="true"><div><i/><i/><i/><i/></div><div className="edit-audio"><i/><i/><i/><i/></div><b/></div>
  <div className="edit-controls">
   <button type="button" aria-label={play?'Pause editing timeline':'Play editing timeline'} onClick={()=>{if(time>=24)setTime(0);setPlay(!play);}}>{play?'Pause':'Play'}</button>
   <input type="range" min={0} max={24} step=".1" value={time} aria-label="Scrub editing timeline" onChange={e=>{setPlay(false);setTime(Number(e.target.value));}}/>
   <span>{String(Math.floor(time)).padStart(2,'0')}s</span>
  </div>
 </div>;
}
export function ComputerLab({mode}:{mode:'build'|'process'}){
 const [active,setActive]=useState(0);
 const options=mode==='build'?services:process;
 return <div className="computer-lab" data-mode={mode} data-step={active}>
  <div className="lab-top"><span>{active===3?'VIDEO EDITING / TIMELINE':mode==='build'?'EXPLODED VIEW / COMPONENTS':'PROCESS LAB / PARTS TO PRODUCT'}</span><small>0{active+1} / 0{options.length}</small></div>
  {active===3?<EditingTimeline/>:<div className="lab-scene" aria-hidden="true">
   {mode==='process'&&<div className="lab-notes"><span>BRIEF</span><span>PARTS</span><span>BUILD</span></div>}
   <div className="lab-machine">
    <div className="lab-part lab-case"><i/></div>
    <div className="lab-part lab-board"><i/><b/><b/><b/></div>
    <div className="lab-part lab-keys">{Array.from({length:28},(_,i)=><i key={i}/>)}</div>
    <div className="lab-part lab-screen"><i><b/><b/><b/></i></div>
   </div>
  </div>}
  <div className="lab-controls" aria-label={mode==='build'?'Service options':'Process steps'}>{options.map(([name],i)=><button key={name} type="button" data-featured={i===3||undefined} aria-pressed={i===active} onClick={()=>setActive(i)}>{name}</button>)}</div>
  <p className="lab-description" aria-live="polite">{options[active][1]}</p>
 </div>;
}
