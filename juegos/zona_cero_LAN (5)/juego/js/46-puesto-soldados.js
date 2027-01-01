/* Soldados cenitales: cargar después de 28-armas.js */
(function(){
  const T={cap:['#aaa48f','#85795a','semi'],cen:['#4c6478','#31465a','apoyo'],caz:['#566240','#3b4628','cerrojo'],
    gra:['#7d4036','#54271f','trinchera'],med:['#bdb9b0','#8a3032','pistola'],com:['#2b2b31','#9c7c34','luger'],
    aliado:['#5d6344','#40432d','carabina'],enemigo:['#5c4a3c','#3a2c24','tambor']};
  const A={luger:['corta',-5,-5],revolver:['corta',-6,-6],pistola:['corta',-5,-5],cerrojo:['larga',-8,18],trinchera:['larga',-7,19],
    tambor:['larga',-7,18],semi:['larga',-8,17],selva:['larga',-9,16],carabina:['larga',-9,17],franco:['larga',-4,20],
    apoyo:['pesada',-6,22],lanza:['hombro',-3,8],machete:['filo',-6,-6]};
  const E=.56,OSC='#14110d';
  const ruta=(g,f,c)=>{g.beginPath();f();g.fillStyle=c;g.fill()};
  const ova=(g,c,x,y,rx,ry,an=0)=>ruta(g,()=>g.ellipse(x,y,rx,ry,an,0,7),c);
  const caja=(g,c,x,y,w,h,r=1)=>ruta(g,()=>g.roundRect(x,y,w,h,r),c);
  function linea(g,c,w,pts){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(...pts[0]);
    if(pts.length==3)g.quadraticCurveTo(...pts[1],...pts[2]);else pts.slice(1).forEach(q=>g.lineTo(...q));g.stroke()}
  function volumen(g,x,y,rx,ry){const q=g.createRadialGradient(x+rx*.3,y-ry*.3,0,x,y,Math.max(rx,ry));q.addColorStop(0,'#ffffff30');q.addColorStop(.6,'#0000');q.addColorStop(1,'#0007');ova(g,q,x,y,rx,ry)}
  const torso=g=>{g.beginPath();g.moveTo(5,-5);g.bezierCurveTo(6,-9,4,-12.5,0,-12);g.bezierCurveTo(-5,-11.5,-7,-6,-7,0);g.bezierCurveTo(-7,6,-5,11.5,0,12);g.bezierCurveTo(4,12.5,6,9,5,5);g.closePath()};
  function manga(lado,mano){const s=[-.5,8.8*lado],dx=mano[0]-s[0],dy=mano[1]-s[1],d=Math.hypot(dx,dy)||1,f=Math.max(2.5,9-d*.3);
    return[s,[s[0]+dx*.45-dy/d*f*lado,s[1]+dy*.45+dx/d*f*lado],[mano[0]-dx/d*1.6,mano[1]-dy/d*1.6]]}
  function cabeza(g,tipo,c,e){
    ova(g,'#0005',0,1.2,7,6.6);
    ova(g,OSC,5.4,0,3.2,3.5);ova(g,'#c28e69',5.4,0,2.7,3);ova(g,'#a06f50',8,0,1,.9);for(const k of[-1,1])ova(g,'#2a1c12',6.6,1.3*k,.45,.5);
    if(tipo=='com'){ova(g,OSC,.3,0,6,5.9);ova(g,'#24242a',.3,0,5.5,5.4);ova(g,'#2e2e36',-1.2,-1.6,4,3.6,-.4);ova(g,'#9c7c34',3.6,-2.6,1.1,1.1);volumen(g,.3,0,5.5,5.4);return}
    if(tipo=='cap'){ova(g,OSC,4.4,0,3,5);ova(g,'#4a4332',4.4,0,2.5,4.5);ova(g,OSC,0,0,6,5.9);ova(g,c,0,0,5.5,5.4);linea(g,e,1.5,[[3.6,-3.8],[5,0],[3.6,3.8]]);ova(g,'#9c7c34',3,0,.9,.9);volumen(g,0,0,5.5,5.4);return}
    const base=tipo=='med'?'#b4b0a6':c;
    ova(g,OSC,.3,0,6.4,6.1);ova(g,base,.3,0,5.9,5.6);
    g.save();g.beginPath();g.ellipse(.3,0,5.9,5.6,0,0,7);g.clip();
    for(let i=0;i<9;i++)ova(g,i%2?'#00000030':'#ffffff18',-4+(i*37%9),-4+(i*23%9),2.2,1.3,i);
    if(tipo=='caz')for(let i=0;i<14;i++)ova(g,i%2?'#3b4628':'#77724c',-5+(i*31%10),-5+(i*17%10),1.9,.8,i*1.7);
    g.restore();g.save();g.beginPath();g.ellipse(.3,0,5.7,5.4,0,0,7);g.clip();for(let i=-8;i<=8;i+=2.4){linea(g,'#0000003d',.35,[[i-5,-6],[i+5,6]]);linea(g,'#0000003d',.35,[[i+5,-6],[i-5,6]])}g.restore();
    volumen(g,.3,0,5.9,5.6);linea(g,'#2a2318',1.5,[[-2.6,-5],[-1.6,0],[-2.6,5]]);
    for(const k of[-1,1]){caja(g,OSC,1.6,4.6*k-1.1,2.4,2.2,.5);ova(g,'#8b8f93',2.8,4.6*k,.5,.5)}
    linea(g,'#00000055',.6,[[3,-4.6],[5.2,0],[3,4.6]]);
    if(tipo=='med'){caja(g,'#8a3032',-2.6,-.8,4.6,1.6,.2);caja(g,'#8a3032',-1.1,-2.3,1.6,4.6,.2)}
    if(tipo=='cen')linea(g,'#1c262d',1.4,[[3.9,-3.6],[5.8,0],[3.9,3.6]]);
    if(tipo=='enemigo')linea(g,'#7a2a22',1.3,[[-2,-5.3],[-.8,0],[-2,5.3]]);
  }
  function cuerpo(g,tipo,c,e,brazos){
    const v=tipo=='med'||tipo=='com'?'#57544a':e;
    caja(g,OSC,-11.6,-6.1,6.6,12.2,2.6);caja(g,v,-11,-5.5,6,11,2.2);linea(g,'#00000050',.5,[[-8.6,-5],[-8.6,5]]);
    torso(g);g.strokeStyle=OSC;g.lineWidth=1.3;g.stroke();
    brazos.forEach(q=>linea(g,OSC,6,q));
    torso(g);g.fillStyle=c;g.fill();
    brazos.forEach(q=>linea(g,c,4.8,q));brazos.forEach(q=>linea(g,'#ffffff16',1.6,q));
    g.save();torso(g);g.clip();
    for(let i=0;i<26;i++)ova(g,i%2?'#00000026':'#ffffff14',-7+(i*53%13),-12+(i*29%25),2.4,1.2,i);
    volumen(g,0,0,9,13.5);g.restore();
    caja(g,'#00000066',-5.15,-6.85,10.3,14.9,3.7);
    caja(g,v,-5.4,-7.2,10,14.4,3.6);
    caja(g,'#00000030',-5.4,-7.2,10,14.4,3.6);linea(g,'#ffffff20',.5,[[-3.6,-6.4],[2.8,-6.4]]);
    brazos.forEach(q=>{const sh=q.map(p=>[p[0],p[1]+2]);linea(g,'#14110d99',5.5,sh);linea(g,c,4.5,q);linea(g,'#ffffff24',1.5,q)});
    brazos.forEach(([s,m,f])=>{const en=t=>[0,1].map(i=>(1-t)*(1-t)*s[i]+2*(1-t)*t*m[i]+t*t*f[i]),ante=[en(.5),en(.66),en(.83),en(1)];
      linea(g,OSC,4.6,ante);linea(g,'#b9845f',3.5,ante);linea(g,'#e2b08a',1.1,ante);
      const corte=(t,w,col,l)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(...en(t));g.lineTo(...en(t+l));g.stroke()};
      corte(.47,5,OSC,.09);corte(.48,4.4,c,.07);corte(.82,3.9,'#1d1b18',.05);
      for(const t of[.25,.36]){const q=en(t);linea(g,'#00000045',.6,[[q[0]-1.3,q[1]-.8],[q[0]+.5,q[1]+1.1]])}});
    caja(g,OSC,-8.8,-10.6,4.6,5,1.2);caja(g,'#343a30',-8.3,-10.1,3.6,4,.8);linea(g,OSC,.8,[[-8,-9],[-14,-14.5]]);
    caja(g,OSC,-10.6,6.4,4.4,5,1.6);caja(g,'#4d5638',-10.1,6.9,3.4,4,1.2);linea(g,'#2a2318',.8,[[-10,8.9],[-6.8,8.9]]);
    for(const k of[-1,1]){linea(g,'#00000055',.6,[[-4.5,8.2*k],[-.5,11*k],[3.6,8.6*k]]);linea(g,v,1.6,[[-1,6.6*k],[-.6,10.6*k]]);linea(g,'#c9a85a',.5,[[-.9,9.4*k],[-.8,10.2*k]])}
    linea(g,'#2a2318',1.8,[[-6,-6.6],[-6.6,0],[-6,6.6]]);for(const k of[-5,-1.6,1.8]){caja(g,OSC,-7.6,k,3,3.2,.6);caja(g,v,-7.2,k+.35,2.2,2.5,.4);linea(g,'#c9a85a',.45,[[-6.1,k+.7],[-6.1,k+1.5]])}
    linea(g,'#00000070',.8,[[3.4,-5],[5.4,0],[3.4,5]]);linea(g,'#ffffff30',.4,[[-4,-3],[2,-3]]);linea(g,'#00000045',.5,[[-4,0],[3.6,0]]);
    for(const k of[-1,1]){linea(g,v,2.3,[[-6,4.4*k],[0,7.4*k],[5,5.6*k]]);caja(g,v,2.6,3.6*k-1.6,3.4,3.2,.7)}
    if(tipo=='cen')for(const k of[-1,1])ova(g,'#ffffff1c',-1,9.6*k,3.4,2.2);
    if(tipo=='com')for(const k of[-1,1])caja(g,'#9c7c34',-2.4,9.3*k-1,4,2,.6);
    if(tipo=='med'){caja(g,'#8a3032',-2.2,8.4,2.4,4,.4);caja(g,'#8a3032',-9.2,-1,3.4,2,.2);caja(g,'#8a3032',-8.5,-1.7,2,3.4,.2)}
    if(tipo=='gra')for(const k of[-4,0,4])ova(g,'#353d25',-10,k,1.7,1.7);
    if(tipo=='caz')for(let i=0;i<20;i++)ova(g,i%3?'#3b4628':'#77724c',-11+(i*7%10),-11+(i*11%23),2.1,.7,i*1.3);
  }
  window.zcSoldado=function(x,y,a,s=1,o={},g){
    const tipo=T[o.tipo]?o.tipo:'cap',[c,e,rec]=T[tipo],lib=window.ZC_ARMERIA;
    const id=A[o.arma]?o.arma:rec,w=lib.armas.find(q=>q.id==id),k=lib.skins.find(q=>q[0]==o.skin)||lib.skins[0];
    const[post,emp,apo]=A[id],r=o.retroceso||0,p=o.paso||0,rc=o.recarga||0,go=Math.sin((o.golpe||0)*Math.PI);
    g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
    ova(g,'#00000038',1,2.5,11,14);
    for(const l of[-1,1]){const px=Math.sin(p)*7*l;linea(g,OSC,5.4,[[-1,4.5*l],[px+1,4.8*l]]);linea(g,'#35342a',4.2,[[-1,4.5*l],[px+1,4.8*l]]);ova(g,OSC,px+2.5,4.8*l,3.4,2.5);ova(g,'#2b2118',px+2.5,4.8*l,2.8,1.9)}
    const H={corta:[15,.8],larga:[10,8],pesada:[5,8.5],hombro:[9,10],filo:[10,8.5]}[post].slice();
    H[0]+=post=='filo'?go*8:-r*3;if(post=='filo')H[1]-=go*7;
    const O=[H[0]-emp*E,H[1]];
    let I=post=='corta'?[H[0]-.8,H[1]-2]:post=='filo'?[9,-6]:[Math.min(17,O[0]+apo*E),H[1]-1];
    if(rc&&post!='filo'){const f=Math.sin(rc*Math.PI);I=[I[0]*(1-f)-3*f,I[1]*(1-f)-11*f]}
    cuerpo(g,tipo,c,e,[manga(-1,I),manga(1,H)]);
    for(const m of[I,H]){caja(g,OSC,m[0]-2.5,m[1]-2.3,5,4.6,1.7);caja(g,'#3b362c',m[0]-2,m[1]-1.8,4,3.6,1.3);for(const d of[-.6,.6])linea(g,OSC,.35,[[m[0]-.2,m[1]+d],[m[0]+2,m[1]+d]])}
    if(!o.sinArma&&w)lib.dibujar(g,O[0],O[1],post=='filo'?-go*.9:0,E,w,k,{fogonazo:o.fogonazo});
    if(post!='filo')for(const m of[H,I])linea(g,'#2b2822',1.2,[[m[0]-.4,m[1]+1.7],[m[0]+1.3,m[1]+1.3]]);
    g.save();g.translate(-1,0);g.scale(.88,.88);cabeza(g,tipo,c,e);g.restore();
    g.restore();
  };
  window.zcPuestoManos=function(arma,retroceso,recarga){
    const id=A[arma]?arma:'carabina',[post,emp,apo]=A[id],r=retroceso||0,rc=recarga||0;
    const H={corta:[15,.8],larga:[10,8],pesada:[5,8.5],hombro:[9,10],filo:[10,8.5]}[post].slice();
    H[0]-=r*3;
    const O=[H[0]-emp*E,H[1]];
    let I=post=='corta'?[H[0]-.8,H[1]-2]:post=='filo'?[9,-6]:[Math.min(17,O[0]+apo*E),H[1]-1];
    if(rc&&post!='filo'){const f=Math.sin(rc*Math.PI);I=[I[0]*(1-f)-3*f,I[1]*(1-f)-11*f]}
    return{derecha:H,izquierda:I,origen:O,post:post};
  };
  window.ZC_SOLDADOS={tipos:Object.keys(T),armas:Object.keys(A),recomendada:t=>T[t][2]};
})();
