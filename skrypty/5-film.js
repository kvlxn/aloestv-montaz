// Renderuje ciecia (1440p, 60 kl./s) i sklada gotowy film. Istniejacego pliku filmu nie nadpisuje.
const {fs,path,U,ff,klatki,zrodla,ciecia,KOLOR}=require('./wspolne');
if(fs.existsSync(U.film)){console.error('Plik juz istnieje, zmien "film" w ustawienia.json: '+U.film);process.exit(1)}
const Z=zrodla(),C=ciecia(),X=['-an','-r','60','-fps_mode','cfr','-c:v','libx264','-preset','veryfast','-crf','20','-g','60',...KOLOR];fs.mkdirSync('obraz',{recursive:true});
const plik=c=>`obraz/${c.intro?'INTRO':c.i}.mkv`;
for(const c of C){if(c.intro)ff(['-i','intro/intro.mkv','-vf','scale=2560:1440:flags=lanczos,format=yuv420p,setsar=1','-frames:v','300',...X,plik(c)]);
 else{const B='fps=60,scale=2560:1440:flags=bicubic:out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1,tpad=stop_mode=clone:stop_duration=1';
  // klip po intrze: przez 42 klatki wylania sie ze swiatla intra, a V sie rozplywa
  if(c.poIntrze)ff(['-ss',''+c.a,'-i',Z[c.k],'-f','rawvideo','-pix_fmt','rgb24','-s','640x360','-r','60','-i','intro/wyjscie.rgb','-loop','1','-r','60','-t','0.7','-i','intro/v.png','-filter_complex',`[0:v]${B},trim=end_frame=${c.n},setpts=PTS-STARTPTS,split[a][b];[a]trim=end_frame=42,setpts=PTS-STARTPTS,scale=in_color_matrix=bt709:in_range=tv,format=gbrp[a1];[b]trim=start_frame=42,setpts=PTS-STARTPTS[b1];[1:v]scale=2560:1440:flags=bicubic,format=gbrp[g];[a1][g]blend=all_mode=screen,format=rgb24[bg];[2:v]format=gray,split[m1][m2];[m1]lutyuv=y=255,format=gray[w];[w]format=rgb24[w3];[w3][m2]alphamerge,fade=t=out:st=0.05:d=0.4:alpha=1,scale=w='466.67*(1.072+0.5*t*t)':h=-2:eval=frame:flags=bicubic[v];[bg][v]overlay=x='(W-w)/2+12':y='(H-h)/2':format=rgb:eof_action=pass,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1[h];[h][b1]concat=n=2:v=1[o]`,'-map','[o]','-frames:v',''+c.n,...X,plik(c)]);
  else ff(['-ss',''+c.a,'-i',Z[c.k],'-map','0:v:0','-vf',B,'-frames:v',''+c.n,...X,plik(c)])}
 const n=klatki(plik(c));console.log(c.intro?'INTRO':c.i,n===c.n?'ok':`BLAD ${n}/${c.n}`);if(n!==c.n)process.exit(1)}
fs.writeFileSync('v.txt',C.map(c=>'file '+plik(c)).join('\n'));fs.writeFileSync('a.txt',C.map(c=>`file dzwiek/${c.intro?'INTRO':c.i}.wav`).join('\n'));
fs.mkdirSync(path.dirname(U.film),{recursive:true});
ff(['-f','concat','-safe','0','-i','a.txt','-c','copy','miks.wav']);
ff(['-f','concat','-safe','0','-i','v.txt','-i','miks.wav','-map','0:v','-map','1:a','-af','volume=1.5dB,alimiter=limit=0.8:attack=3:release=60:level=disabled','-c:v','copy','-c:a','aac','-b:a','320k','-ar','48000','-movflags','+faststart',U.film]);console.log('film:',U.film);
