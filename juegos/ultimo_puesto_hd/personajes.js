const PJ=(()=>{let FL=false;const LINEA='#140d0955',ES=2.5,L=44;
const lienzo=()=>{const c=document.createElement('canvas');c.width=c.height=2*L*ES;return c};
const capa=lienzo(),borde=lienzo(),cx=capa.getContext('2d'),bx=borde.getContext('2d');let X=cx;
function tono(c,f){if(FL)return'#fff';const n=parseInt(c.slice(1),16),m=f<0?0:255,p=Math.abs(f);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(m-v)*p))+')'}
function box(x,y,w,h,c,r=1){const q=X.createLinearGradient(0,y,0,y+h);q.addColorStop(0,tono(c,-.35));q.addColorStop(.45,tono(c,.3));q.addColorStop(1,tono(c,-.45));X.fillStyle=q;X.strokeStyle=LINEA;X.lineWidth=.7;X.beginPath();X.roundRect(x,y,w,h,r);X.fill();X.stroke()}
function ball(x,y,rx,ry,c){const q=X.createRadialGradient(x+rx*.3,y-ry*.35,0,x,y,Math.max(rx,ry));q.addColorStop(0,tono(c,.35));q.addColorStop(.6,tono(c,0));q.addColorStop(1,tono(c,-.4));X.fillStyle=q;X.strokeStyle=LINEA;X.lineWidth=.9;X.beginPath();X.ellipse(x,y,rx,ry,0,0,TAU);X.fill();X.stroke()}
function dot(x,y,r,c){X.fillStyle=c;X.beginPath();X.arc(x,y,r,0,TAU);X.fill()}
function limb(x1,y1,x2,y2,w,c){X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(x1,y1);X.lineTo(x2,y2);X.stroke()}
function miembro(x1,y1,x2,y2,w,c){limb(x1,y1,x2,y2,w+.6,LINEA);limb(x1,y1,x2,y2,w,tono(c,-.15));limb(x1,y1-w*.15,x2,y2-w*.15,w*.4,tono(c,.2))}
function forma(p,c){X.fillStyle=tono(c,0);X.strokeStyle=LINEA;X.lineWidth=.7;X.beginPath();p.forEach(([x,y],i)=>i?X.lineTo(x,y):X.moveTo(x,y));X.closePath();X.fill();X.stroke()}
function bota(x,y){ball(x+1,y,5,3.8,'#3a2a1e');limb(x+3,y-2,x+3,y+2,.8,'#c9b08a')}
const CADENCIA={pistola:.28,subfusil:.09,rifle:.14,escopeta:.7,francotirador:1.1,ametralladora:.08,lanzacohetes:1,cuchillo:.42,garras:.8};
const RECARGA={pistola:1.2,subfusil:1.2,rifle:1.2,escopeta:1.2,francotirador:1.2,ametralladora:1.2,lanzacohetes:1.2};
const crearAnim=()=>({estado:'libre',t:0,walk:0,mov:0,tipo:'rifle',pose:null,dt:.016});
function pedir(a,ac){const e=a.estado,pasar=()=>{a.estado=ac;a.t=0};
  if(ac=='golpeado'||ac=='cambiar')return pasar();if(e=='golpeado'&&a.t<.18)return;
  if(ac=='atacar'){if(e=='atacar'&&a.t<CADENCIA[a.tipo])return;if(e=='cambiar'&&a.t<.18)return;pasar()}
  if(ac=='recargar'&&RECARGA[a.tipo]&&e!='recargar'){if(e=='atacar'&&a.t<CADENCIA[a.tipo]*.4)return;pasar()}}
