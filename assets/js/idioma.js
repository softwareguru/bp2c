/* Idioma del visitante.

   El paquete en inglés trae el selector ES/EN, pero no decide nada por su
   cuenta: quien llega con el navegador en inglés aterriza igual en la
   portada en español. Esto hace dos cosas:

   1. En la portada, y solo ahí, manda a /en/ a quien tiene el navegador
      configurado en inglés. Con cualquier otro idioma —español incluido— se
      queda en la portada en español, que es la versión completa del sitio.
   2. Recuerda la elección cuando alguien usa el selector ES/EN o la liga de
      idioma del pie, y a partir de entonces esa gana sobre el navegador.

   Los rastreadores quedan fuera: Google prefiere llegar a cada versión por
   su hreflang y no por una redirección.

   La preferencia vive en localStorage. Si el navegador no lo permite
   (ventana privada, cookies bloqueadas), todo sigue funcionando: el
   visitante cambia de idioma con el selector, nada más que no se recuerda. */
(function () {
  var LLAVE = 'bp2c-idioma';

  function leer() {
    try { return window.localStorage.getItem(LLAVE); } catch (e) { return null; }
  }
  function guardar(valor) {
    try { window.localStorage.setItem(LLAVE, valor); } catch (e) { /* sin memoria, sin drama */ }
  }

  /* Guarda la elección en cuanto alguien usa una liga de idioma. Va en
     captura y sobre el documento para que funcione con el selector de la
     cabecera, el panel del menú de móvil y el pie, sin repetir el detector
     en cada uno. */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-idioma]') : null;
    if (a) { guardar(a.getAttribute('data-idioma')); }
  }, true);

  var ruta = window.location.pathname;
  if (ruta !== '/' && ruta !== '/index.html') { return; }

  var esRastreador = /bot|crawl|spider|slurp|bingpreview|headlesschrome/i.test(navigator.userAgent || '');
  if (esRastreador || navigator.webdriver) { return; }

  var elegido = leer();
  if (elegido) {
    if (elegido === 'en') { window.location.replace('/en/' + window.location.search + window.location.hash); }
    return;
  }

  var idiomas = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ''];
  var principal = String(idiomas[0] || '').toLowerCase();

  if (principal.indexOf('en') === 0) {
    window.location.replace('/en/' + window.location.search + window.location.hash);
  }
})();
