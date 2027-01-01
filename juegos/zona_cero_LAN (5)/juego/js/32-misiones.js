/* ===== Capítulos y objetivo único =====
   Cada capítulo = 5 oleadas con un orden fijo y UN solo objetivo a la vez:
     1 Defensa · 2 Rescate (SOS) · 3 Defensa · 4 Radio enemiga · 5 Jefe
   Al vencer al jefe: "Capítulo superado" con recompensa. La barra superior muestra solo el objetivo actual. */
window.ZM={
  type:n=>['','def','sos','def','radio','boss'][(n-1)%5+1],
  label:t=>({def:'Defensa',sos:'Rescate',radio:'Radio enemiga',boss:'Jefe'})[t]
};
(function(){
  const bar=document.createElement('div');bar.id='objB';
  bar.innerHTML='<div class="oh"><span class="oc"></span><span class="ot"></span></div><div class="ox"></div><div class="ob"><i></i></div>';
  const ban=document.createElement('div');ban.id='chapB';ban.innerHTML='<b></b><span></span>';
  document.body.appendChild(bar);document.body.appendChild(ban);
  const q=s=>bar.querySelector(s);
  let tot=1,lastN=-1,doneCh=-1,banT=0;
  function bossE(){return E.find(e=>e.t>=8&&!e.z)}
  function foes(){return E.filter(e=>!e.z).length+Math.max(0,wv.left||0)}
  function setBar(cap,type,txt,fill,warn){
    q('.oc').textContent=cap;q('.ot').textContent=type;q('.ox').textContent=txt;
    const b=q('.ob');b.style.display=fill==null?'none':'block';if(fill!=null)q('.ob i').style.width=Math.max(0,Math.min(100,fill*100))+'%';
    bar.classList.toggle('warn',!!warn);bar.classList.add('on');
  }
  function tick(){
    if(window.ZC_MPGUEST){bar.classList.remove('on');return}
    if(typeof S=='undefined'||S!='play'||!wv||document.body.classList.contains('tutOn')){bar.classList.remove('on');return}
    const n=wv.n;
    if(n!==lastN){lastN=n;tot=Math.max(1,foes())}
    if(n<1){const nx=(wv.brk||0);setBar('PREPARACIÓN','Capítulo 1','Primera oleada en '+Math.ceil(nx)+' s',null);return}
    const ch=Math.floor((n-1)/5)+1,st=(n-1)%5+1,cap='CAPÍTULO '+ch+' · OLEADA '+st+'/5',type=ZM.type(n);
    if(wv.brk>0){
      /* fin de capítulo */
      if(st==5&&doneCh!==ch&&!bossE()){doneCh=ch;chapter(ch)}
      const nt=ZM.type(n+1);
      setBar(cap,'DESCANSO','Siguiente: '+ZM.label(nt)+' · en '+Math.ceil(wv.brk)+' s',null);return}
    const bs=bossE(),pend=Z.filter(z=>!z.done);
    if(bs)setBar(cap,'JEFE','Derrota al jefe',(bs.hp||0)/(bs.mhp||bs.mh||bs.hp||1),1);
    else if(RD)setBar(cap,'RADIO','Destruye la radio enemiga · '+Math.ceil(RD.t)+' s',1-RD.hp/RD.mhp,RD.t<20);
    else if(pend.length)setBar(cap,'RESCATE','Salva al escuadrón en peligro: ve a la zona marcada',null);
    else{const f=foes();setBar(cap,ZM.label(type).toUpperCase(),'Elimina a los enemigos · quedan '+f,1-f/tot)}
  }
  function chapter(ch){
    try{sc+=500;p.hp=p.mh;for(const a of A)a.hp=a.mhp;beep(523,.15,'triangle',.07);setTimeout(()=>beep(784,.25,'triangle',.07),160)}catch(e){}
    ban.querySelector('b').textContent='Capítulo '+ch+' superado';ban.querySelector('span').textContent='+500 puntos · tu escuadrón se recupera';
    ban.classList.add('on');clearTimeout(banT);banT=setTimeout(()=>ban.classList.remove('on'),4200);
  }
  setInterval(()=>{try{tick()}catch(e){}},150);
})();
