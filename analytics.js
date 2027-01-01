// Fælles Umami-statistik for thomasframarketing.dk
(function () {
  'use strict';
  if (!['thomasframarketing.dk', 'www.thomasframarketing.dk'].includes(location.hostname)) return;
  if (document.querySelector('script[data-website-id]')) return;

  // Åbn ?ignorer-mig én gang i hver browser for at fravælge statistik.
  const ignore = new URLSearchParams(location.search).has('ignorer-mig');
  try {
    if (ignore) localStorage.setItem('ignorer', '1');
    if (localStorage.getItem('ignorer') || localStorage.getItem('umami.disabled')) return;
  } catch (_) {}
  if (ignore) return;

  const tracker = document.createElement('script');
  tracker.defer = true;
  tracker.src = 'https://cloud.umami.is/script.js';
  tracker.referrerPolicy = 'no-referrer';
  tracker.setAttribute('data-website-id', '1885815a-ca20-4dbd-afce-a3f06541b524');
  tracker.setAttribute('data-exclude-search', 'true');
  tracker.setAttribute('data-exclude-hash', 'true');
  tracker.setAttribute('data-do-not-track', 'true');
  tracker.setAttribute('data-before-send', 'tfmCleanStats');
  window.tfmCleanStats = function (type, payload) {
    if (payload.referrer) payload.referrer = payload.referrer.split(/[?#]/)[0];
    return payload;
  };
  document.head.appendChild(tracker);

  // Brug faste hændelsesnavne. Send aldrig formularværdier eller linktekster.
  document.addEventListener('taxa:confirmed', function () {
    if (location.pathname.startsWith('/taxa/') && window.umami) window.umami.track('Taxa - Bekræftet booking');
  });
  document.addEventListener('click', function (e) {
    const el = e.target.closest && e.target.closest('a,button,summary');
    if (!el || !window.umami || el.hasAttribute('data-umami-event')) return;
    let name;
    if (location.pathname.startsWith('/taxa/')) {
      if (el.matches('summary')) name = el.parentElement.open ? 'Taxa - Luk ydelser' : 'Taxa - Vis ydelser';
      else if (el.matches('a.night')) name = 'Taxa - Åbn ekstrasiden';
      else if (el.matches('nav button')) name = el.textContent.trim() === 'Massage' ? 'Taxa - Massage' : 'Taxa - Kørsel';
      else if (el.matches('#menu button')) {
        const service = el.closest('article').querySelector('h3').textContent.trim();
        name = ['Den korte tur','Hjem fra byen','Kontornakken','Full body massage','Den store pakke'].includes(service)
          ? 'Taxa - Bestil ' + service : 'Taxa - Bestil';
      } else if (el.matches('.choice')) name = 'Taxa - Åbn booking';
      else if (el.matches('#bookCancel')) name = 'Taxa - Annuller booking';
      else if (el.matches('#bookClose')) name = 'Taxa - Luk kvittering';
    }
    if (!name && el.matches('a[href]')) {
      if (el.protocol === 'mailto:') name = 'E-mail';
      else if (el.protocol === 'tel:') name = 'Telefon';
      else if (el.hasAttribute('download') || /\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(el.pathname)) name = 'Filklik';
      else if (/^https?:$/.test(el.protocol) && el.hostname !== location.hostname) name = 'Eksternt link';
    }
    if (name) window.umami.track(name);
  }, true);
})();