function animar(o,a,en,dt){a.dt=dt;a.t+=dt;
  if(en.tipo&&en.tipo!=a.tipo){a.tipo=en.tipo;pedir(a,'cambiar')}if(en.recargar)pedir(a,'recargar');if(en.atacar)pedir(a,'atacar');
  const dur={atacar:CADENCIA[a.tipo]+.08,recargar:RECARGA[a.tipo],cambiar:.3,golpeado:.35}[a.estado];if(dur&&a.t>=dur){a.estado='libre';a.t=0}
  a.mov+=((en.mover?1:0)-a.mov)*(1-Math.exp(-10*dt));a.walk+=dt*9*a.mov;const s=a.estado;
  o.anim=a;o.walk=a.walk;o.mov=a.mov;o.tipo=a.tipo;o.cd=s=='atacar'?a.t+.001:0;o.kick=s=='atacar'&&a.tipo!='cuchillo'?.1*Math.exp(-14*a.t):0;
  o.rel=s=='recargar'?a.t/RECARGA[a.tipo]+.001:0;o.golpeado=s=='golpeado'?Math.sin(Math.min(1,a.t/.35)*Math.PI):0}
function clave(p,k){let i=1;while(i<k.length-1&&p>k[i][0])i++;const A=k[i-1],B=k[i];let f=Math.max(0,Math.min(1,(p-A[0])/(B[0]-A[0])));f=f*f*(3-2*f);return[A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f]}
const POSTURA={pistola:[[15,1.5],[14,-1.5],[7,11],[6,-11]],subfusil:[[13,7],[17,3],[3,15],[7,-12]],rifle:[[13,9.5],[20,5],[1,17],[8,-13]],escopeta:[[12,10],[20,5],[0,18],[8,-13]],francotirador:[[12,9.5],[19,4.5],[2,17],[8,-13]],ametralladora:[[6,13],[15,6],[-6,17],[5,-11]],lanzacohetes:[[13,10],[17,7],[3,18],[7,-11]],cuchillo:[[15,9],[10,-6],[5,16],[5,-13]]};
const guante=(x,y)=>{ball(x,y,3.1,3,'#2a241c');limb(x+.5,y-1.5,x+2,y-1.5,1,tono('#5a5040',0))};
/* brazos y manos; el arma se dibuja después, por encima de todo */
function brazos(o,manga,piel,tipo){
  const S=[[-1,11.5],[-1,-11.5]],A=o.anim,p=o.rel||0,rec=p>0&&tipo!='cuchillo';let [mr,ml,er,el]=POSTURA[tipo].map(q=>[...q]);
  mr[0]+=3;ml[0]+=3;er[0]+=1;el[0]+=1;if(tipo!='pistola'&&tipo!='cuchillo'){ml[0]-=2.5;el[0]-=3}else el[0]-=1.5;el[1]+=.5;
  if(rec){ml=clave(p,[[0,...ml],[.22,mr[0]+7,mr[1]-1],[.48,-1,-15],[.75,mr[0]+7,mr[1]-1],[.88,mr[0]+2,mr[1]-4],[1,...ml]]);el=[5,-15]}
  if(A){const meta=[mr,ml,er,el].flat(),f=1-Math.exp(-22*A.dt);A.pose=A.pose?A.pose.map((v,i)=>v+(meta[i]-v)*f):meta;const q=A.pose;mr=[q[0],q[1]];ml=[q[2],q[3]];er=[q[4],q[5]];el=[q[6],q[7]]}
  const d=tipo=='cuchillo'?0:-(o.kick||0)*50;mr[0]+=d;ml[0]+=d;
  [mr,ml].forEach((m,i)=>{const e=i?el:er;miembro(S[i][0],S[i][1],e[0],e[1],6.4,manga);miembro(e[0],e[1],m[0],m[1],5,manga);ball(e[0],e[1],3,3,'#3a3426');limb(m[0]+(e[0]-m[0])*.3,m[1]+(e[1]-m[1])*.3,m[0]+(e[0]-m[0])*.2,m[1]+(e[1]-m[1])*.2,5.4,tono(piel,-.1))});
  guante(mr[0],mr[1]+1);guante(ml[0],ml[1]+1);
  for(const k of [-1,1]){ball(-1,11.5*k,5.6,5,manga);box(-4,11.5*k-2.5,6,5,'#5c5436',2);limb(-3,11.5*k,1,11.5*k,1,tono('#d8c48a',0))}
  o.mano=mr}
