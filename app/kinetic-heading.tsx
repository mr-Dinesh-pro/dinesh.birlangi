'use client';

import {useLayoutEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const typefaces=['strong','handwritten','lobster','serif','script','mono'];
const rows=[[0,1],[2,3],[4,5]];
// Seeded so reversing the scroll or resizing never reshuffles the letters.
function scatter(index:number,salt:number){
 const value=Math.sin((index+1)*127.1+salt*311.7)*43758.5453;
 return (value-Math.floor(value))*2-1;
}

export default function KineticHeading({text,start,end}:{text:string;start:number;end:number}){
 const root=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false);
 useLayoutEffect(()=>{
  const el=root.current;
  if(!el)return;
  gsap.registerPlugin(ScrollTrigger);
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const moving=el.querySelector('.quote-moving');
   const assembled=el.querySelector('.quote-assembled');
   const glyphs=Array.from(el.querySelectorAll<HTMLElement>('.quote-glyph'));
   if(!moving||!assembled||!glyphs.length)return;
   const fontSize=()=>parseFloat(getComputedStyle(el.querySelector('h2')!).fontSize);
   const travel=gsap.timeline();
   travel.set(moving,{opacity:1},0).set(assembled,{opacity:0},0);
   glyphs.forEach((glyph,i)=>{
    const row=Number(glyph.dataset.row);
    travel.fromTo(glyph,{
     x:()=>fontSize()*(.96*scatter(i,1)+.16),
     y:()=>fontSize()*(.77*scatter(i,2)+(1-row)*.26),
     rotation:scatter(i,3)*48,
     opacity:.46+(scatter(i,4)+1)*.24,
    },{x:0,y:0,rotation:0,opacity:1,duration:.72,ease:'power2.out'},(scatter(i,5)+1)*.086);
   });
   // Hand back to intact words at rest so cursive joins and kerning stay crisp.
   travel.to(moving,{opacity:0,duration:.09,ease:'none'},.91)
         .to(assembled,{opacity:1,duration:.09,ease:'none'},.91);
   const trigger=ScrollTrigger.create({
    trigger:el.closest('.journey')??el,
    start:()=>start*ScrollTrigger.maxScroll(window),
    end:()=>end*ScrollTrigger.maxScroll(window),
    animation:travel,
    scrub:.35,
    invalidateOnRefresh:true,
   });
   trigger.update();
   travel.progress(trigger.progress);
  },el);
  return()=>media.revert();
 },[start,end]);

 const words=text.split(' ');
 const render=(split:boolean)=>rows.map((row,rowIndex)=>(
  <span className="quote-row" key={rowIndex}>
   {row.map(i=><span key={i} className={'quote-word quote-'+typefaces[i]}>
    {split?Array.from(words[i]??'').map((ch,j)=><span className="quote-glyph" data-row={rowIndex} key={j}>{ch}</span>):words[i]}
   </span>)}
  </span>
 ));
 return <div ref={root} className="kinetic-quote" data-paused={paused}>
  <h2 aria-label={text}>
   <span className="kinetic-stage" aria-hidden="true">
    <span className="quote-assembled">{render(false)}</span>
    <span className="quote-moving">{render(true)}</span>
   </span>
  </h2>
  <button type="button" className="quote-toggle" aria-label={paused?'Enable quote animation':'Show assembled quote'} onClick={()=>setPaused(p=>!p)}>{paused?'▶':'Ⅱ'}</button>
 </div>;
}
