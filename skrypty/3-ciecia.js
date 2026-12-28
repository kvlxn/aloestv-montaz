// ciecia_surowe.txt ("001 12.5 40" albo "INTRO") -> ciecia.txt
// Przesuwa kazde ciecie do najcichszego miejsca w poblizu (najwyzej 0,45 s) i zaokragla do klatki 60 kl./s.
const {fs,linie}=require('./wspolne');
const wav=f=>{if(!fs.existsSync(f))return null;const b=fs.readFileSync(f),o=b.indexOf('data')+8,n=(b.length-o)>>1,a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=b.readInt16LE(o+i*2)/32768;return a};
const H=160,C={};
const obw=z=>{const o=[];for(let i=0;i+H<=z.length;i+=H){let s=0;for(let j=i;j<i+H;j++)s+=z[j]*z[j];o.push(s/H)}const q=[...o].sort((a,b)=>a-b)[Math.floor(o.length*.9)]+1e-9;return o.map(v=>v/q)};
const env=k=>{if(C[k])return C[k];const x=wav(`w1/${k}.wav`),y=wav(`w2/${k}.wav`),a=obw(x),b=y?obw(y):[];return C[k]={e:a.map((v,i)=>v+(b[i]||0)),d:x.length/16000}};
const mm=t=>Math.floor(t/60)+':'+(t%60).toFixed(1).padStart(4,'0');
let T=0,i=0;const out=[];
for(const l of linie('ciecia_surowe.txt')){const [k,A,B]=l.split(/\s+/);if(k==='INTRO'){out.push('INTRO');console.log('INTRO',mm(T));T+=5;continue}
 const E=env(k);const sn=(t,lo,hi)=>{if(t<=.05)return 0;let b=1e9,bt=t;for(let u=Math.max(0,t-lo);u<=Math.min(E.d-.1,t+hi);u+=.01){const c=Math.round(u*100);let s=0;for(let j=c-4;j<=c+4;j++)s+=E.e[j]||0;s=Math.log(s+.002)+Math.abs(u-t)*.8;if(s<b){b=s;bt=u}}return bt};
 const a=sn(+A,.45,.3),z=sn(Math.min(+B,E.d-.15),.3,.45),n=Math.round((z-a)*60),s=Math.round(a*60)/60;i++;const id=String(i).padStart(2,'0');
 out.push([id,k,s.toFixed(4),(s+n/60).toFixed(4)].join(' '));console.log(id,k,A+'>'+a.toFixed(2),B+'>'+z.toFixed(2),'w filmie',mm(T));T+=n/60}
fs.writeFileSync('ciecia.txt',out.join('\n')+'\n');console.log('RAZEM',mm(T));
