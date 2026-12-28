// Miks gry i mikrofonu dla kazdego ciecia -> dzwiek/NN.wav, dlugosc co do klatki.
// Reczna korekta w korekta.txt: "05 -2 3" = klip 05, gra -2 dB, mikrofon +3 dB.
const {fs,ff,sciezkiAudio,linie,zrodla,ciecia}=require('./wspolne');const M=require('./miks');
const Z=zrodla(),K=fs.existsSync('korekta.txt')?Object.fromEntries(linie('korekta.txt').map(l=>{const [i,g,m]=l.split(/\s+/);return[i,[+g||0,+m||0]]})):{};
fs.mkdirSync('dzwiek',{recursive:true});
for(const c of ciecia()){if(c.intro){ff(['-i','intro/uderzenie.wav','-c:a','pcm_s16le','dzwiek/INTRO.wav']);continue}
 const d=c.n/60,N=c.n*800,f=Z[c.k],[kg0,km0]=K[c.i]||[0,0];
 const G=M.dekoduj(f,0,M.ROWNO,2,c.a,d),V=sciezkiAudio(f)>1?M.dekoduj(f,1,M.MIK,1,c.a,d):new Float32Array(0);
 const gg=M.wzmGry(M.poziom(G,2,-60))+kg0,gm=M.wzmMik(M.poziom(V,1,-68))+km0,kg=10**(gg/20),km=10**(gm/20),du=M.sciszacz(),o=new Float32Array(N*2);
 for(let i=0;i<N;i++){const m=(V[i]||0)*km,k=du(m)*kg,z=Math.min(1,i/480,(N-1-i)/480);o[2*i]=((G[2*i]||0)*k+m)*z;o[2*i+1]=((G[2*i+1]||0)*k+m)*z}
 M.zapisz(o,`dzwiek/${c.i}.wav`,'alimiter=limit=0.84:attack=3:release=60:level=disabled');
 console.log(c.i,c.k,d.toFixed(2)+' s','gra',gg.toFixed(0)+' dB','mikrofon',gm<-90?'brak':gm.toFixed(0)+' dB')}
