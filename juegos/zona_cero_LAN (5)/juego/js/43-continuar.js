/* Continuar partida (guarda oleada y puntos) y tarjeta de salida propia. Solo para un jugador. */
(function(){
  const K='zc_run',VER=2,solo=()=>typeof MP=='undefined'||!MP.role;
  const num=(v,a,b)=>typeof v=='number'&&isFinite(v)&&v>=a&&v<=b;
  function leer(){
    try{
      const d=JSON.parse(localStorage.getItem(K));
      if(!d||typeof d!='object')return null;
      const n=d.n|0;if(!(n>0&&n<10000))return null;
      const sc0=d.sc==null?0:+d.sc;if(!isFinite(sc0)||sc0<0)return null;
      /* partidas viejas: solo oleada y puntos */
      if(d.schemaVersion==null)return{n,sc:sc0};
      if(d.schemaVersion!==VER)return null;
      return{n,sc:sc0,schemaVersion:VER,w:d.w,mag:d.mag,res:d.res,hp:d.hp,mh:d.mh,gn:d.gn,lo:d.lo};
    }catch(e){return null}
  }
  const borrar=()=>{try{localStorage.removeItem(K)}catch(e){}};
  /* entre oleadas ya cuenta la siguiente */
  const oleada=()=>wv&&wv.n>0?wv.n+(wv.brk>0?1:0):0;
  function equipo(){
    if(!p||typeof WP=='undefined')return null;
    const mag=[],res=[];
    for(let i=0;i<WP.length;i++){
      const m=p.mag&&p.mag[i], r=p.res&&p.res[i];
      mag.push(num(m,0,9999)?m|0:0);
      res.push(r===1/0||r==null?-1:(num(r,0,99999)?r|0:0));
    }
    const lo=Array.isArray(SET.lo)&&SET.lo.length==4?SET.lo.map(x=>x|0):null;
    return{w:p.w|0,mag,res,hp:Math.max(0,Math.min(p.mh||100,p.hp||0)),mh:p.mh||100,gn:Math.max(0,p.gn|0),lo};
  }
  function restaurar(d){
    if(!d||d.schemaVersion!==VER||!p||typeof WP=='undefined')return;
    try{
      if(Array.isArray(d.lo)&&d.lo.length==4&&d.lo.every(x=>Number.isInteger(x)&&x>=0&&x<WP.length))SET.lo=d.lo.slice();
      if(Array.isArray(d.mag)&&Array.isArray(d.res)){
        const n=Math.min(WP.length,d.mag.length,d.res.length);
        for(let i=0;i<n;i++){
          if(num(+d.mag[i],0,9999))p.mag[i]=+d.mag[i]|0;
          if(d.res[i]===-1||d.res[i]==null)p.res[i]=1/0;
          else if(num(+d.res[i],0,99999))p.res[i]=+d.res[i]|0;
        }
      }
      if(Number.isInteger(d.w)&&d.w>=0&&d.w<WP.length)p.w=d.w;
      if(num(+d.mh,1,500))p.mh=+d.mh;
      if(num(+d.hp,0,p.mh))p.hp=Math.max(1,+d.hp);
      if(num(+d.gn,0,20))p.gn=+d.gn|0;
      if(typeof amN!=='undefined'&&amN)amN.textContent=p.mag[p.w]+'/'+(p.res[p.w]==1/0?'∞':p.res[p.w]);
      if(typeof gcN!=='undefined'&&gcN)gcN.textContent=p.gn;
    }catch(e){}
  }
  function guardar(){
    if(!solo())return;
    if(S=='over'){borrar();return}
    if((S=='play'||S=='pause')&&oleada()>0)try{
      const eq=equipo()||{};
      localStorage.setItem(K,JSON.stringify(Object.assign({schemaVersion:VER,n:oleada(),sc:sc},eq)));
    }catch(e){}
  }
  setInterval(guardar,1000);addEventListener('pagehide',guardar);

  const css=document.createElement('style');
  css.textContent=`#nueva{display:none}#ov.m #modes #nueva.on{display:block;font-size:16px;padding:9px 0}
  #salir{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;background:rgba(5,10,12,.72);padding:16px}
  #salir.on{display:flex}
  #salir div{width:min(340px,100%);background:#14201f;border:1.5px solid rgba(255,255,255,.18);border-radius:14px;padding:20px;text-align:center;color:#f4efe6;font:600 17px/1.3 "Barlow Condensed",system-ui,sans-serif}
  #salir b{display:block;font-size:24px;margin-bottom:8px;color:#ff9a4d}
  #salir button{width:100%;margin-top:10px;padding:12px;border-radius:8px;border:1.5px solid rgba(255,255,255,.22);background:transparent;color:#f4efe6;font:700 17px "Barlow Condensed",system-ui,sans-serif;text-transform:uppercase}
  #salir #sl-no{background:#ff7a33;border-color:#ff7a33;color:#2a0d02}`;
  document.head.appendChild(css);

  /* botón "Nueva partida" en el menú */
  const nueva=document.createElement('button');nueva.id='nueva';nueva.textContent='Nueva partida';
  go.after(nueva);
  function pintar(){
    if(S!='menu')return;
    const d=leer();
    go.textContent=d?'Continuar · Oleada '+d.n:'Oleadas';
    nueva.classList.toggle('on',!!d);
  }
  const jugar=go.onclick;
  go.onclick=function(){
    const d=S=='menu'&&solo()?leer():null;
    jugar.apply(this,arguments);
    if(d){wv.n=d.n-1;sc=d.sc||0;restaurar(d)}   /* la oleada guardada empieza de nuevo, con el equipo */
  };
  nueva.onclick=()=>{borrar();go.onclick()};
  const menu=window.toMenu;window.toMenu=function(){menu.apply(this,arguments);pintar()};
  pintar();

  /* tarjeta de salida */
  const t=document.createElement('div');t.id='salir';
  t.innerHTML='<div><b>¿Salir de la partida?</b><span id="sl-tx"></span><button id="sl-no">Seguir jugando</button><button id="sl-si">Salir al menú</button></div>';
  document.body.appendChild(t);
  const cerrar=()=>t.classList.remove('on');
  t.querySelector('#sl-no').onclick=cerrar;
  t.querySelector('#sl-si').onclick=()=>{guardar();cerrar();toMenu()};
  addEventListener('keydown',e=>{if(!t.classList.contains('on'))return;e.stopPropagation();if(e.key=='Escape')cerrar()},true);
  window.pedirSalida=function(){
    guardar();
    t.querySelector('#sl-tx').textContent=!solo()?'La partida en línea terminará para ti.':oleada()?'Al volver continúas desde el inicio de la oleada '+oleada()+', con tus puntos, armas, munición, vida y granadas.':'Todavía no empieza la primera oleada.';
    t.classList.add('on');
  };
})();
