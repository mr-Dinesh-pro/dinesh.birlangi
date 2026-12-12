'use client';
import {useEffect,useRef,useState} from 'react';

export const WARP_DURATION=1350;
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const smooth=(x:number)=>{const u=clamp(x);return u*u*(3-2*u)};
export function WarpTunnel({onFinish}:{onFinish:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const finish=useRef(onFinish);
 useEffect(()=>{finish.current=onFinish;},[onFinish]);
 useEffect(()=>{
  const deadline=window.setTimeout(()=>finish.current(),WARP_DURATION);
  const el=canvas.current,ctx=el?.getContext('2d');if(!el||!ctx)return()=>clearTimeout(deadline);
  const particles=Array.from({length:96},(_,i)=>({angle:i*2.399963,rad:.34+((i*71)%97)/154,depth:((i*41)%101)/101}));
  let w=1,h=1,raf=0;
  const fit=()=>{const b=el.getBoundingClientRect(),dpr=Math.min(1.5,devicePixelRatio||1);w=Math.max(1,b.width);h=Math.max(1,b.height);el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};
  fit();const observer=new ResizeObserver(fit);observer.observe(el);
  const begin=performance.now();
  const draw=(now:number)=>{
   const p=clamp((now-begin)/WARP_DURATION),travel=.17*p+2.4*p*p;
   const cx=w*(.49+.055*Math.sin(p*6)),cy=h*(.51-.047*Math.sin(p*5)),unit=Math.min(w,h);
   ctx.clearRect(0,0,w,h);
   const gradient=ctx.createRadialGradient(cx,cy,1,cx,cy,Math.max(w,h)*.73);
   gradient.addColorStop(0,'#080a15');gradient.addColorStop(.36,'#222143');gradient.addColorStop(1,'#090a10');
   ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
   ctx.lineCap='round';
   for(let i=11;i>=0;i--){
    const z=1-((i/12+travel)%1),r=unit*.092/(.09+z*z);
    ctx.beginPath();
    for(let j=0;j<=48;j++){
     const a=j/48*Math.PI*2,warp=1+.095*Math.sin(a*5+z*9+travel*1.6)+.07*Math.cos(a*3-travel*2);
     const x=cx+Math.cos(a)*r*warp*1.22,y=cy+Math.sin(a)*r*warp*.82;
     if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.lineWidth=1+2.1*(1-z);ctx.strokeStyle='rgba(161,175,249,'+(Math.sin(z*Math.PI)*(.18+.17*Math.sin(p*Math.PI)))+')';ctx.stroke();
   }
   for(const star of particles){
    const z=1-((star.depth+travel)%1),a=star.angle+.15*travel+z*.31,dx=Math.cos(a)*unit*star.rad*.38,dy=Math.sin(a)*unit*star.rad*.29;
    const reach=1/(.075+z*z),tail=1/(.075+(z+.06+.24*p)**2);
    ctx.beginPath();ctx.moveTo(cx+dx*tail,cy+dy*tail);ctx.lineTo(cx+dx*reach,cy+dy*reach);
    ctx.lineWidth=.5+(1-z)*1.4;ctx.strokeStyle='rgba(200,216,255,'+(Math.sin(z*Math.PI)*(.24+p*.58))+')';ctx.stroke();
   }
   el.style.opacity=String(smooth(p/.22)*(1-smooth((p-.64)/.36)));
   if(p<1)raf=requestAnimationFrame(draw);
  };
  raf=requestAnimationFrame(draw);
  return()=>{clearTimeout(deadline);cancelAnimationFrame(raf);observer.disconnect();};
 },[]);
 return <canvas className="warp-tunnel" aria-hidden="true" ref={canvas}/>;
}

function playFlight(ctx:AudioContext,duration:number,soft=false){
 const t=ctx.currentTime,stop=t+duration,volume=ctx.createGain(),bass=ctx.createOscillator(),overtone=ctx.createOscillator();
 const filter=ctx.createBiquadFilter(),air=ctx.createBufferSource(),airGain=ctx.createGain(),toneGain=ctx.createGain();
 volume.gain.setValueAtTime(.0001,t);volume.gain.exponentialRampToValueAtTime(soft?.12:.24,t+duration*.34);volume.gain.exponentialRampToValueAtTime(.0001,stop);
 volume.connect(ctx.destination);
 bass.type='sine';bass.frequency.setValueAtTime(45,t);bass.frequency.exponentialRampToValueAtTime(soft?74:112,t+duration*.61);bass.frequency.exponentialRampToValueAtTime(40,stop);
 overtone.type='triangle';overtone.frequency.setValueAtTime(90,t);overtone.frequency.exponentialRampToValueAtTime(soft?135:190,t+duration*.7);
 toneGain.gain.value=.31;bass.connect(toneGain).connect(volume);overtone.connect(toneGain);
 const noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate),data=noise.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1;
 air.buffer=noise;filter.type='bandpass';filter.Q.value=.75;filter.frequency.setValueAtTime(180,t);filter.frequency.exponentialRampToValueAtTime(soft?750:2150,t+duration*.6);filter.frequency.exponentialRampToValueAtTime(290,stop);
 airGain.gain.value=.85;air.connect(filter).connect(airGain).connect(volume);
 const nodes=[bass,overtone,air];
 nodes.forEach(node=>{node.start(t);node.stop(stop+.015);});
 const silence=()=>{nodes.forEach(node=>{try{node.stop();}catch{}});volume.disconnect();};
 air.onended=silence;
 return silence;
}
export function useFlightSound(){
 const [on,setOn]=useState(false),enabled=useRef(false),audio=useRef<AudioContext|null>(null),active=useRef<(()=>void)|null>(null);
 const cue=(duration:number,soft=false)=>{
  const ctx=audio.current;if(!enabled.current||!ctx||ctx.state!=='running')return;
  active.current?.();active.current=playFlight(ctx,duration,soft);
 };
 function toggle(){
  if(enabled.current){enabled.current=false;setOn(false);active.current?.();active.current=null;return;}
  if(typeof AudioContext==='undefined')return;
  try{
   audio.current??=new AudioContext();const ctx=audio.current;
   enabled.current=true;setOn(true);
   void ctx.resume().then(()=>cue(.8,true)).catch(()=>{if(audio.current===ctx){enabled.current=false;setOn(false);}});
  }catch{}
 }
 useEffect(()=>()=>{enabled.current=false;active.current?.();void audio.current?.close().catch(()=>{});audio.current=null;},[]);
 return {on,toggle,cue};
}
