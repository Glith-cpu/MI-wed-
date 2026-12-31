/* Marcadores de los joysticks para el editor de controles (solo visibles al editar). */
(function(){
  const mk=(id,t)=>{const d=document.createElement('div');d.id=id;d.className='stkp';d.style.setProperty('--bs','1');d.innerHTML='<span>'+t+'</span>';document.body.appendChild(d);return d};
  const m=mk('stkM','Mover'),a=mk('stkA','Apuntar');
  function pos(){const W=innerWidth,H=innerHeight,r=58,bx=Math.max(85,W*.11),by=H-Math.max(85,H*.25);
    m.style.left=(bx-r)+'px';m.style.top=(by-r)+'px';a.style.left=(W-bx-r)+'px';a.style.top=(by-r)+'px'}
  pos();addEventListener('resize',pos);
  new MutationObserver(pos).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
