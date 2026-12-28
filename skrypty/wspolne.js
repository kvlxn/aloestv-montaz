// Ustawienia i funkcje wspolne dla wszystkich krokow. Kazdy skrypt pracuje w folderze "robocze".
const fs=require('fs'),path=require('path'),cp=require('child_process');
const plik=path.join(__dirname,'..','ustawienia.json');
if(!fs.existsSync(plik)){console.error('Brak ustawienia.json. Skopiuj ustawienia.przyklad.json i wpisz swoje sciezki.');process.exit(1)}
const U=JSON.parse(fs.readFileSync(plik,'utf8'));
fs.mkdirSync(U.robocze,{recursive:true});process.chdir(U.robocze);
const ff=a=>cp.execFileSync(U.ffmpeg,['-v','error','-y','-nostdin',...a],{maxBuffer:1<<30});
const klatki=f=>+cp.execFileSync(U.ffprobe,['-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f]).toString().replace(/\D/g,'');
const sciezkiAudio=f=>cp.execFileSync(U.ffprobe,['-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',f]).toString().trim().split(/\s+/).filter(Boolean).length;
const linie=f=>fs.readFileSync(f,'utf8').split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
// lista.txt: 001|D:/sciezka/do/nagrania.mp4
const zrodla=()=>Object.fromEntries(linie('lista.txt').map(l=>[l.slice(0,3),l.slice(4)]));
// ciecia.txt: "01 001 12.5000 40.0000" albo "INTRO"; poIntrze = klip, z ktorego wylania sie intro
const ciecia=()=>{let po=false;return linie('ciecia.txt').map(l=>{if(l==='INTRO'){po=true;return{intro:true,n:300}}const [i,k,a,b]=l.split(/\s+/);const e={i,k,a:+a,b:+b,n:Math.round((b-a)*60),poIntrze:po};po=false;return e})};
const KOLOR=['-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-color_range','tv'];
module.exports={fs,path,cp,U,ff,klatki,sciezkiAudio,linie,zrodla,ciecia,KOLOR};
