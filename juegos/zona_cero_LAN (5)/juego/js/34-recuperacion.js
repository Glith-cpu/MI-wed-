/* ===== Recuperación de pantalla negra =====
   Causa probable: un error raro dentro del bucle del juego lo detiene y deja un fotograma a medio dibujar
   (o deja el lienzo con un recorte/estado roto). Aquí:
   1) el bucle sigue aunque haya un error y se registra qué pasó,
   2) si el dibujado falla se reinicia el lienzo,
   3) un vigilante detecta una pantalla negra sostenida en partida y la repara,
   4) se eliminan entidades con coordenadas inválidas (NaN). El último informe queda en localStorage 'zc_err'. */
(function(){
  const _raf=window.requestAnimationFrame.bind(window);
  let errs=[],bad=0,lastRs=0,lastToast=0,reg=false,dark=0,noScan=false;
  const box=document.createElement('div');box.id='zcErr';document.body.appendChild(box);
  function toast(t){const n=performance.now();if(n-lastToast<4000)return;lastToast=n;box.textContent=t;box.classList.add('on');setTimeout(()=>box.classList.remove('on'),8000)}
  function report(where,e,extra){
    bad++;const m=(e&&e.message)||String(e);
    const r={seg:Math.round(performance.now()/1000),donde:where,msg:m.slice(0,160),pila:((e&&e.stack)||'').split('\n').slice(0,3).join(' | ').slice(0,300),S:typeof S!='undefined'?S:'?',oleada:(typeof wv!='undefined'&&wv)?wv.n:'?',extra:extra||''};
    errs.push(r);if(errs.length>8)errs.shift();
    try{localStorage.setItem('zc_err',JSON.stringify(errs))}catch(_){}
    console.error('[Zona Cero] '+where+': '+m,r);toast('Error del juego: '+m.slice(0,90))
  }
  /* limpia entidades con coordenadas inválidas */
  function sane(){
    try{
      const ok=o=>o&&isFinite(o.x)&&isFinite(o.y);
      const LS=[typeof A!='undefined'?A:0,typeof E!='undefined'?E:0,typeof B!='undefined'?B:0,typeof U!='undefined'?U:0,typeof X!='undefined'?X:0,typeof CS!='undefined'?CS:0,typeof MF!='undefined'?MF:0,typeof Z!='undefined'?Z:0];
      for(const L of LS)if(Array.isArray(L))for(let i=L.length-1;i>=0;i--)if(L[i]&&typeof L[i]=='object'&&('x' in L[i])&&!ok(L[i]))L.splice(i,1);
      if(typeof p!='undefined'&&p){if(!ok(p)){p.x=HQ.x;p.y=HQ.y}if(!isFinite(p.a))p.a=0}
      for(const L of[A,E])for(const o of L)if(!isFinite(o.a))o.a=0;
    }catch(_){}
  }
  function resetCanvas(why){
    const n=performance.now();if(n-lastRs<700)return;lastRs=n;
    try{rs()}catch(e){try{cx.setTransform(RSd||1,0,0,RSd||1,0,0)}catch(_){}}
    try{cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.shadowBlur=0}catch(_){}
    try{PD=0}catch(_){}
  }
  /* 1) el bucle de animación no muere si hay un error en un fotograma */
  window.requestAnimationFrame=function(cb){
    return _raf(function(t){
      reg=false;
      try{cb(t)}catch(e){
        report('bucle',e);sane();
        if(!reg)_raf(function g(t2){reg=false;try{cb(t2)}catch(e2){report('bucle',e2);sane();if(!reg)_raf(g)}})  /* reengancha el bucle */
      }
    });
  };
  const _rafW=window.requestAnimationFrame;
  window.requestAnimationFrame=function(cb){reg=true;return _rafW(cb)};
  /* 2) update y dibujado protegidos por separado */
  const _upd=upd,_draw=draw;let drawFails=0;
  upd=function(){try{return _upd.apply(this,arguments)}catch(e){report('upd',e);sane()}};
  draw=function(){
    try{const r=_draw.apply(this,arguments);drawFails=0;return r}
    catch(e){report('draw',e);sane();drawFails++;resetCanvas('draw')}
  };
  /* 3) vigilante de pantalla negra (solo en partida) */
  setInterval(()=>{
    if(noScan||typeof S=='undefined'||S!='play'||document.hidden||!cv)return;
    try{
      const d=RSd||1,pts=[[.1,.1],[.5,.1],[.9,.1],[.1,.5],[.5,.5],[.9,.5],[.1,.9],[.5,.9],[.9,.9],[.3,.3],[.7,.3],[.3,.7],[.7,.7]];
      let mx=0;for(const q of pts){const px=cx.getImageData(Math.floor(q[0]*W*d),Math.floor(q[1]*H*d),1,1).data;mx=Math.max(mx,px[0],px[1],px[2])}
      if(mx<6){dark++;if(dark>=3){dark=0;report('pantalla negra',new Error('fotograma negro sostenido'),'max='+mx);sane();resetCanvas('negro')}}else dark=0;
    }catch(e){if(e&&e.name=='SecurityError')noScan=true}
  },4000);
  window.addEventListener('error',e=>{if(e&&e.error)report('ventana',e.error)});
  window.addEventListener('unhandledrejection',e=>{report('promesa',e&&e.reason||e)});
  window.zcDiag=()=>errs;
})();
