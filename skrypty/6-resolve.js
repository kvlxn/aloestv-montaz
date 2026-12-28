// Os czasu dla DaVinci Resolve (dziala w darmowej 21.1): klipy/ + os.otio.
// Kazde ciecie to osobny klip z calym nagraniem pod spodem, gra i mikrofon na osobnych sciezkach.
// Wymaga wczesniej 5-film.js (gotowe intro i wejscie po intrze). Nazwy klipow: nazwy.txt ("01 krotki opis").
const {fs,path,U,ff,klatki,sciezkiAudio,linie,zrodla,ciecia,KOLOR}=require('./wspolne');const M=require('./miks');
const Z=zrodla(),D=U.resolve+'/klipy',NZ=fs.existsSync('nazwy.txt')?Object.fromEntries(linie('nazwy.txt').map(l=>[l.slice(0,2),l.slice(3)])):{};
if(fs.existsSync(U.resolve+'/os.otio')){console.error('Os czasu juz istnieje, zmien "resolve" w ustawienia.json: '+U.resolve);process.exit(1)}
for(const d of [D,'kopie','tmp'])fs.mkdirSync(d,{recursive:true});
const T=['-video_track_timescale','60000'],META=['-metadata:s:a:0','title=Gra i Discord','-metadata:s:a:1','title=Mikrofon','-disposition:a','default'],E=[];
const kopia=k=>{const o=`kopie/${k}.mov`;if(!fs.existsSync(o)){ff(['-i',Z[k],'-map','0:v:0','-an','-vf','fps=60,scale=2560:1440:flags=bicubic:out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1','-r','60','-fps_mode','cfr','-c:v','libx264','-preset','veryfast','-crf','17','-g','30','-bf','0',...KOLOR,...T,'kopie/tmp.mov']);fs.renameSync('kopie/tmp.mov',o)}return o};
// Caly dzwiek nagrania rozdzielony na dwie sciezki, poziomy liczone z uzytego fragmentu, wspolny limiter z sumy.
function sciezki(c,vf){const f=Z[c.k],N=vf*800,i0=Math.round(c.a*48000),i1=i0+c.n*800;
 const G=M.dekoduj(f,0,M.ROWNO,2),V=sciezkiAudio(f)>1?M.dekoduj(f,1,M.MIK,1):new Float32Array(0);
 const kg=10**(M.wzmGry(M.poziom(G.subarray(i0*2,i1*2),2,-60))/20),km=10**(M.wzmMik(M.poziom(V.subarray(i0,i1),1,-68))/20),post=10**(1/20),du=M.sciszacz();
 const g=new Float32Array(N*2),s=new Float32Array(N*2),need=new Float32Array(N),mn=new Float32Array(N),LIM=.8,LA=240;
 for(let i=0;i<N;i++){const m=(V[i]||0)*km,k=du(m)*kg*post;g[2*i]=(G[2*i]||0)*k;g[2*i+1]=(G[2*i+1]||0)*k;s[2*i]=s[2*i+1]=m*post;const p=Math.max(Math.abs(g[2*i]+s[2*i]),Math.abs(g[2*i+1]+s[2*i]));need[i]=p>LIM?LIM/p:1}
 const q=[];let h=0;for(let i=0;i<N+LA;i++){if(i<N){while(q.length>h&&need[q[q.length-1]]>=need[i])q.pop();q.push(i)}const c=i-LA;if(c>=0){while(q[h]<c)h++;mn[c]=need[q[h]]}}
 let r=1;const rel=1-Math.exp(-1/(48000*.06)),atk=1-Math.exp(-1/48);for(let i=0;i<N;i++){r+=(mn[i]-r)*(mn[i]<r?atk:rel);const z=Math.min(r,need[i]);g[2*i]*=z;g[2*i+1]*=z;s[2*i]*=z;s[2*i+1]*=z}
 M.zapisz(g,'tmp/gra.wav');M.zapisz(s,'tmp/mik.wav')}
