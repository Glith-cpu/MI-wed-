/* ===== Mejoras de soldados y armas =====  Cargar DESPUÉS de 28-armas.js y del archivo de soldados.
   Opciones nuevas de zcSoldado: dano 0-1 (destello de golpe), vida 0-1 (barra), muerto 0-1 (caída) */
(function(){
  const lib=window.ZC_ARMERIA,base=window.zcSoldado;
  if(!lib||!base)return console.warn('30-mejoras: carga primero la armería y los soldados');

  /* ---- armas y skins nuevas (salen solas en la Armería) ---- */
  const nueva=(id,n,era,tag,fx,pz)=>lib.armas.push({id,n,era,tag,fx,pz:pz.split('|')});
  nueva('compacto','Subfusil compacto','Moderna','Veloz',{sv:1.14},
    'd s -16:1 -8:1|f s -18:3 -15:3.2|d s -8:3.2 10:3.2|f r -2 2 4 5|d r 2 2.5 3 8|m s 10:1.8 20:1.8|d s 20:2.4 27:2.4|d t -6 9|a o 4 -2 0.8');
  nueva('doble','Escopeta de dos cañones','1ª Guerra','Demoledor',{dm:1.25,sv:.94},
    'f s -23:4 -19:4.2 -8:2.2 -3:3|a s -23:4 -21.5:4.1|d s -3:3.6 8:3.6|m r 8 -2.6 24 2.3|m r 8 0.3 24 2.3|f s 9:3 11:3.4 20:3|a r 30 -3 1.4 6|a o 1 -1.5 0.9|a o 1 1.5 0.9');
  nueva('ligera','Ametralladora ligera','2ª Guerra','Arrasador',{dm:1.15,sv:.92},
    'f s -23:3.8 -19:4.2 -10:2.4|d s -10:3.4 12:3.4|a r -1 2.5 8 7|d r 0 3.5 6 5|m s 12:2 40:1.6|d s 14:2.8 28:2.8|d o 17 0 0.9|d o 21 0 0.9|d o 25 0 0.9|d p 34,-1 27,-6 29,-6.6 36,-1|d p 34,1 27,6 29,6.6 36,1|d s 40:2.4 44:2.4|d t -6 8');
  lib.skins.push(['car','Carmesí','#6e2320','#2a0f0e','#2f2a2b','#b08a4a'],['noc','Nocturno','#23272e','#3a4250','#2b2f36','#4f8f9a']);
  // cada arma nueva usa la postura de una existente
  const POSTURA={compacto:'tambor',doble:'trinchera',ligera:'apoyo'};

  /* ---- armas dibujadas una sola vez y guardadas: mucho menos trabajo por cuadro ---- */
  const original=lib.dibujar,cache={},R=6,X=60,Y=20,puntas={};
  /* ---- detalle por arma: mira, visor, ventana de expulsión, estrías, correa, cinta, cartuchos ---- */
  // mira trasera x, ventana x, estrías [x1,x2], correa [x1,x2], visor [x,largo], cinta x, cartuchos x
  const DET={luger:{m:1,v:3,e:[-6,0]},revolver:{m:0,e:[-7,-3]},cerrojo:{m:11,v:-1,e:[-9,-3],c:[-18,26],o:[-9,20]},
    trinchera:{m:8,v:2,e:[14,24],c:[-18,22],s:-19},tambor:{m:9,v:1,e:[14,21],c:[-16,19]},semi:{m:10,v:1,e:[-8,-4],c:[-19,23]},
    apoyo:{m:11,v:3,e:[-19,-12],c:[-17,27],t:6},selva:{m:5,v:0,e:[9,20],c:[-16,25]},carabina:{m:6,v:1,e:[13,24],c:[-14,27],o:[-3,10],red:1},
    pistola:{m:-2,v:6,e:[-6,-4]},franco:{m:16,v:5,e:[-22,-12],c:[-20,16],o:[-8,22]},lanza:{m:12,c:[-18,14]},
    compacto:{m:8,v:0,e:[-17,-13]},doble:{m:9,e:[10,19],c:[-18,20],s:-18},ligera:{m:11,v:2,e:[-18,-12],c:[-17,27],t:4}};
  function detalles(g,w){
    const d=DET[w.id];if(!d){g.strokeStyle='#fff9';g.lineWidth=.3;g.beginPath();g.moveTo(5,1);g.lineTo(25,1.4);g.stroke();return}
    const caja=(c,x,y,a,b,r=.4)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,a,b,r);g.fill()};
    const punto=(c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
    const raya=(c,an,...q)=>{g.strokeStyle=c;g.lineWidth=an;g.lineCap='round';g.beginPath();g.moveTo(q[0],q[1]);
      q.length==8?g.bezierCurveTo(...q.slice(2)):g.lineTo(q[2],q[3]);g.stroke()};
    if(d.e)for(let x=d.e[0];x<=d.e[1];x+=1.1){raya('#0007',.3,x,-1.8,x+1,1.8);raya('#fff2',.2,x+.4,-1.8,x+1.4,1.8)}
    if(d.v!==undefined){caja('#0b0a09',d.v,-1.7,4.6,1.5);caja('#c9a85a',d.v+.5,-1.4,2.6,.8);raya('#fff8',.25,d.v,-1.9,d.v+4.4,-1.9)}
    const fin=w.id=='lanza'?40:punta(w);
    if(w.id!='lanza'){caja('#111',fin-3,-.45,2.4,.9);punto('#000',fin-.3,0,.55);punto('#fff9',fin-2.4,0,.28)}
    caja('#111',d.m,-2,1.3,4);caja('#9aa0a6',d.m+.35,-.35,.6,.7,.1);
    for(const x of[d.m-5,d.m+4]){punto('#b9b3a4',x,1.9,.6);raya('#222',.22,x-.4,1.6,x+.4,2.2)}
    if(w.id!='lanza'&&w.id!='doble'){raya('#0008',.9,d.m+6,0,fin-5,0);raya('#ffffff55',.25,d.m+6,-.2,fin-5,-.2);for(let x=d.m+8;x<d.m+17&&x<fin-6;x+=1.6)raya('#000a',.35,x,-.9,x,.9)}
    if(d.o){const[x,l]=d.o;caja('#0d0d0f',x+2,-1,2,3.2);caja('#0d0d0f',x+l-5,-1,2,3.2);caja('#0d0d0f',x,-1.9,l,3.4,1.4);
      caja('#3a3d42',x+.4,-1.5,l-.8,1.1,.5);caja('#0d0d0f',x-1.5,-2.4,3.4,4.4,1);caja('#0d0d0f',x+l-2,-2.6,4,4.8,1.2);
      punto(d.red?'#ff3b2f':'#63c6e8',x+l+1,-.2,1.1);punto('#fff',x+l+.6,-.7,.35)}
    if(d.t!==undefined)for(let i=0;i<6;i++){const x=d.t,y=3+i*1.35;caja('#3a3324',x-2.6,y,5.6,1.1,.3);caja('#d9b25a',x-2.2,y+.15,3.8,.8,.3);caja('#b87333',x+1.6,y+.25,1.3,.6,.3)}
    g.globalCompositeOperation='source-atop';for(let i=0;i<14;i++){const x=-16+(i*29%42),y=-2+(i*13%4);raya('#fff3',.15,x,y,x+1.2,y-.35)}   /* rayones */
    g.globalCompositeOperation='source-over';
  }
  function imagen(w,k){
    const key=w.id+k[0];if(cache[key])return cache[key];
    const c=document.createElement('canvas');c.width=130*R;c.height=40*R;
    const q=c.getContext('2d');original(q,X*R,Y*R,0,R,w,k);q.setTransform(R,0,0,R,X*R,Y*R);detalles(q,w);return cache[key]=c;
  }
  const punta=w=>puntas[w.id]??=Math.max(...w.pz.map(t=>{const[,f,...v]=t.split(' ');
    return f=='s'?Math.max(...v.map(s=>+s.split(':')[0])):f=='p'?Math.max(...v.map(s=>+s.split(',')[0])):f=='r'?+v[0]+ +v[2]:0}));
  let cambio=null;   // arma nueva que se está dibujando en manos de un soldado
  lib.dibujar=function(g,x,y,a,s,w,k,o={}){
    w=cambio||w;g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.translate(-(o.retroceso||0)*4,0);
    g.drawImage(imagen(w,k),-X,-Y,130,40);
    if(o.fogonazo&&w.id!='machete'){
      const atras=w.id=='lanza',m=atras?-32:punta(w),d=atras?-1:1,f=.8+Math.random()*.5;
      g.globalCompositeOperation='lighter';
      const q=g.createRadialGradient(m,0,0,m,0,13*f);q.addColorStop(0,'#ffd27a55');q.addColorStop(1,'#ff7a0000');
      g.fillStyle=q;g.beginPath();g.arc(m,0,13*f,0,7);g.fill();
      for(const[col,t]of[['#ff7a1ecc',1],['#ffd36b',.65],['#fffbe8',.35]]){g.fillStyle=col;g.beginPath();g.moveTo(m,0);
        [[3,-4],[7,-2],[18,0],[7,2],[3,4]].forEach(([px,py])=>g.lineTo(m+px*t*f*d,py*t*(.7+Math.random()*.6)));g.fill()}
    }
    g.restore();
  };
  const elegida=()=>lib.armas.find(w=>w.id==window.ZC_ARMA)||lib.armas[0];
  const piel=id=>lib.skins.find(k=>k[0]==id)||lib.skins[0];
  window.zcArma=(x,y,a,s=1,g,o)=>lib.dibujar(g||cx,x,y,a,s,elegida(),piel(window.ZC_ARMA_SKIN),o);
  window.zcBoca=(x,y,a,s=1)=>{const d=punta(elegida())*s;return{x:x+Math.cos(a)*d,y:y+Math.sin(a)*d}};

  /* ---- soldados con más vida ---- */
  window.zcSoldado=function(x,y,a,s=1,o={},g){
    g=g||cx;
    const t=(typeof T0==="number"?T0:0),r=o.retroceso||0,m=o.muerto||0,p=o.paso||0,fase=(x+y)*.01;
    const nuevaArma=POSTURA[o.arma];
    g.save();
    if(m){                                   /* caída: charco, giro y desvanecido */
      g.fillStyle=`rgba(95,12,10,${.75*Math.min(1,m*2)})`;g.beginPath();g.ellipse(x,y,17*s*m,13*s*m,a,0,7);g.fill();
      g.globalAlpha*=1-.45*m;
    }
    if(o.fogonazo){
      const lx=x+Math.cos(a)*28*s,ly=y+Math.sin(a)*28*s,q=g.createRadialGradient(lx,ly,0,lx,ly,55*s);
      q.addColorStop(0,'#ffc86a55');q.addColorStop(1,'#ffc86a00');g.fillStyle=q;g.beginPath();g.arc(lx,ly,55*s,0,7);g.fill();
    }
    const giro=a+Math.sin(p)*.06+m*1.3,respira=1+Math.sin(t*2.4+fase)*.012;
    cambio=nuevaArma?lib.armas.find(w=>w.id==o.arma):null;
    try{
      base(x-Math.cos(a)*r*2.2*s,y-Math.sin(a)*r*2.2*s,giro,s*respira*(1-.12*m),nuevaArma?{...o,arma:nuevaArma}:o,g);
    }finally{cambio=null}
    if(r>.05&&!m&&o.arma!='machete'&&o.arma!='lanza'){       /* casquillo que salta */
      const v=1-r;g.translate(x,y);g.rotate(a);g.scale(s,s);g.translate(9-v*7,11+v*17);g.rotate(v*11);
      g.fillStyle='#d9b25a';g.fillRect(-1.6,-.7,3.2,1.4);
    }
    g.restore();
    if(o.dano>0){
      g.save();g.globalCompositeOperation='lighter';
      const q=g.createRadialGradient(x,y,0,x,y,18*s);q.addColorStop(0,`rgba(255,60,40,${.7*o.dano})`);q.addColorStop(1,'rgba(255,60,40,0)');
      g.fillStyle=q;g.beginPath();g.arc(x,y,18*s,0,7);g.fill();g.restore();
    }
    if(o.vida!==undefined&&o.vida<1&&!m){
      const w=26*s,v=Math.max(0,o.vida);g.fillStyle='#000a';g.fillRect(x-w/2-1,y-22*s-1,w+2,5);
      g.fillStyle=v>.5?'#7fbf4d':v>.25?'#e0a92e':'#d2432f';g.fillRect(x-w/2,y-22*s,w*v,3);
    }
  };
  if(window.ZC_SOLDADOS)window.ZC_SOLDADOS.armas.push(...Object.keys(POSTURA));
})();
