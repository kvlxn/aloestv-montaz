// Buduje intro (5 s, 4K): niebieska fala, biale V z czcionki Lazer 84 (wejscie w 1,0 s), pierscien, blysk.
// Wynik w robocze/intro: intro.mkv, wyjscie.rgb, v.png, uderzenie.wav. Kadr V jest dobrany do Lazer 84.
const {fs,cp,U,ff}=require('../wspolne');fs.mkdirSync('intro',{recursive:true});process.chdir('intro');
const js=(s,a,out)=>{const h=fs.openSync(out,'w');cp.execFileSync('node',[__dirname+'/'+s,...a],{stdio:['ignore',h,'inherit']});fs.closeSync(h)};
js('poswiata.js',[],'glow.rgb');js('poswiata.js',['wyjscie'],'wyjscie.rgb');js('pierscien.js',[],'ring.raw');cp.execFileSync('node',[__dirname+'/uderzenie.js']);
fs.copyFileSync(U.czcionka,'f.ttf');
// V wyciete ze srodka "V V V", bo sama litera jest w tej czcionce ucinana
ff(['-f','lavfi','-i','color=black:s=4800x2160','-vf',"drawtext=fontfile=f.ttf:text='V V V':fontsize=1100:fontcolor=white:x=(w-tw)/2:y=(h-th)/2,format=gray,crop=990:948:1967:605",'-frames:v','1','v.png']);
ff(['-i','snd.wav','-af','volume=-2dB','-c:a','pcm_s16le','uderzenie.wav']);
ff(['-f','rawvideo','-pix_fmt','rgb24','-s','640x360','-r','60','-i','glow.rgb','-f','rawvideo','-pix_fmt','gray','-s','1920x1080','-r','60','-i','ring.raw','-loop','1','-r','60','-t','5','-i','v.png','-filter_complex',"[0]scale=3840:2160:flags=bicubic,format=gbrp[g];[1]scale=3840:2160:flags=bicubic,format=gbrp[r];[g][r]blend=all_mode=screen[bg];[2]format=gray,split[m1][m2];[m1]lutyuv=y=255,format=gray[w];[w]format=rgb24[w3];[w3][m2]alphamerge,fade=t=in:st=0.95:d=0.07:alpha=1,scale=w='700*(if(lt(t,1.0),1.35,1+0.35*exp(-(t-1.0)*16))+0.018*(t-1))':h=-2:eval=frame:flags=bicubic[v];[bg]format=rgb24,trim=0:5[b2];[b2][v]overlay=x='(W-w)/2+18':y='(H-h)/2':format=rgb:eof_action=repeat,noise=alls=2:allf=t,format=yuv420p[out]",'-map','[out]','-frames:v','300','-r','60','-c:v','libx264','-preset','veryfast','-crf','16','-g','60','intro.mkv']);
for(const f of ['glow.rgb','ring.raw','snd.wav','f.ttf'])fs.rmSync(f);console.log('intro gotowe');
