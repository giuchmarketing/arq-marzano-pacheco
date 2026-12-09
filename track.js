/* Medición: eventos para Google Tag Manager (dataLayer).
   whatsapp_click: clic a cualquier link de WhatsApp. Si el link navega en la
   misma pestaña, se espera a que GTM termine (máx. 300 ms) antes de abrir WhatsApp. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var loc = (a.closest('section[id]') || {}).id ||
      (a.closest('footer') ? 'footer' : (a.closest('header') ? 'header' : 'flotante'));
    var plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey &&
      (!a.target || a.target === '_self');
    var url = a.href, done = false;
    function go() { if (done) return; done = true; if (plain) location.href = url; }
    (window.dataLayer = window.dataLayer || []).push({
      event: 'whatsapp_click', link_url: url, link_location: loc,
      eventCallback: go, eventTimeout: 300
    });
    if (plain) { e.preventDefault(); setTimeout(go, 300); }
  }, true);
})();
