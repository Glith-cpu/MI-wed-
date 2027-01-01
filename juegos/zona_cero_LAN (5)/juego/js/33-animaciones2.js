/* ===== Animaciones visibles: granada, muerte de soldados y caída del jefe ===== */
(function(){
  const PI=Math.PI,ease=k=>1-Math.pow(1-k,3);
  /* ---- 1) Granada: el lanzamiento tarda ~0.19 s en soltarse; la granada sale de la mano y vuela en arco ---- */
  const _gren=gren;
  gren=function(){
    if(S!='play'||!p||p.gn<1||p.gc>0||p._thW)return;
    const pp=p;pp._thW=1;pp._thT=T0;
    setTimeout(()=>{
      pp._thW=0;if(S!='play'||p!==pp)return;
      const n0=B.length;_gren();
      const g=B[B.length-1];
      if(B.length>n0&&g&&g.gr){const c=Math.cos(pp.a),s=Math.sin(pp.a);g.x=pp.x+c*16-s*5;g.y=pp.y+s*16+c*5}
    },250);
  };
  window.zcGrenade=function(b){
    if(b._s0===undefined)b._s0=T0;
    const t=T0-b._s0,f=Math.min(1,t/.46),h=f<1?Math.sin(f*PI)*34:0;
    cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(b.x,b.y+3,5-h*.05,3-h*.03,0,0,7);cx.fill();
    cx.save();cx.translate(b.x,b.y-h);cx.rotate(f<1?t*20:t*20*.1+4);const s=1+h/70;cx.scale(s,s);
    cx.fillStyle='#3d4727';cx.beginPath();cx.ellipse(0,0,4.6,5.6,0,0,7);cx.fill();cx.strokeStyle='#1d230f';cx.lineWidth=1;cx.stroke();
    cx.fillStyle='rgba(255,255,255,.28)';cx.beginPath();cx.ellipse(-1.5,-1.8,1.3,2.2,0,0,7);cx.fill();
    cx.fillStyle='#9aa2a8';cx.fillRect(-1.3,-7.6,2.6,3);cx.fillStyle='#ffd23f';cx.fillRect(-.8,-8.6,1.6,1.4);
    cx.restore();
  };
  /* posición de las manos (coordenadas del soldado: +x adelante, +y su derecha) en cada instante del lanzamiento */
  window.zcThrowHands=function(t){
    const e=k=>1-Math.pow(1-k,3),lp=(A,B,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u];let r,l;
    if(t<.15){const u=e(t/.15);r=lp([3,12],[-10,18],u);l=lp([8,-12],[12,-16],u)}                        /* carga: brazo atrás */
    else if(t<.25){const u=e((t-.15)/.10);r=lp([-10,18],[19,3],u);r[1]+=Math.sin(u*PI)*4.5;l=lp([12,-16],[5,-10],u)}   /* lanza */
    else{const u=e(Math.min(1,(t-.25)/.25));r=lp([19,3],[12,-4],u);l=lp([5,-10],[8,-8],u)}                /* sigue el movimiento */
    return{l,r,gr:t<.25};
  };
  /* ---- 2) Muerte de soldados: se doblan y caen antes de quedar en el suelo ---- */
  const _corpse=corpse;
  corpse=function(b){
    if(!b.cw&&typeof b.t=='number'){
      const age=12-b.t;
      if(age>=0&&age<.42){
        const k=age/.42,e=k*k,dir=Math.sin(b.x*.37+b.y*.11)>0?1:-1;
        cx.save();cx.translate(b.x-Math.cos(b.a)*10*e,b.y-Math.sin(b.a)*10*e);cx.rotate(dir*1.2*e);cx.translate(-b.x,-b.y);
        cx.translate(b.x,b.y);cx.rotate(b.a);cx.scale(1-.32*e,1-.14*e);cx.rotate(-b.a);cx.translate(-b.x,-b.y);
        try{man(b.x,b.y,b.a,b.c,b.h,b.s,0,0,2,0,0,0,false,'','E1')}finally{cx.restore()}
        return;
      }
    }
    return _corpse(b);
  };
  /* ---- 3) Jefe: no muere de golpe; se tambalea, se aleja de la cámara y cae ---- */
  const _kill=kill;
  kill=function(e){
    if(e.t>7&&!e._fr){
      e._fr=performance.now();e._fs=Math.random()<.5?1:-1;e._fx=0;
      e.hp=1;e.sp=0;e.cd=1e9;e.c2=1e9;e.bc=0;e.bb=1e9;e.aim=0;
      SLO=Math.max(SLO,1.5);sh=Math.max(sh,9);zm='¡El jefe cae!';zt=2.4;
      return;
    }
    return _kill(e);
  };
  function fallDraw(a,f){
    const k=Math.min(1,(performance.now()-a._fr)/2300),e=k*k*(3-2*k);
    cx.save();cx.translate(a.x,a.y-38*e);cx.scale(1-.52*e,1-.52*e);cx.rotate(a._fs*.6*e);cx.translate(-a.x,-a.y);cx.globalAlpha=1-.22*e;
    try{f()}finally{cx.restore()}
  }
  const _tank=tank,_heli=heli;
  tank=function(a){if(a&&a._fr){const args=arguments,self=this;return fallDraw(a,()=>_tank.apply(self,args))}return _tank.apply(this,arguments)};
  heli=function(a){if(a&&a._fr){const args=arguments,self=this;return fallDraw(a,()=>_heli.apply(self,args))}return _heli.apply(this,arguments)};
  setInterval(()=>{
    if(S!='play')return;
    for(const e of E){
      if(!e._fr)continue;
      const t=(performance.now()-e._fr)/1000;
      e.hp=1;e.sp=0;
      try{
        if(Math.random()<.55)spark(e.x+(Math.random()-.5)*60,e.y+(Math.random()-.5)*40,'#3a3633',2,50);
        if(Math.random()<.3)spark(e.x+(Math.random()-.5)*50,e.y+(Math.random()-.5)*36,'#ff9a3d',3,130);
        if(t>1.0&&!e._fx){e._fx=1;X.push({x:e.x,y:e.y,r:70,l:.3});sh=Math.max(sh,11)}
        if(t>1.7&&e._fx==1){e._fx=2;X.push({x:e.x+20,y:e.y-14,r:80,l:.3})}
      }catch(x){}
      if(t>2.3){e.hp=0;_kill(e)}
    }
  },60);
})();