const H264=['-c:v','libx264','-preset','medium','-crf','14','-bf','0',...KOLOR,...T,'-c:a','pcm_s16le'];
for(const c of ciecia()){if(c.intro){ff(['-i','obraz/INTRO.mkv','-i','dzwiek/INTRO.wav','-map','0:v','-map','1:a','-af','volume=1dB','-g','30',...H264,D+'/INTRO.mov']);E.push({f:'INTRO',od:0,n:300,nazwa:'INTRO V',calosc:300});continue}
 const nz=NZ[c.i]||c.k,f=`${c.i}_${c.k}_${nz.replace(/[^\p{L}\p{N}]+/gu,'_')}`,k=kopia(c.k),vf=klatki(k);let od=Math.round(c.a*60),n=c.n;sciezki(c,vf);
 ff(['-i',k,'-i','tmp/gra.wav','-i','tmp/mik.wav','-map','0:v','-map','1:a','-map','2:a','-c','copy',...META,`${D}/${f}.mov`]);
 if(c.poIntrze){const w=c.i+'_wejscie po intrze';ff(['-i',`obraz/${c.i}.mkv`,'-ss',''+c.a,'-i','tmp/gra.wav','-ss',''+c.a,'-i','tmp/mik.wav','-map','0:v','-map','1:a','-map','2:a','-frames:v','42','-t','0.7','-g','1',...H264,...META,`${D}/${w}.mov`]);E.push({f:w,od:0,n:42,nazwa:c.i+' wejscie po intrze',calosc:42});od+=42;n-=42}
 if(od+n>vf)throw Error(c.i+': ciecie wychodzi poza nagranie');E.push({f,od,n,nazwa:c.i+' '+nz,calosc:vf});console.log(c.i,'ok')}
fs.rmSync('tmp/gra.wav',{force:true});fs.rmSync('tmp/mik.wav',{force:true});
// OTIO w odmianie Resolve. rate/value MUSZA byc zapisane jako 60.0, inaczej import pada bez komunikatu.
const rt=v=>({OTIO_SCHEMA:'RationalTime.1',rate:60,value:v}),tr=(n,s)=>({OTIO_SCHEMA:'TimeRange.1',duration:rt(n),start_time:rt(s)}),pusto={effects:[],markers:[],enabled:true};
const klip=(e,j,a)=>({OTIO_SCHEMA:'Clip.2',metadata:{Resolve_OTIO:{...(a===undefined?{}:{Channels:[0,1].map(x=>({'Source Channel ID':x,'Source Track ID':a}))}),'Link Group ID':j+1}},name:e.nazwa,source_range:tr(e.n,e.od),...pusto,media_references:{DEFAULT_MEDIA:{OTIO_SCHEMA:'ExternalReference.1',metadata:{},name:e.f+'.mov',available_range:tr(e.calosc,0),available_image_bounds:null,target_url:path.win32.normalize(`${D}/${e.f}.mov`)}},active_media_reference_key:'DEFAULT_MEDIA'});
const tor=(name,kind,children)=>({OTIO_SCHEMA:'Track.1',metadata:{Resolve_OTIO:kind==='Audio'?{'Audio Type':'Stereo',Locked:false,SoloOn:false}:{Locked:false}},name,source_range:null,...pusto,children,kind});
const os={OTIO_SCHEMA:'Timeline.1',metadata:{Resolve_OTIO:{'Resolve OTIO Meta Version':'1.0'}},name:path.basename(U.resolve),global_start_time:rt(216000),tracks:{OTIO_SCHEMA:'Stack.1',metadata:{},name:'',source_range:null,...pusto,children:[tor('Video 1','Video',E.map((e,j)=>klip(e,j))),tor('Gra i Discord','Audio',E.map((e,j)=>klip(e,j,0))),tor('Mikrofon','Audio',E.map((e,j)=>e.f==='INTRO'?{OTIO_SCHEMA:'Gap.1',metadata:{},name:'',source_range:tr(e.n,0),...pusto}:klip(e,j,1)))]}};
fs.writeFileSync(U.resolve+'/os.otio',JSON.stringify(os,null,4).replace(/"(rate|value)": (-?\d+)(?![\d.])/g,'"$1": $2.0'));
console.log('os czasu:',E.length,'elementow,',(E.reduce((p,e)=>p+e.n,0)/60).toFixed(2),'s');
