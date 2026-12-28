// Skleja transkrypcje whispera (w1/*.wav.srt i w2/*.wav.srt) w jeden plik rozmowy.txt.
// G = gra i koledzy, M = mikrofon; liczba to sekunda nagrania.
const {fs,zrodla}=require('./wspolne');
const srt=f=>{try{return fs.readFileSync(f,'utf8').replace(/\r/g,'').split(/\n\n+/).map(b=>{const l=b.trim().split('\n');const m=(l[1]||'').match(/(\d+):(\d+):(\d+),(\d+)/);return m?[+m[1]*3600+ +m[2]*60+ +m[3]+m[4]/1000,l.slice(2).join(' ').trim()]:0}).filter(x=>x&&x[1])}catch{return[]}};
let o='';for(const k of Object.keys(zrodla()).sort()){const a=[...srt(`w1/${k}.wav.srt`).map(x=>[x[0],'G',x[1]]),...srt(`w2/${k}.wav.srt`).map(x=>[x[0],'M',x[1]])].sort((x,y)=>x[0]-y[0]);let ost='';o+=`\n## ${k}\n`;for(const [t,w,s] of a){if(w+s===ost)continue;ost=w+s;o+=`${t.toFixed(0)}${w} ${s}\n`}}
fs.writeFileSync('rozmowy.txt',o);console.log('zapisane rozmowy.txt');
