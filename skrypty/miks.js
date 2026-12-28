// Zatwierdzone brzmienie: mikrofon mocno podbity, gra -3 dB pod glosem.
const {cp,U}=require('./wspolne');
const dekoduj=(f,map,af,ch,a,d)=>{const r=cp.spawnSync(U.ffmpeg,['-v','error','-nostdin',...(d?['-ss',''+a]:[]),'-i',f,...(d?['-t',''+d]:[]),'-map','0:a:'+map,'-af',af,'-ar','48000','-ac',''+ch,'-f','f32le','-'],{maxBuffer:1<<30});const u=new Uint8Array(r.stdout);return new Float32Array(u.buffer,0,u.length>>2)};
// poziom aktywnych fragmentow: srednia z okien 400 ms, ktore sa najwyzej 15 dB pod najglosniejszym
const poziom=(x,ch,prog)=>{const w=19200*ch,e=[];for(let i=0;i+w<=x.length;i+=w/2){let s=0;for(let j=i;j<i+w;j++)s+=x[j]*x[j];e.push(s/w)}if(!e.length)return -99;const m=Math.max(...e)*.0316,g=e.filter(v=>v>=m),v=10*Math.log10(g.reduce((p,c)=>p+c,0)/g.length+1e-12);return v<prog?-99:v};
const ROWNO='aresample=async=1:first_pts=0';
const MIK=ROWNO+',highpass=f=85,afftdn=nr=10:nf=-60:tn=1,agate=threshold=0.0018:ratio=3:range=0.12:attack=5:release=250:knee=4,acompressor=threshold=-40dB:ratio=2.5:attack=8:release=180:knee=6';
const wzmGry=l=>l<-90?0:Math.min(18,-20.5-l), wzmMik=l=>l<-90?-99:Math.min(26,-18.5-l);
const at=Math.exp(-1/(48000*.03)),re=Math.exp(-1/(48000*.35));
const sciszacz=()=>{let env=0;return m=>{const q=Math.abs(m);env=q>env?at*env+(1-at)*q:re*env+(1-re)*q;return 1-.3*Math.min(1,env/.06)}};
const zapisz=(x,f,af)=>{const r=cp.spawnSync(U.ffmpeg,['-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-',...(af?['-af',af]:[]),'-c:a','pcm_s16le',f],{input:Buffer.from(x.buffer),maxBuffer:1<<28});if(r.status)throw Error(r.stderr.toString())};
module.exports={dekoduj,poziom,ROWNO,MIK,wzmGry,wzmMik,sciszacz,zapisz};
