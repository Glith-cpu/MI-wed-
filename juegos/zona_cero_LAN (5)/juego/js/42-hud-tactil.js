/* Iconos del dueño, recortados y cacheados. En partida solo se pegan. */
(function(){
  const cache=new Map();
  const files={m:'hud/01.png',run:'hud/02.png',car:'hud/03.png',go:'hud/04.png',fire:'hud/05.png',rl:'hud/06.png',gun:'hud/07.png',def:'hud/08.png',art:'hud/09.png',rad:'hud/10.png',st:'hud/11.png',pause:'hud/12.png'};
  const map={b1:'gun',b2:'rl',b3:'run',b5:'def',b7:'art',b13:'rad',b20:'st',b21:'car',b23:'go',bP:'pause'};
  function grenadeUrl(){
    if(cache.has('nade'))return cache.get('nade');
    const c=document.createElement('canvas');c.width=c.height=128;
    const g=c.getContext('2d');
    g.beginPath();g.arc(64,64,60,0,7);
    const metal=g.createLinearGradient(8,8,120,120);
    metal.addColorStop(0,'#c4b48a');metal.addColorStop(.5,'#6a5a32');metal.addColorStop(1,'#1c1810');
    g.fillStyle=metal;g.fill();
    g.beginPath();g.arc(64,64,48,0,7);g.fillStyle='rgba(28,18,8,.78)';g.fill();
    g.strokeStyle='#e0b15a';g.lineWidth=3;g.stroke();
    g.fillStyle='#d9c27a';g.beginPath();g.ellipse(64,70,16,20,0,0,7);g.fill();
    g.fillStyle='#3a3220';g.fillRect(60,40,8,12);
    g.fillStyle='#f0d27a';g.fillRect(62,34,4,7);
    const url=c.toDataURL('image/png');cache.set('nade',url);return url;
  }
  const imgs={};
  let ready=0;
  function load(key,src){
    const im=new Image();
    im.onload=()=>{imgs[key]=im;ready++;if(ready===Object.keys(files).length)apply()};
    im.src=src;
  }
  Object.keys(files).forEach(k=>load(k,files[k]));

  function skin(el){
    if(!el)return;
    if(el.id==='b8'){
      const url=grenadeUrl();
      el.style.backgroundImage='url('+url+')';
      el.dataset.hudIdle=url;
      return;
    }
    if(!map[el.id]||!imgs[map[el.id]])return;
    if(el.id==='b1'){paintGun();return}
    const url=imgs[map[el.id]].src;
    el.style.backgroundImage='url('+url+')';
    el.dataset.hudIdle=url;
    const down=()=>el.classList.add('press');
    const up=()=>el.classList.remove('press');
    if(!el.dataset.hudBound){
      el.dataset.hudBound='1';
      el.addEventListener('touchstart',down,{passive:true});
      el.addEventListener('touchend',up,{passive:true});
      el.addEventListener('touchcancel',up,{passive:true});
    }
  }
  function apply(){
    document.querySelectorAll('.gb').forEach(skin);
    const b5=document.getElementById('b5');
    if(b5)skin(b5);
  }
  const obs=new MutationObserver(()=>{const b=document.getElementById('b23');if(b&&imgs.go)skin(b)});
  obs.observe(document.body,{childList:true});

  const gunCache=new Map();
  function paintGun(){
    const el=document.getElementById('b1');
    if(!el||!imgs.gun||typeof p==='undefined'||!p)return;
    const key=p.w+':'+p.mag[p.w]+':'+p.res[p.w];
    let url=gunCache.get(key);
    if(!url){
      const c=document.createElement('canvas');c.width=438;c.height=214;
      const g=c.getContext('2d');
      g.drawImage(imgs.gun,0,0,438,214);
      g.fillStyle='#1c2a32';
      g.fillRect(22,20,394,174);
      if(typeof drawGunSide==='function'){
        g.save();g.translate(22,28);drawGunSide(g,p.w,300,150);g.restore();
      }
      url=c.toDataURL('image/png');
      gunCache.set(key,url);
      if(gunCache.size>24)gunCache.delete(gunCache.keys().next().value);
    }
    el.style.backgroundImage='url('+url+')';
  }
  setInterval(()=>{try{if(document.body.classList.contains('t'))paintGun()}catch(e){}},180);

  function syncMini(){
    if(typeof MM!=='function')return;
    const m=MM(), ds=document.documentElement.style;
    ds.setProperty('--mmw',m.w+'px');
    ds.setProperty('--mmh',m.h+'px');
    ds.setProperty('--wpnH',Math.round(m.w*107/219)+'px');
  }
  setInterval(syncMini,500);
  syncMini();

  function stickImg(ty){return ty?imgs.fire:imgs.m}
  padD=function(t,c,ty){
    const SS=SK(ty?'a':'m').s,X=t?t.x0:c.x,Y=t?t.y0:c.y,dx=t?t.x-t.x0:0,dy=t?t.y-t.y0:0,d=Math.min(50,Math.hypot(dx,dy)/SS),a=Math.atan2(dy,dx),kx=X+Math.cos(a)*d,ky=Y+Math.sin(a)*d;
    const im=stickImg(ty);if(!im)return;
    cx.save();cx.translate(X,Y);cx.scale(SS,SS);cx.translate(-X,-Y);cx.globalAlpha=t?.94:.8;
    cx.drawImage(im,X-58,Y-58,116,116);
    if(!(ty&&!t)){
      cx.save();cx.beginPath();cx.arc(kx,ky,24,0,7);cx.clip();
      cx.drawImage(im,kx-24,ky-24,48,48);cx.restore();
    }
    cx.restore();
  };

  const b5=document.getElementById('b5');
  if(b5)b5.onclick=()=>{if(S!='play'||!p)return;od=2;dp={x:p.x,y:p.y};zm='Escuadra: defender aquí';zt=2.2;beep(600,.08,'triangle')};

  const b23wait=()=>{
    const b=document.getElementById('b23');
    if(!b||typeof CDB==='undefined')return;
    if(!CDB.some(x=>x[0]===b))CDB.push([b,()=>Math.max(0,p&&p.nc||0)/26]);
  };
  setInterval(b23wait,400);
  window.zcHudCache=()=>gunCache.size+Object.keys(imgs).length;
})();
