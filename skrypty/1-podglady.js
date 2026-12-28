// node 1-podglady.js "D:/folder z klipami" ["D:/drugi folder"]
// Spis nagran (lista.txt), arkusze klatek (podglad/), dzwiek 16 kHz: w1 = gra i koledzy, w2 = mikrofon.
// Nagrania sa tylko odczytywane.
const {fs,path,ff,sciezkiAudio,zrodla}=require('./wspolne');
const foldery=process.argv.slice(2);
if(foldery.length){const z=[];const idz=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name).replace(/\\/g,'/');if(e.isDirectory())idz(p);else if(/\.(mp4|mkv|mov)$/i.test(e.name))z.push(p)}};foldery.forEach(idz);
fs.writeFileSync('lista.txt',z.sort().map((f,i)=>String(i+1).padStart(3,'0')+'|'+f).join('\n')+'\n')}
for(const d of ['podglad','w1','w2'])fs.mkdirSync(d,{recursive:true});
for(const [k,f] of Object.entries(zrodla()).sort()){if(fs.existsSync(`w1/${k}.wav`))continue;
 try{const s=sciezkiAudio(f),a=['-skip_frame','nokey','-i',f,'-filter_complex','[0:v:0]fps=1/5:round=up,scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2,tile=5x4[v]','-map','[v]','-frames:v','1','-q:v','4',`podglad/${k}.jpg`];
  for(let t=0;t<Math.min(2,s);t++)a.push('-map','0:a:'+t,'-ac','1','-ar','16000',`w${t+1}/${k}.wav`);
  ff(a);console.log(k,'ok, sciezek dzwieku:',s)}catch(e){console.log(k,'BLAD',e.message.split('\n')[1]||e.message)}}
