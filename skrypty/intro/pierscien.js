// cienki pierscien 1920x1080 gray
const W=1920,H=1080,fs=require('fs');const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
for(let f=0;f<300;f++){const t=f/60,B=Buffer.alloc(W*H);const a=ss(2.0,2.8,t)*(1-ss(4.35,4.6,t))*.8,R=.262+.012*Math.sin(t*2)+.9*Math.pow(ss(4.2,4.75,t),2);
if(a>0)for(let j=0,o=0;j<H;j++){const y=(j-539.5)/H;for(let i=0;i<W;i++,o++){const x=(i-959.5)/H,r=Math.hypot(x,y),d=Math.abs(r-R);if(d<.05){const g=.55+.45*Math.cos(Math.atan2(y,x)*2+t*2.2);B[o]=255*a*g*Math.min(1,Math.exp(-((d/.0022)**2))+.28*Math.exp(-d/.012))}}}
fs.writeSync(1,B)}
