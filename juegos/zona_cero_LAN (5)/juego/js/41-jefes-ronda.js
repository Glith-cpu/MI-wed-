/* Jefes nuevos, refuerzos visibles, botón de minicarros y aviso de estrategia. */
(function(){
  const cache=new Map();
  function spr(key,w,h,paint){
    let c=cache.get(key);
    if(c)return c;
    c=document.createElement('canvas');c.width=w;c.height=h;
    paint(c.getContext('2d'),w,h);cache.set(key,c);return c;
  }
  function shadow(g,w,h,rx,ry){g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(w/2+7,h/2+10,rx||w*.4,ry||h*.24,0,0,7);g.fill()}
  function rivet(g,x,y){g.fillStyle='#1a1c14';g.beginPath();g.arc(x,y,1.3,0,7);g.fill();g.fillStyle='rgba(255,255,220,.35)';g.fillRect(x-.4,y-.8,.8,.8)}

  function paintApc(g,w,h){
    shadow(g,w,h,78,28);g.save();g.translate(w/2,h/2);
    g.fillStyle='#12140e';g.beginPath();g.moveTo(-70,-34);g.lineTo(52,-36);g.lineTo(74,-18);g.lineTo(74,18);g.lineTo(52,36);g.lineTo(-70,34);g.closePath();g.fill();
    g.fillStyle='#2a3120';
    for(let i=0;i<9;i++){const x=-64+i*15;g.fillRect(x,-33,11,12);g.fillRect(x,21,11,12);g.fillStyle='#3d4630';g.fillRect(x+2,-31,7,3);g.fillRect(x+2,28,7,3);g.fillStyle='#2a3120'}
    g.fillStyle='#1a1e14';for(const x of[-58,-34,-10,14,38,58]){g.beginPath();g.arc(x,-27,5.2,0,7);g.arc(x,27,5.2,0,7);g.fill();g.fillStyle='#6a7354';g.beginPath();g.arc(x,-27,2.1,0,7);g.arc(x,27,2.1,0,7);g.fill();g.fillStyle='#1a1e14'}
    const hull=g.createLinearGradient(0,-22,0,22);hull.addColorStop(0,'#7d8d52');hull.addColorStop(.45,'#5c6b3e');hull.addColorStop(1,'#3a4528');
    g.fillStyle=hull;g.beginPath();g.moveTo(-62,-20);g.lineTo(34,-22);g.lineTo(66,-10);g.lineTo(66,10);g.lineTo(34,22);g.lineTo(-62,20);g.closePath();g.fill();
    g.strokeStyle='#1a2014';g.lineWidth=2.4;g.stroke();
    g.fillStyle='#2f3824';g.fillRect(-54,-14,58,28);
    g.fillStyle='#8eacc0';g.fillRect(-48,-10,16,9);g.fillRect(-28,-10,16,9);g.fillRect(-8,-10,14,9);
    g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-47,-9,6,3);g.fillRect(-27,-9,6,3);g.fillRect(-7,-9,5,3);
    g.fillStyle='#24301c';g.fillRect(18,-18,30,36);g.strokeStyle='#c6b27a';g.lineWidth=1.6;g.strokeRect(20,-16,26,32);
    g.fillStyle='#8a3030';g.fillRect(-10,14,18,5);
    g.fillStyle='#d7c48a';g.fillRect(-60,-6,9,12);g.fillStyle='#fff3b0';g.fillRect(-58,-4,3,3);
    const tur=g.createRadialGradient(2,-3,3,4,0,16);tur.addColorStop(0,'#8ea05a');tur.addColorStop(1,'#3e4c2c');
    g.fillStyle=tur;g.beginPath();g.arc(6,-1,15,0,7);g.fill();g.strokeStyle='#1a2014';g.lineWidth=2;g.stroke();
    g.fillStyle='#1a1e14';g.fillRect(16,-3.4,42,6.8);g.fillStyle='#c9b27a';g.fillRect(54,-4.4,9,8.8);
    g.fillStyle='#2a2418';g.fillRect(60,-2,8,4);
    g.strokeStyle='#9aa56a';g.lineWidth=1.4;g.beginPath();g.moveTo(-20,-18);g.lineTo(-12,-30);g.stroke();
    g.fillStyle='#ff4d6d';g.beginPath();g.arc(-12,-30,2.2,0,7);g.fill();
    for(const p of[[-50,-16],[-36,-16],[-50,16],[-36,16],[28,-16],[40,16]])rivet(g,p[0],p[1]);
    g.restore();
  }
  function paintMortar(g,w,h){
    shadow(g,w,h,62,30);g.save();g.translate(w/2,h/2);
    for(let i=0;i<12;i++){const a=i*.5236,x=Math.cos(a)*34,y=Math.sin(a)*24;g.fillStyle=i%2?'#8a7450':'#6e5c3c';g.beginPath();g.ellipse(x,y,13,9,a,0,7);g.fill();g.strokeStyle='#3d3424';g.lineWidth=1.4;g.stroke();g.fillStyle='rgba(255,230,180,.18)';g.beginPath();g.ellipse(x-2,y-2,6,3,a,0,7);g.fill()}
    g.fillStyle='#4a4030';g.beginPath();g.ellipse(0,4,22,16,0,0,7);g.fill();
    g.fillStyle='#2c261c';g.fillRect(-18,-2,36,16);
    g.fillStyle='#5a4a32';g.fillRect(-14,2,28,8);
    g.strokeStyle='#1c1812';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-4,10);g.lineTo(12,-28);g.stroke();
    g.strokeStyle='#8d6840';g.lineWidth=4;g.beginPath();g.moveTo(-3,9);g.lineTo(12,-26);g.stroke();
    g.fillStyle='#3a2c1c';g.fillRect(6,-38,16,16);g.fillStyle='#d8c49a';g.fillRect(8,-40,12,5);
    g.fillStyle='#1a140e';g.beginPath();g.ellipse(14,-40,7,3.2,0,0,7);g.fill();
    g.strokeStyle='#2a2418';g.lineWidth=2.4;g.beginPath();g.moveTo(4,8);g.lineTo(-16,22);g.moveTo(8,8);g.lineTo(22,22);g.stroke();
    g.fillStyle='#c4b48a';g.fillRect(-28,12,12,14);g.fillRect(16,14,12,14);
    g.fillStyle='#8a3030';g.fillRect(-26,16,8,3);g.fillRect(18,18,8,3);
    g.fillStyle='#314e34';g.beginPath();g.arc(-20,-10,8,0,7);g.arc(20,-8,8,0,7);g.fill();
    g.fillStyle='#1d2c1e';g.beginPath();g.arc(-20,-14,4.4,0,7);g.arc(20,-12,4.4,0,7);g.fill();
    g.fillStyle='#c9a227';g.fillRect(-22,-12,4,2);g.fillRect(18,-10,4,2);
    g.restore();
  }
  function paintCmd(g,w,h){
    shadow(g,w,h,48,28);g.save();g.translate(w/2,h/2);g.scale(1.28,1.28);
    g.fillStyle='#3a241c';g.beginPath();g.moveTo(-16,2);g.quadraticCurveTo(-28,18,-8,22);g.lineTo(10,20);g.quadraticCurveTo(4,8,-2,4);g.closePath();g.fill();
    g.fillStyle='#2a211c';g.beginPath();g.ellipse(-1,5,20,15,0,0,7);g.fill();
    const coat=g.createLinearGradient(-16,-10,16,14);coat.addColorStop(0,'#8a6248');coat.addColorStop(1,'#4a3428');
    g.fillStyle=coat;g.fillRect(-17,-9,32,22);
    g.fillStyle='#c9a227';g.fillRect(-16,-9,8,4);g.fillRect(6,-9,8,4);
    g.fillStyle='#3a2c24';g.fillRect(-15,-4,11,15);g.fillRect(3,-4,11,15);
    g.fillStyle='#1a1612';g.fillRect(-4,-2,6,12);
    g.fillStyle='#241c18';g.beginPath();g.arc(2,-13,10,0,7);g.fill();
    g.fillStyle='#3a2c24';g.beginPath();g.ellipse(2,-16,11,5,0,0,7);g.fill();
    g.fillStyle='#c9a227';g.fillRect(-5,-17,14,3.4);
    g.fillStyle='#8a3030';g.fillRect(-3,-11,9,3);
    g.fillStyle='#d8c7a2';g.beginPath();g.arc(-2,-12,1.5,0,7);g.arc(6,-12,1.5,0,7);g.fill();
    g.fillStyle='#1a1612';g.fillRect(12,-5,38,7.2);
    g.fillStyle='#6a6258';g.fillRect(18,-8,10,3);
    g.fillStyle='#b0a898';g.fillRect(46,-7,11,11);
    g.fillStyle='#2a2418';g.fillRect(54,-3,8,3.4);
    g.fillStyle='#4a382c';g.fillRect(-24,7,11,17);g.fillRect(9,7,11,17);
    g.fillStyle='#d8c7a2';g.beginPath();g.arc(-8,3,3.4,0,7);g.arc(13,3,3.4,0,7);g.fill();
    g.fillStyle='#2b3438';g.fillRect(-20,-2,8,10);g.fillStyle='#7ec8e0';g.fillRect(-18,0,4,3);
    g.restore();
  }
  function paintCarrier(g,w,h){
    shadow(g,w,h,74,26);g.save();g.translate(w/2,h/2);
    const hull=g.createLinearGradient(0,-24,0,24);hull.addColorStop(0,'#3a5562');hull.addColorStop(.5,'#243640');hull.addColorStop(1,'#152028');
    g.fillStyle=hull;g.beginPath();g.moveTo(-58,-22);g.lineTo(26,-26);g.lineTo(62,-8);g.lineTo(62,8);g.lineTo(26,26);g.lineTo(-58,22);g.closePath();g.fill();
    g.strokeStyle='#0e161c';g.lineWidth=2.6;g.stroke();
    g.fillStyle='#1a2830';g.fillRect(-42,-14,46,28);
    g.strokeStyle='#7f9aaa';g.lineWidth=1.2;g.strokeRect(-40,-12,42,24);
    const glass=g.createLinearGradient(8,-10,28,10);glass.addColorStop(0,'#e7f7ff');glass.addColorStop(1,'#4a7a90');
    g.fillStyle=glass;g.beginPath();g.ellipse(20,0,14,11,0,0,7);g.fill();
    g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(16,-4,6,3, -.4,0,7);g.fill();
    g.fillStyle='#1a2830';g.fillRect(-54,-32,26,12);g.fillRect(-54,20,26,12);
    g.fillStyle='#9bb4c2';for(const y of[-30,22]){g.fillRect(-50,y,7,7);g.fillRect(-38,y,7,7)}
    g.fillStyle='#0e161c';g.fillRect(-50,-8,10,16);g.fillRect(-36,-8,10,16);
    g.fillStyle='#ffb347';g.fillRect(-6,-5,14,10);
    g.strokeStyle='#9fd0e0';g.lineWidth=2.2;g.beginPath();g.moveTo(-22,-20);g.lineTo(-8,-34);g.lineTo(6,-20);g.stroke();
    g.fillStyle='#7ec8e0';g.beginPath();g.arc(-8,-34,3,0,7);g.fill();
    g.fillStyle='#c9a227';g.fillRect(40,-4,10,8);
    for(const p of[[-46,-16],[-20,-16],[-46,16],[-20,16],[8,-18],[8,18]])rivet(g,p[0],p[1]);
    g.restore();
  }
  const painters={10:paintApc,11:paintMortar,12:paintCmd,13:paintCarrier};
  const sizes={10:[200,140],11:[160,130],12:[150,120],13:[190,130]};

  window.zcBossDraw=function(e){
    const sz=sizes[e.t]||[100,80],im=spr('b'+e.t,sz[0],sz[1],painters[e.t]||paintCmd);
    if(e.tel>0&&e.tgx!=null){
      cx.save();cx.strokeStyle=e.t==11?'rgba(255,80,60,.9)':'rgba(255,210,80,.85)';cx.lineWidth=2;cx.setLineDash([7,5]);
      cx.beginPath();cx.arc(e.tgx,e.tgy,e.t==11?54:28,0,7);cx.stroke();
      if(e.t==10||e.t==12){cx.beginPath();cx.moveTo(e.x,e.y);cx.lineTo(e.tgx,e.tgy);cx.stroke()}
      cx.restore();
    }
    cx.save();cx.translate(e.x,e.y);cx.rotate(e.a||0);
    cx.drawImage(im,-sz[0]/2,-sz[1]/2);
    if(e.mhp&&e.hp<e.mhp*.55){cx.globalAlpha=.35;cx.fillStyle='#1a120c';cx.beginPath();cx.ellipse(8,4,18,10,0,0,7);cx.fill();cx.globalAlpha=1}
    cx.restore();
    if(e.t==13&&e.dr)for(const d of e.dr){
      cx.save();cx.translate(d.x,d.y);cx.rotate(d.a||0);
      cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(2,3,9,5,0,0,7);cx.fill();
      cx.fillStyle='#1c2830';cx.beginPath();cx.moveTo(12,0);cx.lineTo(-8,-7);cx.lineTo(-5,0);cx.lineTo(-8,7);cx.closePath();cx.fill();
      cx.fillStyle='#7ec8e0';cx.fillRect(-2,-2.4,6,4.8);
      cx.fillStyle='#ffb347';cx.fillRect(8,-1.2,3,2.4);
      cx.restore();
    }
  };

  function face(e,tx,ty,dt,rate){
    const want=Math.atan2(ty-e.y,tx-e.x),d=Math.atan2(Math.sin(want-e.a),Math.cos(want-e.a));
    e.a+=Math.max(-rate*dt,Math.min(rate*dt,d));e.ta=e.a;
  }
  function go(e,tx,ty,dt,spd){
    const d=Math.hypot(tx-e.x,ty-e.y)||1;
    e.x=cl(e.x+(tx-e.x)/d*spd*dt,20,WW-20);e.y=cl(e.y+(ty-e.y)/d*spd*dt,20,WH-20);
  }

  window.zcBossStep=function(e,dt,tgt,dist){
    if(typeof MP!='undefined'&&MP.role==='guest')return;
    e.cd=(e.cd||0)-dt;e.tel=Math.max(0,(e.tel||0)-dt);e.c2=(e.c2||0)-dt;
    const tx=tgt?tgt.x:p.x,ty=tgt?tgt.y:p.y;
    if(e.t==10){
      face(e,tx,ty,dt,1.3);
      if(e.tel>0){e.tgx=tx;e.tgy=ty;if(e.tel<0.05){e.ram=0.7;e.rx=tx;e.ry=ty}}
      else if(e.ram>0){e.ram-=dt;go(e,e.rx,e.ry,dt,210);if(tgt&&Math.hypot(tgt.x-e.x,tgt.y-e.y)<e.r+16){if(tgt===p)hurt(22);else if(tgt.hp!=null)dmgA(tgt,16)}}
      else{
        const m=dist>360?1:dist<240?-.4:0;go(e,e.x+(tx-e.x)*m,e.y+(ty-e.y)*m,dt,e.sp);
        if(e.cd<=0&&dist<520){e.cd=1.6;for(let i=0;i<4;i++){const c=e.a+(Math.random()-.5)*.18;shotB({x:e.x+Math.cos(e.a)*36,y:e.y+Math.sin(e.a)*36,vx:Math.cos(c)*540,vy:Math.sin(c)*540,l:1,e:1,d:5,k:3},e)}snd(3,e)}
        if(e.c2<=0&&dist<420){e.c2=7;e.tel=1.1;e.tgx=tx;e.tgy=ty;zm='¡El blindado va a embestir!';zt=1.4}
        if(e.c2<=3.2&&e.c2>3.1&&!e.drop){e.drop=1;for(let i=0;i<2;i++)mkE(cl(e.x+(Math.random()-.5)*40,20,WW-20),cl(e.y+30,20,WH-20),0)}
        if(e.c2<2)e.drop=0;
      }
    }else if(e.t==11){
      face(e,tx,ty,dt,.8);
      if(e.tel>0){if(e.tel<0.04){M.push({x:e.tgx,y:e.tgy,t:.15});ex(e.tgx,e.tgy,78,16,1)}}
      else if(e.cd<=0&&dist<900){e.cd=3.4;e.tel=1.25;e.tgx=cl(tx+(Math.random()-.5)*40,30,WW-30);e.tgy=cl(ty+(Math.random()-.5)*40,30,WH-30);zm='¡Mortero! Sal del círculo';zt=1.3;snd(6,e)}
    }else if(e.t==12){
      face(e,tx,ty,dt,2.2);
      const m=dist>280?1:dist<170?-.5:0;go(e,e.x+(tx-e.x)*m,e.y+(ty-e.y)*m,dt,e.sp);
      if(e.tel>0){e.tgx=tx;e.tgy=ty;if(e.tel<0.04){const a=Math.atan2(e.tgy-e.y,e.tgx-e.x);shotB({x:e.x+Math.cos(a)*24,y:e.y+Math.sin(a)*24,vx:Math.cos(a)*780,vy:Math.sin(a)*780,l:1.1,e:1,d:18,k:2},e);snd(2,e)}}
      else if(e.cd<=0&&dist<640){e.cd=2.8;e.tel=.85;e.tgx=tx;e.tgy=ty;zm='¡El comandante apunta!';zt=1.1}
      if(e.c2<=0&&dist<500){e.c2=.22;const c=e.a+(Math.random()-.5)*.2;shotB({x:e.x+Math.cos(e.a)*22,y:e.y+Math.sin(e.a)*22,vx:Math.cos(c)*500,vy:Math.sin(c)*500,l:1,e:1,d:5,k:4},e);snd(4,e)}
    }else if(e.t==13){
      face(e,tx,ty,dt,1.1);
      const m=dist>400?1:dist<260?-.3:0;go(e,e.x+(tx-e.x)*m,e.y+(ty-e.y)*m,dt,e.sp);
      if(!e.dr)e.dr=[];
      if(e.cd<=0&&e.dr.length<5){e.cd=2.2;e.dr.push({x:e.x,y:e.y,a:e.a,life:8})}
      for(let i=e.dr.length-1;i>=0;i--){const d=e.dr[i];d.life-=dt;const ga=Math.atan2(ty-d.y,tx-d.x);d.a=ga;d.x+=Math.cos(ga)*160*dt;d.y+=Math.sin(ga)*160*dt;
        if(Math.hypot(tx-d.x,ty-d.y)<16){if(tgt===p)hurt(8);else if(tgt&&tgt.hp!=null)dmgA(tgt,6);d.life=0}
        if(d.life<=0)e.dr.splice(i,1)}
      if(e.tel>0){e.tgx=tx;e.tgy=ty;if(e.tel<0.04){for(const d of e.dr){const a=Math.atan2(ty-d.y,tx-d.x);shotB({x:d.x,y:d.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,l:.8,e:1,d:6,k:3},d)}}}
      else if(e.c2<=0&&e.dr.length){e.c2=4.5;e.tel=.9;e.tgx=tx;e.tgy=ty;zm='¡Los drones van a picar!';zt=1.2}
    }
  };

  window.zcReinforce=function(){
    if(typeof MP!='undefined'&&MP.role==='guest')return;
    if(A.length>=ACAP())return;
    const n=Math.min(2,ACAP()-A.length);
    for(let i=0;i<n;i++)PR.push({x:cl(p.x-30+i*60,20,WW-20),y:cl(p.y-140,20,WH-20),t:2.2+i*.25});
    zm='Refuerzos en camino: llegan '+n+' aliados';zt=3;beep(240,.3,'triangle',.05);
  };

  function miniBtn(){
    let b=document.getElementById('b23');
    if(b)return b;
    b=document.createElement('button');b.className='gb';b.id='b23';b.title='Minicarros';
    b.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 14h11l2-4h4l1 4h1v3h-2l-1 2h-3l-1-2H8l-1 2H4l1-2H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="16" cy="18" r="1.6"/></svg><span id="mcN">Listos</span>';
    const fire=()=>{if(S=='play'&&typeof miniCars=='function')miniCars()};
    b.onclick=fire;
    b.addEventListener('touchstart',e=>{e.preventDefault();if(SET.vib&&navigator.vibrate)try{navigator.vibrate(8)}catch(_){}fire()},{passive:false});
    document.body.appendChild(b);return b;
  }
  function stratBtn(){
    const b=document.getElementById('b20');
    if(b)b.onclick=()=>{if(S=='play'){SO=!SO;if(SO)HO=0}};
  }
  function tickUi(){
    const b=miniBtn(),lab=document.getElementById('mcN');
    if(!b||!lab||typeof p=='undefined'||!p)return;
    const left=Math.max(0,p.nc||0);
    lab.textContent='';
    b.classList.toggle('lo',left>0);
    b.style.display=(typeof S!='undefined'&&S=='play')?'flex':'none';
  }
  stratBtn();miniBtn();
  setInterval(()=>{try{tickUi()}catch(e){}},200);

  const st=document.createElement('style');
  st.textContent='#b23{display:none;position:fixed;z-index:6}body.t #b23{display:flex;left:calc(var(--c,85px) + 64px);bottom:calc(var(--b,85px) + 6px);width:56px;height:56px}body.t #b20{display:flex!important}#b23.lo{opacity:.7}';
  document.head.appendChild(st);
})();
