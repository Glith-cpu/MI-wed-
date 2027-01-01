/* Animaciones de Último Puesto, con el reloj de la partida.
   El anfitrión marca el inicio de salida, golpe y muerte. El invitado usa ese mismo instante. */
(function(){
  const MUERTOS=[];
  window.ZC_MUERTOS=MUERTOS;
  window.zcReloj=function(){
    if(typeof MP!=='undefined'&&MP.role==='guest'&&MP.hostT!=null)return MP.hostT+(performance.now()-(MP.hostTAt||performance.now()))/1000;
    return typeof T0==='number'?T0:0;
  };
  function ahora(){return window.zcReloj()}
  function tipoDe(o,kind){
    if(window.zcPuestoTipo&&o)return zcPuestoTipo(o.kt|| (kind==='aliado'?(o.t==1?'S':'A'):'E'+(o.t||0)), o.ro, kind!=='aliado'&&kind!=='cap');
    return kind==='aliado'?'aliado':'enemigo';
  }
  function armaDe(o){
    const W=(window.ZC_WP||[])[o&&o.w!=null?o.w:o&&o.wn||0];
    if(W&&W.up)return W.up;
    if(W&&W.svg)return ({pistola:'luger',subfusil:'compacto',rifle_asalto:'carabina',escopeta:'doble',francotirador:'franco',ametralladora:'ligera',lanzacohetes:'lanza',cuchillo:'machete'})[W.svg]||'carabina';
    return 'tambor';
  }
  window.zcMarcarNace=function(o){if(o&&o.nace==null)o.nace=ahora()};
  window.zcMarcarGolpe=function(o,antes){
    if(!o)return;
    o.golpeT=ahora();
    o.golpeF=Math.min(1,Math.max(0,(antes-(o.hp||0))/45));
  };
  window.zcMarcarMuerte=function(o,kind){
    if(!o)return;
    const tipo=kind==='aliado'?(o.ro==='md'?'med':o.ro==='mg'?'cen':o.ro==='sn'?'caz':'aliado'):(o.md?'med':o.sn?'caz':o.t==1?'gra':o.t==2?'com':o.t==3?'caz':'enemigo');
    MUERTOS.push({x:o.x,y:o.y,a:o.a||0,r:o.r||13,t:ahora(),kind:kind||'tirador',tipo:tipo,arma:armaDe(o),giro:(MUERTOS.length%2)?1:-1,jefe:o.t>=8});
    if(MUERTOS.length>16)MUERTOS.shift();
  };
  window.zcMuertosFoto=function(){
    const t=ahora();
    return MUERTOS.filter(m=>t-m.t<4).map(m=>[Math.round(m.x),Math.round(m.y),Math.round(m.a*100),Math.round(m.t*100),m.tipo,m.giro,m.jefe?1:0,Math.round((m.r||13)*10),m.arma||'tambor',m.kind||'tirador']);
  };
  window.zcMuertosAplicar=function(lista){
    if(!Array.isArray(lista))return;
    MUERTOS.length=0;
    for(const r of lista)MUERTOS.push({x:r[0],y:r[1],a:r[2]/100,t:r[3]/100,tipo:r[4]||'enemigo',giro:r[5]||1,jefe:!!r[6],r:(r[7]||130)/10,arma:r[8]||'tambor',kind:r[9]||'tirador'});
  };

  const DC=new Map();
  function spriteMuerto(tipo,arma,k,esc){
    const kq=Math.round(Math.max(0,Math.min(1,k))*8)/8, key=(tipo||'enemigo')+'|'+(arma||'tambor')+'|'+kq+'|'+esc;
    let spr=DC.get(key);
    if(spr){DC.delete(key);DC.set(key,spr);return spr}
    const S=128,R=2,c=document.createElement('canvas');
    c.width=c.height=S*R;
    const g=c.getContext('2d');
    g.setTransform(R,0,0,R,S*R/2,S*R/2);
    if(typeof zcSoldado==='function')zcSoldado(0,0,0,esc,{tipo:tipo||'enemigo',arma:arma||'tambor',paso:0,muerto:kq},g);
    spr={c:c,S:S};
    DC.set(key,spr);
    if(DC.size>180)DC.delete(DC.keys().next().value);
    return spr;
  }
  function dibujarMuerto(tipo,arma,k,esc){
    const spr=spriteMuerto(tipo,arma,k,esc);
    cx.drawImage(spr.c,-spr.S/2,-spr.S/2,spr.S,spr.S);
  }

  function sueloMuerte(){
    if(typeof cx==='undefined')return;
    const t=ahora();
    for(let i=MUERTOS.length-1;i>=0;i--){
      const m=MUERTOS[i],s=t-m.t;
      if(s>4||s<0){if(s>4)MUERTOS.splice(i,1);continue}
      const dur=m.jefe?1.6:.35,k=Math.min(1,s/dur),sale=1-(1-k)*(1-k);
      const fuerza=m.kind==='aliado'?18:32;
      cx.save();
      cx.globalAlpha=Math.min(1,(4-s)/1.2);
      const x=m.x+Math.cos(m.a+Math.PI)*fuerza*sale, y=m.y+Math.sin(m.a+Math.PI)*fuerza*sale;
      cx.fillStyle='#6e1a1299';
      cx.beginPath();cx.ellipse(x,y,(m.r||13)*(m.jefe?2.2:1.5)*sale,(m.r||13)*sale,0,0,7);cx.fill();
      for(let j=0;j<5;j++){const a=m.a+Math.PI+(j-2)*.35,l=(m.r||13)*(1.6+j%3*.7)*sale;cx.beginPath();cx.arc(m.x+Math.cos(a)*l*1.6,m.y+Math.sin(a)*l*1.6,3+j%2*2,0,7);cx.fill()}
      cx.translate(x,y);
      cx.rotate(m.a+m.giro*sale*1.3);
      cx.scale(1-.3*sale,1-.12*sale);
      dibujarMuerto(m.tipo||'enemigo',m.arma||'tambor',k,1.35);
      cx.restore();
      if(m.arma&&window.ZC_ARMERIA){
        const arma=ZC_ARMERIA.armas.find(q=>q.id===m.arma), skin=ZC_ARMERIA.skins[0];
        if(arma){cx.save();cx.globalAlpha=Math.min(1,(4-s)/1.2);cx.translate(m.x+Math.cos(m.a+1.2*m.giro)*38*sale,m.y+Math.sin(m.a+1.2*m.giro)*38*sale);cx.rotate(m.a+sale*7*m.giro);ZC_ARMERIA.dibujar(cx,0,0,0,.56,arma,skin);cx.restore()}
      }
    }
  }

  let MAP=null;
  function mapa(){
    const m=new Map();
    if(typeof p!=='undefined'&&p)m.set(p.x+','+p.y,p);
    if(typeof A!=='undefined')for(const a of A)m.set(a.x+','+a.y,a);
    if(typeof E!=='undefined')for(const e of E)m.set(e.x+','+e.y,e);
    return m;
  }
  function unidad(x,y){
    if(MAP){const o=MAP.get(x+','+y);if(o)return o}
    if(typeof p!=='undefined'&&p&&p.x===x&&p.y===y)return p;
    if(typeof A!=='undefined')for(const a of A)if(a.x===x&&a.y===y)return a;
    if(typeof E!=='undefined')for(const e of E)if(e.x===x&&e.y===y)return e;
    return null;
  }

  if(typeof man==='function'){
    const _man=man;
    man=function(x,y,a,c,h,s,sd,fl,g,ph,mv,rc,rl,ro,kt,wn){
      const o=unidad(x,y);
      const t=ahora();
      const golpe=o&&o.golpeT!=null?t-o.golpeT:9;
      const hit=golpe>=0&&golpe<0.22;
      if(hit&&kt!=='P'){
        cx.save();
        cx.translate(x,y);
        const k=golpe/0.22,f=Math.sin(k*Math.PI),fuerza=(o&&o.golpeF)||.4;
        cx.translate(-Math.cos(a)*f*(4+fuerza*12),-Math.sin(a)*f*(4+fuerza*12));
        cx.rotate(f*fuerza*.5);
        cx.scale(1-f*.14,1+f*.14);
        cx.translate(-x,-y);
        _man(x,y,a,c,h,s,sd,fl,g,ph,mv,rc,rl,ro,kt,wn);
        cx.restore();
        return;
      }
      _man(x,y,a,c,h,s,sd,fl,g,ph,mv,rc,rl,ro,kt,wn);
    };
  }
  if(typeof draw==='function'){
    const _draw=draw;
    draw=function(){
      MAP=mapa();
      try{_draw()}finally{MAP=null}
      if(typeof S!=='undefined'&&S==='play')sueloMuerte();
    };
  }
  if(typeof reset==='function'){
    const _reset=reset;
    reset=function(){MUERTOS.length=0;return _reset.apply(this,arguments)};
  }
  if(typeof corpse==='function'){
    const _corpse=corpse;
    corpse=function(b){
      if(b&&!b.cw&&typeof zcSoldado==='function'){
        if(typeof off==='function'&&off(b,70))return;
        cx.save();cx.translate(b.x,b.y);cx.rotate(b.a||0);
        cx.globalAlpha=Math.min(.92,(b.t||1)/2);
        dibujarMuerto(b.tipo||'enemigo',b.arma||'tambor',1,1.2*(b.s||1));
        cx.restore();
        return;
      }
      _corpse(b);
    };
  }
})();
