/* Accesorios de cada uniforme del capitán (se dibujan sobre el soldado). */
window.zcAcc=function(x,y,a,s,id){
  if(!id||id=='cap')return;
  const g=cx,rr=(X,Y,w,h,r)=>{g.beginPath();g.moveTo(X+r,Y);g.arcTo(X+w,Y,X+w,Y+h,r);g.arcTo(X+w,Y+h,X,Y+h,r);g.arcTo(X,Y+h,X,Y,r);g.arcTo(X,Y,X+w,Y,r);g.closePath()};
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineJoin='round';g.lineCap='round';
  if(id=='cen'){                                   /* Centinela: hombreras y placa de acero */
    for(const k of[-1,1]){const gr=g.createLinearGradient(0,k*8,0,k*14);gr.addColorStop(0,'#b9cadb');gr.addColorStop(1,'#4d6176');g.fillStyle=gr;rr(-6,k>0?8.6:-14.6,10,6,2.6);g.fill();g.strokeStyle='#1c2832';g.lineWidth=1;g.stroke();
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(-4.4,k*11.6);g.lineTo(2.4,k*11.6);g.stroke()}
    g.fillStyle='rgba(140,165,188,.55)';rr(-3.6,-6.4,8.2,12.8,2.6);g.fill();g.strokeStyle='#1c2832';g.lineWidth=.9;g.stroke();
    g.strokeStyle='#d6ebfb';g.lineWidth=1.7;g.beginPath();g.arc(0,0,5.9,-.95,.95);g.stroke();
  }else if(id=='caz'){                             /* Cazador: traje ghillie con hojas */
    const L=[[-3,-3,2.6],[2,-4.2,2.2],[-4.4,2,2.4],[3.4,2.6,2.2],[0,0,2],[-1,5,2],[1.6,-1,1.8],[-5,-9,2.8],[-1,-11.6,2.6],[2,-9.6,2.2],[-5.4,9.4,2.8],[-1.2,11.8,2.6],[2.2,9.8,2.2],[-8.6,-4,2.4],[-9,4,2.4],[-8,0,2.2]],C=['#394a20','#5b7330','#7d9442','#2e3b19'];
    L.forEach((q,i)=>{g.save();g.translate(q[0],q[1]);g.rotate(i*1.7);g.fillStyle=C[i%4];g.beginPath();g.ellipse(0,0,q[2]*1.35,q[2]*.6,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.5;g.stroke();g.restore()});
    g.strokeStyle='#e8d9a4';g.lineWidth=1.3;g.beginPath();g.moveTo(5.2,-1.6);g.lineTo(6.6,-2.6);g.moveTo(5.2,1.6);g.lineTo(6.6,2.6);g.stroke();
  }else if(id=='gra'){                             /* Granadero: bandolera con granadas y cinta roja */
    g.strokeStyle='#3f3022';g.lineWidth=3.4;g.beginPath();g.moveTo(-5.6,-11);g.lineTo(5.6,9.6);g.stroke();
    g.strokeStyle='#6e5a3c';g.lineWidth=1.2;g.beginPath();g.moveTo(-5.6,-11);g.lineTo(5.6,9.6);g.stroke();
    for(let i=0;i<4;i++){const t=.14+i*.24,px=-5.6+11.2*t,py=-11+20.6*t;g.fillStyle='#4d5a30';g.beginPath();g.ellipse(px,py,2.4,3.1,.5,0,7);g.fill();g.strokeStyle='#1d230f';g.lineWidth=.8;g.stroke();g.fillStyle='#d6453a';g.fillRect(px-1,py-3.8,2,1.6)}
    g.strokeStyle='#d6453a';g.lineWidth=2.2;g.beginPath();g.arc(0,0,5.6,2.2,4.1);g.stroke();
  }else if(id=='med'){                             /* Médico: cruz roja en casco y hombros */
    g.fillStyle='#fff';g.beginPath();g.arc(0,0,4.7,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.7;g.stroke();
    g.fillStyle='#d1262b';g.fillRect(-.9,-3.5,1.8,7);g.fillRect(-3.5,-.9,7,1.8);
    for(const k of[-1,1]){g.fillStyle='#fff';rr(-4,k*11.6-2.6,5.2,5.2,1);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.6;g.stroke();g.fillStyle='#d1262b';g.fillRect(-2.7,k*11.6-.5,2.6,1);g.fillRect(-1.9,k*11.6-1.3,1,2.6)}
  }else if(id=='com'){                             /* Comandante: boina, estrella y charreteras doradas */
    for(const k of[-1,1]){g.fillStyle='#d4af37';rr(-5,k*11.2-2.9,8,5.8,1.3);g.fill();g.strokeStyle='#5c4510';g.lineWidth=.8;g.stroke();g.strokeStyle='rgba(92,69,16,.7)';g.beginPath();g.moveTo(-2,k*11.2-2.5);g.lineTo(-2,k*11.2+2.5);g.moveTo(.6,k*11.2-2.5);g.lineTo(.6,k*11.2+2.5);g.stroke()}
    g.fillStyle='#d4af37';for(let i=0;i<3;i++){g.beginPath();g.arc(3.4,-5+i*3.6,1.2,0,7);g.fill()}
    g.save();g.translate(-.8,-.4);g.rotate(.35);g.fillStyle='#17171d';g.beginPath();g.ellipse(0,0,8.4,7.4,0,0,7);g.fill();g.strokeStyle='#d4af37';g.lineWidth=1;g.stroke();
    g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-2.2,-2,3.6,1.6,-.5,0,7);g.fill();
    g.fillStyle='#d4af37';g.beginPath();for(let i=0;i<10;i++){const r=i%2?1.2:2.8,an=-1.57+i*.628;g.lineTo(3.2+Math.cos(an)*r,-2.2+Math.sin(an)*r)}g.closePath();g.fill();g.restore();
  }
  g.restore();
};