/* cada pose se pinta una sola vez y luego se reutiliza: mucho más liviano */
const poses=new Map(),q=(v,p)=>Math.round((v||0)/p)*p;
function body(o,kind){
  const p={k:o.k||0,tipo:o.tipo||'rifle',walk:(o.mov??1)>.5?q(((o.walk%TAU)+TAU)%TAU,TAU/10):0,mov:(o.mov??1)>.5?1:0,cd:q(o.cd,.07),rel:q(o.rel,.08),kick:q(o.kick,.04),flash:o.flash>0?1:0};
  const luz=kind=='bomba'&&Math.sin(performance.now()/1000*18)>0,llave=[kind,luz,...Object.values(p)].join();
  let im=poses.get(llave);if(!im){if(poses.size>350)poses.clear();im=pintar(p,kind,luz);poses.set(llave,im)}
  const s=kind=='jefe'?2.1:1;g.fillStyle='#0004';g.beginPath();g.ellipse(o.x+4,o.y+6,o.r+4,o.r+3,0,0,TAU);g.fill();
  g.save();g.translate(o.x,o.y);g.rotate(o.a);g.translate(-(o.golpeado||0)*5,0);g.scale(s,s);g.drawImage(im,-L,-L,2*L,2*L);g.restore()}
function pintar(o,kind,luz){
  const t=0,sw=Math.sin(o.walk)*9*(o.mov??1),br=Math.sin(t*3)*.6,sol=kind=='yo'||kind=='tirador';
  const [skin,cloth,leg]={yo:['#e0ab7d',SKINS[o.k||0][1],'#2c3a44'],bestia:['#8fa650','#5d5a44','#3b4722'],tirador:['#d69a72','#8c4232','#4a2a22'],bomba:['#e8c33a','#b23a24','#4a2a12'],jefe:['#c9835c','#4c3152','#2c1c30']}[kind];
  FL=o.flash>0;X=cx;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,capa.width,capa.height);X.setTransform(ES,0,0,ES,L*ES,L*ES);
  for(const [k,d] of [[-1,sw],[1,-sw]]){miembro(-2,6*k,d,7*k,6,leg);bota(d+1,7*k)}
  if(sol){box(-14,-8,7,16,kind=='yo'?'#6b5a32':'#4d3d28',3);box(-15,-5,3,10,'#3a2f1c');limb(-13,-6,-13,6,.8,'#d8c48a')}
  ball(0,0,9.5+br,14+br,cloth);
  if(sol){for(const k of [-1,1])limb(-6,9*k,6,9*k,3,tono('#2a241c',0));box(-3,-13,5,4,'#7a6840');box(-3,9,5,4,'#7a6840');dot(3,-9,1,'#f4cf62')}
  if(kind=='jefe'){for(const k of [-1,1]){ball(-1,13*k,7,6,'#77808c');for(const [px,py] of [[-4,17],[1,19],[5,15]])forma([[px-2,py*k],[px,(py+5)*k],[px+2,py*k]],'#f3ead0');dot(-1,13*k,1.3,'#f4cf62')}box(-11,-7,5,14,'#77808c',2);limb(-7,-10,6,10,2,tono('#f4cf62',0))}
  if(kind=='bestia'){forma([[-9,-6],[-3,-11],[-4,-5],[2,-7],[-2,-1]],'#8fa650');limb(-6,4,0,9,2.2,tono('#7a1f18',0));for(let i=0;i<3;i++)limb(-8,-3+i*3,-5,-2+i*3,.9,tono('#e8e0c0',0));
    const golpe=o.cd?clave(o.cd/.8,[[0,0,0],[.3,-6,0],[.45,11,0],[.65,8,0],[1,0,0]])[0]:0;
    for(const k of [-1,1]){const mx=15+golpe-sw*k*.4;miembro(0,12*k,mx*.55,14*k,6,cloth);miembro(mx*.55,14*k,mx,8*k,5,skin);ball(mx+1,8*k,3.8,3.8,skin);for(let i=-1;i<2;i++)forma([[mx+3,8*k+i*3-1],[mx+10,8*k+i*4],[mx+3,8*k+i*3+1]],'#f3ead0')}}
  else if(kind=='bomba'){for(const k of [-1,1]){miembro(0,11*k,9-sw*k*.5,13*k,5,cloth);ball(10-sw*k*.5,13*k,3,3,skin)}
    for(const y of [-9,-3,3,9]){box(-15,y-2.8,12,5.6,'#c2321f',2.5);box(-11,y-2.8,2,5.6,'#e8d9a8',0)}box(-9,-12,3,24,'#2a241c');const on=luz;dot(-7,0,2.6,on?'#ff3b1a':'#5a120a');limb(-8,-11,4,-6,1,'#222')}
  else if(sol)brazos(o,cloth,skin,o.tipo||'rifle');
  else{miembro(0,11,9,6,7,cloth);miembro(0,-11,11,-9,7,cloth);miembro(11,-9,19,0,6,cloth);ball(12,6,3.5,3.5,'#2a241c');ball(21,3,3.5,3.5,'#2a241c')}
  if(!sol)for(const k of [-1,1]){ball(0,10.5*k,5.2,4.8,kind=='bestia'?'#5d5a44':cloth);limb(-3,11*k,2,13*k,.7,tono(cloth,-.45))}
  if(sol){for(const k of [-1,1]){box(-7,7*k-2,5,4,'#6b5a32');dot(-4.5,7*k,.7,'#e8d9a8');limb(-3,6*k,4,9*k,1.6,tono('#2a241c',0))}box(-10,-3,4,6,'#3a4434')}
  if(kind=='jefe')for(const k of [-1,1])for(const x of [-6,-2,2])dot(x,9*k,.8,'#c9ced6');
  if(kind=='bestia'){ball(-5,-7,2.6,2,'#8fa650');dot(-5,-7,.9,tono('#7a1f18',0))}
  ball(1,0,6,6,skin);ball(2,0,sol?6.2:8,sol?6.2:8,skin);
  if(kind=='bestia'){ball(1,-1,6,5,'#7d9446');limb(-4,-3,3,-1,1,tono('#5a2018',0));dot(0,2,2.2,tono('#c26a6a',0));for(const y of [-3,3]){dot(7,y,2.4,'#ffe14d44');dot(7.5,y,1.4,'#ffe14d')}box(8.5,-2,2,4,'#3a1410');for(const y of [-1,1])dot(9.5,y,.6,'#f3ead0')}
  else if(kind=='bomba'){ball(1,0,8,8,'#e8c33a');limb(-5,0,7,0,2.5,tono('#1d1b1a',0));box(6,-5,3,10,'#2a2e33');dot(8,-2.5,1.2,'#5fd4ff');dot(8,2.5,1.2,'#5fd4ff')}
  else if(kind=='jefe'){ball(1,0,8.5,8.5,'#3a3340');box(5,-5,4,10,'#1d1b1a');dot(8,0,3,'#ff3b1a44');box(7,-3.5,1.8,7,'#ff3b1a');for(const k of [-1,1])forma([[-1,6*k],[7,14*k],[16,13*k],[8,10*k],[4,5*k]],'#f3ead0');limb(-6,0,4,0,2,tono('#f4cf62',0))}
  else{ball(0,0,7,7.2,kind=='yo'?cloth:'#59603a');for(const [x,y,r] of [[-3,-3,2.2],[1,3.5,2],[-4,2,1.4],[2,-4,1.3]])dot(x,y,r,'#1f2a1466');limb(-7,0,6,0,1.6,tono('#2a241c',0));box(4.5,-5,3,10,'#1d2b33',1.5);limb(6.5,-3.5,6.5,-1,.9,'#9fe8ff');ball(-1,-8,2.5,2,'#2a2e33');limb(0,-9,7,-6,.8,'#222');if(kind=='yo')dot(-3,3,1.8,'#f4cf62');else box(-4,2,4,3,'#c2321f')}
  bx.globalCompositeOperation='source-over';bx.clearRect(0,0,borde.width,borde.height);bx.drawImage(capa,0,0);bx.globalCompositeOperation='source-in';bx.fillStyle='#140d09';bx.fillRect(0,0,borde.width,borde.height);X=cx;
  const fin=lienzo(),f=fin.getContext('2d');for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])f.drawImage(borde,dx*ES,dy*ES);f.drawImage(capa,0,0);FL=false;return fin}
return{body,animar,crearAnim}})();
