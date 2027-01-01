/* ===== Multijugador LAN (hasta 10 jugadores, cámara independiente) =====
   - El ADMINISTRADOR (jugador 1) es el Capitán: su navegador calcula la partida.
   - Cada jugador recibe SOLO lo que cae en su pantalla (unas 30 veces por segundo) y lo dibuja con su propia cámara.
   - Los invitados mueven su soldado al instante (predicción) y ven a los demás con interpolación suave.
   Protocolo rápido (texto): invitado→anfitrión  "I|x,y,ángulo,fuego,ancho,alto"   anfitrión→invitado  "S|{...}"  */
window.MP=window.MP||{};
(function(){
  const R=Math.round,PI=Math.PI,cl2=(v,a,b)=>v<a?a:v>b?b:v;
  const SEND_MS=33,IN_MS=16,SLOW_EVERY=8,DELAY=64,RESP=8,PAL=['#ffd23f','#6cc4ff','#ff7a45','#5ee6a8','#c58cff','#ff6b9d','#9be564','#ffa94d','#4dd0e1','#e0e0e0'];
  const RO={'':0,md:1,mg:2,sn:3,rk:4},ROi=['','md','mg','sn','rk'];
  let ws=null,lob={players:[],admin:null,max:10,started:false},me={id:0,idx:0,name:''};
  try{me.name=localStorage.getItem('zc_name')||''}catch(e){}
  MP.role=null;MP.names={};MP.stats={tx:0,rx:0,ping:0,snaps:0};
  let nid=1,savedTut=0;

  /* ---------------- interfaz de la sala ---------------- */
  const box=document.createElement('div');box.id='mpP';box.className='pn';
  box.innerHTML='<div class="ph"><b>Multijugador LAN</b><button class="px" id="mp-x" aria-label="Cerrar">✕</button></div><div id="mp-b"></div>';
  document.body.appendChild(box);
  const st=document.createElement('style');st.textContent=`
  #mpP.on{display:flex;flex-direction:column}#mp-b{flex:1;min-height:0;overflow:auto;padding:14px 18px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}
  #mp-b .msg{margin:0 0 12px;font:500 17px/1.25 "Barlow Condensed",sans-serif;color:#d5dde0}#mp-b .err{color:#ff9a7a}
  #mp-b input{width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:#fff;font:600 18px "Barlow Condensed",sans-serif;margin-bottom:12px}
  #mp-b .pl{display:flex;align-items:center;gap:10px;padding:9px 12px;margin-bottom:6px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font:600 18px "Barlow Condensed",sans-serif}
  #mp-b .pl i{width:14px;height:14px;border-radius:50%;flex:0 0 auto}#mp-b .pl small{margin-left:auto;color:#ffb25a;letter-spacing:.1em;text-transform:uppercase;font-size:13px}
  #mp-b .pl.me{border-color:#ffb25a}#mp-b .pbtn{width:100%;margin-top:8px;padding:14px;font-size:18px}
  #mpHud{position:fixed;right:10px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:30;font:600 12px "Barlow Condensed",sans-serif;color:#cfe9ff;background:rgba(10,18,24,.6);padding:3px 8px;border-radius:8px;pointer-events:none;display:none}
  #mpDown{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);z-index:44;display:none;text-align:center;font:400 clamp(26px,6vw,46px) "Saira Stencil One",Impact,sans-serif;color:#ffd9a8;text-shadow:0 3px 0 #6b2209,0 0 20px rgba(255,122,69,.6);pointer-events:none}
  #mpDown small{display:block;margin-top:6px;font:600 clamp(16px,3vw,22px) "Barlow Condensed",sans-serif;color:#9fe9c6;text-shadow:0 2px 6px #000}
  #mpb{margin-top:0}`;
  document.head.appendChild(st);
  const hud=document.createElement('div');hud.id='mpHud';document.body.appendChild(hud);
  const dwn=document.createElement('div');dwn.id='mpDown';document.body.appendChild(dwn);
  const body=box.querySelector('#mp-b');let note='',noteErr=0;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function render(){
    const isAdmin=lob.admin===me.id&&me.id,n=lob.players.length;
    if(!ws){
      body.innerHTML='<p class="msg'+(noteErr?' err':'')+'">'+(note||('Sala LAN en '+location.host+'. El jugador 1 es el administrador. Hasta 10 jugadores en el mismo Wi-Fi.'))+'</p>'+
        '<input id="mp-n" maxlength="14" placeholder="Tu nombre" value="'+esc(me.name)+'"><button class="pbtn on" id="mp-c">Conectar a la sala</button>';
      body.querySelector('#mp-c').onclick=()=>{me.name=(body.querySelector('#mp-n').value||'').trim();try{localStorage.setItem('zc_name',me.name)}catch(e){}connect()};
    }else{
      body.innerHTML='<p class="msg'+(noteErr?' err':'')+'">'+(note||(isAdmin?'Eres el <b>administrador</b>. Cuando quieras, inicia la partida con los jugadores que ya estén.':'Esperando a que el administrador inicie la partida…'))+'</p>'+
        lob.players.map(p=>'<div class="pl'+(p.id===me.id?' me':'')+'"><i style="background:'+PAL[(p.idx-1)%10]+'"></i>#'+p.idx+' '+esc(p.name)+(p.id===lob.admin?'<small>Administrador</small>':p.id===me.id?'<small>Tú</small>':'')+'</div>').join('')+
        '<p class="msg" style="margin-top:8px">'+n+' / '+lob.max+' jugadores · ping '+(MP.stats.ping?MP.stats.ping+' ms':'…')+'</p>'+
        (isAdmin?'<button class="pbtn on" id="mp-s">▶ Iniciar partida con '+n+' jugador'+(n>1?'es':'')+'</button>':'')+
        '<button class="pbtn" id="mp-l">Salir de la sala</button>';
      const s=body.querySelector('#mp-s');if(s)s.onclick=()=>{ws&&ws.send(JSON.stringify({t:'start'}))};
      body.querySelector('#mp-l').onclick=()=>{if(ws)ws.close()};
    }
  }
  box.querySelector('#mp-x').onclick=()=>{box.classList.remove('on')};
  function openLobby(){render();box.classList.add('on')}
  window.mpOpen=openLobby;

  /* ---------------- conexión ---------------- */
  function connect(){
    if(!/^https?:$/.test(location.protocol)){note='Abre el juego desde la dirección del servidor (por ejemplo http://192.168.1.5:8080), no desde un archivo.';noteErr=1;render();return}
    note='Conectando…';noteErr=0;render();
    ws=new WebSocket((location.protocol=='https:'?'wss://':'ws://')+location.host+'/ws');
    ws.onopen=()=>{ws.send(JSON.stringify({t:'join',name:me.name}));MP.pingT=setInterval(()=>ws&&ws.readyState==1&&ws.send(JSON.stringify({t:'ping',c:performance.now()})),2000)};
    ws.onmessage=e=>onMsg(e.data);
    ws.onclose=()=>{clearInterval(MP.pingT);ws=null;if(MP.role&&!MP.rejoining){MP.rejoining=1;note='Reconectando…';noteErr=0;render();box.classList.add('on');let n=0;const again=()=>{if(ws||n++>6){MP.rejoining=0;if(!ws&&MP.role)leaveMatch('Se perdió la conexión con el servidor.');return}connect();setTimeout(again,700)};setTimeout(again,400);return}if(MP.role)leaveMatch('Se perdió la conexión con el servidor.');else{note=note||'Desconectado del servidor.';render()}};
    ws.onerror=()=>{note='No se pudo conectar. ¿Está encendido el servidor en esta red?';noteErr=1};
  }
  function onMsg(d){
    MP.stats.rx+=d.length;const k=d.charCodeAt(0);
    if(k==83){if(MP.role=='guest')onSnap(d.slice(2));return}                       /* "S|json" */
    if(k==73){if(MP.role=='host'){const i=d.indexOf('|');onInput(+d.slice(1,i),d.slice(i+1))}return}   /* "I<id>|csv" */
    if(k==79){if(MP.role=='host'){const i=d.indexOf('|');onOrd(+d.slice(1,i),d.slice(i+1))}return}     /* "O<id>|json" */
    let m;try{m=JSON.parse(d)}catch(e){return}
    if(m.t=='hello'){me.id=m.id;me.idx=m.idx;note='';noteErr=0}
    else if(m.t=='lobby'){lob=m;render()}
    else if(m.t=='deny'){note=m.msg;noteErr=1;if(ws)ws.close();render()}
    else if(m.t=='pong'){const ping=Math.round(performance.now()-m.c);if(MP.stats.ping)MP.stats.jit=Math.round((MP.stats.jit||0)*.7+Math.abs(ping-MP.stats.ping)*.3);MP.stats.ping=ping;if(box.classList.contains('on'))render()}
    else if(m.t=='start')startMatch(m);
    else if(m.t=='end'){if(MP.role)leaveMatch(m.msg||'La partida terminó.',true)}
    else if(m.t=='left'&&MP.role=='host')dropRemote(m.id);
    else if(m.t=='rejoin'&&MP.role=='host'){addRemote({id:m.id,idx:m.idx,name:m.name});MP.names[m.idx]=m.name;MP.n=(MP.n||1)+1}
  }

  /* ---------------- inicio / fin de partida ---------------- */
  function startMatch(m){
    MP.role=m.host===m.you?'host':'guest';MP.hostId=m.host;MP.players=m.players;MP.names={};m.players.forEach(p=>MP.names[p.idx]=p.name);MP.hostIdx=(m.players.find(p=>p.id===m.host)||{}).idx||1;
    MP.n=m.players.length;MP.t1=performance.now();me.idx=m.players.find(p=>p.id==m.you).idx;MP.rem=new Map();MP.sent=false;
    savedTut=SET.tut;SET.tut=0;window.ZC_MPGUEST=MP.role=='guest';
    box.classList.remove('on');resetGuest();
    go.onclick();
    if(MP.role=='host')setTimeout(()=>{for(const p of m.players)if(p.id!==m.host)addRemote(p)},120);
    hud.style.display='block';
  }
  function leaveMatch(msg,fromEnd){
    const was=MP.role;MP.role=null;window.ZC_MPGUEST=false;SET.tut=savedTut;hud.style.display='none';dwn.style.display='none';
    note=msg||'';noteErr=0;lob.started=false;
    if(was=='host'&&S=='over'){render();return}                 /* el anfitrión ve primero su pantalla de resultados */
    if(was&&S!='menu'){try{toMenu()}catch(e){}}
    render();box.classList.add('on');
  }

  /* ---------------- ANFITRIÓN ---------------- */
  const idOf=o=>o._id||(o._id=++nid);
  function addRemote(pl){
    const k=(pl.idx-2+MP.n)%10,a=mkA(0,HQ.x-60+(k%5)*30,HQ.y+60+((k/5)|0)*30);
    a._mp=pl.id;a.rp=pl.idx;a.mhp=a.hp=100;a.ro='';idOf(a);
    a.w=5;a.dt=0;MP.rem.set(pl.id,{id:pl.id,idx:pl.idx,a,inp:{x:0,y:0,a:0,f:0,vw:1280,vh:720,w:5,rl:0,t:performance.now()},cd:0,resp:0,seq:0,n:0,w:5,mag:WP[5].m,res:WP[5].res0,rl:0,rw:5,nc:0,gn:3,gc:0,dc:0,dt:0,dx:1,dy:0,mags:WP.map(w=>w.m),ress:WP.map(w=>w.res0)});
  }
  function onOrd(id,j){
    let m;try{m=JSON.parse(j)}catch(e){return}
    const r=MP.rem.get(id);if(!r)return;
    if(m.mc&&r.a&&(r.nc||0)<=0&&typeof miniCars==='function'){miniCars(r.a.x,r.a.y);r.nc=26}
    if(m.st&&typeof ST!='undefined'){ST.b=m.st[0]|0;ST.s=m.st[1]|0;ST.h=m.st[2]|0;ST.r=m.st[3]|0;if(typeof asg==='function')asg()}
    if(m.d&&r.a&&(r.dc||0)<=0){
      let dx=+m.dx||0,dy=+m.dy||0,l=Math.hypot(dx,dy);
      if(!(l>0.05)){dx=Math.cos(r.a.a||0);dy=Math.sin(r.a.a||0);l=1}
      r.dx=dx/l;r.dy=dy/l;r.dt=.16;r.dc=1.1;r.a.dt=.16;
      try{sfx('dash',r.a)}catch(e){}
    }
    if(m.g&&r.a&&(r.gn==null?3:r.gn)>0&&(r.gc||0)<=0){
      const tx=Math.max(30,Math.min(WW-30,+m.tx||r.a.x)),ty=Math.max(30,Math.min(WH-30,+m.ty||r.a.y));
      const dx=tx-r.a.x,dy=ty-r.a.y,d=Math.min(460,Math.hypot(dx,dy)),ang=Math.atan2(dy,dx),v=d/.473;
      r.gn=(r.gn==null?3:r.gn)-1;r.gc=.8;
      B.push({x:r.a.x,y:r.a.y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,l:1.2,e:0,d:32,sp:95,k:8,gr:1});
      try{sfx('throw',r.a)}catch(e){}
    }
  }
  function dropRemote(id){const r=MP.rem.get(id);if(!r)return;if(r.a){const i=A.indexOf(r.a);if(i>=0)A.splice(i,1)}MP.rem.delete(id)}
  function onInput(id,csv){
    const r=MP.rem.get(id);if(!r)return;const v=csv.split(',');
    const w=Math.max(0,Math.min(WP.length-1,+v[7]||0));
    r.inp={x:(+v[0])/100,y:(+v[1])/100,a:(+v[2])/100,f:+v[3],vw:+v[4]||1280,vh:+v[5]||720,w,rl:+v[8]?1:0,t:performance.now()};r.seq=+v[6]||0;
    if(w!==r.w){if(r.mags){r.mags[r.w]=r.mag;r.ress[r.w]=r.res}r.w=w;r.mag=r.mags?r.mags[w]:WP[w].m;r.res=r.ress?r.ress[w]:WP[w].res0;r.rl=0;if(r.a)r.a.w=w}
  }
  let accSend=0,tick=0,lastHostT=performance.now();
  function hostPre(dt){
    if(MP.role!='host'||S!='play'||CD>0)return;
    for(const r of MP.rem.values()){
      let a=r.a;
      if(a&&a.hp<=0){if(window.zcMarcarMuerte)zcMarcarMuerte(a,'aliado');const i=A.indexOf(a);if(i>=0)A.splice(i,1);bdPush(a.x,a.y,a.a,AT[0].c,AT[0].h,1.05);r.last={x:a.x,y:a.y};r.a=a=null;r.resp=T0+RESP}
      if(!a){if(T0>=r.resp){const b=mkA(0,HQ.x+(Math.random()-.5)*120,HQ.y+60);b._mp=r.id;b.rp=r.idx;b.mhp=b.hp=100;b.ro='';b.w=r.w;b.dt=0;idOf(b);r.a=a=b;r.mag=WP[r.w].m;r.dt=0;spark(b.x,b.y,'#5ee6a8',10,120)}else continue}
      const stale=performance.now()-(r.inp.t||0)>280,i=stale?{x:0,y:0,a:r.inp.a,f:0,w:r.w,rl:0}:r.inp,l=Math.hypot(i.x,i.y),k=l>1?1/l:1;
      r.gc=Math.max(0,(r.gc||0)-dt);r.dc=Math.max(0,(r.dc||0)-dt);r.dt=Math.max(0,(r.dt||0)-dt);a.dt=r.dt;
      if(r.dt>0){a.x=cl(a.x+r.dx*760*dt,16,WW-16);a.y=cl(a.y+r.dy*760*dt,16,WH-16)}
      else{a.x=cl(a.x+i.x*k*260*dt,16,WW-16);a.y=cl(a.y+i.y*k*260*dt,16,WH-16)}
      const mdv=Math.hypot(a.x-(a._px==null?a.x:a._px),a.y-(a._py==null?a.y:a._py));
      a.wp=(a.wp||0)+mdv*.09;a.mv=(a.mv||0)+(Math.min(1,mdv/2.2)-(a.mv||0))*.3;a._px=a.x;a._py=a.y;
      a.a=i.a;a.ta=i.a;a.w=r.w;a.f=Math.max(0,(a.f||0)-dt);a.kk=(a.kk||0)*.8;r.cd-=dt;r.nc=Math.max(0,(r.nc||0)-dt);
      if(r.rl>0){r.rl-=dt;a.rl=r.rl;if(r.rl<=0){const ww=WP[r.rw]||WP[r.w],take=Math.min(ww.m-r.mag,r.res===1/0?ww.m:r.res);r.mag+=take;if(r.res!==1/0)r.res-=take;if(r.mags){r.mags[r.w]=r.mag;r.ress[r.w]=r.res}a.rl=0}}
      else if((i.rl||r.mag<=0)&&r.mag<(WP[r.w]||WP[0]).m&&(r.res>0||r.res===1/0)){r.rl=(WP[r.w]||WP[0]).rt;r.rw=r.w;a.rl=r.rl}
      else a.rl=0;
      if(i.f&&r.cd<=0&&r.rl<=0&&r.mag>0){const ww=WP[r.w]||WP[2];r.cd=ww.r;r.mag--;if(r.mags)r.mags[r.w]=r.mag;a.kk=1;a.shotN=(a.shotN||0)+1;a.w=r.w;for(let n=0;n<ww.pel;n++)fireB(a,a.a,ww.v,ww.d,ww.sp,weaponSplash(ww),weaponBullet(ww))}
    }
  }
  function enc(o,rec){return rec}
  function pushIf(L,list,cx0,cy0,hw,hh,f){for(const o of L){if(Math.abs(o.x-cx0)<hw&&Math.abs(o.y-cy0)<hh)list.push(f(o))}}
  function animCode(o){
    if(!o||o.hp<=0)return 6;
    if(o._sw>0)return 5;
    if(o.rl>0)return 4;
    if((o.kk||0)>.4)return 3;
    if((o.mv||0)>.72)return 2;
    if((o.mv||0)>.12)return 1;
    return 0;
  }
  function reloadProg(o){
    if(!o||!(o.rl>0))return 0;
    const rt=o.rt||((WP[o.w]||{}).rt)||1.4;
    return Math.max(0,Math.min(1,1-o.rl/rt));
  }
  const eA=o=>[idOf(o),R(o.x),R(o.y),R(o.a*100),R((o.ta==null?o.a:o.ta)*100),o.t,R(o.hp),R(o.mhp),R(Math.max(0,o.f||0)*100),R((o.kk||0)*100),RO[o.ro||'']||0,o.rs>0?1:0,(o.z?1:0)|(o.g?2:0),o.rp||0,o.w==null?heldWeaponId(o.ro=='rk'?3:2,o.ro):o.w,o.rl>0?1:0,o.shotN||0,animCode(o),R((o.wp||0)*100),R(reloadProg(o)*100),R((o.nace||0)*100),R((o.golpeT||0)*100),R((o.golpeF||0)*100)];
  const eE=o=>[idOf(o),R(o.x),R(o.y),R(o.a*100),R((o.ta==null?o.a:o.ta)*100),o.t,R(o.hp),R(o.mhp),R(Math.max(0,o.f||0)*100),R((o.kk||0)*100),(o.sn?1:0)|(o.md?2:0),R((o.aim||0)*100),R(o.r||12),R((o.tel||0)*100),o.tgx==null?-1:R(o.tgx),o.tgy==null?-1:R(o.tgy),R((o.nace||0)*100),R((o.golpeT||0)*100),R((o.golpeF||0)*100),R((o.wp||0)*100)];
  const eB=o=>[idOf(o),R(o.x),R(o.y),R(o.vx),R(o.vy),o.e|0,o.k|0,o.gr?1:0];
  function hostPost(){
    if(MP.role!='host'||S!='play'||CD>0||!ws||ws.readyState!=1)return;
    const now=performance.now();if(now-lastHostT<SEND_MS)return;lastHostT=now;tick++;const slow=tick%SLOW_EVERY==0;
    const cap=[-1,R(p.x),R(p.y),R(p.a*100),R(p.a*100),0,R(p.hp),R(p.mh),R(Math.max(0,p.f||0)*100),R((p.kk||0)*100),0,0,0,MP.hostIdx||1,p.w|0,p.rl>0?1:0,p.shotN||0,animCode(p),R((p.wp||0)*100),R(reloadProg(p)*100),R((p.nace||0)*100),R((p.golpeT||0)*100),R((p.golpeF||0)*100)];
    for(const r of MP.rem.values()){
      const a=r.a,px=a?a.x:r.last?r.last.x:HQ.x,py=a?a.y:r.last?r.last.y:HQ.y,hw=r.inp.vw/2+320,hh=r.inp.vh/2+320;
      const s={T:R(now),gt:R(T0*100),mu:window.zcMuertosFoto?zcMuertosFoto():[],q:r.seq,me:[R(px),R(py),a?R(a.a*100):0,a?R(a.hp):0,a?R(a.mhp):100,a?0:1,a?0:Math.max(0,R((r.resp-T0)*10)),r.w|0,r.mag|0,r.res===1/0?-1:r.res|0,R(Math.max(0,r.rl)*100),a?R((a.kk||0)*100):0,r.gn==null?3:r.gn|0,R(Math.max(0,r.dc||0)*100),R(Math.max(0,r.dt||0)*100),R(((a&&a.nace)||p.nace||0)*100),R(((a&&a.golpeT)||0)*100),R(((a&&a.golpeF)||0)*100)]};
      const A_=[cap];pushIf(A,A_,px,py,hw,hh,o=>o===a?null:eA(o));s.A=A_.filter(Boolean);
      s.E=[];pushIf(E,s.E,px,py,hw,hh,eE);s.B=[];pushIf(B,s.B,px,py,hw,hh,eB);
      s.X=[];pushIf(X,s.X,px,py,hw+200,hh+200,o=>[idOf(o),R(o.x),R(o.y),R(o.r),R((o.l||0)*100),R((o.l0||o.l||0)*100)]);
      s.M=[];pushIf(MF,s.M,px,py,hw,hh,o=>[R(o.x),R(o.y),R(o.a*100),R((o.l||0)*100),R((o.r||1)*10),Math.round((o.s||1)*10),o.k||'']);
      if(slow){
        s.sl=1;s.w=[wv.n,wv.left|0,R(wv.brk*100),R((wv.msg||0)*100)];s.sc=sc;s.zm=zt>0?zm:'';
        s.U=[];pushIf(U,s.U,px,py,hw,hh,o=>[idOf(o),R(o.x),R(o.y),o.k=='h'?1:0,R((o.l||0)*10)]);
        s.Z=Z.filter(z=>!z.done).map(z=>[R(z.x),R(z.y)]);
        s.D=[];pushIf(BD,s.D,px,py,hw,hh,o=>[R(o.x),R(o.y),R(o.a*100),o.c,o.h,R((o.s||1)*100),o.v|0,R((o.t||0)*10),o.cw?1:0]);
        s.SM=[];pushIf(SM,s.SM,px,py,hw,hh,o=>[R(o.x),R(o.y),R((o.l||0)*100),R((o.r||1)*10)]);
        s.SC=[];pushIf(SC,s.SC,px,py,hw,hh,o=>[R(o.x),R(o.y),R(o.r||1),R((o.t||0)*10)]);
        s.RD=typeof RD!='undefined'&&RD?[R(RD.x),R(RD.y),R(RD.hp),R(RD.mhp||1),R((RD.t||0)*10)]:0;
        s.SO=typeof SO!='undefined'?SO:0;s.ST=typeof ST!='undefined'?[ST.b,ST.s,ST.h,ST.r]:[0,0,0,0];
        s.nm=MP.names;s.cap=[window.ZC_SKIN||'cap',(window.ZC_COL&&ZC_COL[0])||'#d9d2c0',(window.ZC_COL&&ZC_COL[1])||'#cdbf99'];
      }
      s.MC=(window.MCS||[]).map(m=>[R(m.x),R(m.y),R(m.a*100),m.col||0,m.q||0]);
      s.DR=[];for(const e of E)if(e.dr)for(const d of e.dr)s.DR.push([idOf(e),R(d.x),R(d.y),R((d.a||0)*100)]);
      s.PR=(typeof PR!='undefined'?PR:[]).map(q=>[R(q.x),R(q.y),R((q.t||0)*100)]);
      s.ST=typeof ST!='undefined'?[ST.b,ST.s,ST.h,ST.r]:[0,0,0,0];
      const prev=r._snap, key=!prev||slow||tick%8==0;
      let payload=s;
      if(!key){
        payload={d:1,T:s.T,gt:s.gt,q:s.q,me:s.me,mu:s.mu,M:s.M,MC:s.MC,DR:s.DR,PR:s.PR,ST:s.ST};
        const same=(a,b)=>{if(!a||!b||a.length!=b.length)return 0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return 0;return 1};
        const delta=(pk,ck)=>{
          const old=prev[pk]||[], now=ck||[], map=new Map(), seen=new Set(), ch=[], rm=[];
          for(const row of old)map.set(row[0],row);
          for(const row of now){seen.add(row[0]);if(!same(map.get(row[0]),row))ch.push(row)}
          for(const row of old)if(!seen.has(row[0]))rm.push(row[0]);
          if(ch.length)payload[pk]=ch; if(rm.length)payload[pk+'r']=rm;
        };
        const corto=(pk,ck,keep)=>{
          const old=prev[pk]||[], now=ck||[], map=new Map(), seen=new Set(), ch=[], rm=[];
          for(const row of old)map.set(row[0],row);
          for(const row of now){
            seen.add(row[0]);
            const prevR=map.get(row[0]);
            if(!prevR){ch.push(row);continue}
            if(same(prevR,row))continue;
            let resto=1;
            for(let i=0;i<row.length;i++)if(keep.indexOf(i)<0&&prevR[i]!==row[i]){resto=0;break}
            if(resto){const sh=[row[0]];for(const i of keep)if(i)sh.push(row[i]);ch.push(sh)}
            else ch.push(row);
          }
          for(const row of old)if(!seen.has(row[0]))rm.push(row[0]);
          if(ch.length)payload[pk]=ch; if(rm.length)payload[pk+'r']=rm;
        };
        corto('A',s.A,[1,2,3,4,18]);
        corto('E',s.E,[1,2,3,4,19]);
        corto('B',s.B,[1,2,3,4]);
        delta('X',s.X);
      }else payload.kf=1;
      r._snap=s;
      const msg='S'+r.id+'|'+JSON.stringify(payload);MP.stats.tx+=msg.length;ws.send(msg);
    }
  }
  /* fin de partida del anfitrión */
  setInterval(()=>{
    if(MP.role!='host'||!ws||ws.readyState!=1)return;
    if(S=='over'||S=='menu'){if(!MP.sent){MP.sent=true;ws.send(JSON.stringify({t:'end',msg:S=='over'?'El Capitán cayó en la oleada '+(wv?wv.n:'?')+'. Fin de la partida.':'El administrador volvió al menú.'}))}}
  },400);
  const _upd=upd;
  upd=function(dt){if(MP.role=='host')hostPre(dt);const r=_upd.apply(this,arguments);if(MP.role=='host')hostPost();return r};

  /* ---------------- INVITADO ---------------- */
  let snaps=[],slow={},pools,lastIn=0,seq=0,lastG=performance.now(),ibuf=[],localMF=[],lastFull=null;
  function resetGuest(){snaps=[];slow={};pools={A:new Map(),E:new Map(),B:new Map(),X:new Map()};seq=0;ibuf=[];localMF=[];ack=0;lastFull=null}
  function mergeRows(prev,ch,rm,keep){
    const map=new Map();
    if(prev)for(const row of prev)map.set(row[0],row);
    if(rm)for(const id of rm)map.delete(id);
    if(ch)for(const row of ch){
      if(keep&&row.length<=keep.length+1){
        const base=(map.get(row[0])||[]).slice();
        if(!base.length){map.set(row[0],row);continue}
        let k=1;for(const i of keep)if(i)base[i]=row[k++];
        map.set(row[0],base);
      }else map.set(row[0],row);
    }
    return[...map.values()];
  }
  function abrirSnap(s){
    if(!s||!s.d){lastFull=s;return s}
    if(!lastFull)return null;
    const full={T:s.T,gt:s.gt,q:s.q,me:s.me,mu:s.mu||lastFull.mu,M:s.M||[],MC:s.MC||lastFull.MC,DR:s.DR||lastFull.DR,PR:s.PR||lastFull.PR,ST:s.ST||lastFull.ST};
    full.A=mergeRows(lastFull.A,s.A,s.Ar,[1,2,3,4,18]);
    full.E=mergeRows(lastFull.E,s.E,s.Er,[1,2,3,4,19]);
    full.B=mergeRows(lastFull.B,s.B,s.Br,[1,2,3,4]);
    full.X=mergeRows(lastFull.X,s.X,s.Xr);
    lastFull=full;return full;
  }
  function onSnap(j){
    let s;try{s=JSON.parse(j)}catch(e){return}s=abrirSnap(s);if(!s)return;s.t=performance.now();MP.stats.snaps++;
    if(s.gt!=null){MP.hostT=s.gt/100;MP.hostTAt=performance.now()}if(s.mu&&window.zcMuertosAplicar)zcMuertosAplicar(s.mu);
    if(s.sl)slow=s;snaps.push(s);if(snaps.length>10)snaps.shift();
    if(MP.role==='guest'&&s.me&&p&&!s.me[5])reconcile(s);
  }
  const lerp=(a,b,t)=>a+(b-a)*t,lerpA=(a,b,t)=>{let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));return a+d*t};
  function mapOf(arr){const m=new Map();if(arr)for(const r of arr)m.set(r[0],r);return m}
  function syncPool(pool,list,sb,sa,al,fill){
    const pa=mapOf(sa),seen=new Set();list.length=0;
    for(const rb of sb){const id=rb[0],ra=pa.get(id);let o=pool.get(id);if(!o){o={_id:id,wp:0,mv:0};pool.set(id,o)}
      fill(o,rb,ra,al);seen.add(id);list.push(o)}
    for(const id of pool.keys())if(!seen.has(id))pool.delete(id);
  }
  function fillA(o,r,ra,al){
    o.x=ra?lerp(ra[1],r[1],al):r[1];o.y=ra?lerp(ra[2],r[2],al):r[2];
    o.a=ra?lerpA(ra[3]/100,r[3]/100,al):r[3]/100;o.ta=ra?lerpA(ra[4]/100,r[4]/100,al):r[4]/100;
    o.t=r[5];o.hp=r[6];o.mhp=r[7];o.f=r[8]/100;o.kk=ra&&ra[9]!=null?lerp(ra[9],r[9],al)/100:r[9]/100;o.ro=ROi[r[10]]||'';o.rs=r[11]?1:-1;o.z=r[12]&1?{}:null;o.g=r[12]&2?1:0;o.rp=r[13];if(o._mp===undefined)o._mp=r[13]||0;
    o.w=r[14]==null?heldWeaponId(o.ro=='rk'?3:2,o.ro):r[14];
    if(!(window.ZC_WP||[])[o.w])o.w=heldWeaponId(o.ro=='rk'?3:2,o.ro);
    const rt=((WP[o.w]||{}).rt)||1.4;
    if(r[19]!=null){o.rlp=r[19]/100;o.rt=rt;o.rl=r[15]?(1-o.rlp)*rt:0}
    else o.rl=r[15]?1:0;
    if(r[17]!=null)o.anim=r[17]|0;
    if(r[18]!=null)o.wp=r[18]/100;
    if(r[20]!=null)o.nace=r[20]/100;
    if(r[21]!=null)o.golpeT=r[21]/100;
    if(r[22]!=null)o.golpeF=r[22]/100;
    const shot=r[16]|0, fresh=o._shot==null;
    const fired=(!fresh&&shot>o._shot)||(fresh===false&&r[16]==null&&o.kk>0.55&&(o._kk||0)+0.28<o.kk);
    if(fired&&WP[o.w]){const ww=WP[o.w];o.kk=Math.max(o.kk,1);if(!ww.rk){try{cas(o,o.a,ww.cc||'#c6a15a',ww.cs||3.5,0)}catch(e){}}try{const mz=typeof muzzleAt==='function'?muzzleAt(o,o.w):{x:o.x+Math.cos(o.a)*32,y:o.y+Math.sin(o.a)*32},life=ww.fam==='launcher'?.22:.16;localMF.push({x:mz.x,y:mz.y,a:o.a,l:life,l0:life,r:Math.random(),s:ww.fl||1,k:ww.fam||'',_loc:1});if(typeof puff==='function'&&typeof SET!=='undefined'&&SET.q)puff(mz.x,mz.y,ww.fam==='launcher'?'#c8c2b6':'#b7b1a6',ww.fam==='launcher'?7:3.2,.4,Math.cos(o.a)*28,Math.sin(o.a)*28,1.6,.45)}catch(e){}}
    if(!fresh||r[16]!=null)o._shot=shot;
    o._kk=o.kk;
    if(o.rp&&o.rp===MP.hostIdx&&slow&&slow.cap){o.skin=slow.cap[0];o.col=[slow.cap[1],slow.cap[2]]}
    o.r=AT[o.t]?AT[o.t].r:13;
  }
  function fillE(o,r,ra,al){
    o.x=ra?lerp(ra[1],r[1],al):r[1];o.y=ra?lerp(ra[2],r[2],al):r[2];
    o.a=ra?lerpA(ra[3]/100,r[3]/100,al):r[3]/100;o.ta=ra?lerpA(ra[4]/100,r[4]/100,al):r[4]/100;
    o.t=r[5];o.hp=r[6];o.mhp=r[7];o.f=r[8]/100;o.kk=r[9]/100;o.sn=r[10]&1?1:0;o.md=r[10]&2?1:0;o.aim=r[11]/100;o.r=r[12];o.rs=1;o.tel=(r[13]||0)/100;o.tgx=r[14]<0?null:r[14];o.tgy=r[15]<0?null:r[15];
    if(r[16]!=null)o.nace=r[16]/100;if(r[17]!=null)o.golpeT=r[17]/100;if(r[18]!=null)o.golpeF=r[18]/100;if(r[19]!=null)o.wp=r[19]/100;
  }
  function fillB(o,r,ra,al){o.x=ra?lerp(ra[1],r[1],al):r[1];o.y=ra?lerp(ra[2],r[2],al):r[2];o.vx=r[3];o.vy=r[4];o.e=r[5];o.k=r[6];o.gr=r[7]?1:0;o.l=1}
  function fillX(o,r){o.x=r[1];o.y=r[2];o.r=Math.max(1,r[3]||1);o.l=Math.max(0,r[4]/100);o.l0=Math.max(o.l,r[5]/100||o.l||.01)}
  function guestInput(){
    let ix=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),iy=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0),fire=md,ta=null;
    if(touch)for(const id in TT){const t=TT[id],dx=t.x-t.x0,dy=t.y-t.y0;if(t.s=='m'){const k_=50*SK('m').s;ix=dx/k_;iy=dy/k_}else if(Math.hypot(dx,dy)>(SET.dz||12)){ta=Math.atan2(dy,dx);fire=1}}
    const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
    if(ta===null)ta=touch?p.a:Math.atan2(my+cam.y-p.y,mx+cam.x-p.x);
    return{ix,iy,fire:fire?1:0,ta};
  }
  let downed=false,ack=0;
  function stepMove(ix,iy,dt){const l=Math.hypot(ix,iy),k=l>1?1/l:1;p.x=cl(p.x+ix*k*260*dt,16,WW-16);p.y=cl(p.y+iy*k*260*dt,16,WH-16)}
  function reconcile(s){
    if(!s||s.q==null||s.q<=ack||!s.me)return;
    ack=s.q;const m=s.me,px=p.x,py=p.y;p.x=m[0];p.y=m[1];
    for(const u of ibuf)if(u.seq>ack)stepMove(u.ix,u.iy,u.dt);
    ibuf=ibuf.filter(u=>u.seq>ack-2);
    const err=Math.hypot(p.x-px,p.y-py);
    if(err<3){p.x=px;p.y=py}
    else if(err<=50){p.x=px+(p.x-px)*.42;p.y=py+(p.y-py)*.42}
    if(m[7]!=null&&m[7]!==p.w){/* el arma local manda; el anfitrión la recibe en la siguiente entrada */}
    if(m[7]!=null&&m[7]===p.w&&m[8]!=null&&(m[8]<p.mag[p.w]||p.rl>0))p.mag[p.w]=m[8];
    if(m[7]!=null&&m[7]===p.w&&m[9]!=null)p.res[p.w]=m[9]<0?1/0:m[9];
    if(m[10]!=null&&m[10]/100>p.rl)p.rl=m[10]/100;
  }
  window.mpGuestTick=function(dt){
    if(MP.role!='guest'||!p)return;
    const now=performance.now(),inp=guestInput();
    const s1=snaps[snaps.length-1];
    if(s1&&s1.me){
      const m=s1.me;downed=!!m[5];p.hp=m[3];p.mh=m[4]||100;
      if(!downed){if(p.dt>0){p.x=cl(p.x+p.dx*760*dt,16,WW-16);p.y=cl(p.y+p.dy*760*dt,16,WH-16)}else stepMove(inp.ix,inp.iy,dt);p.a=inp.ta}
      else{p.x=m[0];p.y=m[1]}
      if(m[12]!=null)p.gn=m[12]|0;
      if(m[13]!=null&&m[13]/100>p.dc)p.dc=m[13]/100;
      if(m[15]!=null)p.nace=m[15]/100;
      if(m[16]!=null)p.golpeT=m[16]/100;
      if(m[17]!=null)p.golpeF=m[17]/100;
      dwn.style.display=downed?'block':'none';if(downed)dwn.innerHTML='Caído<small>Reapareces en '+Math.ceil(m[6]/10)+' s</small>';
    }else if(!downed){stepMove(inp.ix,inp.iy,dt);p.a=inp.ta}
    /* disparo y recarga locales: se ven al instante; el daño lo confirma el anfitrión */
    p.cd=Math.max(0,(p.cd||0)-dt);p.nc=Math.max(0,(p.nc||0)-dt);p.dt=Math.max(0,(p.dt||0)-dt);p.dc=Math.max(0,(p.dc||0)-dt);p.gc=Math.max(0,(p.gc||0)-dt);
    if(p.rl>0){p.rl-=dt;if(p.rl<=0){const ww=WP[p.rw]||WP[p.w],take=Math.min(ww.m-p.mag[p.rw],p.res[p.rw]===1/0?ww.m:p.res[p.rw]);p.mag[p.rw]+=take;if(p.res[p.rw]!==1/0)p.res[p.rw]-=take;p.rl=0}}
    if(!downed&&inp.fire&&p.rl<=0&&p.cd<=0){
      const ww=WP[p.w]||WP[0];
      if(p.mag[p.w]>0){p.mag[p.w]--;p.cd=ww.r;p.kk=1;p.shotN=(p.shotN||0)+1;try{shotFx(p,ww,1);snd(ww.rk?6:ww.sk?ww.sk[0]:weaponSound(ww),ww.sk&&ww.sk[1]?Object.assign({x:p.x,y:p.y,ex:1},ww.sk[1]):undefined)}catch(e){}const mz=typeof muzzleAt==='function'?muzzleAt(p,p.w):{x:p.x+Math.cos(p.a)*28,y:p.y+Math.sin(p.a)*28},life=ww.fam==='launcher'?.22:.16;localMF.push({x:mz.x,y:mz.y,a:p.a,l:life,l0:life,r:Math.random(),s:ww.fl,k:ww.fam,_loc:1})}
      else if(p.res[p.w]>0){p.rl=p.rt=ww.rt;p.rw=p.w}
    }
    if(now-lastIn>=IN_MS&&ws&&ws.readyState==1){const idt=Math.min(.05,Math.max(.008,(now-(lastIn||now-IN_MS))/1000));lastIn=now;const nseq=++seq;ibuf.push({seq:nseq,ix:inp.ix,iy:inp.iy,dt:idt});if(ibuf.length>30)ibuf.shift();
      const msg='I|'+R(inp.ix*100)+','+R(inp.iy*100)+','+R(inp.ta*100)+','+(downed?0:inp.fire)+','+innerWidth+','+innerHeight+','+nseq+','+(p.w|0)+','+((p.rl>0||K.KeyR)?1:0);MP.stats.tx+=msg.length;ws.send(msg)}
    const delay=Math.max(70,Math.min(100,(MP.stats.ping||16)+55));MP.stats.delay=delay;
    if(snaps.length){
      const rt=now-delay;while(snaps.length>2&&snaps[1].t<=rt)snaps.shift();
      const a=snaps[0],b=snaps[1]||snaps[0];let al=b.t>a.t?cl2((rt-a.t)/(b.t-a.t),0,1):1;
      syncPool(pools.A,A,b.A||[],a.A,al,fillA);syncPool(pools.E,E,b.E||[],a.E,al,fillE);syncPool(pools.B,B,b.B||[],a.B,al,fillB);
      syncPool(pools.X,X,b.X||[],null,1,fillX);
      MF.length=0;for(const r of b.M||[]){
        if(localMF.some(m=>Math.hypot(m.x-r[0],m.y-r[1])<36))continue;
        const l=r[3]/100;MF.push({x:r[0],y:r[1],a:r[2]/100,l,l0:Math.max(l,r[6]==='launcher'?.22:.16),r:r[4]/10,s:(r[5]||10)/10,k:r[6]||''})}
      for(const m of localMF){m.l-=dt;if(m.l>0)MF.push(m)}localMF=localMF.filter(m=>m.l>0);
      if(b.MC&&window.MCS){window.MCS.length=0;for(const r of b.MC)window.MCS.push({x:r[0],y:r[1],a:r[2]/100,col:r[3],q:r[4],t:r[3]})}
      if(b.DR){for(const e of E)e.dr=null;for(const r of b.DR){const e=E.find(o=>o._id===r[0]);if(!e)continue;if(!e.dr)e.dr=[];e.dr.push({x:r[1],y:r[2],a:r[3]/100,life:1})}}
      if(b.PR&&typeof PR!='undefined'){PR.length=0;for(const r of b.PR)PR.push({x:r[0],y:r[1],t:r[2]/100})}
      if(b.ST&&typeof ST!='undefined'){ST.b=b.ST[0];ST.s=b.ST[1];ST.h=b.ST[2];ST.r=b.ST[3]}
    }
    if(typeof amN!=='undefined'&&amN)amN.textContent=p.mag[p.w]+'/'+(p.res[p.w]==1/0?'∞':p.res[p.w]);
    if(typeof gcN!=='undefined'&&gcN)gcN.textContent=p.gn;
    const sl=slow;if(sl&&sl.sl&&sl!==MP._sl){MP._sl=sl;
      if(sl.w){wv.n=sl.w[0];wv.left=sl.w[1];wv.brk=sl.w[2]/100;wv.msg=sl.w[3]/100}sc=sl.sc||0;if(sl.zm){zm=sl.zm;zt=2}
      U.length=0;for(const r of sl.U||[])U.push({_id:r[0],x:r[1],y:r[2],k:r[3]?'h':'a',l:r[4]/10});
      Z.length=0;for(const r of sl.Z||[])Z.push({x:r[0],y:r[1]});
      BD.length=0;for(const r of sl.D||[])BD.push({x:r[0],y:r[1],a:r[2]/100,c:r[3],h:r[4],s:r[5]/100,v:r[6],t:r[7]/10,cw:r[8],wp:0});
      SM.length=0;for(const r of sl.SM||[])SM.push({x:r[0],y:r[1],l:r[2]/100,r:r[3]/10});
      SC.length=0;for(const r of sl.SC||[])SC.push({x:r[0],y:r[1],r:r[2],t:r[3]/10});
      RD=sl.RD?{x:sl.RD[0],y:sl.RD[1],hp:sl.RD[2],mhp:sl.RD[3],t:sl.RD[4]/10}:null;
      if(sl.ST&&typeof ST!='undefined'){ST.b=sl.ST[0];ST.s=sl.ST[1];ST.h=sl.ST[2];ST.r=sl.ST[3]}
      if(sl.nm)MP.names=sl.nm;
    }
    if(typeof separateBodies==='function')separateBodies();
    for(const b of BD)b.t-=dt;
    ni+=((wv.n%4==3&&wv.brk<=0?1:0)-ni)*Math.min(1,dt*1.5);
    /* cámara propia */
    const k=Math.min(1,dt*9);cam.x+=(cl(p.x-W/2,0,Math.max(0,WW-W))-cam.x)*k;cam.y+=(cl(p.y-H/2,0,Math.max(0,WH-H))-cam.y)*k;
  };

  /* ---------------- nombres y color de cada jugador sobre el soldado ---------------- */
  const LB=new Map();
  const _draw=draw;
  draw=function(){
    LB.clear();if(MP.role){for(const o of A)if(o.rp)LB.set(o.x+','+o.y,o)}
    return _draw.apply(this,arguments);
  };
  const _man=man;
  man=function(x,y){
    if(MP.role&&LB.size){const o=LB.get(x+','+y);if(o){
      const c=PAL[(o.rp-1)%10],nm=MP.names[o.rp]||('J'+o.rp);
      const backX=x-Math.cos(o.a||0)*36, backY=y-Math.sin(o.a||0)*36-6;
      cx.save();cx.strokeStyle=c;cx.lineWidth=2.4;cx.globalAlpha=.9;cx.beginPath();cx.arc(x,y,17,0,7);cx.stroke();
      cx.globalAlpha=1;cx.font='700 12px system-ui,sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.75)';cx.strokeText(nm,backX,backY);cx.fillStyle=c;cx.fillText(nm,backX,backY);cx.restore()}}
    return _man.apply(this,arguments);
  };
  /* sin pausa en multijugador (si no, se congelaría para todos) */
  const _pause=pause;pause=function(){if(MP.role)return;return _pause.apply(this,arguments)};
  /* panel de estado */
  setInterval(()=>{
    if(!MP.role){return}
    const s=MP.stats;hud.textContent=(MP.role=='host'?'Anfitrión':'Jugador')+' · '+MP.n+' jug. · ping '+(s.ping||'…')+' ms · ↓'+(s.rx/1024/2).toFixed(0)+' ↑'+(s.tx/1024/2).toFixed(0)+' KB/s';s.rx=0;s.tx=0;
  },2000);
  /* botón en el menú */
  const mdiv=document.getElementById('modes');
  if(mdiv){const b=document.createElement('button');b.id='mpb';b.textContent='🌐 Multijugador LAN';b.onclick=()=>openLobby();mdiv.appendChild(b)}
  window.mpGuestOrd=function(o){if(MP.role!=='guest'||!ws||ws.readyState!=1)return;ws.send('O|'+JSON.stringify(o))};
  const _gren=gren,_dash=dash;
  gren=function(){
    if(MP.role!=='guest')return _gren.apply(this,arguments);
    if(S!='play'||!p||downed||p.gn<1||p.gc>0)return;
    const aimAt=aim(320);p.gn--;p.gc=.8;
    try{sfx('throw')}catch(e){}
    mpGuestOrd({g:1,tx:aimAt[0],ty:aimAt[1]});
  };
  dash=function(){
    if(MP.role!=='guest')return _dash.apply(this,arguments);
    if(!p||downed||p.dc>0||p.dv)return;
    const inp=guestInput(),l=Math.hypot(inp.ix,inp.iy);
    p.dx=l?inp.ix/l:Math.cos(p.a);p.dy=l?inp.iy/l:Math.sin(p.a);p.dt=.16;p.dc=1.1;p.iv=.2;
    try{sfx('dash')}catch(e){}
    mpGuestOrd({d:1,dx:p.dx,dy:p.dy});
  };
  window.__mp={snaps:()=>snaps.length,rem:()=>MP.rem};
})();
