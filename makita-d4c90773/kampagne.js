// Fælles adfærd for kampagnesiderne: galleri, spor-faner, forhandlersøgning, nyhedsbrev, sortering
(function(){
  // Galleri
  var stage = document.querySelector('.stage');
  if (stage){
    var main = stage.querySelector('img'), vid = stage.querySelector('video');
    document.querySelectorAll('.thumbs button').forEach(function(b){
      b.addEventListener('click', function(){
        document.querySelectorAll('.thumbs button').forEach(function(x){x.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true');
        if (b.dataset.video && vid){
          main.style.display='none'; vid.style.display='block'; vid.play();
        } else {
          if (vid){ vid.pause(); vid.style.display='none'; }
          main.style.display='block'; main.src=b.dataset.src; main.alt=b.dataset.alt||'';
          main.style.objectFit = b.dataset.fit || 'contain';
        }
      });
    });
  }

  // Spor-faner
  document.querySelectorAll('.tabs').forEach(function(tabs){
    tabs.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        tabs.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-selected','false')});
        b.setAttribute('aria-selected','true');
        document.querySelectorAll('.track').forEach(function(t){t.classList.toggle('on', t.id===b.dataset.track)});
      });
    });
  });

  // Knapgrupper (chips og segmenter)
  document.querySelectorAll('[data-group]').forEach(function(g){
    g.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click', function(){
        g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed','false')});
        b.setAttribute('aria-pressed','true');
        g.dispatchEvent(new CustomEvent('pick',{detail:b.dataset.v}));
      });
    });
  });

  // Forhandlersøgning: sender videre til Makitas egen søgning
  var ff = document.getElementById('finderForm');
  if (ff){
    ff.addEventListener('submit', function(e){
      e.preventDefault();
      var pn = ff.querySelector('input').value.trim(), msg = document.getElementById('finderMsg');
      if (!/^\d{4}$/.test(pn)){ msg.textContent='Skriv et postnummer med fire cifre.'; return; }
      msg.textContent='Åbner Makitas forhandlersøgning for '+pn+' i en ny fane …';
      window.open('https://www.makita.dk/find-forhandler.html','_blank','noopener');
    });
  }

  // Nyhedsbrev (demo: intet sendes)
  var nf = document.getElementById('newsForm');
  if (nf){
    nf.addEventListener('submit', function(e){
      e.preventDefault();
      var em = nf.querySelector('input[type=email]');
      if (!em.checkValidity()){ em.reportValidity(); return; }
      if (!nf.querySelector('input[type=checkbox]').checked){ nf.querySelector('input[type=checkbox]').focus(); return; }
      nf.closest('.nform').classList.add('done');
    });
  }

  // Sortering af sammenligningstabel
  var sb = document.getElementById('sortbar');
  if (sb){
    sb.addEventListener('pick', function(e){
      var key = e.detail, dir = sb.querySelector('[data-v="'+key+'"]').dataset.dir;
      var tb = document.querySelector('#cmpTable tbody');
      var rows = Array.prototype.slice.call(tb.querySelectorAll('tr'));
      rows.sort(function(a,b){
        var x=parseFloat(a.dataset[key]), y=parseFloat(b.dataset[key]);
        if (isNaN(x)) return 1; if (isNaN(y)) return -1;
        return dir==='asc' ? x-y : y-x;
      });
      rows.forEach(function(r){tb.appendChild(r)});
    });
  }
})();
