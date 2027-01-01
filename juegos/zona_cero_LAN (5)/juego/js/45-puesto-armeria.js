/* ===== Armería =====  Cargar después de 27-capitan.js.
   Dibujo en tu partida:  zcArma(x, y, angulo, escala)   (usa cx; la boca apunta al ángulo)
   Abrir el menú:         armOpen()                      Probar sin Poki: ?dev=1 */
(function(){
  const KEY='zc_arm',DEV=/[?&]dev=1/.test(location.search);
  // piezas: material + forma. s=silueta simétrica "x:medioancho"  r=bloque x,y,ancho,alto  t=riel x,dientes  o=perno x,y,radio  p=polígono
  // materiales: m=acero d=pavonado f=furniture (skin) a=herraje b=hoja
  const W=[
   ['luger','Pistola de oficial','1ª Guerra','Rápido',{sv:1.1},'f s -7:2 -3:2.6 1:2.2|d s 0:2.8 7:2.8 9:1.7|m s 9:1.2 18:1|d o 2 0 2.2|d r 16 -0.5 1.5 1|d r -1 -3.6 2 7.2|a r 4 -2.6 3 1'],
   ['revolver','Revólver reglamentario','1ª Guerra','Contundente',{dm:1.08},'f s -8:2.4 -3:2|d s -3:2.2 2:2.2|m s 2:4.2 3:4.4 10:4.4 11:3|m s 11:1.6 23:1.5|d r 3 -2.2 7 0.7|d r 3 1.5 7 0.7|d r 11 -0.4 12 0.8|d r -4 -0.8 4 1.6'],
   ['cerrojo','Fusil de cerrojo','1ª Guerra','Tirador',{dm:1.2,sv:.95},'f s -24:3.6 -20:3.8 -10:2 -6:2.4 4:3 22:2.4 30:2|a s -24:3.6 -22.5:3.7|d s -6:2 9:2|m s -4:1.3 8:1.3|m r 2 1 2 5|a o 3 6.5 1.6|m s 30:1 44:0.9|d r 16 -3 2 6|d r 29 -2.6 1.6 5.2|d r 40 -0.4 3 0.8|d r 9 -2.2 2 4.4'],
   ['trinchera','Escopeta de trinchera','1ª Guerra','Asalto',{dm:1.15},'f s -23:3.8 -19:4 -9:2 -5:2.5|a s -23:3.8 -21.5:3.9|d s -5:3 9:3|a r 1 1 6 1.6|m s 9:1.8 34:1.7|d r 11 -0.4 21 0.8|f s 13:3.2 15:3.8 23:3.8 25:3.2|d r 15.5 -3.8 0.8 7.6|d r 18.5 -3.8 0.8 7.6|d r 21.5 -3.8 0.8 7.6|d s 25:2.8 32:2.8|a o 33 0 0.9'],
   ['tambor','Subfusil de tambor','2ª Guerra','Ráfaga',{dm:1.08,sv:1.04},'f s -21:3.6 -17:3.8 -9:2|d s 4:7 6:7.6 9:7.6 11:7|d s -9:2.8 13:2.8|f s 13:2.4 15:3.2 20:3 22:2.2|m s 22:1.4 30:1.3|d s 30:2 34:2|m r -2 -4.2 3 1.6|d t -6 7|a o 7 -6 0.8|a o 7 6 0.8'],
   ['semi','Fusil semiautomático','2ª Guerra','Equilibrado',{dm:1.1},'f s -24:3.8 -20:4 -10:2.2 -5:3 9:3.2 25:2.6 28:2.2|a s -24:3.8 -22.5:3.9|d s -5:2 9:2|d r -1 -0.8 9 1.6|m r 3 1.6 3 2.2|d r -6 -2.6 3 5.2|a r 18 -3 2 6|a r 26 -2.6 2 5.2|m s 28:1.1 40:1|d r 37 -2 1.6 4'],
   ['apoyo','Ametralladora de apoyo','2ª Guerra','Pesado',{dm:1.2,sv:.88,ar:.92},'f s -22:4.2 -18:4.4 -10:2.4|d r -1 3 10 8|a r 1 3 1.4 4|a r 4 3 1.4 4|a r 7 3 1.4 4|d s -10:3.8 14:3.8|d s 14:3 32:2.8|d o 17 0 1|d o 21 0 1|d o 25 0 1|d o 29 0 1|m s 32:1.3 44:1.2|d s 44:2 48:2.6|d p 30,-3 16,-6 15,-4.6 28,-2|d p 30,3 16,6 15,4.6 28,2|d t -7 6'],
   ['selva','Fusil de selva','Jungla','Emboscada',{sv:1.1,dm:1.05},'f s -22:3.2 -20:3.4 -12:2.4|d s -12:1.3 -7:1.3|d s -7:2.8 8:2.8|m r 0 1.5 6 1.2|d r -5 -1 3 2|f s 8:3 10:3.4 21:3 22:2.4|d r 11 -2 1 4|d r 14 -2 1 4|d r 17 -2 1 4|m s 22:1 34:1|d r 26 -2.6 2 5.2|d s 34:1.6 38:1.6|d r 2 -4.6 4 1.8'],
   ['machete','Machete','Jungla','Sigilo',{sv:1.18},'f s -10:2.4 -7:1.8 -1:2 1:2.4|d r 1 -3.6 1.6 7.2|b p 2.6,-2 22,-3.2 30,-1.5 33,1.5 27,3 2.6,2|m p 3,0 27,0.3 26,1 3,0.8|a o -7 0 0.7|a o -2 0 0.7'],
   ['carabina','Carabina táctica','Moderna','Preciso',{dm:1.12},'f s -20:3.4 -18:3.6 -11:2.8|d s -11:1.4 -5:1.4|d s -5:2.9 10:2.9|d t -4 14|m r 0 2.4 5 1.4|f s 10:3.2 25:3|d t 11 12|d r 12 -3 10 0.7|d r 12 2.3 10 0.7|m s 25:1.1 35:1.1|d r 28 -2 2.4 4|d s 35:1.8 41:1.8|d r -7 -3.6 2 2'],
   ['pistola','Pistola de servicio','Moderna','Rápido',{sv:1.12},'d s -5:2.4 -3:3 15:3 16:2.6|f s -7:2.2 -4:2.6|d t -3 3|d r 4 -0.3 7 2.8|m r 5 0.2 5 1.8|d r 13 -0.6 1.6 1.2|m s 16:1 17.5:1'],
   ['franco','Fusil antimaterial','Moderna','Francotirador',{dm:1.35,sv:.85},'f s -28:4.4 -24:4.8 -16:2.8 -10:3.6|a s -28:4.4 -26:4.5|d s -10:4 14:4|d s 14:2.6 24:2.4|m s 24:1.6 48:1.4|d p 48,-1.6 50,-4 57,-3.5 57,3.5 50,4 48,1.6|a r 51 -3.6 1.4 2|a r 54 -3.6 1.4 2|a r 51 1.6 1.4 2|a r 54 1.6 1.4 2|d p 20,-2.5 36,-8 38,-6.5 24,-1.5|d p 20,2.5 36,8 38,6.5 24,1.5|d s -6:2.2 -2:3 2:1.8 11:1.8 14:3.2 18:3.4|a o 3 0 1.4|a o 9 2.6 1.2'],
   ['lanza','Lanzacohetes','Moderna','Demoledor',{dm:1.3,sv:.86},'d p -32,-6 -26,-3.6 -26,3.6 -32,6|m s -26:3.8 18:3.8|d r -20 -4.2 3 8.4|d r 13 -4.2 3 8.4|f r -8 -2 10 4|d r -5 -6.4 9 2.6|a o 4 -5 1.3|d r -4 3.4 2 3|d r 7 3.4 2 3|a s 18:2.4 23:2.4|m s 23:3 28:5.6 33:5.4 42:1.4 44:0.5|d r 27 -5.6 1 11.2']
  ].map(([id,n,era,tag,fx,pz])=>({id,n,era,tag,fx,pz:pz.split('|')}));
  // skins: [id, nombre, carcasa, manchas, metal, herraje]
  const SK=[['fab','Fábrica','#5a3a22','','#565b61','#77736a'],['sel','Selva','#4a5236','#272d1d','#3f4440','#6d6e55'],
   ['des','Desierto','#9a855c','#6e5a3b','#6f6656','#8f8266'],['nie','Ártico','#c3c7c8','#7f8b94','#666e76','#9aa3a8'],
   ['urb','Urbano','#53565a','#2a2c2f','#34373b','#6b6e73'],['oro','Latón','#2e2118','','#9c7c34','#c2a462']];

  const SK0=SK[0];

  /* ---- dibujo ---- */
  function trazo(g,t,v){g.beginPath();
    if(t=='s'){const q=v.map(s=>s.split(':').map(Number));q.forEach(([x,w],i)=>i?g.lineTo(x,-w):g.moveTo(x,-w));q.reverse().forEach(([x,w])=>g.lineTo(x,w));g.closePath()}
    else if(t=='p'){v.forEach((s,i)=>{const[x,y]=s.split(',').map(Number);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath()}
    else if(t=='o')g.arc(+v[0],+v[1],+v[2],0,7);
    else g.roundRect(+v[0],+v[1],+v[2],+v[3],.4);
  }
  function pieza(g,txt,k){
    const[m,t,...v]=txt.split(' ');
    if(t=='t'){for(let i=0;i<+v[1];i++)pieza(g,'d r '+(+v[0]+i*1.5)+' -1.5 0.8 3',k);return}
    const col=m=='f'?k[2]:m=='m'?k[4]:m=='a'?k[5]:m=='b'?'#a9adb0':'#232528';
    trazo(g,t,v);g.fillStyle=col;
    g.save();g.translate(0,2);trazo(g,t,v);g.fillStyle='#0008';g.fill();g.restore();
    trazo(g,t,v);g.fillStyle=col;g.fill();
    g.save();g.clip();
    if(m=='f'&&k[3]){g.fillStyle=k[3];for(let i=0;i<22;i++){g.beginPath();g.ellipse(-30+i*3.1,(i*37%11)-5,2.4,1.1,i*.7,0,7);g.fill()}}
    else if(m=='f'){g.strokeStyle='#1c0e0666';g.lineWidth=.25;for(let i=-4;i<=4;i+=1.3){g.beginPath();g.moveTo(-32,i);g.bezierCurveTo(-12,i+1.2,6,i-1.2,40,i+.4);g.stroke()}}
    for(let i=0;i<60;i++){g.fillStyle=i%2?'#ffffff12':'#00000022';g.fillRect(-32+(i*53%90),-8+(i*29%16),.5,.5)}   /* desgaste */
    const b=t=='r'?[+v[1],+v[1]+ +v[3]]:t=='o'?[v[1]-v[2],+v[1]+ +v[2]]:t=='s'?[-Math.max(...v.map(s=>+s.split(':')[1])),Math.max(...v.map(s=>+s.split(':')[1]))]:[-7,7];
    const q=g.createLinearGradient(0,b[0],0,b[1]);q.addColorStop(0,'#0009');q.addColorStop(.38,'#ffffff2e');q.addColorStop(.55,'#0000');q.addColorStop(1,'#000a');
    g.fillStyle=q;g.fillRect(-40,-14,110,28);
    g.translate(0,.45);trazo(g,t,v);g.strokeStyle='#ffffff2a';g.lineWidth=.35;g.stroke();g.restore();
    trazo(g,t,v);g.strokeStyle='#0b0a09';g.lineWidth=.35;g.stroke();
  }
  // punta del cañón de un arma, en sus propias unidades
  const punta=w=>Math.max(...w.pz.map(t=>{const[,f,...v]=t.split(' ');return f=='s'?Math.max(...v.map(s=>+s.split(':')[0])):f=='p'?Math.max(...v.map(s=>+s.split(',')[0])):f=='r'?+v[0]+ +v[2]:0}));
  // o = {retroceso: 0 a 1, fogonazo: true/false}
  function dibujar(g,x,y,a,s,w,k,o={}){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
    g.translate(-(o.retroceso||0)*4,0);w.pz.forEach(p=>pieza(g,p,k));
    if(o.fogonazo&&w.id!='machete'){const m=w.id=='lanza'?-32:punta(w),d=w.id=='lanza'?-1:1;g.globalCompositeOperation='lighter';
      for(const[col,f]of[['#c2500088',1],['#ffb347cc',.65],['#fff2c4',.3]]){g.fillStyle=col;g.beginPath();g.moveTo(m,0);
        [[3,-4],[8,-2.5],[15,0],[8,2.5],[3,4]].forEach(([px,py])=>g.lineTo(m+px*f*d*(.8+Math.random()*.4),py*f));g.fill()}}
    g.restore()}
  window.zcArma=(x,y,a,s=1,g,o)=>dibujar(g||cx,x,y,a,s,W[0],SK0,o);
  window.zcBoca=(x,y,a,s=1)=>{const d=punta(W[0])*s;return{x:x+Math.cos(a)*d,y:y+Math.sin(a)*d}};
  window.ZC_ARMERIA={armas:W,skins:SK,dibujar,punta};
})();
