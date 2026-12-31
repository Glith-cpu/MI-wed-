/* ===== Tutorial guiado (usuarios nuevos) =====
   Sin enemigos. Cada paso resalta un control y no avanza hasta que se usa.
   Se guarda como completado en localStorage ('zc_tutg'). Se puede repetir desde Ajustes > Juego. */
(function(){
  const KEY='zc_tutg';
  const flag=()=>{try{return localStorage.getItem(KEY)=='1'}catch(e){return false}};
  const setFlag=v=>{try{v?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}catch(e){}};
  let done=flag(),act=false,fin=false,i=0,base={},okAt=0,bestSh=0;
  const tch=()=>document.body.classList.contains('t');
  if(window.matchMedia&&matchMedia('(pointer:coarse)').matches)try{dispatchEvent(new Event('touchstart'))}catch(e){}   /* móviles y tablets: activa los controles táctiles desde el inicio */
  const K=def=>{const km=SET.km||{};let c=def;for(const k in km)if(km[k]==def)c=k;return '<kbd>'+c.replace(/^Key|^Digit/,'').replace('Space','ESPACIO')+'</kbd>'};
  const STEPS=[
    {tg:'stkM',t:'Muévete',td:()=>'Arrastra el joystick izquierdo en cualquier dirección',pd:()=>'Usa '+K('KeyW')+K('KeyA')+K('KeyS')+K('KeyD')+' para caminar',init:()=>{base.x=p.x;base.y=p.y},ok:()=>Math.hypot(p.x-base.x,p.y-base.y)>140},
    {tg:'stkA',t:'Dispara',td:()=>'Arrastra el joystick derecho hacia donde quieras apuntar',pd:()=>'Apunta con el ratón y mantén el clic',init:()=>{base.sh=PG.M.sh},ok:()=>PG.M.sh>=base.sh+3},
    {tg:'b2',t:'Recarga el arma',td:()=>'Toca el botón de recarga',pd:()=>'Pulsa '+K('KeyR'),ok:()=>p.rl>0},
    {tg:'b3',t:'Esquiva',td:()=>'Toca el botón de esquivar para dar un salto rápido',pd:()=>'Pulsa '+K('Space')+' mientras te mueves',ok:()=>p.dc>0},
    {tg:'b8',t:'Lanza una granada',td:()=>'Toca el botón de granada',pd:()=>'Pulsa '+K('KeyE'),init:()=>{base.gn=p.gn},ok:()=>p.gn<base.gn},
    {tg:'b1',t:'Cambia de arma',td:()=>'Toca el botón del arma para alternar entre tus armas',pd:()=>'Pulsa 1, 2, 3 o 4, o usa la rueda del ratón',init:()=>{base.w=p.w},ok:()=>p.w!==base.w}
  ];
  /* ---- interfaz ---- */
  const card=document.createElement('div');card.id='tutC';
  card.innerHTML='<div class="tp"></div><div class="tt"></div><div class="td"></div><div class="tb"><span class="dots"></span><button id="tsk">Saltar tutorial</button></div>';
  const ring=document.createElement('div');ring.id='tutR';
  document.body.appendChild(card);document.body.appendChild(ring);
  const $=s=>card.querySelector(s);
  function target(el){document.querySelectorAll('.tut-target').forEach(e=>e.classList.remove('tut-target'));if(el)el.classList.add('tut-target')}
  function place(){
    if(!act||fin||!tch()){ring.style.display='none';return}
    const st=STEPS[i],el=document.getElementById(st.tg);if(!el){ring.style.display='none';return}
    let cxp,cyp,r;
    if(st.tg=='stkM'||st.tg=='stkA'){const k=st.tg=='stkM'?'m':'a',c=(k=='m'?PM():PA());cxp=c.x;cyp=c.y;r=58*SK(k).s+14}
    else{const b=el.getBoundingClientRect();cxp=b.x+b.width/2;cyp=b.y+b.height/2;r=Math.max(b.width,b.height)/2+12}
    ring.style.cssText='display:block;left:'+(cxp-r)+'px;top:'+(cyp-r)+'px;width:'+2*r+'px;height:'+2*r+'px';
  }
  function show(){
    const n=STEPS.length;
    if(fin){$('.tp').textContent='¡LISTO!';$('.tt').textContent='Ya sabes lo básico';
      $('.td').innerHTML=(tch()?'Los apoyos (bengala, paracaidistas y minicarros) se usan solos cuando hace falta. Entra a tu base y toca <b>Radio base</b> para pedir refuerzos.':'Entra a tu base y pulsa '+K('KeyH')+' para usar la radio. Aviones '+K('KeyF')+', artillería '+K('KeyG')+', paracaidistas '+K('KeyB')+'.');
      $('.dots').innerHTML='';const b=$('#tsk');b.textContent='¡A luchar!';b.className='go';return}
    const s=STEPS[i];$('.tp').textContent='PASO '+(i+1)+' DE '+n;$('.tt').textContent=s.t;$('.td').innerHTML=tch()?s.td():s.pd();
    $('.dots').innerHTML=STEPS.map((_,k)=>'<i class="'+(k<i?'dn':k==i?'cu':'')+'"></i>').join('');
    const b=$('#tsk');b.textContent='Saltar tutorial';b.className='';
    target(tch()&&s.tg[0]=='b'?document.getElementById(s.tg):null);
    card.classList.remove('ok');
  }
  function begin(){
    act=true;fin=false;i=0;okAt=0;E.length=0;document.body.classList.add('tutOn');
    if(STEPS[0].init)STEPS[0].init();show();
  }
  function end(){
    act=false;fin=false;done=true;setFlag(true);try{SET.tut=0;sv()}catch(e){}
    document.body.classList.remove('tutOn');target(null);ring.style.display='none';
    if(typeof wv!='undefined'&&wv)wv.brk=1.5;
  }
  $('#tsk').onclick=()=>end();
  /* ---- bucle ---- */
  setInterval(()=>{
    const need=!done&&SET.tut!==0;
    const playing=typeof S!='undefined'&&(S=='play'||S=='pause');
    if(!playing){if(act){act=false;fin=false;document.body.classList.remove('tutOn');target(null);ring.style.display='none'}card.classList.remove('on');return}
    if(!act&&need&&S=='play'&&p&&p.mh!==undefined&&wv&&wv.n==0)begin();
    if(!act){card.classList.remove('on');return}
    TPi=5;                                   /* apaga el tutorial antiguo de texto */
    if(wv)wv.brk=Math.max(wv.brk,20);        /* la primera oleada no empieza todavía */
    if(E.length)E.length=0;
    card.classList.toggle('on',S=='play'&&CD<=0);
    place();
    if(fin||S!='play'||CD>0)return;
    const s=STEPS[i];
    if(okAt){if(performance.now()>okAt){okAt=0;i++;if(i>=STEPS.length){fin=true}else if(STEPS[i].init)STEPS[i].init();show()}return}
    let ok=false;try{ok=s.ok()}catch(e){}
    if(ok){okAt=performance.now()+750;card.classList.add('ok');$('.tt').textContent='✓ ¡Bien!';try{beep(680,.12,'triangle',.06)}catch(e){}}
  },60);
  addEventListener('resize',place);
  window.zcTutReset=()=>{setFlag(false);done=false;try{SET.tut=1;sv()}catch(e){}};
})();
