/* ===== Uniformes del capitán =====
   Cada uniforme tiene una especialidad. Se desbloquean viendo un anuncio de Poki (rewardedBreak).
   Para probar sin Poki añade ?dev=1 a la dirección: desbloquea sin anuncio. */
(function(){
  const KEY='zc_cap',DEV=/[?&]dev=1/.test(location.search);
  const SK=[
    {id:'cap',n:'Capitán',tag:'Equilibrado',col:['#d9d2c0','#cdbf99'],d:'El uniforme de siempre. Sin bonificaciones.',fx:{}},
    {id:'cen',n:'Centinela',tag:'Resistencia',col:['#5f7f9b','#3f5a73'],d:'Recibe 15% menos daño y +25 de vida máxima.',fx:{ar:.85,mh:25}},
    {id:'caz',n:'Cazador',tag:'Tirador',col:['#6b7d4a','#4a5a33'],d:'+15% de daño y +8% de velocidad.',fx:{dm:1.15,sv:1.08}},
    {id:'gra',n:'Granadero',tag:'Explosivos',col:['#a8483a','#6e2f24'],d:'Empiezas con 6 granadas y recuperas 1 cada 25 s.',fx:{gn:6,gnT:25}},
    {id:'med',n:'Médico',tag:'Soporte',col:['#ece8e0','#c8393b'],d:'Regenera vida poco a poco si llevas 5 s sin recibir daño.',fx:{regen:1.6}},
    {id:'com',n:'Comandante',tag:'Mando',col:['#2b2b33','#c9a227'],d:'Aviones, artillería, paracaidistas y minicarros se recargan 25% más rápido.',fx:{cd:.33}}
  ];
  let st={u:['cap'],s:'cap'};
  try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&Array.isArray(x.u)){st=x;if(st.u.indexOf('cap')<0)st.u.unshift('cap')}}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
  const has=id=>st.u.indexOf(id)>=0;
  const cur=()=>SK.find(k=>k.id==st.s&&has(k.id))||SK[0];
  window.ZC_COL=cur().col;window.ZC_SKIN=cur().id;window.ZC_SKIN=cur().id;

  /* ---- efectos en partida ---- */
  let last=performance.now(),gnT=0;
  setInterval(()=>{
    const now=performance.now(),dt=Math.min(.5,(now-last)/1000);last=now;
    if(typeof S=='undefined'||S!='play'||!p||p.mh===undefined)return;
    const k=cur(),f=k.fx;
    if(p._sk!==k.id){
      p._sk=k.id;gnT=0;
      if(f.ar)p.ar*=f.ar;if(f.mh){p.mh+=f.mh;p.hp+=f.mh}if(f.dm)p.dm*=f.dm;if(f.sv)p.sv*=f.sv;if(f.gn)p.gn=Math.max(p.gn,f.gn);
    }
    if(f.regen&&p.hp>0&&p.hp<p.mh&&T0-HF>5)p.hp=Math.min(p.mh,p.hp+f.regen*dt);
    if(f.gnT){gnT+=dt;if(gnT>=f.gnT){gnT=0;if(p.gn<7)p.gn++}}
    if(f.cd){const pv=p._pv||(p._pv={});for(const q of['ac','mc','pc','nc','fc']){const v=p[q];if(pv[q]!==undefined&&v<pv[q]){const x=(pv[q]-v)*f.cd;p[q]=Math.max(0,v-x)}pv[q]=p[q]}}
  },250);

  /* ---- anuncio con recompensa ---- */
  let busy=false;
  const mute=m=>{try{window.ZC_AD=m;if(m&&window.speechSynthesis)speechSynthesis.cancel();if(typeof ac!='undefined'&&ac)m?ac.suspend():ac.resume()}catch(e){}};
  function unlock(id){
    if(busy||has(id))return;
    const grant=()=>{st.u.push(id);st.s=id;save();window.ZC_COL=cur().col;window.ZC_SKIN=cur().id;note('✓ Desbloqueaste el uniforme '+SK.find(k=>k.id==id).n);render()};
    const sdk=window.PokiSDK;
    if(sdk&&sdk.rewardedBreak){
      busy=true;render();
      let pr;try{pr=sdk.rewardedBreak({size:'small',onStart:()=>mute(true)})}catch(e){pr=Promise.resolve(false)}
      Promise.resolve(pr).catch(()=>false).then(ok=>{mute(false);busy=false;if(ok)grant();else{note('Ahora no hay un anuncio disponible. Inténtalo más tarde.');render()}});
    }else if(DEV)grant();
    else note('Los anuncios solo están disponibles dentro de Poki.');
  }

  /* ---- interfaz ---- */
  const box=document.createElement('div');box.id='capb';box.className='pn';
  box.innerHTML='<div class="ph"><b>Capitán</b><button class="px" id="cap-x" aria-label="Cerrar">✕</button></div><div id="cap-i">Cada uniforme tiene una especialidad. Se aplica al empezar la próxima partida. Para desbloquear uno miras un anuncio de video (una sola vez).</div><div id="cap-g"></div><div id="cap-n"></div>';
  document.body.appendChild(box);
  const gx=box.querySelector('#cap-g'),nt=box.querySelector('#cap-n');let nTm=0;
  function note(t){nt.textContent=t;nt.classList.add('on');clearTimeout(nTm);nTm=setTimeout(()=>nt.classList.remove('on'),3500)}
  function preview(cv,col,id){
    const g=cv.getContext('2d'),old=cx;cx=g;
    try{g.clearRect(0,0,cv.width,cv.height);man(cv.width/2,cv.height/2+4,-.7,col[0],col[1],3.3,0,0,0,0,0,0,false,'','P');if(window.zcAcc)zcAcc(cv.width/2,cv.height/2+4,-.7,3.3,id)}catch(e){}finally{cx=old}
  }
  function render(){
    gx.innerHTML=SK.map(k=>{const o=has(k.id),e=o&&cur().id==k.id;
      return '<div class="cc'+(e?' eq':'')+(o?'':' lk')+'" data-id="'+k.id+'"><canvas width="150" height="130"></canvas><b>'+k.n+'</b><span class="ct">'+k.tag+'</span><p>'+k.d+'</p>'+
        (e?'<button class="pbtn on" disabled>✓ Equipado</button>':o?'<button class="pbtn" data-a="eq">Equipar</button>':'<button class="pbtn ad" data-a="ul"'+(busy?' disabled':'')+'>🎬 Ver anuncio para desbloquear</button>')+'</div>'}).join('');
    gx.querySelectorAll('.cc').forEach(c=>{const k=SK.find(q=>q.id==c.dataset.id);preview(c.querySelector('canvas'),k.col,k.id)});
  }
  gx.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=b.closest('.cc').dataset.id;
    if(b.dataset.a=='eq'){st.s=id;save();window.ZC_COL=cur().col;window.ZC_SKIN=cur().id;render();note('Equipado: '+cur().n+'. Se aplica en la próxima partida.')}else unlock(id)});
  box.querySelector('#cap-x').onclick=()=>box.classList.remove('on');
  window.capOpen=()=>{render();box.classList.add('on')};
})();
