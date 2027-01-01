/* ===== Servidor LAN de Zona Cero (sin dependencias, solo Node.js) =====
   - Sirve el juego por HTTP y una sala por WebSocket (/ws).
   - Máximo 10 jugadores. El jugador con el número más bajo es el administrador.
   - El administrador puede iniciar la partida con los jugadores que haya.
   - Reparte los datos sin interpretarlos (los paquetes rápidos empiezan por "S" o "I"), con Nagle desactivado,
     y descarta paquetes viejos si la conexión de un jugador se atrasa, para que no se acumule retraso. */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),os=require('os');
const PORT=+(process.env.PORT||process.argv[2]||8080),MAX=10;
const ROOT=path.resolve(process.env.JUEGO||path.join(__dirname,'..','juego'));
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.mp3':'audio/mpeg','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon','.svg':'image/svg+xml'};

/* ---------- HTTP estático ---------- */
const server=http.createServer((req,res)=>{
  let u=decodeURIComponent((req.url||'/').split('?')[0]);
  if(u=='/info'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({jugadores:[...players.values()].map(p=>({idx:p.idx,nombre:p.name})),iniciada:started,max:MAX}))}
  if(u.endsWith('/'))u+='index.html';
  const f=path.normalize(path.join(ROOT,u));
  if(!f.startsWith(ROOT)){res.writeHead(403);return res.end('403')}
  fs.stat(f,(e,st)=>{
    if(e||!st.isFile()){res.writeHead(404);return res.end('404')}
    const ext=path.extname(f).toLowerCase(),big=ext=='.mp3'||ext=='.webp'||ext=='.woff2';
    res.writeHead(200,{'Content-Type':MIME[ext]||'application/octet-stream','Content-Length':st.size,'Cache-Control':big?'public, max-age=3600':'no-cache'});
    fs.createReadStream(f).pipe(res);
  });
});

/* ---------- WebSocket mínimo (RFC 6455) ---------- */
function frame(str){
  const p=Buffer.from(str,'utf8'),n=p.length;let h;
  if(n<126){h=Buffer.from([0x81,n])}else if(n<65536){h=Buffer.alloc(4);h[0]=0x81;h[1]=126;h.writeUInt16BE(n,2)}else{h=Buffer.alloc(10);h[0]=0x81;h[1]=127;h.writeBigUInt64BE(BigInt(n),2)}
  return Buffer.concat([h,p]);
}
server.on('upgrade',(req,socket)=>{
  if((req.url||'').split('?')[0]!='/ws'||!req.headers['sec-websocket-key']){socket.destroy();return}
  const acc=crypto.createHash('sha1').update(req.headers['sec-websocket-key']+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+acc+'\r\n\r\n');
  socket.setNoDelay(true);socket.setKeepAlive(true,15000);
  const c={sock:socket,id:null};let buf=Buffer.alloc(0),frag=[];
  socket.on('data',d=>{
    buf=buf.length?Buffer.concat([buf,d]):d;
    while(buf.length>=2){
      const b0=buf[0],b1=buf[1],op=b0&15,fin=b0&128,msk=b1&128;let len=b1&127,off=2;
      if(len==126){if(buf.length<4)return;len=buf.readUInt16BE(2);off=4}else if(len==127){if(buf.length<10)return;len=Number(buf.readBigUInt64BE(2));off=10}
      if(len>1e6){socket.destroy();return}
      const need=off+(msk?4:0)+len;if(buf.length<need)return;
      let pl=buf.subarray(off+(msk?4:0),need);
      if(msk){const m=buf.subarray(off,off+4);pl=Buffer.from(pl);for(let i=0;i<pl.length;i++)pl[i]^=m[i&3]}
      buf=buf.subarray(need);
      if(op==8){socket.end();return}
      if(op==9){socket.write(Buffer.from([0x8a,0]));continue}
      if(op==1||op==0){frag.push(pl);if(fin){const s=Buffer.concat(frag).toString('utf8');frag=[];onMsg(c,s)}}
    }
  });
  socket.on('close',()=>onClose(c));socket.on('error',()=>{});
});
const send=(c,s)=>{if(c&&!c.sock.destroyed)c.sock.write(frame(s))};
/* paquetes rápidos: si el jugador va atrasado (cola grande) se descartan para no acumular retraso */
const sendFast=(c,s)=>{if(c&&!c.sock.destroyed&&c.sock.writableLength<48000)c.sock.write(frame(s))};

