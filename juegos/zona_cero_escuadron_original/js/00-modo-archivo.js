/* Modo archivo (doble clic en index.html): carga imágenes como datos para que el navegador permita leer sus píxeles. */
if(location.protocol=='file:'){
  document.write('<script src="img/imagenes-bundle.js"><\/script>');
  (function(){const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
    Object.defineProperty(HTMLImageElement.prototype,'src',{get(){return d.get.call(this)},set(v){d.set.call(this,(window.ZCI&&window.ZCI[v])||v)},configurable:true,enumerable:true})})();
}
