'use client';
/* eslint-disable @next/next/no-img-element */
import {profile} from './content';
import PartyBurst from './party-burst';
import {smooth} from './journey';

// Measure the projected glass once per animation frame, then fit it to the live Mac window.
export function frameCamera(host:HTMLElement,a:number){
 const dolly=host.querySelector<HTMLElement>('.laptop-camera'),glass=host.querySelector<HTMLElement>('.laptop-wallpaper'),live=host.querySelector<HTMLElement>('.mac-shell:not([data-exiting=true]) .mac-lid');
 if(!dolly||!glass||!live)return;
 const z=smooth(.67,.975,a);
 if(z===0){dolly.style.transform='none';dolly.dataset.sx='1';dolly.dataset.sy='1';return;}
 const oldX=Number(dolly.dataset.sx||1),oldY=Number(dolly.dataset.sy||1);
 const camera=dolly.getBoundingClientRect(),screen=glass.getBoundingClientRect(),goal=live.getBoundingClientRect(),parent=dolly.parentElement?.getBoundingClientRect();
 if(!parent||screen.width<5||screen.height<5||goal.width<5||goal.height<5)return;
 const x=(screen.left-camera.left)/oldX,y=(screen.top-camera.top)/oldY;
 const naturalW=screen.width/oldX,naturalH=screen.height/oldY;
 const sx=1+(Math.min(6,goal.width/naturalW)-1)*z,sy=1+(Math.min(7,goal.height/naturalH)-1)*z;
 const tx=(goal.left-parent.left+goal.width/2-(x+naturalW/2)*sx)*z;
 const ty=(goal.top-parent.top+goal.height/2-(y+naturalH/2)*sy)*z;
 dolly.style.transform=`translate(${tx}px,${ty}px) scale(${sx},${sy})`;dolly.dataset.sx=String(sx);dolly.dataset.sy=String(sy);
}
export function Bookends({phase,run,sound,toggle,award}:{phase:'opening'|'inside'|'closing';run:()=>void;sound:boolean;toggle:()=>void;award:boolean}){
 const close=phase==='closing';
 return <section className="bookend" aria-label={close?'Portfolio complete':'Portfolio opening'} inert={phase==='inside'} aria-hidden={phase==='inside'||undefined}>
  <div className="bookend-meta"><span>GLASS INDEX / {close?'OUTRO':'INTRO'}</span><button type="button" aria-pressed={sound} aria-label="Space sound" onClick={toggle}>Space sound {sound?'on':'off'}</button></div>
  <div className="laptop-stage" aria-hidden="true">
   <div className="laptop-shadow"/>
   <div className="laptop-camera"><div className="laptop-object">
    <div className="laptop-bottom"/>
    <div className="laptop-deck"><div className="laptop-keys">{Array.from({length:60},(_,i)=><i key={i}/>)}</div><i className="laptop-trackpad"/><i className="laptop-notch"/></div>
    <div className="laptop-lid">
     <div className="laptop-cover"><svg className="laptop-apple" viewBox="0 0 23 28" aria-hidden="true"><defs><linearGradient id="apple-metal" x2="1" y2="1"><stop stopColor="#646a76"/><stop offset=".48" stopColor="#21252d"/><stop offset=".53" stopColor="#4d535f"/><stop offset="1" stopColor="#282c33"/></linearGradient></defs><path fill="url(#apple-metal)" d="M17.1 6.7c-2.5-.2-4 1.3-5.2 1.3-1.3 0-3.2-1.3-5.3-1.2C3.9 6.9 1.4 8.4.2 10.9c-2.4 5 1.3 12.5 3.8 15.1 1.2 1.3 2.5 2.5 4.3 1.7 1.5-.6 2.1-1 3.9-1 1.8 0 2.4.3 4 1 1.8.7 3.1-.6 4.2-2a17 17 0 0 0 2.8-4.8c-4.5-1.8-5.1-7.8-.7-10.5a6.4 6.4 0 0 0-5.4-3.7ZM15.7 4.5c1.1-1.3 1.8-2.8 1.6-4.5-1.7.1-3.6 1.1-4.8 2.5-1 1.1-1.8 2.7-1.6 4.4 1.8.1 3.7-.9 4.8-2.4Z"/></svg></div>
     <div className="laptop-display"><i/><div className="laptop-wallpaper">
      <div className="screen-bezel-copy"><i/><i/><i/><span>{close?'CONTACT':'INTRODUCTION'}</span></div>
      {close?<div className="screen-contact-copy"><strong>Connect with me.</strong><span>Have an idea? Let’s talk about what we can build.</span><div>✉　◉　in　▤</div></div>:
      <div className="screen-intro-copy"><div><small>WELCOME TO MY PORTFOLIO</small><strong>Dinesh Birlangi</strong><span>{profile.role}</span></div><div className="screen-intro-image"><img src={profile.portrait} alt="" /><img src={profile.portraitColor} alt="" /></div></div>}
     </div></div>
    </div>
   </div></div>
  </div>
  {close&&award&&<><PartyBurst/><div className="achievement" role="status"><b>Congratulations, you have reached the end!</b></div></>}
  <div className="bookend-controls"><p>{close?'Scroll again to reopen':'Scroll to open the MacBook'}</p><button data-book-action type="button" onClick={run}>{close?'Replay portfolio':'Open MacBook'} <span aria-hidden="true">{close?'↻':'↓'}</span></button></div>
 </section>;
}
