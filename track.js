/* Medición: eventos para Google Tag Manager (dataLayer).
   whatsapp_click: clic a cualquier link de WhatsApp. Los links abren en pestaña
   nueva (target="_blank"), así que la página sigue viva y no hace falta demorar nada. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var loc = (a.closest('section[id]') || {}).id ||
      (a.closest('footer') ? 'footer' : (a.closest('header') ? 'header' : 'flotante'));
    (window.dataLayer = window.dataLayer || []).push({
      event: 'whatsapp_click', link_url: a.href, link_location: loc
    });
  }, true);
})();
