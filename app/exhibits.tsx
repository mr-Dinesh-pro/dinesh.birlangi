'use client';
/* eslint-disable @next/next/no-img-element */
import {type CSSProperties} from 'react';
import {profile,type Project} from './content';

export function ProjectArt({p}:{p:Project}){
 return <span className="gallery-art" aria-hidden="true" style={{'--tint':p.tint} as CSSProperties}>
   <img src={p.image} alt="" draggable={false}/><span>CONCEPT ART</span>
 </span>;
}
export function ResumeReveal({close}:{close:()=>void}){
 return <div className="project-detail resume-content">
  <div className="detail-top"><span className="dots" aria-hidden="true"><i/><i/><i/></span><span>PREVIEW · RÉSUMÉ</span><button autoFocus type="button" onClick={close} aria-label="Close résumé">×</button></div>
  <div className="resume-set">
    <div className="resume-portrait" aria-hidden="true"><img src={profile.portraitColor} alt="" draggable={false}/><img src={profile.portraitColor} alt="" draggable={false}/></div>
    <div className="resume-copy"><p className="kicker">DOCUMENT / 01</p><h2>Dinesh Birlangi</h2><p>Résumé · PDF</p><div className="resume-actions"><a href={profile.resume} target="_blank" rel="noopener">Open PDF</a><a href={profile.resume} download>Download ↓</a></div></div>
    <div className="paper-flight">
      <span className="paper-source" aria-hidden="true"/>
      {[0,1,2,3].map((i)=><i className="paper-sheet" key={i} aria-hidden="true" style={{'--i':i} as CSSProperties}/>)}
      <a href={profile.resume} target="_blank" rel="noopener" className="resume-page" aria-label="Open Dinesh Birlangi’s résumé PDF in a new tab"><img src="documents/resume-preview.jpg" alt="First page of Dinesh Birlangi’s résumé"/></a>
    </div>
  </div>
 </div>;
}
