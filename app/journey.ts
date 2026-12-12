export const OPEN=.088, CLOSE=.913;
export const clamp=(n:number)=>Math.min(1,Math.max(0,n));
export const chapterProgress=(p:number)=>clamp((p-OPEN)/(CLOSE-OPEN));
export const screenProgress=(p:number)=>OPEN+clamp(p)*(CLOSE-OPEN);
export const smooth=(min:number,max:number,p:number)=>{const x=clamp((p-min)/(max-min));return x*x*(3-2*x)};

export const PROJECT_MOTION_START=.616, PROJECT_MOTION_END=.709;
