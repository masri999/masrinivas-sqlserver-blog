(function () {
  'use strict';

  // 1. Copy button on every code block
  document.querySelectorAll('div.highlight').forEach(function (box) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      var code = box.querySelector('code');
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.innerText).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      });
    });
    box.appendChild(btn);
  });

  // 2. AJAX submit for Web3Forms (contact + feedback)
  document.querySelectorAll('form[data-ajax]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      var btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      status.style.color = '';
      status.textContent = 'Sending...';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (!data.success) throw new Error(data.message || 'failed');
          form.reset();
          status.textContent = form.getAttribute('data-success') || 'Thanks - sent.';
        })
        .catch(function () {
          status.style.color = '#c0392b';
          status.textContent = 'Sorry, that did not send. Please try again in a moment.';
        })
        .then(function () { btn.disabled = false; });
    });
  });

  // 3. Search (reads /index.json built by Hugo)
  var root = document.getElementById('search');
  if (root) {
    var input = root.querySelector('input');
    var out = root.querySelector('.results');
    var status = root.querySelector('.status');
    var index = null;

    var load = function () {
      if (index) return Promise.resolve(index);
      return fetch(root.getAttribute('data-index'))
        .then(function (r) { return r.json(); })
        .then(function (d) { index = d; return d; });
    };

    var run = function () {
      var q = input.value.trim().toLowerCase();
      out.textContent = '';
      if (q.length < 2) { status.textContent = ''; return; }
      var terms = q.split(/\s+/);
      load().then(function (items) {
        var hits = [];
        items.forEach(function (p) {
          var title = p.title.toLowerCase();
          var hay = (title + ' ' + (p.tags || []).join(' ') + ' ' + p.summary + ' ' + p.content).toLowerCase();
          var score = 0;
          for (var i = 0; i < terms.length; i++) {
            if (hay.indexOf(terms[i]) === -1) return;
            score += title.indexOf(terms[i]) !== -1 ? 5 : 1;
          }
          hits.push({ p: p, score: score });
        });
        hits.sort(function (a, b) { return b.score - a.score; });
        status.textContent = hits.length + ' result' + (hits.length === 1 ? '' : 's');
        hits.slice(0, 20).forEach(function (h) {
          var card = document.createElement('article');
          card.className = 'card';
          var h2 = document.createElement('h2');
          var a = document.createElement('a');
          a.href = h.p.url;
          a.textContent = h.p.title;
          h2.appendChild(a);
          var p = document.createElement('p');
          p.textContent = h.p.summary.slice(0, 200);
          card.appendChild(h2);
          card.appendChild(p);
          out.appendChild(card);
        });
      }).catch(function () { status.textContent = 'Search is unavailable right now.'; });
    };

    input.addEventListener('input', run);
    var pre = new URLSearchParams(location.search).get('q');
    if (pre) { input.value = pre; run(); }
  }
})();