/* ---------- sala ---------- */
const players=new Map();let started=false,hostId=null,nextId=1;
const admin=()=>{let a=null;for(const p of players.values())if(!a||p.idx<a.idx)a=p;return a};
function lobby(){
  const a=admin(),list=[...players.values()].sort((x,y)=>x.idx-y.idx).map(p=>({id:p.id,idx:p.idx,name:p.name}));
  const m=JSON.stringify({t:'lobby',players:list,admin:a?a.id:null,max:MAX,started});
  for(const p of players.values())send(p,m);
}
function resetRoom(msg){
  started=false;hostId=null;
  if(msg)for(const p of players.values())send(p,JSON.stringify({t:'end',msg}));
  lobby();
}
function onMsg(c,s){
  const k=s.charCodeAt(0);
  if(k==83){                                /* "S<id>|..." paquete del anfitrión → un jugador */
    if(c.id!==hostId)return;const i=s.indexOf('|'),to=players.get(+s.slice(1,i));if(to)sendFast(to,'S'+s.slice(i));return}
  if(k==73){                                /* "I|..." entrada de un jugador → anfitrión */
    if(!started||c.id===hostId)return;const h=players.get(hostId);if(h)sendFast(h,'I'+c.id+s.slice(1));return}
  if(k==79){                                /* "O|..." orden fiable de un jugador → anfitrión */
    if(!started||c.id===hostId)return;const h=players.get(hostId);if(h)send(h,'O'+c.id+s.slice(1));return}
  let m;try{m=JSON.parse(s)}catch(e){return}
  if(m.t=='ping')return send(c,JSON.stringify({t:'pong',c:m.c}));
  if(m.t=='join'){
    if(c.id)return;
    if(started){
      if(players.size>=MAX)return send(c,JSON.stringify({t:'deny',msg:'La sala está llena (10/10).'}));
      let idx=1;const used=new Set([...players.values()].map(p=>p.idx));while(used.has(idx))idx++;
      c.id=nextId++;c.idx=idx;c.name=String(m.name||'Jugador').replace(/[<>&"]/g,'').slice(0,14)||('Jugador '+idx);
      players.set(c.id,c);send(c,JSON.stringify({t:'hello',id:c.id,idx}));
      const list=[...players.values()].sort((x,y)=>x.idx-y.idx).map(p=>({id:p.id,idx:p.idx,name:p.name}));
      send(c,JSON.stringify({t:'start',host:hostId,you:c.id,players:list,seed:7,rejoin:1}));
      const h=players.get(hostId);if(h)send(h,JSON.stringify({t:'rejoin',id:c.id,idx:c.idx,name:c.name}));
      lobby();log('vuelve #'+idx+' '+c.name);return}
    if(players.size>=MAX)return send(c,JSON.stringify({t:'deny',msg:'La sala está llena (10/10).'}));
    let idx=1;const used=new Set([...players.values()].map(p=>p.idx));while(used.has(idx))idx++;
    c.id=nextId++;c.idx=idx;c.name=String(m.name||'Jugador').replace(/[<>&"]/g,'').slice(0,14)||('Jugador '+idx);
    players.set(c.id,c);send(c,JSON.stringify({t:'hello',id:c.id,idx}));lobby();log('entra #'+idx+' '+c.name+' ('+players.size+'/'+MAX+')');return}
  if(!c.id)return;
  if(m.t=='start'){
    const a=admin();if(!a||a.id!==c.id||started)return;
    started=true;hostId=c.id;
    const list=[...players.values()].sort((x,y)=>x.idx-y.idx).map(p=>({id:p.id,idx:p.idx,name:p.name}));
    for(const p of players.values())send(p,JSON.stringify({t:'start',host:hostId,you:p.id,players:list,seed:7}));
    log('PARTIDA iniciada con '+players.size+' jugadores');return}
  if(m.t=='end'&&c.id===hostId){log('partida terminada');resetRoom(m.msg||'La partida terminó.');return}
}
function onClose(c){
  if(!c.id||!players.has(c.id))return;
  players.delete(c.id);log('sale #'+c.idx+' '+c.name+' ('+players.size+'/'+MAX+')');
  if(started){
    if(c.id===hostId)resetRoom('El administrador se desconectó. Fin de la partida.');
    else{const h=players.get(hostId);if(h)send(h,JSON.stringify({t:'left',id:c.id}));lobby()}
    if(!players.size)resetRoom();
  }else lobby();
}
const log=m=>console.log(new Date().toLocaleTimeString()+'  '+m);
server.listen(PORT,'0.0.0.0',()=>{
  console.log('\n  ZONA CERO · servidor LAN listo\n');
  const ips=[];for(const l of Object.values(os.networkInterfaces()))for(const i of l)if(i.family=='IPv4'&&!i.internal)ips.push(i.address);
  console.log('  Pide a cada jugador (en el mismo Wi-Fi) que abra en su navegador:');
  (ips.length?ips:['localhost']).forEach(ip=>console.log('     http://'+ip+':'+PORT));
  console.log('\n  Máximo '+MAX+' jugadores. El jugador 1 es el administrador.\n  Cierra esta ventana o pulsa Ctrl+C para apagar el servidor.\n');
});
