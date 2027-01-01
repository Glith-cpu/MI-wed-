/* ===== Giro natural y gestos animados =====
   1) Los ángulos que se DIBUJAN giran con velocidad máxima (soldados rápidos, vehículos pesados lentos).
      La lógica del juego (puntería, balas) no cambia: solo cómo se ve.
   2) Gestos: aparecer, recibir un golpe, lanzar granada, esquivar (con polvo), recargar, celebrar al
      superar una oleada y tambalearse con poca vida. Son transformaciones sobre el sprite, sin costo extra. */
(function(){
  const PI=Math.PI,ang=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),clm=(v,m)=>v<-m?-m:v>m?m:v;
  let lastT=performance.now(),dust=0,lastDt=.016;
  const done=[],MAP=new Map();
  /* velocidades máximas de giro visual (rad/s) */
  const rateA=a=>a.t==2?0:a.t==3?2.6:a.t==4?2.8:7;
  const rateE=e=>e.t==5?0:(e.t==4||e.t==7||e.t==8)?0:(e.t>=6||(e.r&&e.r>=16))?2.8:6.5;
  function sm(o,f,rate,dt){
    if(!rate||typeof o[f]!='number')return;
    const k='_s'+f;if(o[k]===undefined)o[k]=o[f];
    const real=o[f];o[k]+=clm(ang(real,o[k]),rate*dt);
    done.push(o,f,real);o[f]=o[k];
  }
  const _draw=draw;
  draw=function(){
    const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000);lastT=now;lastDt=dt;done.length=0;MAP.clear();
    try{
      if(S=='play'||S=='pause'){
        if(p&&typeof p.a=='number')sm(p,'a',16,dt);
        for(const a of A){sm(a,'a',rateA(a),dt);if(a.t!=2)sm(a,'ta',rateA(a)?rateA(a)+.6:0,dt);MAP.set(a.x+','+a.y,a)}
        for(const e of E){sm(e,'a',rateE(e),dt);sm(e,'ta',(e.t==5?0:3.2),dt);MAP.set(e.x+','+e.y,e)}
        if(p)MAP.set(p.x+','+p.y,p);
        track(dt);
      }
      _draw();
    }finally{for(let i=done.length-3;i>=0;i-=3)done[i][done[i+1]]=done[i+2]}
  };
  /* ---- detección de eventos (golpe, granada) ---- */
  function track(dt){
    const T=T0;
    const chk=o=>{if(o.hp!==undefined){if(o._hp!==undefined&&o.hp<o._hp-.5){o._hit=T}o._hp=o.hp}if(o._born===undefined)o._born=T};
    for(const a of A)chk(a);for(const e of E)chk(e);if(p){chk(p);
      if(p.gn!==undefined){if(p._gn!==undefined&&p.gn<p._gn)p._thr=T;p._gn=p.gn}
      if(p.dt>0){dust-=dt;if(dust<=0){dust=.045;try{spark(p.x-Math.cos(p.a)*10,p.y-Math.sin(p.a)*10,'#b9a98a',2,55)}catch(e){}}}else dust=0;
    }
  }
  /* ---- gestos ---- */
  const ease=k=>1-Math.pow(1-k,3);
  function gesture(o){
    const T=(window.zcReloj?zcReloj():T0),a=o.a;let dx=0,dy=0,rot=0,sf=1,sc=1,any=0;
    const fx=Math.cos(a),fy=Math.sin(a),push=(d)=>{dx+=fx*d;dy+=fy*d};
    /* caminar/correr: balanceo del torso, rebote y leve inclinación hacia adelante */
    const mv=o.mv||0;
    if(mv>.12){const w=o.wp||0;dy+=Math.sin(w*2)*.8*mv;rot+=Math.sin(w)*.04*mv;sf*=1+.04*mv;any=1;
      if(mv>.7&&A.indexOf(o)>=0||o===p){o._ds=(o._ds||0)-lastDt;if(o._ds<=0){o._ds=.28;try{spark(o.x-fx*9,o.y-fy*9,'#a89877',1,26)}catch(e){}}}}
    /* disparar: la patada del arma empuja al soldado hacia atrás */
    if(o.kk>.15){push(-1.6*o.kk);any=1}
    /* aparecer y golpe: si Último Puesto ya los anima con el instante sincronizado, no se repiten aquí */
    if(!window.ZC_MUERTOS){
      const age=T-(o.nace!=null?o.nace:(o._born===undefined?T:o._born));
      if(age<.35){const k=age/.35,s=.55+.45*ease(k)+.07*Math.sin(k*PI);sf*=s;sc*=s;any=1}
      const hitT=o.golpeT!=null?o.golpeT:o._hit;
      if(hitT!==undefined){const t=T-hitT;if(t<.2){const k=1-t/.2;push(-3*k);rot+=(o.rs||1)*.16*k;any=1}}
    }
    if(o===p){
      if(p._thT!==undefined){const t=T-p._thT;                       /* lanzar granada: giro atrás, lanzamiento y seguimiento */
        if(t<.15){const k=ease(t/.15);push(-2.8*k);rot-=.5*k;sf*=1-.06*k;any=1}
        else if(t<.5){const k=(t-.15)/.35,sn=Math.sin(Math.min(1,k)*PI);push(-2.8*(1-ease(k))+3.4*sn);rot+=.55*sn-.5*(1-ease(k));sf*=1+.08*sn;any=1}}
      if(p.dt>0){sf*=1.32;sc*=.76;push(3);rot-=.12;any=1}                    /* esquivar: se estira */
      else if(p.rl>0){rot+=Math.sin(T*24)*.03;dy+=Math.sin(T*12)*.9;sf*=.97;sc*=.97;any=1}   /* recargar: manos ocupadas */
      if(p.mh&&p.hp>0&&p.hp/p.mh<.25){rot+=Math.sin(T*3.2)*.06;any=1} /* poca vida: se tambalea */
    }
    /* celebrar al superar la oleada */
    if(wv&&wv.n>0&&wv.brk>0&&E.length==0&&(o===p||(A.indexOf(o)>=0&&o.t<2&&!o.z))){const h=Math.max(0,Math.sin(T*7+o.x*.02));sf*=1+.05*h;sc*=1+.05*h;dy-=h*1.2;any=1}
    return any?{dx,dy,rot,sf,sc}:null;
  }
  const _man=man;
  man=function(x,y,a){
    const o=MAP.size?MAP.get(x+','+y):null;
    if(!o||S!='play')return _man.apply(this,arguments);
    let g=null;try{g=gesture(o)}catch(e){}
    if(!g)return _man.apply(this,arguments);
    const args=Array.prototype.slice.call(arguments),thr=o===p&&p._thT!==undefined&&(T0-p._thT)<.5;
    cx.save();cx.translate(x+g.dx,y+g.dy);cx.rotate(g.rot);
    cx.translate(-x,-y);cx.translate(x,y);cx.rotate(a);cx.scale(g.sf,g.sc);cx.rotate(-a);cx.translate(-x,-y);
    try{
      if(o===p&&p.dt>0)for(const q of[[24,.1],[12,.22]]){cx.save();cx.globalAlpha=q[1];cx.translate(-Math.cos(a)*q[0],-Math.sin(a)*q[0]);_man.apply(this,args);cx.restore()}   /* estela al deslizarse */
      let r;
      if(thr&&window.zcThrowHands){window.ZC_THP=zcThrowHands(T0-p._thT);try{r=manRaw.apply(null,args)}finally{window.ZC_THP=null}}   /* sin arma, con los brazos del lanzamiento */
      else r=_man.apply(this,args);
      if(thr){const t=T0-p._thT;if(t>.1&&t<.34){                      /* estela del brazo al lanzar */
        const al=Math.min(1,(t-.1)/.06)*Math.max(0,1-(t-.22)/.12);
        cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(args[5],args[5]);cx.lineCap='round';cx.strokeStyle='rgba(255,255,255,'+(.55*al)+')';cx.lineWidth=3.2;
        cx.beginPath();cx.moveTo(-8,17);cx.quadraticCurveTo(12,23,19,3);cx.stroke();cx.restore()}}
      return r;
    }finally{cx.restore()}
  };
})();
