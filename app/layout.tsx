import type {Metadata, Viewport} from 'next';
import './style.css';
import './exhibits.css';
import './responsive.css';
import './workfolio.css';
import './cinema.css';
import './finishing.css';
import './polish.css';
import './project-folder.css';
import './playground.css';
import './warp-grid.css';
import './final-pass.css';
import './phone-fit.css';
import './warp-travel.css';
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover'};
export const metadata:Metadata={title:'Dinesh Birlangi | Glass Index',description:'An interactive portfolio of full-stack, AI and data projects by Dinesh Birlangi.',icons:{icon:'/mark.svg'}};
export default function Root({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
