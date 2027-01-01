/* Armas en mano, vista cenital. El cañón apunta a +X, delante del casco.
   El arma se dibuja encima de brazos y manos. Acabados: metal pavonado, parkerizado,
   acero, polímero y madera, con piezas propias por familia. */
(function(){
  const FIN={
    blue:{hi:'#e7f1f6',mid:'#7f97a4',lo:'#314650',edge:'#10181e',dk:'#1a2830'},
    park:{hi:'#e4ebe4',mid:'#7d8a80',lo:'#343e38',edge:'#121614',dk:'#1c2420'},
    stainless:{hi:'#ffffff',mid:'#d5dee3',lo:'#8b99a1',edge:'#3a464c',dk:'#5c6a72'},
    poly:{hi:'#c5d0d4',mid:'#5c686e',lo:'#242c30',edge:'#0c1012',dk:'#161c1f'},
    tan:{hi:'#f0e2c4',mid:'#b79a6c',lo:'#6a5436',edge:'#2c2418',dk:'#3e3222'},
    od:{hi:'#d5e0b4',mid:'#7d8d58',lo:'#3c4a2c',edge:'#1a2214',dk:'#2a3420'}
  };
  const WOOD={
    walnut:{hi:'#e2b888',mid:'#a56a3c',lo:'#5c341c',edge:'#2a160c',dk:'#3e2414'},
    beech:{hi:'#f0d2a6',mid:'#c49662',lo:'#7a5430',edge:'#3a2816',dk:'#5a3c22'},
    dark:{hi:'#c49268',mid:'#7a4a2c',lo:'#3e2416',edge:'#1a0e08',dk:'#2a1810'}
  };
  function spec(wn){const W=(window.ZC_WP||[])[wn|0];return W&&W.vis?W.vis:{fam:'rifle',stk:'poly',mag:'curve',hg:'rib',opt:'iron',muz:'hider',fin:'park',bbl:1,bwd:1,len:1}}
  function rr(x,y,w,h,r){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));else cx.rect(x,y,w,h)}
  function metal(x,y,w,h,r,c){
    rr(x,y,w,h,r);
    const g=cx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,c.edge);g.addColorStop(.12,c.lo);g.addColorStop(.28,c.hi);g.addColorStop(.46,c.mid);g.addColorStop(.72,c.lo);g.addColorStop(1,c.edge);
    cx.fillStyle=g;cx.fill();
    cx.strokeStyle=c.edge;cx.lineWidth=.42;cx.stroke();
    cx.fillStyle='rgba(255,255,255,.42)';cx.fillRect(x+Math.min(1.1,w*.1),y+h*.22,Math.max(0,w-2.1),Math.max(.28,h*.08));
    cx.fillStyle='rgba(0,0,0,.22)';cx.fillRect(x+.4,y+h-.42,Math.max(0,w-.8),.28);
  }
  function poly(x,y,w,h,r,c){
    rr(x,y,w,h,r);
    const g=cx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,c.hi);g.addColorStop(.45,c.mid);g.addColorStop(1,c.lo);
    cx.fillStyle=g;cx.fill();
    cx.strokeStyle=c.edge;cx.lineWidth=.45;cx.stroke();
    cx.fillStyle='rgba(255,255,255,.16)';cx.fillRect(x+.6,y+.35,Math.max(0,w-1.2),.32);
  }
  function woodFill(x,y,w,h,r,c){
    rr(x,y,w,h,r);
    const g=cx.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,c.hi);g.addColorStop(.4,c.mid);g.addColorStop(1,c.lo);
    cx.fillStyle=g;cx.fill();
    cx.save();rr(x,y,w,h,r);cx.clip();
    cx.strokeStyle=c.dk;cx.globalAlpha=.38;cx.lineWidth=.32;
    for(let i=0;i<4;i++){const yy=y+.4+i*(h/4.2);cx.beginPath();cx.moveTo(x+.3,yy);cx.bezierCurveTo(x+w*.3,yy-.35,x+w*.65,yy+.4,x+w-.3,yy-.1);cx.stroke()}
    cx.globalAlpha=.18;cx.strokeStyle=c.hi;cx.beginPath();cx.moveTo(x+.4,y+.45);cx.lineTo(x+w-.4,y+.7);cx.stroke();
    cx.restore();
    cx.strokeStyle=c.edge;cx.lineWidth=.45;rr(x,y,w,h,r);cx.stroke();
  }
  function pin(x,y){cx.fillStyle='#0c1012';cx.beginPath();cx.arc(x,y,.42,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.45)';cx.beginPath();cx.arc(x-.12,y-.12,.16,0,7);cx.fill()}
  function screw(x,y){cx.fillStyle='#141a1c';cx.beginPath();cx.arc(x,y,.34,0,7);cx.fill();cx.strokeStyle='rgba(230,236,238,.55)';cx.lineWidth=.22;cx.beginPath();cx.moveTo(x-.2,y);cx.lineTo(x+.2,y);cx.stroke()}
  function port(x,y,w,h){rr(x,y,w,h,.2);cx.fillStyle='#07090b';cx.fill();cx.fillStyle='rgba(196,154,74,.55)';cx.fillRect(x+.25,y+h*.35,w*.45,.22);cx.strokeStyle='rgba(255,255,255,.16)';cx.lineWidth=.25;cx.stroke()}
  function rail(x,y,w){cx.fillStyle='#101518';cx.fillRect(x,y,w,.7);cx.fillStyle='rgba(226,232,234,.38)';for(let i=0;i<Math.floor(w/1.05);i++)cx.fillRect(x+.16+i*1.05,y,.36,.7)}
  function mat(vis){return FIN[vis.fin]||FIN.park}
  function wood(vis){return WOOD[vis.wood]||WOOD.walnut}
  function isPoly(vis){return vis.fin==='poly'||vis.fin==='tan'||vis.fin==='od'}

  function layout(vis){
    const fam=vis.fam, len=vis.len||1, bbl=vis.bbl||1;
    const pistol=fam==='pistol'||fam==='revolver';
    const nade=fam==='launcher'&&(vis.extra==='nade'||vis.extra==='nadedrum');
    let stock=0;
    if(vis.stk==='wood'||vis.stk==='poly')stock=pistol?4.1:7.1*Math.min(1.15,len);
    else if(vis.stk==='fold'||vis.stk==='wire')stock=4.8;
    else if(vis.stk==='bull')stock=2.6;
    else if(vis.stk==='none'&&!pistol)stock=1.6;
    const rec=pistol?(fam==='revolver'?6.2:9.4+((vis.slide==='long'||vis.slide==='target'||vis.slide==='race'||vis.slide==='comp')?2.2:vis.slide==='short'||vis.slide==='pocket'?-1.4:0)):(fam==='lmg'?10:fam==='smg'?7.6:fam==='launcher'?(nade?8.4:6.2):8.8);
    const hg=pistol?0:(fam==='shotgun'?6.2:fam==='smg'?4.2:fam==='launcher'?(nade?4.6:2.2):6.1);
    const barrel=(pistol?(fam==='revolver'?7.2:3.8):fam==='launcher'?(nade?7.5:13):fam==='sniper'?13.2:fam==='shotgun'?10:fam==='lmg'?8.6:fam==='smg'?5.2:7.4)*bbl;
    const muz=vis.muz==='supp'?5.2:vis.muz==='brake'||vis.muz==='hider'||vis.muz==='comp'?2.3:vis.muz==='bell'?2.8:vis.muz==='choke'?1.6:1.15;
    const gripX=stock+(pistol?1.5:vis.stk==='bull'?rec*.52:2.6);
    const supportX=pistol?gripX+1.7:stock+rec+(hg?hg*.42:1.2);
    const total=stock+rec+hg+barrel+muz;
    const bw=vis.bwd||1;
    const half=(pistol?(fam==='revolver'?2.55:2.28):(fam==='launcher'?(nade?2.05:2.18):fam==='lmg'?2.28:fam==='shotgun'?2.62:2.32))*(fam==='launcher'||fam==='lmg'?Math.min(bw,1.22):bw);
    return{stock,rec,hg,barrel,muz,gripX,supportX,total,half,pistol,nade};
  }

  function stockShape(vis,L,c){
    const s=L.stock; if(s<.4)return;
    const h=L.half*1.55;
    if(vis.stk==='wire'){
      cx.strokeStyle=c.mid;cx.lineWidth=.7;cx.lineCap='round';
      cx.beginPath();cx.moveTo(.3,-h*.72);cx.lineTo(s-.4,-h*.72);cx.lineTo(s-.4,h*.72);cx.lineTo(.3,h*.72);cx.stroke();
      cx.strokeStyle=c.hi;cx.lineWidth=.28;cx.beginPath();cx.moveTo(.5,-h*.72);cx.lineTo(s-.6,-h*.72);cx.stroke();
      metal(0,-h*.85,1.25,h*1.7,.28,FIN.park);
      cx.fillStyle='#1a1410';cx.fillRect(.15,-h*.55,.35,h*1.1);
      return;
    }
    if(vis.stk==='fold'){
      poly(0,-h*.72,s,h*1.44,.32,c);
      cx.strokeStyle='rgba(255,255,255,.28)';cx.lineWidth=.28;cx.beginPath();cx.moveTo(.7,0);cx.lineTo(s-.8,0);cx.stroke();
      metal(s-.85,-h*.9,.95,h*1.8,.22,FIN.park);
      pin(s-.4,-h*.45);pin(s-.4,h*.45);
      return;
    }
    const wc=vis.stk==='wood'?wood(vis):c;
    if(vis.stk==='wood')woodFill(0,-h*.78,s,h*1.56,.5,wc);
    else poly(0,-h*.78,s,h*1.56,.5,wc);
    metal(0,-h*.92,.85,h*1.84,.22,FIN.park);
    cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(.18,-h*.62,.28,h*1.24);
    if(vis.fam==='sniper'||vis.fam==='dmr'){
      cx.fillStyle='rgba(12,10,8,.42)';cx.beginPath();cx.ellipse(s*.48,.15,1.35,.72,0,0,7);cx.fill();
      cx.strokeStyle='rgba(255,255,255,.12)';cx.lineWidth=.25;cx.stroke();
    }
    if(vis.stk!=='wood'){cx.fillStyle='rgba(0,0,0,.22)';cx.fillRect(s*.35,-h*.2,1.6,.4)}
  }

  function magazine(vis,L,phase,c){
    const x=L.stock+L.rec*(vis.stk==='bull'?.16:.4);
    let drop=0;
    if(phase>0&&phase<.7){const u=phase<.34?phase/.34:1-(phase-.34)/.36;drop=Math.max(0,u)*5.2}
    cx.save();cx.translate(0,drop);
    if(vis.mag==='curve'){
      cx.save();cx.translate(x,L.half-.15);cx.rotate(.42);
      poly(0,-1.35,6.1,2.7,.4,FIN.poly);
      cx.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<4;i++)cx.fillRect(.45+i*1.25,-.85,.35,1.7);
      cx.fillStyle='rgba(255,255,255,.2)';cx.fillRect(.3,-1.15,5.2,.28);
      cx.restore();
    }else if(vis.mag==='straight'||vis.mag==='long'||vis.mag==='box'){
      const h=vis.mag==='long'?6.1:vis.fam==='pistol'?2.4:4.6;
      const w=vis.fam==='pistol'?1.8:2.5;
      poly(x,L.half-.15,w,h,.28,isPoly(vis)?mat(vis):FIN.poly);
      cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(x+.35,L.half+.4,w-.7,.28);
      cx.fillStyle=c.hi;cx.fillRect(x+.2,L.half+h-.55,w-.4,.28);
    }else if(vis.mag==='drum'||vis.mag==='boxammo'||vis.mag==='belt'){
      if(vis.mag==='drum'){
        metal(x-.6,L.half-.3,5.2,5.0,2.2,FIN.park);
        cx.strokeStyle='rgba(255,255,255,.22)';cx.lineWidth=.35;cx.beginPath();cx.arc(x+2,L.half+2.2,1.7,0,7);cx.stroke();
        pin(x+2,L.half+2.2);
      }else{
        poly(x-.5,L.half-.25,5.6,3.8,.45,vis.mag==='belt'?FIN.od:FIN.park);
        cx.fillStyle='#d4b06a';for(let i=0;i<5;i++){cx.fillRect(x+.15+i*.95,L.half+.7,.55,1.7);cx.fillStyle=i%2?'#c4a15a':'#e0c27a'}
        if(vis.mag==='belt'){cx.fillStyle='#c6a15a';for(let i=0;i<4;i++)cx.fillRect(x+4.6+i*.7,L.half+1.3,.42,.7)}
      }
    }else if(vis.mag==='tube'){
      metal(L.stock+L.rec-.2,L.half*.22,L.hg+L.barrel*.5,.78,.28,c);
      cx.fillStyle='rgba(255,255,255,.25)';cx.fillRect(L.stock+L.rec+.4,L.half*.22+.12,L.hg,.18);
    }else if(vis.mag==='cyl'){
      const open=phase>.12&&phase<.78;
      cx.save();cx.translate(L.stock+2.7,open?2.6:0);
      metal(-2.05,-2.05,4.1,4.1,1.9,c);
      cx.fillStyle='#0b0e10';
      for(let i=0;i<6;i++){const a=i*1.047+(open?.35:0);cx.beginPath();cx.arc(Math.cos(a)*1.15,Math.sin(a)*1.15,.42,0,7);cx.fill();cx.fillStyle='#3a2a18';cx.beginPath();cx.arc(Math.cos(a)*1.15,Math.sin(a)*1.15,.18,0,7);cx.fill();cx.fillStyle='#0b0e10'}
      cx.strokeStyle='rgba(255,255,255,.2)';cx.lineWidth=.3;
      for(let i=0;i<6;i++){const a=i*1.047+.5;cx.beginPath();cx.moveTo(Math.cos(a)*1.7,Math.sin(a)*1.7);cx.lineTo(Math.cos(a)*1.95,Math.sin(a)*1.95);cx.stroke()}
      cx.restore();
    }else if(vis.mag==='internal'){
      metal(L.stock+L.rec*.32,L.half-.15,2.6,1.35,.22,c);
      cx.fillStyle='#c6a15a';cx.fillRect(L.stock+L.rec*.32+.4,L.half+.15,.35,.7);
    }
    cx.restore();
  }

  function optic(vis,L,c){
    const x=L.stock+(L.pistol?1.4:1.6);
    if(vis.opt==='iron'||vis.opt==='bead'){
      metal(x,-L.half-.35,.7,.7,.12,c);
      metal(L.stock+L.rec+(L.hg||0)+L.barrel*.62,-L.half-.4,.55,.62,.1,c);
      if(vis.opt==='bead'){cx.fillStyle='#e07040';cx.beginPath();cx.arc(L.total-1.5,-L.half+.15,.34,0,7);cx.fill();cx.fillStyle='#ffe0c0';cx.beginPath();cx.arc(L.total-1.62,-L.half+.02,.12,0,7);cx.fill()}
      return;
    }
    if(vis.opt==='dot'||vis.opt==='holo'){
      rail(x,-L.half-.62,5.1);
      poly(x+.45,-1.25,vis.opt==='holo'?3.7:2.5,2.5,.32,FIN.poly);
      cx.fillStyle='#0a1014';cx.beginPath();cx.ellipse(x+(vis.opt==='holo'?2.3:1.7),0,.7,.85,0,0,7);cx.fill();
      cx.fillStyle=vis.opt==='holo'?'#7dcea0':'#ff5a45';cx.beginPath();cx.arc(x+(vis.opt==='holo'?2.3:1.7),0,.32,0,7);cx.fill();
      cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.arc(x+1.35,-.4,.14,0,7);cx.fill();
      screw(x+.7,-.85);
      return;
    }
    const len=vis.opt==='long'?11.4:7.1;
    rail(x,-L.half-.7,len*.8);
    metal(x+.3,-.35,.7,1.5,.15,FIN.park);metal(x+len-1.3,-.35,.7,1.5,.15,FIN.park);
    poly(x,-1.7,len,3.4,.85,FIN.poly);
    cx.fillStyle='#0c1216';cx.beginPath();cx.ellipse(x+.85,0,1.15,1.5,0,0,7);cx.fill();
    cx.beginPath();cx.ellipse(x+len-.55,0,1.35,1.7,0,0,7);cx.fill();
    const lens=cx.createRadialGradient(x+len-.75,-.25,.1,x+len-.55,0,1.2);
    lens.addColorStop(0,'#e7f6ff');lens.addColorStop(.45,'#7eb7d4');lens.addColorStop(1,'#1c3c4c');
    cx.fillStyle=lens;cx.beginPath();cx.ellipse(x+len-.55,0,.72,.95,0,0,7);cx.fill();
    cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.ellipse(x+len-.85,-.35,.22,.28,0,0,7);cx.fill();
    metal(x+len*.38,-2.15,.7,.55,.12,c);metal(x+len*.58,-2.15,.7,.55,.12,c);
    cx.fillStyle=c.hi;cx.fillRect(x+len*.42,-2.35,.28,.28);
  }

  function muzzle(vis,L,c,x){
    const w=Math.max(.78,L.half*.7);
    if(vis.muz==='supp'){
      metal(x,-w*.95,L.muz,w*1.9,.4,FIN.park);
      cx.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<4;i++)cx.fillRect(x+.55+i*1.15,-w*.62,.32,w*1.24);
      cx.fillStyle='#07090a';cx.beginPath();cx.ellipse(x+L.muz-.2,0,w*.28,w*.48,0,0,7);cx.fill();
      return;
    }
    if(vis.muz==='bell'){
      metal(x,-w*1.15,L.muz,w*2.3,.45,c);
      cx.fillStyle='#0a0d0e';cx.beginPath();cx.ellipse(x+L.muz-.15,0,w*.5,w*.9,0,0,7);cx.fill();
      return;
    }
    metal(x,-w*.58,L.muz,w*1.16,.22,c);
    if(vis.muz==='brake'||vis.muz==='hider'||vis.muz==='comp'){
      cx.fillStyle='#080b0c';
      cx.fillRect(x+.4,-w*.85,.32,w*.42);cx.fillRect(x+.4,w*.42,.32,w*.42);
      cx.fillRect(x+1.05,-w*.85,.32,w*.42);cx.fillRect(x+1.05,w*.42,.32,w*.42);
    }
    if(vis.muz==='choke'){cx.strokeStyle=c.hi;cx.lineWidth=.3;cx.beginPath();cx.moveTo(x+.3,-w*.4);cx.lineTo(x+L.muz-.2,-w*.55);cx.stroke()}
    cx.fillStyle='#07090a';cx.beginPath();cx.ellipse(x+L.muz-.12,0,w*.24,w*.4,0,0,7);cx.fill();
  }

  function bipod(x){
    cx.strokeStyle='#1a2226';cx.lineWidth=1.15;cx.lineCap='round';
    cx.beginPath();cx.moveTo(x,.7);cx.lineTo(x+2.4,3.6);cx.moveTo(x,-.55);cx.lineTo(x+2.6,-3.3);cx.stroke();
    cx.strokeStyle='#c5d0d4';cx.lineWidth=.45;
    cx.beginPath();cx.moveTo(x,.7);cx.lineTo(x+2.4,3.6);cx.moveTo(x,-.55);cx.lineTo(x+2.6,-3.3);cx.stroke();
    cx.fillStyle='#12181a';cx.beginPath();cx.ellipse(x+2.5,3.75,.7,.38,.4,0,7);cx.fill();cx.beginPath();cx.ellipse(x+2.7,-3.45,.7,.38,-.4,0,7);cx.fill();
    metal(x-.4,-.7,.9,1.5,.2,FIN.park);
  }

  function paintLauncher(vis,L,c,ph){
    const tube=FIN[vis.fin]||FIN.od;
    if(L.nade){
      stockShape(vis,L,c);
      metal(L.stock,-L.half*.85,L.rec,L.half*1.7,.4,c);
      port(L.stock+L.rec*.4,-.3,1.8,.6);
      const brk=ph>0&&ph<.75?(ph<.4?ph/.4:1-(ph-.4)/.35)*1.6:0;
      cx.save();cx.translate(L.stock+L.rec,0);cx.rotate(brk*.18);
      metal(0,-L.half*.7,L.hg+L.barrel,L.half*1.4,.45,c);
      cx.fillStyle='#0a0d0e';cx.beginPath();cx.ellipse(L.hg+L.barrel-.2,0,L.half*.28,L.half*.5,0,0,7);cx.fill();
      cx.restore();
      if(vis.extra==='nadedrum')magazine(vis,L,ph,c);
      poly(L.stock+2.2,L.half*.7,1.8,2.2,.3,FIN.poly);
      optic(vis,L,c);
      return;
    }
    metal(-.4,-L.half*.85,2.8,L.half*1.7,.4,FIN.park);
    cx.fillStyle='#0a0d0e';cx.beginPath();cx.ellipse(.2,0,L.half*.28,L.half*.55,0,0,7);cx.fill();
    const tubeC=tube;
    metal(1.6,-L.half,L.total-6.2,L.half*2,1.15,tubeC);
    cx.fillStyle='rgba(255,255,255,.3)';cx.fillRect(3.4,-L.half+.38,L.total-12,.38);
    cx.fillStyle='rgba(0,0,0,.28)';cx.fillRect(3.2,L.half-.55,L.total-12,.32);
    for(const b of [.22,.46,.7]){
      metal(L.total*b,-L.half-.18,.7,L.half*2.36,.18,FIN.park);
      screw(L.total*b+.35,-L.half*.35);screw(L.total*b+.35,L.half*.35);
    }
    cx.fillStyle='#2a2418';cx.fillRect(L.total*.3,-L.half*.62,L.total*.18,L.half*1.24);
    cx.strokeStyle='rgba(210,190,140,.4)';cx.lineWidth=.22;
    for(let k=0;k<4;k++){cx.beginPath();cx.moveTo(L.total*.31,-L.half*.45+k*.38);cx.lineTo(L.total*.47,-L.half*.45+k*.38);cx.stroke()}
    poly(L.stock+3.1,L.half-.15,2.15,2.55,.3,FIN.poly);
    poly(L.stock+7.4,L.half-.1,1.75,2.15,.28,FIN.poly);
    cx.strokeStyle='#1a2226';cx.lineWidth=.35;cx.beginPath();cx.moveTo(2.2,L.half+.2);cx.quadraticCurveTo(L.total*.22,L.half+1.5,L.total*.34,L.half+.2);cx.stroke();
    if(vis.extra==='rocket'){
      const slide=ph>0&&ph<.8?(ph<.4?ph/.4:1-(ph-.4)/.4)*3.2:0;
      metal(L.total-5.4+slide,-L.half*.7,1.3,L.half*1.4,.25,FIN.park);
      cx.beginPath();cx.moveTo(L.total-4.2+slide,-L.half*.72);cx.lineTo(L.total+1.1+slide,0);cx.lineTo(L.total-4.2+slide,L.half*.72);cx.closePath();
      const og=cx.createLinearGradient(0,-L.half,0,L.half);og.addColorStop(0,'#e0b09a');og.addColorStop(.45,'#a33b2c');og.addColorStop(1,'#4a1812');
      cx.fillStyle=og;cx.fill();cx.strokeStyle='#2a100c';cx.lineWidth=.4;cx.stroke();
      cx.fillStyle='#d8c48a';cx.fillRect(L.total-4.4+slide,-L.half*.32,.45,L.half*.64);
      cx.fillStyle=FIN.park.mid;cx.beginPath();cx.moveTo(L.total-3.2+slide,-L.half*.7);cx.lineTo(L.total-2.1+slide,-L.half*1.15);cx.lineTo(L.total-1.6+slide,-L.half*.55);cx.fill();
      cx.beginPath();cx.moveTo(L.total-3.2+slide,L.half*.7);cx.lineTo(L.total-2.1+slide,L.half*1.15);cx.lineTo(L.total-1.6+slide,L.half*.55);cx.fill();
    }else{
      metal(L.total-L.muz-1.2,-L.half*1.05,L.muz+1.4,L.half*2.1,.4,FIN.park);
      cx.fillStyle='#0a0d0e';cx.beginPath();cx.ellipse(L.total-.2,0,L.half*.42,L.half*.72,0,0,7);cx.fill();
    }
    if(vis.opt&&vis.opt!=='iron')optic(vis,L,c);
    else{metal(L.stock+2.2,-L.half-.55,2.6,.75,.15,FIN.park);cx.fillStyle='#0c1216';cx.fillRect(L.stock+2.6,-L.half-.35,1.4,.32)}
  }

  function paintGun(vis,L,c,ph,kk){
    if(vis.extra==='bipod')bipod(L.stock+L.rec+Math.max(1.4,L.hg*.5));
    stockShape(vis,L,c);
    const recX=L.stock, recW=L.rec;
    const slide=(vis.fam==='pistol'||vis.fam==='smg'||vis.fam==='rifle'||vis.fam==='battle'||vis.fam==='dmr')?kk*1.7:0;
    const bodyC=c;
    if(isPoly(vis)&&vis.fam!=='pistol'&&vis.fam!=='revolver')poly(recX,-L.half,recW,L.half*2,.38,bodyC);
    else metal(recX,-L.half,recW,L.half*2,.38,bodyC);
    port(recX+recW*.4-slide,-L.half+.4,2.05,.62);
    screw(recX+.8,L.half-.5);screw(recX+recW-.9,L.half-.5);
    pin(recX+1.6,-L.half+.55);pin(recX+recW-1.5,-L.half+.55);
    if(!L.pistol)rail(recX+.6,-L.half-.48,Math.min(6.2,recW-.8));
    cx.fillStyle=c.hi;cx.fillRect(recX+recW-.7,-.15,.9,.3);

    if(vis.fam==='pistol'){
      metal(recX+.15-slide*.15,-L.half+.12,recW-.1,L.half*2-.24,.32,c);
      cx.fillStyle='rgba(0,0,0,.32)';for(let i=0;i<5;i++)cx.fillRect(recX+recW-2.8+i*.42,-L.half+.45,.16,L.half*1.35);
      port(recX+recW*.48-slide,-.15,1.7,.7);
      metal(recX+.4,-L.half-.28,.55,.4,.08,c);metal(recX+recW-.9,-L.half-.28,.45,.4,.08,c);
      poly(recX+.2,L.half*.15,2.3,L.half*1.15,.35,isPoly(vis)?c:FIN.poly);
      cx.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<3;i++)for(let j=0;j<3;j++)cx.fillRect(recX+.55+i*.55,L.half*.35+j*.45,.22,.22);
      cx.strokeStyle='#9aa6ac';cx.lineWidth=.35;cx.beginPath();cx.arc(recX+3.3,L.half*.55,1.15,.2,2.6);cx.stroke();
      if(vis.extra==='hammer'){metal(recX-.15,-.35,1.3,.7,.15,c);cx.fillStyle=c.hi;cx.beginPath();cx.moveTo(recX-.1,-.2);cx.lineTo(recX-1.3,0);cx.lineTo(recX-.1,.35);cx.fill()}
      if(vis.slide==='race'||vis.muz==='comp'){cx.fillStyle='#0c1012';cx.fillRect(recX+recW-1.6,-L.half+.3,.28,L.half*1.2)}
    }
    if(vis.fam==='revolver'){
      metal(recX,-L.half*.7,recW,L.half*1.4,.4,c);
      cx.fillStyle=c.hi;cx.beginPath();cx.moveTo(recX-.2,-.25);cx.lineTo(recX-1.5,-.7);cx.lineTo(recX-1.15,.15);cx.closePath();cx.fill();
      woodFill(recX+.1,L.half*.05,2.2,L.half*1.05,.4,wood(vis));
    }
    if(vis.extra==='bolt'||vis.fam==='sniper'){
      const bz=ph>.72?(ph-.72)/.28:kk;
      cx.strokeStyle=c.lo;cx.lineWidth=.85;cx.beginPath();cx.moveTo(recX+recW-.4,.15);cx.lineTo(recX+recW+1.1,1.7+bz*.7);cx.stroke();
      cx.strokeStyle=c.hi;cx.lineWidth=.35;cx.beginPath();cx.moveTo(recX+recW-.4,.05);cx.lineTo(recX+recW+1.05,1.55+bz*.7);cx.stroke();
      metal(recX+recW+.85,1.45+bz*.7,.9,.9,.4,c);
    }
    if(vis.fam==='shotgun'&&(vis.extra==='pump'||vis.hg==='pump')){
      const pump=ph>0?Math.sin(Math.min(1,ph)*Math.PI)*2.4:kk*1.2;
      const hc=vis.stk==='wood'||vis.hg==='pump'||vis.hg==='wood'?wood(vis):FIN.poly;
      if(hc===WOOD.walnut||hc===WOOD.beech||hc===WOOD.dark||vis.hg==='pump'&&vis.stk==='wood')woodFill(recX+recW-.3-pump,-L.half*.85,L.hg,L.half*1.7,.4,wood(vis));
      else poly(recX+recW-.3-pump,-L.half*.85,L.hg,L.half*1.7,.4,FIN.poly);
      cx.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<5;i++)cx.fillRect(recX+recW+.3-pump+i*1.05,-.75,.32,1.5);
    }else if(L.hg>0){
      const wooden=vis.hg==='wood';
      if(wooden)woodFill(recX+recW-.2,-L.half*.88,L.hg,L.half*1.76,.38,wood(vis));
      else if(vis.hg==='heat')metal(recX+recW-.2,-L.half*.9,L.hg,L.half*1.8,.35,FIN.park);
      else poly(recX+recW-.2,-L.half*.88,L.hg,L.half*1.76,.38,vis.hg==='poly'||vis.hg==='short'?FIN.poly:mat(vis));
      if(vis.hg==='rib'||vis.hg==='rail'){cx.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<5;i++)cx.fillRect(recX+recW+.3+i*1.05,-L.half*.55,.28,L.half*1.1)}
      if(vis.hg==='rail')rail(recX+recW+.2,-L.half-.15,L.hg-.4);
      if(vis.hg==='vent'||vis.hg==='heat'){cx.fillStyle='#0b0e10';for(let i=0;i<4;i++){cx.beginPath();cx.ellipse(recX+recW+.9+i*1.25,0,.38,.28,0,0,7);cx.fill();cx.strokeStyle='rgba(255,255,255,.12)';cx.lineWidth=.2;cx.stroke()}}
      if(vis.extra==='ubgl'){metal(recX+recW+.4,L.half-.05,4.1,1.55,.3,FIN.park);cx.fillStyle='#1a120e';cx.beginPath();cx.ellipse(recX+recW+4.3,L.half+.7,.4,.55,0,0,7);cx.fill();poly(recX+recW+1.2,L.half+1.2,1.3,1.3,.2,FIN.poly)}
    }

    if(vis.extra==='double'||vis.extra==='break'){
      const open=ph>0&&ph<.7? (ph<.35?ph/.35:1) : 0;
      cx.save();cx.translate(recX+recW,0);cx.rotate(open*.12);
      metal(0,-L.half*.95,L.barrel,L.half*.72,.22,c);
      metal(0,L.half*.22,L.barrel,L.half*.72,.22,c);
      muzzle(vis,L,c,L.barrel);
      cx.restore();
      woodFill(recX+recW,-L.half*.4,Math.min(3.2,L.hg||2.4),L.half*.8,.25,wood(vis));
    }else if(vis.fam!=='pistol'||vis.bbl>1.15){
      const bx=recX+recW+(L.hg||0)-.15;
      const bh=Math.max(.7,L.half*(vis.fam==='revolver'?.55:.42));
      metal(bx,-bh,L.barrel,bh*2,.2,c);
      if(vis.fam==='revolver'){cx.fillStyle=c.hi;cx.fillRect(bx,-bh-.15,L.barrel,.22)}
      if(!L.pistol){metal(bx+L.barrel*.28,-bh-.35,.7,.4,.1,c)}
      muzzle(vis,L,c,bx+L.barrel);
    }else{
      muzzle(vis,L,c,recX+recW-.2);
    }
    if(!L.pistol){
      poly(L.gripX-.2,L.half*.55,1.8,2.5,.32,FIN.poly);
      cx.strokeStyle='#8b989e';cx.lineWidth=.32;cx.beginPath();cx.arc(L.gripX+1.5,L.half*.7,1.05,.15,2.4);cx.stroke();
    }
    magazine(vis,L,ph,c);
    optic(vis,L,c);
  }

  function paint(wn,phase,kick,flash){
    const vis=spec(wn), L=layout(vis), c=mat(vis);
    cx.lineJoin='round';cx.lineCap='round';
    if(flash){cx.fillStyle='#e7eef1';rr(0,-L.half,L.total,L.half*2,.6);cx.fill();return L}
    cx.fillStyle='rgba(0,0,0,.28)';cx.beginPath();cx.ellipse(L.total*.46,.55,L.total*.48,L.half*1.15,0,0,7);cx.fill();
    if(vis.fam==='launcher')paintLauncher(vis,L,c,phase||0);
    else paintGun(vis,L,c,phase||0,kick||0);
    return L;
  }

  window.heldWeaponId=function(g,ro,wn){
    if(wn===0||wn>0)return wn|0;
    if(ro==='rk'||g===3)return 3;
    if(ro==='mg')return 4;
    if(ro==='sn')return 6;
    if(g===1)return 1;
    if(g===0)return 0;
    return 2;
  };
  const ICON=1.64;
  function heavyOf(vis){
    if(!vis)return false;
    if(vis.fam==='launcher'||vis.fam==='lmg'||vis.heavy)return true;
    return vis.fam==='sniper'&&(vis.bwd||1)>=1.1&&(vis.len||1)>=1.3;
  }
  function carry(vis){
    const fam=vis.fam;
    if(fam==='pistol')return{sc:.58,ox:4.6};
    if(fam==='revolver')return{sc:.54,ox:4.4};
    if(fam==='smg')return{sc:.70,ox:5.6};
    if(heavyOf(vis)&&fam==='sniper')return{sc:.60,ox:5.2};
    if(fam==='sniper')return{sc:.62,ox:5.2};
    if(fam==='dmr')return{sc:.72,ox:5.4};
    if(fam==='lmg')return{sc:.70,ox:5.2};
    if(fam==='launcher')return (vis.extra==='nade'||vis.extra==='nadedrum')?{sc:.72,ox:5.0}:{sc:.86,ox:5.1};
    if(fam==='shotgun')return{sc:.70,ox:5.4};
    return{sc:.72,ox:5.5};
  }
  const HELM=7.2, ARM=12.6, GAP=1.15;
  function poseOf(vis){
    const fam=vis&&vis.fam;
    if(fam==='pistol'||fam==='revolver')return{ox:7.6,oy:1.05,ang:0,stance:1,side:0};
    if(fam==='smg')return{ox:5.3,oy:6.5,ang:-.16,stance:1.02,side:1};
    if(fam==='shotgun')return{ox:5.1,oy:6.7,ang:-.14,stance:1.08,side:1};
    if(fam==='dmr')return{ox:5.2,oy:6.4,ang:-.12,stance:1.03,side:1};
    if(fam==='sniper')return{ox:5.0,oy:6.3,ang:-.10,stance:1.05,side:1};
    if(fam==='lmg')return{ox:4.6,oy:8.0,ang:-.06,stance:1.28,side:1};
    if(fam==='launcher')return{ox:4.4,oy:8.2,ang:-.04,stance:1.12,side:1};
    return{ox:5.2,oy:6.6,ang:-.16,stance:1.04,side:1};
  }
  function toBody(D,lx,ly,rk,sy){
    const c=Math.cos(D.ang), s=Math.sin(D.ang), x=D.ox+(rk||0), y=D.oy+(sy||0);
    return [x+lx*c-ly*s, y+lx*s+ly*c];
  }
  function helmetGap(D,rk,sy){
    let gap=99;
    const H=D.width*.5+.35;
    for(let i=0;i<=10;i++){
      const lx=D.length*i/10;
      for(const ly of [-H,-H*.45,0,H*.45,H]){
        const p=toBody(D,lx,ly,rk,sy);
        gap=Math.min(gap,Math.hypot(p[0],p[1])-HELM);
      }
    }
    return gap;
  }
  const WDEF=[];
  window.weaponDef=function(wn){
    const id=wn|0;
    if(WDEF[id])return WDEF[id];
    const W=(window.ZC_WP||[])[id], vis=spec(id), L=layout(vis), C=carry(vis), P=poseOf(vis), w=W||{fl:1,kk:4,fam:vis.fam};
    const D={
      id:W?id:2, fam:vis.fam, heavy:heavyOf(vis)?1:0,
      length:L.total*C.sc, width:L.half*2*C.sc,
      gripLocal:L.gripX*C.sc, foreLocal:(L.pistol?L.gripX+1.5:L.supportX)*C.sc,
      ejectLocal:(L.stock+L.rec*.55)*C.sc,
      flashSize:w.fl||1, recoilKick:w.kk||4,
      scale:C.sc, ox:P.ox, oy:P.oy, ang:P.ang, stance:P.stance, half:L.half, pistol:L.pistol?1:0
    };
    for(let n=0;n<28;n++){
      const idle=helmetGap(D,0,0), shoot=helmetGap(D,-2.6,0), walk=helmetGap(D,0,.7), reload=helmetGap(D,-.4,.2);
      if(idle>=GAP&&shoot>=GAP&&walk>=GAP&&reload>=GAP)break;
      D.ox+=.28;
    }
    const grip=toBody(D,D.gripLocal,D.half*C.sc+.2,0,0);
    const fore=toBody(D,D.foreLocal,-(D.half*C.sc)-.2,0,0);
    const muz=toBody(D,D.length,0,0,0);
    const ej=toBody(D,D.ejectLocal,D.half*C.sc,0,0);
    D.gripOffset=grip[0]; D.foregripOffset=fore[0];
    D.muzzleOffset=Math.hypot(muz[0],muz[1]);
    D.ejectOffset=ej[0];
    D.muzzleX=muz[0]; D.muzzleY=muz[1];
    D.ejectX=ej[0]; D.ejectY=ej[1];
    D.gripX=grip[0]; D.gripY=grip[1];
    D.foreX=fore[0]; D.foreY=fore[1];
    const side=D.half*D.scale;
    let holdF=D.pistol?D.gripLocal+1.15:D.foreLocal;
    if(D.fam==='shotgun')holdF=Math.max(D.gripLocal+2.4,D.foreLocal);
    if(D.fam==='sniper'||D.fam==='dmr')holdF=D.foreLocal+.35;
    const hL=toBody(D,holdF,-(side+(D.pistol?.4:.55)),0,0);
    const hR=toBody(D,D.gripLocal,side+(D.pistol?.35:.45),0,0);
    const mag=toBody(D,Math.max(D.gripLocal+.8,holdF-1.6),-(side+(D.pistol?.4:.55))-1.15,0,0);
    D.arm=Math.max(Math.hypot(hL[0]-.6,hL[1]+9.2),Math.hypot(hR[0]-.6,hR[1]-9.2),Math.hypot(mag[0]-.6,mag[1]+9.2),Math.hypot(hL[0]-.8-.6,hL[1]+9.2),Math.hypot(hR[0]-.8-.6,hR[1]-9.2))*1.04+.4;
    return WDEF[id]=D;
  };
  window.weaponReach=function(wn){return weaponDef(wn).muzzleOffset};
  window.weaponMuzzleLocal=function(wn){const D=weaponDef(wn);return{x:D.muzzleX,y:D.muzzleY}};
  window.weaponEjectLocal=function(wn){const D=weaponDef(wn);return{x:D.ejectX,y:D.ejectY}};
  window.weaponHelmetGap=function(wn,rk,sy){return helmetGap(weaponDef(wn),rk||0,sy||0)};
  window.reloadPhaseOf=function(o,wn){
    if(!o||!(o.rl>0)){if(o)o._rl0=0;return 0}
    const w=(window.ZC_WP||[])[wn|0], base=(w&&w.rt)||1.4;
    if(o.rt&&o.rl<=o.rt+.08) return Math.max(0,Math.min(1,1-o.rl/o.rt));
    if(o.rl>1) return Math.max(0,Math.min(1,1-o.rl/base));
    if(!o._rl0)o._rl0=(typeof T0==='number'?T0:0);
    return Math.max(0,Math.min(1,((typeof T0==='number'?T0:0)-o._rl0)/base));
  };
  const HHC=new Map();
  window.heldHands=function(wn,phase){
    const hk=(wn|0)+'|'+Math.round((phase||0)*12);
    const hit=HHC.get(hk); if(hit)return hit;
    const D=weaponDef(wn), half=D.half*D.scale;
    let fore=D.pistol?D.gripLocal+1.15:D.foreLocal;
    if(D.fam==='shotgun')fore=Math.max(D.gripLocal+2.4,D.foreLocal);
    if(D.fam==='sniper'||D.fam==='dmr')fore=D.foreLocal+.35;
    const sideL=-(half+(D.pistol?.4:.55)), sideR=half+(D.pistol?.35:.45);
    let a=toBody(D,fore,sideL,0,0);
    const b=toBody(D,D.gripLocal,sideR,0,0);
    if(phase>.12&&phase<.78){
      const mag=toBody(D,Math.max(D.gripLocal+.8,fore-1.6),sideL-1.15,0,0);
      const k=phase<.4?(phase-.12)/.28:phase<.58?1:Math.max(0,1-(phase-.58)/.2);
      a=[a[0]+(mag[0]-a[0])*k,a[1]+(mag[1]-a[1])*k];
    }
    const out=[a[0],a[1],b[0],b[1]];
    HHC.set(hk,out); if(HHC.size>900)HHC.delete(HHC.keys().next().value);
    return out;
  };
  window.zcAssertWeaponClear=function(){
    const WP=window.ZC_WP||[], bad=[];
    const states=[['idle',0,0,0],['walk',0,.7,0],['shoot',-2.6,0,0],['reload',-.4,.2,.45],['switch',-1.1,0,0]];
    for(let i=0;i<WP.length;i++)for(const st of states){
      const D=weaponDef(i), gap=helmetGap(D,st[1],st[2]);
      if(gap<GAP)bad.push(i+' '+WP[i].n+' '+st[0]+' casco '+gap.toFixed(2));
      const H=heldHands(i,st[3]);
      const lx=H[0]+st[1], ly=H[1]+st[2], rx=H[2]+st[1], ry=H[3]+st[2];
      const dL=Math.hypot(lx-.6,ly+9.2), dR=Math.hypot(rx-.6,ry-9.2);
      if(dL>D.arm+.05||dR>D.arm+.05)bad.push(i+' '+WP[i].n+' '+st[0]+' brazo');
      if(st[3]<.12){
        let fore=D.pistol?D.gripLocal+1.15:D.foreLocal;
        if(D.fam==='shotgun')fore=Math.max(D.gripLocal+2.4,D.foreLocal);
        if(D.fam==='sniper'||D.fam==='dmr')fore=D.foreLocal+.35;
        const g=toBody(D,D.gripLocal,D.half*D.scale+(D.pistol?.35:.45),st[1],st[2]);
        const f=toBody(D,fore,-(D.half*D.scale+(D.pistol?.4:.55)),st[1],st[2]);
        if(Math.hypot(rx-g[0],ry-g[1])>.35||Math.hypot(lx-f[0],ly-f[1])>.8)bad.push(i+' '+WP[i].n+' '+st[0]+' agarre');
      }
    }
    if(bad.length)console.warn('Arma o brazo fuera de sitio:',bad.slice(0,12).join(' | '));
    window.ZC_WEAPON_CLEAR=bad;
    return bad;
  };

  const WCACHE=new Map();
  function cachedPaint(wn,phase,kick,flash){
    if(flash){paint(wn,phase||0,kick||0,flash);return}
    const pq=Math.round((phase||0)*8), kq=Math.round((kick||0)*5);
    const key=(wn|0)+'|'+pq+'|'+kq;
    let spr=WCACHE.get(key);
    if(spr){WCACHE.delete(key);WCACHE.set(key,spr)}
    else{
      const vis=spec(wn), L=layout(vis), pad=10;
      const c=document.createElement('canvas');
      c.width=Math.ceil(L.total+pad*2+8); c.height=Math.ceil(L.half*2+pad*2+10);
      const g=c.getContext('2d'), old=cx;
      cx=g; cx.translate(pad, c.height*.48);
      try{paint(wn,pq/8,kq/5,0)}finally{cx=old}
      spr={c,pad,oy:c.height*.48}; WCACHE.set(key,spr);
      if(WCACHE.size>720)WCACHE.delete(WCACHE.keys().next().value);
    }
    cx.drawImage(spr.c,-spr.pad,-spr.oy);
  }
  window.drawHeldWeapon=function(wn,rk,sy,fl,hi,phase,kick){
    const missing=wn==null||wn<0||!(window.ZC_WP||[])[wn|0];
    if(missing&&!window._zcMissW){window._zcMissW=1;console.warn('Arma ausente, se dibuja el fusil de respaldo')}
    const id=missing?2:wn|0;
    const x0=rk||0, y0=sy||0, kk=kick||0, D=weaponDef(id);
    cx.save();cx.translate(D.ox+x0,D.oy+y0);cx.rotate(D.ang+kk*-.04);cx.scale(D.scale,D.scale);
    try{cachedPaint(id,phase||0,kk,fl)}catch(e){paint(2,0,0,fl)}
    if(hi&&!fl){cx.fillStyle='rgba(255,255,255,.1)';cx.fillRect(1.2,-.2,1.4,.22)}
    cx.restore();
  };
  window.drawWeaponIcon=function(wn){
    cx.save();cx.scale(ICON,ICON);paint(wn,0,0,0);cx.restore();
  };

  /* Vista lateral de armería: silueta reconocible, materiales y piezas. */
  window.drawGunSide=function(g,i,w,h,e,lb){
    const W=(window.ZC_WP||[])[i]; if(!W)return;
    const vis=W.vis, c=FIN[vis.fin]||FIN.park, wc=WOOD[vis.wood]||WOOD.walnut;
    const fam=vis.fam, pistol=fam==='pistol'||fam==='revolver';
    const nade=fam==='launcher'&&(vis.extra==='nade'||vis.extra==='nadedrum');
    const bw=pistol?280:fam==='launcher'?470:fam==='sniper'||fam==='dmr'?460:fam==='shotgun'?430:400, bh=190;
    const sc=Math.min((w-(lb?28:16))/bw,(h-(lb?36:14))/bh), ox=(w-bw*sc)/2, oy=(h-bh*sc)/2+(lb?4:0);
    function shade(x,y,ww,hh,col){const q=g.createLinearGradient(0,y,0,y+hh);q.addColorStop(0,col.hi);q.addColorStop(.38,col.mid);q.addColorStop(1,col.lo);g.fillStyle=q;g.fill();g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=1.2;g.stroke();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x+2,y+1.4,Math.max(0,ww-4),1.5)}
    function R(x,y,ww,hh,r,col){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath();shade(x,y,ww,hh,col)}
    function P(pts,col){g.beginPath();g.moveTo(pts[0],pts[1]);for(let k=2;k<pts.length;k+=2)g.lineTo(pts[k],pts[k+1]);g.closePath();const ys=[];for(let k=1;k<pts.length;k+=2)ys.push(pts[k]);shade(0,Math.min.apply(null,ys),0,Math.max.apply(null,ys)-Math.min.apply(null,ys),col)}
    const parts=[];
    function part(name,ex,ey,ax,ay,draw){parts.push({name,ax,ay});g.save();g.translate(ex*e,ey*e);draw();g.restore()}
    g.save();g.translate(ox,oy);g.scale(sc,sc);g.lineJoin='round';g.lineCap='round';
    if(pistol){
      const long=(vis.bbl||1)>1.12||vis.slide==='long'||vis.slide==='target'||vis.slide==='race';
      const slide=long?176:vis.slide==='pocket'||vis.slide==='short'?124:150;
      const gripCol=(vis.fin==='poly'||vis.fin==='tan'||vis.wood)?(vis.wood?wc:c):FIN.poly;
      if(fam==='revolver'){
        part('Cañón',16,-2,150,46,()=>{R(118,40,long?78:52,14,3,c);g.fillStyle=c.hi;g.fillRect(120,40,long?70:46,2);R(112,36,10,8,1,c)});
        part('Armazón',0,-4,90,58,()=>{R(48,48,78,28,4,c);g.fillStyle='#101416';g.fillRect(70,54,16,5)});
        part('Tambor',0,10,96,70,()=>{g.beginPath();g.ellipse(96,68,22,20,0,0,7);shade(74,48,44,40,c);g.fillStyle='#101416';for(let k=0;k<6;k++){const a=k*1.047;g.beginPath();g.arc(96+Math.cos(a)*10,68+Math.sin(a)*10,3.4,0,7);g.fill()}g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(96,68,22,20,0,0,7);g.stroke()});
        part('Martillo',-6,-10,52,36,()=>{P([46,48,58,48,52,28,40,34],c)});
        part('Empuñadura',-8,16,58,108,()=>{P([44,74,78,74,70,140,36,136],wc);g.strokeStyle='rgba(0,0,0,.25)';for(let y=86;y<128;y+=7){g.beginPath();g.moveTo(46,y);g.lineTo(68,y+2);g.stroke()}});
        part('Guardamonte',6,14,100,92,()=>{g.strokeStyle='#9aa6ac';g.lineWidth=2.6;g.beginPath();g.moveTo(78,76);g.quadraticCurveTo(96,104,122,78);g.stroke();g.strokeStyle='#d5dee2';g.lineWidth=1.6;g.beginPath();g.moveTo(96,78);g.lineTo(100,90);g.stroke()});
        part('Miras',0,-16,70,28,()=>{R(56,30,10,8,1,c);R(long?186:160,30,8,8,1,c)});
      }else{
        part('Corredera',0,-14,78,36,()=>{
          R(36,28,slide,28,4,c);
          g.fillStyle='#0c1012';g.fillRect(78,34,30,8);
          g.fillStyle='rgba(255,255,255,.18)';g.fillRect(84,35,16,2);
          g.fillStyle='rgba(0,0,0,.4)';for(let k=0;k<6;k++)g.fillRect(slide+8+k*3.4,32,1.5,18);
          g.fillStyle=c.hi;g.fillRect(40,30,slide-16,2);
          R(40,20,12,9,1,c);R(slide+22,20,8,9,1,c);
        });
        part('Cañón',20,-2,slide+28,42,()=>R(30+slide,38,long?26:14,10,2,c));
        if(vis.muz==='supp')part('Supresor',34,0,slide+48,42,()=>{R(42+slide,32,40,20,6,FIN.park);g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<3;k++)g.fillRect(50+slide+k*10,36,3,12)});
        if(vis.muz==='comp'||vis.muz==='brake')part('Compensador',30,-2,slide+36,40,()=>{R(34+slide,32,22,16,2,c);g.fillStyle='#0c1012';g.fillRect(40+slide,34,3,12);g.fillRect(48+slide,34,3,12)});
        part('Armazón',0,6,86,62,()=>{R(40,54,slide-16,14,3,vis.fin==='poly'?c:FIN.poly);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(48,58,18,3)});
        part('Empuñadura',-6,16,62,108,()=>{P([42,66,86,66,76,142,34,138],gripCol);g.fillStyle='rgba(255,255,255,.12)';for(let y=78;y<130;y+=7)for(let x=48;x<70;x+=7)g.fillRect(x,y,2.2,2.2);R(36,136,42,8,2,c)});
        part('Cargador',-2,26,58,150,()=>R(42,140,30,10,2,c));
        part('Guardamonte',8,16,104,90,()=>{g.strokeStyle='#aeb8be';g.lineWidth=2.5;g.beginPath();g.moveTo(88,68);g.lineTo(88,86);g.quadraticCurveTo(104,100,128,86);g.lineTo(128,68);g.stroke();g.strokeStyle='#e6eef0';g.lineWidth=1.7;g.beginPath();g.moveTo(104,70);g.quadraticCurveTo(108,82,102,88);g.stroke()});
        if(vis.extra==='hammer')part('Martillo',-8,-8,40,40,()=>{P([34,40,48,40,42,22,30,28],c)});
        if(vis.opt==='dot')part('Punto rojo',0,-24,100,16,()=>{R(84,8,32,16,3,FIN.poly);g.fillStyle='#0c1216';g.beginPath();g.arc(100,16,4,0,7);g.fill();g.fillStyle='#ff5a45';g.beginPath();g.arc(100,16,1.8,0,7);g.fill()});
      }
    }else if(fam==='launcher'&&!nade){
      part('Tubo',0,-4,200,78,()=>{R(28,52,340,40,18,FIN[vis.fin]||FIN.od);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(56,58,250,3);g.fillStyle='#1a140c';g.fillRect(130,52,7,40);g.fillStyle='#c4a15a';g.fillRect(132,52,3,40);g.fillStyle='#6e241c';g.fillRect(320,52,8,40)});
      part('Empuñadura',-4,16,176,124,()=>{P([158,90,194,90,188,148,164,150,150,132],FIN.poly);P([232,90,260,90,254,138,228,140],FIN.poly);g.strokeStyle='#b7c2c6';g.lineWidth=2;g.beginPath();g.moveTo(196,92);g.quadraticCurveTo(210,112,226,94);g.stroke()});
      part('Mira',0,-20,188,40,()=>{R(176,48,28,10,2,FIN.park);R(168,28,44,16,3,FIN.park);g.fillStyle='#0c1216';g.fillRect(176,32,28,8)});
      if(vis.extra==='rocket'||vis.extra==='recoilless')part('Ojiva',36,0,400,72,()=>{g.beginPath();g.moveTo(366,54);g.lineTo(430,72);g.lineTo(366,90);g.closePath();const q=g.createLinearGradient(366,54,366,90);q.addColorStop(0,'#e0b09a');q.addColorStop(.5,'#a33b2c');q.addColorStop(1,'#4a1812');g.fillStyle=q;g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.stroke();g.fillStyle='#d8c48a';g.fillRect(368,66,8,12)});
      else part('Boca',28,0,380,72,()=>R(360,56,32,32,6,FIN.park));
    }else{
      const stock=vis.stk==='none'?16:vis.stk==='fold'||vis.stk==='wire'?52:vis.stk==='bull'?30:86;
      const wooden=vis.stk==='wood'||vis.hg==='wood';
      const rec=stock;
      if(vis.stk!=='none')part('Culata',-26,6,stock*.42,86,()=>{
        if(vis.stk==='wire'){g.strokeStyle=c.mid;g.lineWidth=3.2;g.beginPath();g.moveTo(10,62);g.lineTo(stock,62);g.lineTo(stock,100);g.lineTo(10,100);g.stroke();R(6,58,12,46,2,FIN.park)}
        else{P([8,60,stock,54,stock+8,64,stock+2,104,stock-10,112,8,100],wooden?wc:c);R(4,58,10,46,2,FIN.park);if(fam==='sniper'||fam==='dmr'){g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(stock*.45,78,10,6,0,0,7);g.fill()}}
      });
      part('Cajón',0,-6,rec+58,70,()=>{R(rec,54,100,30,4,c);g.fillStyle='#0c1012';g.fillRect(rec+40,60,28,7);g.fillStyle='rgba(210,170,90,.7)';g.fillRect(rec+44,63,12,2);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(rec+8,56,78,2);g.fillStyle='#141a1c';g.beginPath();g.arc(rec+14,76,2,0,7);g.arc(rec+86,76,2,0,7);g.fill()});
      part('Empuñadura',-2,16,rec+52,118,()=>{P([rec+34,82,rec+64,82,rec+56,132,rec+28,130],FIN.poly);g.strokeStyle='#b7c2c6';g.lineWidth=2.2;g.beginPath();g.moveTo(rec+66,84);g.quadraticCurveTo(rec+78,104,rec+96,86);g.stroke();g.strokeStyle='#e7eef0';g.lineWidth=1.5;g.beginPath();g.moveTo(rec+74,86);g.lineTo(rec+76,98);g.stroke()});
      if(vis.mag&&vis.mag!=='none'&&vis.mag!=='tube'&&vis.mag!=='cyl')part('Cargador',10,22,rec+78,128,()=>{
        if(vis.mag==='drum'){g.beginPath();g.arc(rec+80,116,22,0,7);shade(rec+58,94,44,44,FIN.park);g.strokeStyle='rgba(255,255,255,.2)';g.beginPath();g.arc(rec+80,116,12,0,7);g.stroke()}
        else if(vis.mag==='curve')P([rec+58,84,rec+86,84,rec+96,140,rec+64,146],FIN.park);
        else if(vis.mag==='belt'||vis.mag==='boxammo'){R(rec+56,84,36,40,3,FIN.od);g.fillStyle='#d4b06a';for(let k=0;k<4;k++)g.fillRect(rec+60+k*8,96,5,16)}
        else R(rec+60,84,24,vis.mag==='long'?64:46,3,FIN.park);
      });
      if(vis.mag==='tube')part('Depósito',8,10,rec+160,96,()=>R(rec+104,86,130,9,3,c));
      const hgW=fam==='smg'?58:74;
      part('Guardamanos',12,6,rec+136,78,()=>{R(rec+98,60,hgW,24,3,wooden?wc:FIN.poly);if(vis.hg==='vent'||vis.hg==='heat'){g.fillStyle='#0c1012';for(let k=0;k<4;k++){g.beginPath();g.ellipse(rec+110+k*14,72,4,3,0,0,7);g.fill()}}if(vis.hg==='rib'||vis.hg==='rail'){g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<5;k++)g.fillRect(rec+106+k*12,64,3,16)}});
      if(vis.extra==='ubgl')part('Lanzagranadas',8,18,rec+150,104,()=>{R(rec+112,84,48,16,3,FIN.park);g.fillStyle='#1a120e';g.fillRect(rec+154,88,8,8)});
      const bl=fam==='sniper'?168:fam==='dmr'?150:fam==='shotgun'?150:fam==='smg'?78:fam==='lmg'?130:118;
      const barX=rec+96+hgW;
      part('Cañón',26,0,barX+bl*.45,72,()=>{R(barX,66,bl,9,2,c);g.fillStyle=c.hi;g.fillRect(barX+4,67,bl-10,1.4);R(barX+8,58,8,8,1,c)});
      const muzW=vis.muz==='supp'?46:vis.muz==='brake'||vis.muz==='hider'?26:18;
      part(vis.muz==='supp'?'Supresor':'Boca',38,0,barX+bl+10,72,()=>{R(barX+bl-2,62,muzW,16,3,vis.muz==='supp'?FIN.park:c);if(vis.muz==='brake'||vis.muz==='hider'){g.fillStyle='#0c1012';g.fillRect(barX+bl+6,64,3,12);g.fillRect(barX+bl+14,64,3,12)}g.fillStyle='#07090a';g.beginPath();g.ellipse(barX+bl+muzW-3,70,2.2,4,0,0,7);g.fill()});
      if(vis.opt&&vis.opt!=='iron'&&vis.opt!=='bead')part('Mira',0,-24,rec+78,36,()=>{
        const sl=vis.opt==='long'?92:vis.opt==='scout'?56:vis.opt==='holo'?40:32;
        g.fillStyle='#141a1c';g.fillRect(rec+24,50,sl+8,5);
        R(rec+34,40,7,14,1,FIN.park);R(rec+28+sl-8,40,7,14,1,FIN.park);
        if(vis.opt==='dot'||vis.opt==='holo'){
          R(rec+28,28,sl,24,4,FIN.poly);
          g.fillStyle='#0c1216';g.beginPath();g.ellipse(rec+28+sl*.55,40,7,8,0,0,7);g.fill();
          g.fillStyle=vis.opt==='holo'?'#7dcea0':'#ff5a45';g.beginPath();g.arc(rec+28+sl*.55,40,2.2,0,7);g.fill();
        }else{
          R(rec+28,30,sl,20,7,FIN.poly);
          g.fillStyle='#0c1216';g.beginPath();g.arc(rec+36,40,7,0,7);g.fill();
          g.beginPath();g.arc(rec+28+sl-8,40,8,0,7);g.fill();
          const q=g.createRadialGradient(rec+26+sl-8,38,1,rec+28+sl-8,40,7);q.addColorStop(0,'#e7f6ff');q.addColorStop(1,'#1c3c4c');g.fillStyle=q;g.beginPath();g.arc(rec+28+sl-8,40,5.2,0,7);g.fill();
          g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(rec+25+sl-8,37,1.5,0,7);g.fill();
          if(vis.opt==='long'){R(rec+52,22,8,10,1,c);R(rec+70,22,8,10,1,c)}
        }
      });
      else part('Miras',0,-16,rec+70,40,()=>{R(rec+20,42,8,8,1,c);R(barX+10,46,7,8,1,c);if(vis.opt==='bead'){g.fillStyle='#e07040';g.beginPath();g.arc(barX+bl-6,48,3,0,7);g.fill()}});
      if(vis.extra==='bipod')part('Bípode',4,20,barX+8,120,()=>{g.strokeStyle='#c5d0d4';g.lineWidth=2.8;g.beginPath();g.moveTo(barX,80);g.lineTo(barX-16,136);g.moveTo(barX+16,80);g.lineTo(barX+34,136);g.stroke();g.fillStyle='#1a2226';g.fillRect(barX-22,134,12,4);g.fillRect(barX+28,134,12,4)});
      if(vis.extra==='bolt'||fam==='sniper')part('Cerrojo',0,-4,rec+84,86,()=>{g.strokeStyle=c.hi;g.lineWidth=3;g.beginPath();g.moveTo(rec+74,74);g.lineTo(rec+92,100);g.stroke();g.fillStyle=c.mid;g.beginPath();g.arc(rec+94,104,5,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.5)';g.stroke()});
      if(vis.extra==='pump')part('Corredera',8,12,rec+140,90,()=>{R(rec+108,78,52,16,3,wooden?wc:FIN.poly)});
    }
    g.restore();
    if(!lb)return;
    g.font='600 12px "Barlow Condensed",sans-serif';g.textAlign='center';
    parts.forEach((o,k)=>{const ax=ox+o.ax*sc, ay=oy+o.ay*sc, up=k%2===0, ly=up?16:h-10;g.strokeStyle='rgba(255,122,69,.55)';g.lineWidth=1;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax,ly+(up?4:-8));g.stroke();g.fillStyle='#ff7a45';g.beginPath();g.arc(ax,ay,2.1,0,7);g.fill();g.fillStyle='#f4efe6';g.fillText(o.name,ax,ly)});
  };
  if(window.ZC_WP)window.zcAssertWeaponClear();
})();
