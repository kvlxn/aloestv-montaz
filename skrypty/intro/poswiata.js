// Swiatlo intra: 640x360 rgb24 na stdout. "node poswiata.js" = 300 klatek intra, "node poswiata.js wyjscie" = 42 klatki wygasania.
const W=640,H=360,N=300,fs=require('fs');
const P=new Uint8Array(512);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;{const p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=Math.floor(rnd()*(i+1));[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)P[i]=p[i&255]}
const V=new Float32Array(256).map(()=>rnd());
function vn(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const h=(a,b,c)=>V[P[P[P[a&255]+(b&255)]+(c&255)]];const l=(a,b,t)=>a+(b-a)*t;
return l(l(l(h(X,Y,Z),h(X+1,Y,Z),u),l(h(X,Y+1,Z),h(X+1,Y+1,Z),u),v),l(l(h(X,Y,Z+1),h(X+1,Y,Z+1),u),l(h(X,Y+1,Z+1),h(X+1,Y+1,Z+1),u),v),w)}
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const wy=process.argv[2]==="wyjscie";for(let f=wy?300:0;f<(wy?342:N);f++){const t=f/60,B=Buffer.alloc(W*H*3);
const R=t<.12?0:.04+1.25*Math.pow((t-.12)/1.75,1.35), wd=.10+.13*ss(.1,1.4,t), hole=ss(.62,1.05,t), a1=ss(.1,.45,t);
const smoke=ss(1.9,2.7,t)*(1-ss(4.1,4.5,t))*.42, side=ss(3.1,4.0,t), burst=ss(4.45,4.95,t);
for(let j=0,o=0;j<H;j++)for(let i=0;i<W;i++,o+=3){const x=(i-W/2+.5)/H,y=(j-H/2+.5)/H,r=Math.hypot(x,y)+1e-6,c=x/r,s=y/r;
let v=0;const n=vn(c*1.3+9,s*1.3+9,t*1.1)-.5,n2=vn(x*2.2+20,y*2.2+20,t*.9)-.5;
if(t<2.2){const rr=R*(1+.45*n)+.05*n2;const ring=Math.exp(-(((r-rr)/wd)**2)),disk=1-ss(rr-wd*.2,rr+wd,r);v+=a1*(ring*hole+disk*(1-hole))}
if(smoke>0){const q=Math.max(0,vn(x*3+40,y*3+40,t*.7)-.35)*2.2;v+=smoke*q*Math.exp(-(((r-.36)/.13)**2))}
if(side>0){const e=1.05-.62*side+.35*(vn(x*1.6+60,y*1.6+60,t*1.3)-.5);v+=side*ss(e-.05,e+.4,Math.hypot(x*.95,y*.8+.0))*1.05}
if(burst>0)v+=burst*burst*1.6*ss(0,.25,burst*1.3-r*.35+.1);
if(wy){const u=(t-5)/.7,k=ss(0,.3,u);v=1.7*Math.pow(1-Math.min(1,u),1.9)*(1-k+k*(.18+1.25*ss(.05,.95,r)+.7*n2))}v=Math.max(0,Math.min(1.7,v));const d=(rnd()-.5)*1.6;const k=Math.min(1,v),w=Math.max(0,v-1)/.7;
B[o]=Math.max(0,Math.min(255,235*w+d));B[o+1]=Math.max(0,Math.min(255,205*Math.pow(k,1.9)+50*w+d));B[o+2]=Math.max(0,Math.min(255,255*Math.pow(k,.85)+d))}
fs.writeSync(1,B)}
