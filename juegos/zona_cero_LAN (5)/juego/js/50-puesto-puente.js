/* Dibuja el soldado de Último Puesto en lugar del cuerpo anterior.
   El paso sale de wp, que avanza con la distancia. Retroceso y recarga salen del estado del juego. */
(function(){
  const FAM={pistol:'pistola',revolver:'revolver',smg:'tambor',rifle:'carabina',battle:'semi',shotgun:'trinchera',lmg:'apoyo',dmr:'cerrojo',sniper:'franco',launcher:'lanza'};
  let SVG=null;
  function svg(){
    if(SVG||typeof SistemaArmas!=='function')return SVG;
    SVG=SistemaArmas();
    return SVG;
  }
  function tipoDe(kt,ro,en){
    if(ro==='md')return 'med';
    if(kt==='P')return 'cap';
    if(kt==='S')return 'cen';
    if(en){
      if(kt==='E1')return 'gra';
      if(kt==='E2')return 'com';
      if(kt==='E3')return 'caz';
      return 'enemigo';
    }
    if(ro==='mg')return 'cen';
    if(ro==='sn')return 'caz';
    return 'aliado';
  }
  function armaDe(wn){
    const W=(window.ZC_WP||[])[wn|0];
    if(!W)return {up:'carabina'};
    if(W.up)return {up:W.up};
    if(W.svg)return {svg:W.svg, up:FAM[W.fam]||'carabina'};
    return {zc:1, up:FAM[W.fam]||'carabina'};
  }
  const SVG_AGARRE={pistola:[260,100,396],subfusil:[260,100,495],rifle_asalto:[215,100,587],escopeta:[200,100,581],francotirador:[225,100,620],ametralladora:[200,100,615],lanzacohetes:[270,100,615],cuchillo:[250,100,515]};
  const SVG_LARGO={pistola:16,subfusil:24,rifle_asalto:30,escopeta:30,francotirador:36,ametralladora:32,lanzacohetes:34,cuchillo:18};
  const ZC_ESC=1.32;
  window.ZC_ARMA_ZC_ESC=ZC_ESC;
  window.zcPuestoTipo=tipoDe;
  window.zcAcomodarArma=function(wn,fl,hi,phase,kick){
    const W=(window.ZC_WP||[])[wn|0];
    if(!W||W.up||W.svg||typeof drawHeldWeapon!=='function'||typeof weaponDef!=='function'||!window.zcPuestoManos){
      if(typeof drawHeldWeapon==='function')drawHeldWeapon(wn,0,0,0,hi,phase,kick);
      return;
    }
    const arm=armaDe(wn),M=zcPuestoManos(arm.up,Math.max(0,Math.min(1,kick||0)),Math.max(0,Math.min(1,phase||0)));
    const esc=1.35,D=weaponDef(wn),hx=M.derecha[0]*esc,hy=M.derecha[1]*esc;
    cx.save();
    cx.translate(hx,hy);
    cx.scale(ZC_ESC,ZC_ESC);
    cx.translate(-D.gripX,-D.gripY);
    drawHeldWeapon(wn,0,0,0,hi,phase,kick);
    cx.restore();
  };
  window.zcMuzzlePuesto=function(wn,m){
    const W=(window.ZC_WP||[])[wn|0];
    if(!W||!m||!window.zcPuestoManos)return m;
    if(W.svg){
      const agarre=SVG_AGARRE[W.svg],largo=SVG_LARGO[W.svg]||26,M=zcPuestoManos(armaDe(wn).up,0,0);
      return{x:M.derecha[0]*1.35+largo,y:M.derecha[1]*1.35};
    }
    if(W.up||typeof weaponDef!=='function')return m;
    const M=zcPuestoManos(armaDe(wn).up,0,0),D=weaponDef(wn);
    const hx=M.derecha[0]*1.35,hy=M.derecha[1]*1.35;
    return{x:hx+(m.x-D.gripX)*ZC_ESC,y:hy+(m.y-D.gripY)*ZC_ESC};
  };
  window.zcSvgArma=function(g,id,w,h){
    const S=svg(); const im=S&&S.imagen(id);
    if(!im||!im.complete||!im.naturalWidth)return;
    const sc=Math.min(w/640,h/200)*0.92;
    g.save();g.translate(w/2,h/2);g.scale(sc,sc);g.drawImage(im,-320,-100);g.restore();
  };
  window.zcDibujarPuesto=function(g,o){
    if(typeof zcSoldado!=='function')return false;
    const tipo=tipoDe(o.kt,o.ro,o.en);
    const arm=armaDe(o.wn);
    const paso=o.ph||0;
    const retro=Math.max(0,Math.min(1,o.rc||0));
    const rec=Math.max(0,Math.min(1,o.rl||0));
    const esc=(o.s||1)*1.35;
    g.save();
    if(o.golpe)g.translate(-o.golpe*5,0);
    zcSoldado(0,0,0,esc,{
      tipo:tipo,
      arma:arm.up,
      paso:paso,
      retroceso:retro,
      recarga:rec,
      golpe:arm.up==='machete'?retro:0,
      fogonazo:retro>.72&&!(typeof NOSH!=='undefined'&&NOSH),
      dano:0,
      vida:o.vida,
      muerto:o.muerto||0,
      sinArma:!!(arm.svg||arm.zc)
    },g);
    if(arm.svg){
      const S=svg();
      const im=S&&S.imagen(arm.svg);
      const agarre=SVG_AGARRE[arm.svg];
      if(im&&im.complete&&im.naturalWidth&&agarre&&window.zcPuestoManos){
        const M=zcPuestoManos(arm.up,retro,rec);
        const largo=SVG_LARGO[arm.svg]||26;
        const sc=largo/Math.max(1,agarre[2]-agarre[0]);
        g.save();
        g.translate(M.derecha[0]*esc,M.derecha[1]*esc);
        g.scale(sc,sc);
        g.drawImage(im,-agarre[0],-agarre[1]);
        g.restore();
      }
    }
    g.restore();
    return true;
  };
})();
