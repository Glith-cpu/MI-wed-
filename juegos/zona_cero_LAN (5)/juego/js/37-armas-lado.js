/* Vista lateral de armería. Cada pieza se monta sobre el eje del cañón
   y se solapa con la anterior para que el arma se lea como un conjunto. */
(function(){
  const FIN={
    blue:{hi:'#f7fcff',mid:'#8ea4b0',lo:'#2a3e48',edge:'#0b1216',dk:'#1a2a32'},
    park:{hi:'#f2f6f2',mid:'#87948a',lo:'#2e3832',edge:'#0e1210',dk:'#1c2620'},
    stainless:{hi:'#ffffff',mid:'#dbe3e7',lo:'#8b99a1',edge:'#38444a',dk:'#5c6a72'},
    poly:{hi:'#d7e0e4',mid:'#68747a',lo:'#20282c',edge:'#0b0f11',dk:'#161c1f'},
    tan:{hi:'#f8edd4',mid:'#c6a878',lo:'#6c5636',edge:'#2a2216',dk:'#3e3222'},
    od:{hi:'#e4ecca',mid:'#87975e',lo:'#3a482a',edge:'#182014',dk:'#2a3420'}
  };
  const WOOD={
    walnut:{hi:'#f0c898',mid:'#b2703e',lo:'#5a3218',edge:'#28140a',dk:'#3c2212'},
    beech:{hi:'#f8e0b8',mid:'#d0a46c',lo:'#7a5430',edge:'#382614',dk:'#5a3c22'},
    dark:{hi:'#d4a47c',mid:'#865234',lo:'#3c2214',edge:'#180c08',dk:'#2a1810'}
  };
  const fin=v=>FIN[v]||FIN.park;
  const wood=v=>WOOD[v]||WOOD.walnut;

  window.drawGunSide=function(g,i,w,h,e,lb){
    const W=(window.ZC_WP||[])[i]; if(!W||!W.vis)return;
    if(W.up&&window.ZC_ARMERIA){
      const arma=ZC_ARMERIA.armas.find(q=>q.id===W.up), skin=ZC_ARMERIA.skins[0];
      if(arma){g.save();g.translate(w/2,h/2);ZC_ARMERIA.dibujar(g,0,0,0,Math.min(w/130,h/40)*.92,arma,skin);g.restore();return}
    }
    if(W.svg&&window.zcSvgArma){window.zcSvgArma(g,W.svg,w,h);return}
    const vis=W.vis, fam=vis.fam, wc=wood(vis.wood);
    const furniture=vis.fin==='tan'||vis.fin==='od'||vis.fin==='poly';
    const c=furniture?FIN.park:fin(vis.fin);
    const fc=furniture?fin(vis.fin):c;
    e=e||0;
    const parts=[];

    function rr(x,y,ww,hh,r){
      const q=Math.max(0,Math.min(r,ww/2,hh/2));
      g.beginPath();g.moveTo(x+q,y);g.arcTo(x+ww,y,x+ww,y+hh,q);g.arcTo(x+ww,y+hh,x,y+hh,q);g.arcTo(x,y+hh,x,y,q);g.arcTo(x,y,x+ww,y,q);g.closePath();
    }
    function metal(x,y,ww,hh,r,col){
      col=col||c; rr(x,y,ww,hh,r);
      const q=g.createLinearGradient(0,y,0,y+hh);
      q.addColorStop(0,col.edge);q.addColorStop(.14,col.lo);q.addColorStop(.32,col.hi);q.addColorStop(.5,col.mid);q.addColorStop(.78,col.lo);q.addColorStop(1,col.edge);
      g.fillStyle=q;g.fill();
      g.strokeStyle='rgba(0,0,0,.78)';g.lineWidth=1.15;g.stroke();
      g.fillStyle='rgba(255,255,255,.42)';g.fillRect(x+2,y+hh*.22,Math.max(0,ww-4),Math.max(1.1,hh*.08));
      g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+1.5,y+hh-2.1,Math.max(0,ww-3),1.3);
    }
    function poly(x,y,ww,hh,r,col){
      col=col||FIN.poly; rr(x,y,ww,hh,r);
      const q=g.createLinearGradient(0,y,0,y+hh);
      q.addColorStop(0,col.hi);q.addColorStop(.42,col.mid);q.addColorStop(1,col.lo);
      g.fillStyle=q;g.fill();
      g.strokeStyle='rgba(0,0,0,.72)';g.lineWidth=1.1;g.stroke();
      g.fillStyle='rgba(255,255,255,.16)';g.fillRect(x+2,y+1.4,Math.max(0,ww-4),1.4);
    }
    function shape(pts,col,woody){
      g.beginPath();g.moveTo(pts[0],pts[1]);
      for(let k=2;k<pts.length;k+=2)g.lineTo(pts[k],pts[k+1]);
      g.closePath();
      let y0=pts[1],y1=pts[1],x0=pts[0],x1=pts[0];
      for(let k=0;k<pts.length;k+=2){x0=Math.min(x0,pts[k]);x1=Math.max(x1,pts[k]);y0=Math.min(y0,pts[k+1]);y1=Math.max(y1,pts[k+1])}
      const q=g.createLinearGradient(0,y0,0,y1);
      q.addColorStop(0,col.hi);q.addColorStop(.38,col.mid);q.addColorStop(1,col.lo);
      g.fillStyle=q;g.fill();
      if(woody){
        g.save();g.clip();
        g.strokeStyle=col.dk;g.globalAlpha=.4;g.lineWidth=.9;
        for(let y=y0+3;y<y1-1;y+=4.2){g.beginPath();g.moveTo(x0-2,y);g.bezierCurveTo(x0+28,y-2.2,x0+68,y+2.4,x1+4,y-.5);g.stroke()}
        g.globalAlpha=.22;g.strokeStyle=col.hi;g.beginPath();g.moveTo(x0+2,y0+3);g.lineTo(x1-2,y0+5);g.stroke();
        g.restore();
      }
      g.strokeStyle='rgba(0,0,0,.78)';g.lineWidth=1.15;g.stroke();
    }
    function screw(x,y){
      g.fillStyle='#101618';g.beginPath();g.arc(x,y,2.05,0,7);g.fill();
      g.strokeStyle='rgba(232,238,240,.8)';g.lineWidth=.75;g.beginPath();g.moveTo(x-1.15,y);g.lineTo(x+1.15,y);g.stroke();
    }
    function pin(x,y){
      g.fillStyle='#0b0e10';g.beginPath();g.arc(x,y,2.15,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.arc(x-.55,y-.55,.65,0,7);g.fill();
    }
    function rail(x,y,ww){
      g.fillStyle='#12181a';g.fillRect(x,y,ww,5.4);
      g.fillStyle='rgba(230,236,238,.55)';
      for(let k=0;k<Math.floor(ww/5);k++)g.fillRect(x+1.1+k*5,y,2.1,5.4);
      g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,ww,1);
    }
    function port(x,y,ww,hh){
      g.fillStyle='#07090b';g.fillRect(x,y,ww,hh);
      g.fillStyle='#d6a84e';g.fillRect(x+2,y+hh*.42,ww*.42,1.6);
      g.strokeStyle='rgba(255,255,255,.24)';g.lineWidth=.8;g.strokeRect(x+.4,y+.4,ww-.8,hh-.8);
    }
    function lens(x,y,r){
      g.fillStyle='#071014';g.beginPath();g.arc(x,y,r,0,7);g.fill();
      const q=g.createRadialGradient(x-r*.28,y-r*.3,1,x,y,r*.78);
      q.addColorStop(0,'#f4fcff');q.addColorStop(.32,'#8ec6de');q.addColorStop(.72,'#1c4a60');q.addColorStop(1,'#081820');
      g.fillStyle=q;g.beginPath();g.arc(x,y,r*.74,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(x-r*.26,y-r*.28,r*.16,r*.11,-.5,0,7);g.fill();
    }
    function boreHole(x,y,rx,ry){
      g.fillStyle='#07090a';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();
      g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=.7;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.stroke();
    }
    function muzzle(x,y,kind){
      if(kind==='supp'){
        metal(x,y-11,52,22,6,FIN.park);
        g.fillStyle='rgba(0,0,0,.32)';for(let k=0;k<4;k++)g.fillRect(x+8+k*10,y-7,2.4,14);
        boreHole(x+50,y,2.2,4.6);return 52;
      }
      if(kind==='brake'||kind==='hider'||kind==='comp'){
        const ww=kind==='comp'?24:32;
        metal(x,y-10,ww,20,2,c);
        g.fillStyle='#080b0c';g.fillRect(x+6,y-7,3.4,14);g.fillRect(x+15,y-7,3.4,14);
        if(kind!=='comp')g.fillRect(x+24,y-7,3.2,14);
        boreHole(x+ww-2,y,1.8,3.8);return ww;
      }
      if(kind==='bell'){
        metal(x,y-14,30,28,3,FIN.park);boreHole(x+28,y,2.8,8.5);return 30;
      }
      if(kind==='choke'){
        metal(x,y-8,16,16,2,c);boreHole(x+14,y,2.2,4.6);return 16;
      }
      metal(x,y-7,14,14,1.6,c);boreHole(x+12,y,1.7,3.6);return 14;
    }
    function trigger(x,y){
      g.fillStyle='#1a2226';
      g.beginPath();g.moveTo(x-2,y);g.lineTo(x+30,y);g.lineTo(x+28,y+4);
      g.quadraticCurveTo(x+16,y+22,x+2,y+6);g.closePath();g.fill();
      g.strokeStyle='#c5d0d4';g.lineWidth=2.2;g.beginPath();
      g.moveTo(x,y+1);g.lineTo(x,y+8);g.quadraticCurveTo(x+14,y+20,x+28,y+8);g.lineTo(x+28,y+1);g.stroke();
      g.strokeStyle='#f2f6f7';g.lineWidth=1.7;g.beginPath();g.moveTo(x+13,y+2);g.quadraticCurveTo(x+16,y+10,x+12,y+14);g.stroke();
    }
    function grip(x,y,col){
      shape([x,y,x+28,y,x+22,y+50,x+2,y+52,x-6,y+30],col||FIN.poly,false);
      g.fillStyle='rgba(0,0,0,.28)';
      for(let yy=0;yy<5;yy++)for(let xx=0;xx<3;xx++)g.fillRect(x+5+xx*6,y+12+yy*6,2.2,2.2);
      g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+3,y+2,18,2);
    }
    function frontSight(x,y){
      metal(x,y-9,8,10,1.2,c);
      metal(x+1.5,y-18,5,10,1,c);
      g.fillStyle='#0c1012';g.fillRect(x+2.6,y-16,2.6,3);
    }
    function part(name,dx,dy,ax,ay,draw){
      parts.push({name,ax,ay});
      g.save();g.translate(dx*e,dy*e);draw();g.restore();
    }

    const pistol=fam==='pistol';
    const rev=fam==='revolver';
    const tube=fam==='launcher'&&vis.extra!=='nade'&&vis.extra!=='nadedrum';
    const nade=fam==='launcher'&&!tube;
    const hunt=vis.extra==='double'||vis.extra==='break'||(nade&&vis.stk==='wood');
    const bw=pistol||rev?340:tube?600:nade?540:fam==='sniper'||fam==='dmr'?620:580;
    const bh=230;
    const sc=Math.min((w-(lb?34:16))/bw,(h-(lb?40:14))/bh);
    const ox=(w-bw*sc)/2, oy=(h-bh*sc)/2+(lb?4:0);
    g.save();g.translate(ox,oy);g.scale(sc,sc);g.lineJoin='round';g.lineCap='round';

    if(rev){
      const barrel=(vis.bbl||1)>1.2?108:(vis.bbl||1)<.8?48:74;
      const bx=156, bore=64, wide=vis.extra==='wide'||(vis.bwd||1)>1.15;
      part('Cañón',16,-2,bx+barrel*.5,bore,()=>{
        metal(bx,bore-8,barrel,16,2,c);
        metal(bx+2,bore+6,barrel*.82,8,2,c);
        g.fillStyle=c.hi;g.fillRect(bx+4,bore-6,barrel-10,1.8);
        frontSight(bx+barrel-16,bore-8);
        muzzle(bx+barrel-1,bore,vis.muz||'crown');
      });
      part('Armazón',0,-3,108,66,()=>{
        metal(62,46,96,40,5,c);
        metal(54,40,16,14,2,c);
        port(84,56,18,6);
        screw(74,76);screw(142,76);
        metal(148,bore-9,14,18,2,c);
      });
      part('Tambor',0,8,112,bore,()=>{
        const cy=bore, ch=wide?50:44;
        metal(84,cy-ch/2,56,ch,8,c);
        g.fillStyle='rgba(0,0,0,.38)';
        for(let k=0;k<5;k++)g.fillRect(92,cy-ch/2+7+k*((ch-14)/5),40,2.4);
        g.fillStyle='rgba(255,255,255,.22)';
        for(let k=0;k<5;k++)g.fillRect(92,cy-ch/2+6+k*((ch-14)/5),40,1);
        pin(112,cy);
        metal(76,cy-9,12,18,2,c);
        g.fillStyle='#101416';g.beginPath();g.arc(82,cy,3.2,0,7);g.fill();
      });
      part('Martillo',-8,-12,58,34,()=>{
        shape([52,50,70,50,64,26,48,32],c,false);
        g.fillStyle=c.hi;g.fillRect(52,28,10,2.2);
        g.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<4;k++)g.fillRect(54,32+k*3,8,1.2);
      });
      part('Empuñadura',-8,16,68,128,()=>{
        shape([60,78,100,80,94,148,56,146,48,112],wc,true);
        screw(74,112);screw(76,132);
      });
      part('Guardamonte',6,14,116,108,()=>trigger(100,84));
      if(vis.opt==='scout')part('Mira',0,-24,136,26,()=>{
        rail(112,40,56);
        metal(118,28,10,14,1.2,FIN.park);metal(150,28,10,14,1.2,FIN.park);
        metal(116,16,46,18,6,FIN.poly);lens(152,25,6);
      });
    }else if(pistol){
      const bbl=vis.bbl||1;
      const slide=vis.slide==='pocket'?112:vis.slide==='short'?132:vis.slide==='target'||vis.slide==='race'?216:vis.slide==='long'?200:vis.slide==='comp'?196:Math.round(156+(bbl-1)*52);
      const barrelOut=Math.round(8+bbl*16);
      const gripCol=vis.wood?wc:(vis.fin==='poly'||vis.fin==='tan'||vis.fin==='od'?fin(vis.fin):FIN.poly);
      const high=vis.slide==='high'?6:0;
      const slideTop=26-high;
      part('Corredera',0,-14,42+slide*.45,40,()=>{
        metal(36,slideTop,slide,34+high,3.5,c);
        port(80,36-high*.3,36,10);
        g.fillStyle='rgba(0,0,0,.48)';
        for(let k=0;k<7;k++)g.fillRect(36+slide-30+k*3.6,30-high,1.7,24+high);
        for(let k=0;k<4;k++)g.fillRect(44+k*3.5,32-high,1.5,18);
        metal(42,16-high,12,12,1.2,c);metal(36+slide-18,16-high,9,12,1.2,c);
        g.fillStyle='#0c1012';g.fillRect(46,18-high,5,4.2);g.fillRect(36+slide-14,18-high,3.6,4.2);
      });
      part('Cañón',18,-1,40+slide,46,()=>{metal(32+slide,40,barrelOut,11,2,c);boreHole(30+slide+barrelOut,45.5,1.6,3.2)});
      if(vis.muz==='supp')part('Supresor',32,0,42+slide+barrelOut,46,()=>muzzle(30+slide+barrelOut,46,'supp'));
      if(vis.muz==='comp'||vis.muz==='brake')part('Compensador',28,-2,40+slide+barrelOut,44,()=>muzzle(30+slide+barrelOut,45,vis.muz));
      part('Armazón',0,4,96,68,()=>{
        poly(38,56,slide-22,22,3,vis.fin==='poly'||vis.fin==='tan'||vis.fin==='od'?fin(vis.fin):FIN.poly);
        metal(36+slide-28,58,18,12,2,c);
        screw(54,68);
      });
      part('Empuñadura',-6,16,68,124,()=>{
        shape([40,70,90,70,80,154,32,150],gripCol,!!vis.wood);
        if(!vis.wood){g.fillStyle='rgba(255,255,255,.14)';for(let y=86;y<142;y+=7)for(let x=48;x<74;x+=7)g.fillRect(x,y,2.3,2.3)}
        else{screw(60,112);screw(58,132)}
        metal(32,148,50,12,2,c);
        g.fillStyle=c.hi;g.fillRect(38,151,36,2);
      });
      part('Guardamonte',8,14,108,100,()=>trigger(92,76));
      if(vis.extra==='hammer')part('Martillo',-8,-8,40,38,()=>shape([32,44,50,44,44,20,28,26],c,false));
      if(vis.opt==='dot')part('Punto rojo',0,-26,112,14,()=>{
        rail(88,slideTop-5,46);
        poly(92,slideTop-24,40,20,3,FIN.poly);
        g.fillStyle='#0c1216';g.beginPath();g.ellipse(112,slideTop-14,6.5,7.2,0,0,7);g.fill();
        g.fillStyle='#ff5a45';g.beginPath();g.arc(112,slideTop-14,2.2,0,7);g.fill();
      });
    }else if(tube){
      const heavy=vis.extra==='recoilless'||(vis.bwd||1)>1.7;
      const len=(vis.bbl||1)>1.15?430:(vis.bbl||1)<1?318:372;
      const x0=48, th=heavy?62:vis.extra==='recoilless'?56:48, y0=78-th*.5;
      const tubeC=fin(vis.fin==='od'||vis.fin==='park'||vis.fin==='tan'?vis.fin:'od');
      part('Culata',-8,2,x0-8,y0+th*.5,()=>{
        shape([x0-34,y0+8,x0+6,y0-2,x0+6,y0+th+2,x0-34,y0+th-8],FIN.park,false);
        metal(x0-30,y0+10,16,th-20,3,FIN.poly);
        g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x0-26,y0+16,8,th-32);
        boreHole(x0-32,y0+th*.5,4.2,th*.28);
        g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=1.2;g.beginPath();g.ellipse(x0-32,y0+th*.5,4.2,th*.28,0,0,7);g.stroke();
      });
      part('Tubo',0,-3,x0+len*.48,y0+th*.5,()=>{
        metal(x0,y0,len,th,th*.42,tubeC);
        g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x0+18,y0+th*.16,len-48,2.6);
        g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x0+16,y0+th-5,len-40,2.2);
        const bands=heavy?[.18,.38,.58,.78]:[.22,.48,.74];
        for(const b of bands){
          const bx=x0+len*b;
          metal(bx,y0-3,9,th+6,2,FIN.park);
          screw(bx+4.5,y0+th*.28);screw(bx+4.5,y0+th*.72);
        }
        g.fillStyle='#2a2418';g.fillRect(x0+len*.34,y0+6,len*.22,th-12);
        g.strokeStyle='rgba(210,190,140,.35)';g.lineWidth=1;
        for(let k=0;k<6;k++){g.beginPath();g.moveTo(x0+len*.34+4,y0+10+k*((th-20)/5));g.lineTo(x0+len*.56-4,y0+10+k*((th-20)/5));g.stroke()}
        g.fillStyle='#c4a15a';g.fillRect(x0+len*.62,y0+th*.42,18,3);
        g.fillStyle='#d8d2c4';g.font='700 9px sans-serif';g.fillText(vis.extra==='recoilless'?'SR':'AT',x0+len*.64,y0+th*.38);
        pin(x0+22,y0+th*.5);pin(x0+len-28,y0+th*.5);
      });
      part('Empuñadura',-2,16,x0+len*.42,y0+th+36,()=>{
        metal(x0+len*.28,y0+th-8,24,14,2,FIN.park);
        metal(x0+len*.52,y0+th-8,24,14,2,FIN.park);
        grip(x0+len*.26,y0+th-14,FIN.poly);
        grip(x0+len*.5,y0+th-14,FIN.poly);
        trigger(x0+len*.38,y0+th-2);
        g.strokeStyle='#1a2226';g.lineWidth=2.2;g.beginPath();g.moveTo(x0+8,y0+th+2);g.quadraticCurveTo(x0+len*.2,y0+th+16,x0+len*.34,y0+th+2);g.stroke();
      });
      part('Mira',0,-22,x0+len*.46,y0-16,()=>{
        metal(x0+len*.34,y0-8,42,12,2,FIN.park);
        if(vis.opt==='scout'||heavy){
          metal(x0+len*.3,y0-34,78,22,8,FIN.poly);
          lens(x0+len*.3+70,y0-23,8);lens(x0+len*.3+8,y0-23,5.5);
          metal(x0+len*.42,y0-42,10,12,1.4,FIN.park);
        }else{
          metal(x0+len*.36,y0-28,48,18,3,FIN.park);
          g.fillStyle='#0c1216';g.fillRect(x0+len*.38,y0-24,28,8);
          g.fillStyle='rgba(170,220,230,.7)';g.fillRect(x0+len*.4,y0-22,10,4);
          screw(x0+len*.4,y0-14);
        }
      });
      if(vis.extra==='rocket')part('Ojiva',36,0,x0+len+42,y0+th*.5,()=>{
        metal(x0+len-6,y0+4,16,th-8,3,FIN.park);
        g.beginPath();
        g.moveTo(x0+len+6,y0+6);
        g.quadraticCurveTo(x0+len+36,y0+2,x0+len+78,y0+th*.5);
        g.quadraticCurveTo(x0+len+36,y0+th-2,x0+len+6,y0+th-6);
        g.closePath();
        const q=g.createLinearGradient(0,y0,0,y0+th);
        q.addColorStop(0,'#f0c2ae');q.addColorStop(.4,'#b84432');q.addColorStop(1,'#4a1610');
        g.fillStyle=q;g.fill();g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=1.2;g.stroke();
        g.fillStyle='#e6d29a';g.fillRect(x0+len+10,y0+th*.4,12,th*.2);
        shape([x0+len+18,y0+8,x0+len+34,y0-10,x0+len+40,y0+8],FIN.park,false);
        shape([x0+len+18,y0+th-8,x0+len+34,y0+th+10,x0+len+40,y0+th-8],FIN.park,false);
        g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(x0+len+12,y0+12);g.quadraticCurveTo(x0+len+36,y0+14,x0+len+54,y0+th*.42);g.lineTo(x0+len+12,y0+18);g.fill();
      });
      else part('Boca',28,0,x0+len+18,y0+th*.5,()=>{
        metal(x0+len-8,y0-4,28,th+8,4,FIN.park);
        boreHole(x0+len+16,y0+th*.5,3.4,th*.32);
        g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x0+len-2,y0+2,18,2);
      });
    }else{
      const stock=vis.stk==='none'?18:vis.stk==='wire'||vis.stk==='fold'?66:vis.stk==='bull'?38:vis.stk==='wood'?118:102;
      const rec=stock;
      const recW=fam==='smg'?98:fam==='lmg'?124:fam==='shotgun'||nade?104:114;
      const hgW=fam==='smg'?64:fam==='lmg'?90:fam==='shotgun'||nade?78:80;
      let bl=fam==='sniper'?176:fam==='dmr'?156:fam==='shotgun'?154:fam==='smg'?82:fam==='lmg'?136:fam==='battle'?132:nade?78:122;
      bl*=vis.bbl||1;
      const bore=70;
      const barX=rec+recW+hgW-12;
      const woodenStock=vis.stk==='wood';
      const bull=vis.stk==='bull';
      const magWell=vis.mag&&vis.mag!=='none'&&vis.mag!=='tube'&&vis.mag!=='cyl';
      const magX=bull?rec+8:rec+64;
      const gripX=bull?rec+44:rec+28;

      if(vis.stk==='none')part('Culata',-12,4,14,78,()=>{
        metal(2,56,20,26,2,c);
        metal(0,54,12,48,2,FIN.park);
      });
      if(vis.stk!=='none')part('Culata',-26,6,stock*.42,104,()=>{
        if(vis.stk==='wire'){
          metal(8,50,12,62,2,FIN.park);
          g.fillStyle='#141a1c';g.fillRect(11,64,6,36);
          g.strokeStyle='#8e9aa0';g.lineWidth=4.2;g.beginPath();g.moveTo(18,58);g.lineTo(stock-4,58);g.lineTo(stock-4,108);g.lineTo(18,108);g.stroke();
          g.strokeStyle='#e7eef0';g.lineWidth=1.3;g.beginPath();g.moveTo(20,57);g.lineTo(stock-8,57);g.stroke();
          metal(stock-10,52,16,62,2,FIN.park);
          g.fillStyle='#1a1410';g.fillRect(stock-6,66,6,34);
        }else if(vis.stk==='fold'){
          poly(12,56,stock-18,18,3,fc);
          poly(12,98,stock-18,16,3,fc);
          metal(stock-12,52,16,64,2,FIN.park);
          pin(stock-4,68);pin(stock-4,100);
        }else if(woodenStock){
          if(hunt){
            shape([6,60,stock-8,48,stock+10,58,stock+6,78,stock-16,92,stock+2,128,stock-22,136,18,112,8,96],wc,true);
          }else{
            shape([8,60,stock-2,50,stock+10,62,stock+4,80,stock-8,90,stock+8,118,stock-16,128,18,112,8,96],wc,true);
          }
          metal(2,54,14,64,2,FIN.park);
          g.fillStyle='#160e0a';g.fillRect(4,68,7,38);
          if(fam==='sniper'||fam==='dmr'){g.fillStyle='rgba(10,6,4,.42)';g.beginPath();g.ellipse(stock*.48,84,14,8,0,0,7);g.fill()}
          screw(32,104);
        }else{
          shape([8,56,stock+2,52,stock+10,64,stock+2,114,stock-16,124,8,106],fc,false);
          metal(2,52,14,64,2,FIN.park);
          g.fillStyle='#120e0c';g.fillRect(4,66,7,38);
          poly(stock*.38,78,26,18,3,FIN.poly);
        }
      });

      part('Cajón',0,-5,rec+recW*.48,76,()=>{
        metal(rec,50,recW,34,3,c);
        poly(rec+2,78,recW-6,26,2,furniture?fc:FIN.poly);
        port(rec+42,60,34,9);
        if(!hunt)rail(rec+12,44,Math.min(88,recW-20));
        pin(rec+16,92);pin(rec+recW-18,92);
        screw(rec+32,94);
        metal(rec+recW-22,44,16,10,1.4,c);
        if(hunt||nade){
          metal(rec+recW-8,58,16,22,2,c);
          pin(rec+recW,70);
        }
      });

      if(magWell)part('Cargador',10,22,magX+16,140,()=>{
        if(vis.mag==='internal'){
          metal(magX-4,100,36,12,2,c);
          g.fillStyle='#e0c27a';g.fillRect(magX+4,103,6,6);g.fillStyle='#c4a15a';g.fillRect(magX+14,103,6,6);
        }else if(vis.mag==='drum'){
          metal(magX-8,98,52,52,24,FIN.park);
          g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.3;g.beginPath();g.arc(magX+18,124,14,0,7);g.stroke();
          pin(magX+18,124);
        }else if(vis.mag==='curve'){
          shape([magX,92,magX+28,92,magX+48,160,magX+12,168],FIN.park,false);
          g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<5;k++)g.fillRect(magX+10+k*1.4,112+k*9,16,1.8);
          g.fillStyle=FIN.park.hi;g.fillRect(magX+16,160,24,3);
        }else if(vis.mag==='belt'||vis.mag==='boxammo'){
          poly(magX-6,96,46,50,3,vis.mag==='belt'?FIN.od:FIN.park);
          for(let k=0;k<4;k++){g.fillStyle='#e2c27a';g.fillRect(magX+2+k*10,112,6.5,22);g.fillStyle='#8a6230';g.fillRect(magX+2+k*10,112,6.5,3.4)}
          if(vis.mag==='belt'){g.fillStyle='#d4b06a';for(let k=0;k<5;k++)g.fillRect(magX+42+k*7,120,4.4,9)}
        }else{
          const mh=vis.mag==='long'?102:62;
          metal(magX,92,28,mh,2,FIN.park);
          g.fillStyle='rgba(0,0,0,.28)';for(let k=0;k<(vis.mag==='long'?7:4);k++)g.fillRect(magX+6,114+k*8,15,1.7);
          g.fillStyle=FIN.park.hi;g.fillRect(magX+2,92+mh-5,24,3.2);
        }
        if(vis.mag!=='internal'){
          metal(magX-6,100,8,16,1.5,c);
          metal(magX+28,100,8,16,1.5,c);
        }
      });

      if(!hunt)part('Empuñadura',-2,16,gripX+20,128,()=>{
        grip(gripX,96,woodenStock?wc:FIN.poly);
        trigger(gripX+32,100);
      });
      else part('Guardamonte',-2,16,rec+52,124,()=>{
        trigger(rec+36,100);
      });

      part('Guardamanos',12,5,rec+recW+hgW*.4,82,()=>{
        const hx=rec+recW-6;
        if(vis.hg==='wood'||woodenStock&&(vis.extra==='pump'||vis.hg==='pump'||hunt||nade)){
          shape([hx,60,hx+hgW+4,58,hx+hgW+6,92,hx,94],wc,true);
          g.fillStyle='rgba(0,0,0,.22)';for(let k=0;k<4;k++)g.fillRect(hx+12+k*14,70,5,14);
        }else if(vis.extra==='pump'||vis.hg==='pump'){
          poly(hx,62,hgW+2,32,4,FIN.poly);
          g.fillStyle='rgba(0,0,0,.34)';for(let k=0;k<6;k++)g.fillRect(hx+8+k*10,70,3.2,18);
        }else if(vis.hg==='heat'||vis.hg==='vent'){
          metal(hx,58,hgW+2,30,3,vis.hg==='heat'?FIN.park:fin(vis.fin));
          g.fillStyle='#0b0e10';for(let k=0;k<4;k++){g.beginPath();g.ellipse(hx+16+k*15,73,4.4,3.2,0,0,7);g.fill()}
        }else{
          poly(hx,58,hgW+2,30,3,vis.hg==='poly'||vis.hg==='short'?(furniture?fc:FIN.poly):fc);
          if(vis.hg==='rib'||vis.hg==='rail'){g.fillStyle='rgba(0,0,0,.3)';for(let k=0;k<5;k++)g.fillRect(hx+8+k*12,66,3.2,16)}
          if(vis.hg==='rail')rail(hx+4,52,hgW-4);
        }
        screw(hx+14,86);
      });

      if(vis.mag==='tube')part('Depósito',8,10,rec+recW+hgW*.55,92,()=>{
        metal(rec+recW-4,72,hgW+bl*.48,12,4,c);
        g.fillStyle='rgba(255,255,255,.28)';g.fillRect(rec+recW+8,75,hgW+bl*.3,1.7);
        metal(rec+recW+hgW+bl*.48-8,70,12,16,2,c);
      });

      if(vis.extra==='ubgl')part('Lanzagranadas',8,18,rec+156,116,()=>{
        metal(rec+recW+4,92,60,20,3,FIN.park);
        boreHole(rec+recW+62,102,2.6,6.5);
        grip(rec+recW+18,108,FIN.poly);
      });

      if(vis.extra==='double')part('Cañones',26,0,barX+bl*.45,bore,()=>{
        metal(barX,bore-13,bl,11,2,c);
        metal(barX,bore+3,bl,11,2,c);
        g.fillStyle=c.hi;g.fillRect(barX+6,bore-11,bl-14,1.5);
        g.fillStyle='#1a2224';g.fillRect(barX,bore-2,bl-8,4);
        boreHole(barX+bl-1,bore-7.5,1.8,3.4);
        boreHole(barX+bl-1,bore+8.5,1.8,3.4);
        g.fillStyle='#e07040';g.beginPath();g.arc(barX+bl-10,bore-16,3,0,7);g.fill();
      });
      else if(vis.extra==='break')part('Cañón',26,0,barX+bl*.45,bore,()=>{
        metal(barX,bore-8,bl,16,2,c);
        g.fillStyle=c.hi;g.fillRect(barX+6,bore-6,bl-14,1.6);
        muzzle(barX+bl-1,bore,vis.muz||'crown');
        g.fillStyle='#e07040';g.beginPath();g.arc(barX+bl-12,bore-12,3,0,7);g.fill();
      });
      else if(nade)part('Cañón',26,0,barX+bl*.4,bore,()=>{
        metal(barX,bore-13,bl,26,3,c);
        g.fillStyle=c.hi;g.fillRect(barX+6,bore-10,Math.max(8,bl-16),2);
        metal(barX+bl-4,bore-15,18,30,3,c);
        boreHole(barX+bl+12,bore,3.2,9);
        metal(rec+recW+8,48,10,16,1.2,c);
      });
      else part('Cañón',26,0,barX+bl*.42,bore,()=>{
        const bh=fam==='shotgun'?15:fam==='lmg'||fam==='battle'?13:fam==='sniper'?11:12;
        metal(barX,bore-bh/2,bl,bh,2,c);
        g.fillStyle=c.hi;g.fillRect(barX+4,bore-bh/2+2,Math.max(4,bl-12),1.6);
        if(fam!=='shotgun')frontSight(barX+10,bore-bh/2);
        else{g.fillStyle='#e07040';g.beginPath();g.arc(barX+bl-14,bore-bh/2-4,3.1,0,7);g.fill()}
      });

      if(!nade&&vis.extra!=='double'&&vis.extra!=='break')part(vis.muz==='supp'?'Supresor':'Boca',36,0,barX+bl+16,bore,()=>muzzle(barX+bl-1,bore,vis.muz||'crown'));

      if(vis.opt&&vis.opt!=='iron'&&vis.opt!=='bead')part('Mira',0,-26,rec+84,32,()=>{
        const sl=vis.opt==='long'?118:vis.opt==='scout'?70:vis.opt==='holo'?50:40;
        rail(rec+18,42,sl+20);
        metal(rec+28,34,12,18,1.2,FIN.park);metal(rec+22+sl,34,12,18,1.2,FIN.park);
        if(vis.opt==='dot'||vis.opt==='holo'){
          poly(rec+24,18,sl,28,4,FIN.poly);
          g.fillStyle='#0c1216';g.beginPath();g.ellipse(rec+24+sl*.55,32,8.5,9.5,0,0,7);g.fill();
          g.fillStyle=vis.opt==='holo'?'#7dcea0':'#ff5a45';g.beginPath();g.arc(rec+24+sl*.55,32,2.4,0,7);g.fill();
          screw(rec+32,24);
        }else{
          metal(rec+22,22,sl,24,8,FIN.poly);
          metal(rec+12,24,18,20,6,FIN.poly);
          metal(rec+18+sl,20,22,28,7,FIN.poly);
          lens(rec+30+sl,34,8.5);lens(rec+22,34,5.5);
          if(vis.opt==='long'){metal(rec+56,12,11,14,1.4,c);metal(rec+78,12,11,14,1.4,c)}
        }
      });
      else if(!hunt&&vis.extra!=='double')part('Miras',0,-16,rec+72,40,()=>{
        metal(rec+18,40,9,12,1,c);
        g.fillStyle='#0c1012';g.fillRect(rec+20.5,42,4,3);
      });

      if(vis.extra==='bipod')part('Bípode',2,20,barX+10,148,()=>{
        metal(barX-4,bore+8,20,10,2,FIN.park);
        g.strokeStyle='#12181a';g.lineWidth=4.2;g.lineCap='round';
        g.beginPath();g.moveTo(barX+2,bore+14);g.lineTo(barX-18,168);g.moveTo(barX+14,bore+14);g.lineTo(barX+34,168);g.stroke();
        g.strokeStyle='#d5dee2';g.lineWidth=1.5;
        g.beginPath();g.moveTo(barX+2,bore+14);g.lineTo(barX-18,168);g.moveTo(barX+14,bore+14);g.lineTo(barX+34,168);g.stroke();
        g.fillStyle='#101618';g.fillRect(barX-28,166,16,6);g.fillRect(barX+26,166,16,6);
        g.fillStyle='rgba(255,255,255,.2)';g.fillRect(barX-26,167,10,1.4);g.fillRect(barX+28,167,10,1.4);
      });
      if(vis.extra==='bolt'||fam==='sniper')part('Cerrojo',0,-2,rec+recW-6,78,()=>{
        metal(rec+recW-36,64,28,8,2,c);
        g.strokeStyle=c.lo;g.lineWidth=4;g.beginPath();g.moveTo(rec+recW-16,70);g.lineTo(rec+recW+2,92);g.stroke();
        g.strokeStyle=c.hi;g.lineWidth=1.4;g.beginPath();g.moveTo(rec+recW-16,68);g.lineTo(rec+recW+1,90);g.stroke();
        metal(rec+recW-4,88,14,14,6,c);
      });
    }

    g.restore();
    if(!lb)return;
    g.font='600 12px "Barlow Condensed",sans-serif';g.textAlign='center';
    parts.forEach((o,k)=>{
      const ax=ox+o.ax*sc, ay=oy+o.ay*sc, up=k%2===0, ly=up?15:h-11;
      g.strokeStyle='rgba(255,122,69,.55)';g.lineWidth=1;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax,ly+(up?4:-8));g.stroke();
      g.fillStyle='#ff7a45';g.beginPath();g.arc(ax,ay,2.1,0,7);g.fill();
      g.fillStyle='#f4efe6';g.fillText(o.name,ax,ly);
    });
  };
})();
