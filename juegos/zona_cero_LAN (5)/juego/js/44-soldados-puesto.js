/* Soldados de Último Puesto, sin sus armas.
   El paso usa la fase de Zona Cero (wp), que avanza con la distancia recorrida.
   Así el ciclo de caminar sigue la velocidad del juego y no un reloj aparte.
   Las manos llegan a los agarres de las 104 armas. El arma de Zona Cero se dibuja encima. */
(function(){
  const OSC='#14110d';
  function ruta(g,f,c){g.beginPath();f();g.fillStyle=c;g.fill()}
  function ova(g,c,x,y,rx,ry,an){ruta(g,()=>g.ellipse(x,y,rx,ry,an||0,0,7),c)}
  function caja(g,c,x,y,w,h,r){ruta(g,()=>g.roundRect(x,y,w,h,r==null?1:r),c)}
  function linea(g,c,w,pts){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(pts[0][0],pts[0][1]);if(pts.length===3)g.quadraticCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1]);else for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.stroke()}
  function volumen(g,x,y,rx,ry){const q=g.createRadialGradient(x+rx*.3,y-ry*.3,0,x,y,Math.max(rx,ry));q.addColorStop(0,'#ffffff30');q.addColorStop(.6,'#0000');q.addColorStop(1,'#0007');ova(g,q,x,y,rx,ry)}
  function torso(g){g.beginPath();g.moveTo(5,-5);g.bezierCurveTo(6,-9,4,-12.5,0,-12);g.bezierCurveTo(-5,-11.5,-7,-6,-7,0);g.bezierCurveTo(-7,6,-5,11.5,0,12);g.bezierCurveTo(4,12.5,6,9,5,5);g.closePath()}
  function manga(lado,mano){const s=[-.5,8.8*lado],dx=mano[0]-s[0],dy=mano[1]-s[1],d=Math.hypot(dx,dy)||1,f=Math.max(2.5,9-d*.3);return [s,[s[0]+dx*.45-dy/d*f*lado,s[1]+dy*.45+dx/d*f*lado],[mano[0]-dx/d*1.6,mano[1]-dy/d*1.6]]}
  function mezcla(a,b,t){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16),m=(x,y)=>Math.round(x+(y-x)*t);return '#'+[16,8,0].map(s=>m(pa>>s&255,pb>>s&255).toString(16).padStart(2,'0')).join('')}
  function cabeza(g,tipo,casco,tela,fl){
    if(fl){ova(g,'#fff',.3,0,6.2,5.8);return}
    ova(g,'#0005',0,1.2,7,6.6);
    ova(g,OSC,5.4,0,3.2,3.5);ova(g,'#c28e69',5.4,0,2.7,3);ova(g,'#a06f50',8,0,1,.9);
    for(const k of [-1,1])ova(g,'#2a1c12',6.6,1.3*k,.45,.5);
    if(tipo==='cap'){ova(g,OSC,4.4,0,3,5);ova(g,'#4a4332',4.4,0,2.5,4.5);ova(g,OSC,0,0,6,5.9);ova(g,casco,0,0,5.5,5.4);linea(g,tela,1.5,[[3.6,-3.8],[5,0],[3.6,3.8]]);ova(g,'#9c7c34',3,0,.9,.9);volumen(g,0,0,5.5,5.4);return}
    const base=tipo==='med'?'#b4b0a6':casco;
    ova(g,OSC,.3,0,6.4,6.1);ova(g,base,.3,0,5.9,5.6);
    g.save();g.beginPath();g.ellipse(.3,0,5.9,5.6,0,0,7);g.clip();
    for(let i=0;i<9;i++)ova(g,i%2?'#00000030':'#ffffff18',-4+(i*37%9),-4+(i*23%9),2.2,1.3,i);
    g.restore();
    volumen(g,.3,0,5.9,5.6);linea(g,'#2a2318',1.5,[[-2.6,-5],[-1.6,0],[-2.6,5]]);
    for(const k of [-1,1]){caja(g,OSC,1.6,4.6*k-1.1,2.4,2.2,.5);ova(g,'#8b8f93',2.8,4.6*k,.5,.5)}
    if(tipo==='med'){caja(g,'#8a3032',-2.6,-.8,4.6,1.6,.2);caja(g,'#8a3032',-1.1,-2.3,1.6,4.6,.2)}
    if(tipo==='enemigo')linea(g,'#7a2a22',1.3,[[-2,-5.3],[-.8,0],[-2,5.3]]);
  }
  function cuerpo(g,tipo,tela,chaleco,brazos,fl){
    const c=fl?'#fff':tela,v=fl?'#fff':chaleco;
    caja(g,OSC,-11.6,-6.1,6.6,12.2,2.6);caja(g,v,-11,-5.5,6,11,2.2);
    torso(g);g.strokeStyle=OSC;g.lineWidth=1.3;g.stroke();
    brazos.forEach(q=>linea(g,OSC,6,q));
    torso(g);g.fillStyle=c;g.fill();
    brazos.forEach(q=>linea(g,c,4.8,q));
    if(!fl){
      g.save();torso(g);g.clip();
      for(let i=0;i<18;i++)ova(g,i%2?'#00000026':'#ffffff14',-7+(i*53%13),-12+(i*29%25),2.4,1.2,i);
      volumen(g,0,0,9,13.5);g.restore();
      caja(g,v,-5.4,-7.2,10,14.4,3.6);
      brazos.forEach(q=>{linea(g,c,4.5,q);linea(g,'#ffffff24',1.5,q)});
      brazos.forEach(q=>{
        const en=t=>[0,1].map(i=>(1-t)*(1-t)*q[0][i]+2*(1-t)*t*q[1][i]+t*t*q[2][i]);
        const ante=[en(.5),en(.66),en(.83),en(1)];
        linea(g,OSC,4.6,ante);linea(g,'#b9845f',3.5,ante);linea(g,'#e2b08a',1.1,ante);
      });
      caja(g,OSC,-8.8,-10.6,4.6,5,1.2);caja(g,'#343a30',-8.3,-10.1,3.6,4,.8);linea(g,OSC,.8,[[-8,-9],[-14,-14.5]]);
      caja(g,OSC,-10.6,6.4,4.4,5,1.6);caja(g,'#4d5638',-10.1,6.9,3.4,4,1.2);
      if(tipo==='med'){caja(g,'#8a3032',-2.2,8.4,2.4,4,.4);caja(g,'#8a3032',-9.2,-1,3.4,2,.2)}
      if(tipo==='enemigo')linea(g,'#7a2a22',1.4,[[-4,-6],[-4,6]]);
    }
  }
  window.zcPuestoSoldado=function(g,o){
    const fl=!!o.fl,mv=Math.max(0,Math.min(1,o.mv||0)),paso=o.ph||0;
    const enemigo=o.en,tipo=o.ro==='md'?'med':o.kt==='P'?'cap':enemigo?'enemigo':'aliado';
    const tela=fl?'#fff':mezcla(o.c||'#5d6344',enemigo?'#5c4a3c':'#5d6344',.35);
    const casco=fl?'#fff':(o.h||'#40432d');
    const chaleco=fl?'#fff':mezcla(casco,'#2a241c',.35);
    const H=[(o.rx||12)+(o.rk||0),(o.ry||6)+(o.sy||0)];
    const I=[(o.lx||12)+(o.rk||0),(o.ly||-6)+(o.sy||0)];
    if(o.sd){g.lineWidth=5;g.strokeStyle=fl?'#fff':'#cfe3ea';g.beginPath();g.arc(0,0,19,-1.05,1.05);g.stroke()}
    ova(g,'#00000038',1,2.5,11,14);
    for(const l of [-1,1]){
      const px=Math.sin(paso)*7*l*mv;
      linea(g,OSC,5.4,[[-1,4.5*l],[px+1,4.8*l]]);
      linea(g,fl?'#fff':'#35342a',4.2,[[-1,4.5*l],[px+1,4.8*l]]);
      ova(g,OSC,px+2.5,4.8*l,3.4,2.5);ova(g,fl?'#fff':'#2b2118',px+2.5,4.8*l,2.8,1.9);
    }
    const brazos=[manga(-1,I),manga(1,H)];
    cuerpo(g,tipo,tela,chaleco,brazos,fl);
    if(!fl)for(const m of [I,H]){caja(g,OSC,m[0]-2.5,m[1]-2.3,5,4.6,1.7);caja(g,'#3b362c',m[0]-2,m[1]-1.8,4,3.6,1.3)}
    g.save();g.translate(-1,0);g.scale(.88,.88);cabeza(g,tipo,casco,tela,fl);g.restore();
  };
})();
