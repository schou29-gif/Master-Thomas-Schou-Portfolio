/* Forløbsbjælke: binder Makita-siderne sammen i samme rækkefølge som præsentationen */
(function () {
  var steps = [
    { p: '/makita-d4c90773/oversigt/', t: 'Start', l: 'Start' },
    { p: '/makita-d4c90773/analyse/', t: 'Analyse', l: 'Analysen' },
    { p: '/makita-d4c90773/rundsav/', t: 'Produktside', l: 'Rundsaven: produktsiden', g: 'Case 1 · Rundsav' },
    { p: '/makita-d4c90773/rundsav/nyhedsbrev/', t: 'Nyhedsbrev', l: 'Rundsaven: nyhedsbrevet', g: 'Case 1 · Rundsav' },
    { p: '/makita-d4c90773/rundsav/some/', t: 'FB og IG', l: 'Rundsaven på Facebook og Instagram', g: 'Case 1 · Rundsav' },
    { p: '/makita-d4c90773/rundsav/ipad/', t: 'iPad', l: 'Rundsaven: sælgerens iPad', g: 'Case 1 · Rundsav' },
    { p: '/makita-d4c90773/loevblaeser/', t: 'Produktside', l: 'Rygblæseren: produktsiden', g: 'Case 2 · Rygblæser' },
    { p: '/makita-d4c90773/loevblaeser/nyhedsbrev/', t: 'Nyhedsbrev', l: 'Rygblæseren: nyhedsbrevet', g: 'Case 2 · Rygblæser' },
    { p: '/makita-d4c90773/loevblaeser/some/', t: 'FB og IG', l: 'Rygblæseren på Facebook og Instagram', g: 'Case 2 · Rygblæser' },
    { p: '/makita-d4c90773/loevblaeser/ipad/', t: 'iPad', l: 'Rygblæseren: sælgerens iPad', g: 'Case 2 · Rygblæser' },
    { p: '/makita-d4c90773/dashboard/', t: 'Måling', l: 'Målingen: KPI-dashboard' },
    { p: '/makita-d4c90773/kampagnehjul/', t: 'Kampagnehjul', l: 'Kampagnehjulet' }
  ];
  var path = location.pathname.replace(/index\.html$/, '');
  if (path.slice(-1) !== '/') path += '/';
  var cur = -1;
  steps.forEach(function (s, i) { if (path === s.p) cur = i; });
  if (cur < 0) return;

  var css = document.createElement('style');
  css.textContent =
    '.flowbar{background:#fff;border-bottom:1px solid #E2E4E6;font-family:"Roboto Condensed","Helvetica Neue",Arial,sans-serif}' +
    '.flowbar .fw{max-width:1200px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none}' +
    '.flowbar .fw::-webkit-scrollbar{display:none}' +
    '.flowbar .lab{font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#1F839F;margin-right:6px;white-space:nowrap}' +
    '.flowbar a{display:flex;align-items:center;gap:6px;white-space:nowrap;text-decoration:none;color:#595959;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.03em;padding:11px 8px;border-bottom:3px solid transparent}' +
    '.flowbar a i{font-style:normal;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-size:11px;background:#E2E4E6;color:#2A2D30}' +
    '.flowbar a.done i{background:#82BECD}' +
    '.flowbar a.on{color:#2A2D30;border-bottom-color:#EC1B24}' +
    '.flowbar a.on i{background:#EC1B24;color:#fff}' +
    '.flowbar a:hover{color:#1F839F}' +
    '.flowbar .g{font-size:11px;color:#1F839F;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-left:10px;padding-left:10px;border-left:2px solid #E2E4E6;white-space:nowrap}' +
    '.flownext{background:#F6F6F6;border-top:1px solid #E2E4E6;font-family:"Roboto Condensed","Helvetica Neue",Arial,sans-serif}' +
    '.flownext .fw{max-width:1200px;margin:0 auto;padding:22px 24px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}' +
    '.flownext a{text-decoration:none;color:#2A2D30;display:flex;flex-direction:column;gap:2px;padding:12px 18px;border:1px solid #E2E4E6;background:#fff;min-width:240px}' +
    '.flownext a small{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#1F839F;font-weight:700}' +
    '.flownext a b{font-size:19px;text-transform:uppercase}' +
    '.flownext a.nx{margin-left:auto;text-align:right;background:#1F839F;border-color:#1F839F;color:#fff}' +
    '.flownext a.nx small{color:#d6eaf0}' +
    '.flownext a:hover{border-color:#1F839F}' +
    '@media (max-width:640px){.flownext a{min-width:0;flex:1}}';
  document.head.appendChild(css);

  var bar = document.createElement('nav');
  bar.className = 'flowbar';
  bar.setAttribute('aria-label', 'Forløb gennem casene');
  var h = '<div class="fw"><span class="lab">Forløb</span>', lastG = '';
  steps.forEach(function (s, i) {
    if (s.g && s.g !== lastG) { h += '<span class="g">' + s.g + '</span>'; }
    lastG = s.g || '';
    h += '<a href="' + s.p + '" class="' + (i === cur ? 'on' : i < cur ? 'done' : '') + '"' + (i === cur ? ' aria-current="page"' : '') + '><i>' + (i === 0 ? '⌂' : i) + '</i>' + s.t + '</a>';
  });
  bar.innerHTML = h + '</div>';

  var nx = document.createElement('nav');
  nx.className = 'flownext';
  nx.setAttribute('aria-label', 'Forrige og næste side');
  var n = '<div class="fw">';
  if (cur > 0) n += '<a href="' + steps[cur - 1].p + '"><small>← Forrige</small><b>' + steps[cur - 1].l + '</b></a>';
  if (cur < steps.length - 1) n += '<a class="nx" href="' + steps[cur + 1].p + '"><small>Næste →</small><b>' + steps[cur + 1].l + '</b></a>';
  else n += '<a class="nx" href="/makita-d4c90773/oversigt/"><small>Tilbage til</small><b>Start</b></a>';
  nx.innerHTML = n + '</div>';

  function place() {
    var mb = document.querySelector('.mitbud') || document.querySelector('body > .bar');
    if (mb && mb.parentNode) mb.parentNode.insertBefore(bar, mb.nextSibling); else document.body.insertBefore(bar, document.body.firstChild);
    var ft = document.querySelector('footer');
    if (ft && ft.parentNode) ft.parentNode.insertBefore(nx, ft); else document.body.appendChild(nx);
    var on = bar.querySelector('a.on');
    if (on) bar.firstChild.scrollLeft = on.offsetLeft - 40;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place); else place();
})();
