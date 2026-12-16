
  // Copier le code
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.parentElement.querySelector('code').textContent;
      navigator.clipboard.writeText(code).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Copié ✓';
        setTimeout(function () { btn.textContent = old; }, 1500);
      });
    });
  });

  // Onglets
  document.querySelectorAll('[data-tabs]').forEach(function (tabs) {
    tabs.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.remove('active'); });
        tabs.querySelectorAll('.panel').forEach(function (p) { p.classList.remove('active'); });
        btn.classList.add('active');
        tabs.querySelector('[data-panel="' + btn.dataset.tab + '"]').classList.add('active');
      });
    });
  });

  // Éditeurs interactifs des exercices
  document.querySelectorAll('.playground').forEach(function (pg) {
    var ta = pg.querySelector('.pg-code');
    var frame = pg.querySelector('.pg-preview');
    var fb = pg.querySelector('.pg-fb');
    var initial = ta.value;
    function run() {
      frame.classList.add('show');
      frame.srcdoc = ta.value;
    }
    pg.querySelector('.pg-run').addEventListener('click', run);
    pg.querySelector('.pg-reset').addEventListener('click', function () {
      ta.value = initial;
      fb.textContent = '';
      fb.className = 'pg-fb';
      run();
    });
    pg.querySelector('.pg-check').addEventListener('click', function () {
      var checks = [];
      try { checks = JSON.parse(pg.dataset.checks || '[]'); } catch (e) {}
      var missing = 0;
      checks.forEach(function (re) {
        try {
          if (!(new RegExp(re, 'i')).test(ta.value)) missing++;
        } catch (e) {}
      });
      if (!checks.length || missing === 0) {
        fb.textContent = '✅ Bravo ! Ton code contient tout ce qu\u2019il faut — exécute-le pour voir le résultat.';
        fb.className = 'pg-fb ok';
      } else {
        fb.textContent = '⚠️ Pas encore : ' + missing + ' élément' + (missing > 1 ? 's' : '') + ' attendu' + (missing > 1 ? 's' : '') + ' manquant' + (missing > 1 ? 's' : '') + '. Relis l\u2019énoncé, les indices ou la solution.';
        fb.className = 'pg-fb ko';
      }
    });
  });

  // Quiz : vérification instantanée
  document.querySelectorAll('.quiz').forEach(function (q) {
    var answer = q.dataset.answer;
    q.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (q.classList.contains('answered')) return;
        q.classList.add('answered');
        var fb = q.querySelector('.quiz-fb');
        q.querySelectorAll('.quiz-opt').forEach(function (b) {
          if (b.dataset.val === answer) b.classList.add('good');
        });
        if (btn.dataset.val === answer) {
          fb.textContent = '✅ Bravo, bonne réponse !';
        } else {
          btn.classList.add('bad');
          fb.textContent = '❌ Raté — la bonne réponse est en vert.';
        }
      });
    });
  });

  // Modales (balise dialog)
  document.querySelectorAll('[data-open-dialog]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var d = document.getElementById(btn.dataset.openDialog);
      if (d) d.showModal();
    });
  });
  document.querySelectorAll('dialog').forEach(function (d) {
    d.querySelectorAll('[data-close-dialog]').forEach(function (b) {
      b.addEventListener('click', function () { d.close(); });
    });
  });

  // Curseur du bloc « range »
  var demoRange = document.getElementById('demo-range');
  if (demoRange) {
    var rangeVal = document.getElementById('demo-range-val');
    demoRange.addEventListener('input', function () {
      rangeVal.textContent = demoRange.value;
    });
  }

  // Démo du guide JavaScript : compteur de clics
  var compteurBtn = document.querySelector('#demo-count');
  if (compteurBtn) {
    var compteur = 0;
    compteurBtn.addEventListener('click', function () {
      compteur++;
      compteurBtn.textContent = 'Cliqué ' + compteur + ' fois';
    });
  }

  // Recherche
  var searchInput = document.getElementById('search');
  var articleList = document.getElementById('article-list');
  if (searchInput && articleList) {
    var noResult = document.getElementById('no-result');
    var items = Array.prototype.slice.call(articleList.querySelectorAll('li'));
    var groups = Array.prototype.slice.call(articleList.querySelectorAll('.dir-cat'));
    function applySearch() {
      var q = searchInput.value.trim().toLowerCase();
      var visible = 0;
      items.forEach(function (li) {
        var show = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      groups.forEach(function (g) {
        var list = g.nextElementSibling;
        var any = list && Array.prototype.some.call(list.querySelectorAll('li'), function (li) {
          return li.style.display !== 'none';
        });
        g.style.display = any ? '' : 'none';
        if (list) list.style.display = any ? '' : 'none';
      });
      if (noResult) noResult.style.display = visible ? 'none' : 'block';
    }
    searchInput.addEventListener('input', applySearch);
    var q0 = new URLSearchParams(location.search).get('q');
    if (q0) { searchInput.value = q0; applySearch(); }
  } else if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        location.href = '../index.html?q=' + encodeURIComponent(searchInput.value);
      }
    });
  }

if (document.getElementById('mb-canvas')) {
  // ===== Constructeur de page =====
  var PALETTE = [
    { id: 'titre', ico: '🔠', name: 'Titre & sous-titre',
      css: 'h1{margin:0 0 .3rem;letter-spacing:-.02em}.lead{font-size:1.15rem;color:#666;margin:0}',
      html: "<h1>Mon super titre</h1>\n<p class=\"lead\">Une phrase d'accroche pour présenter la page.</p>" },
    { id: 'para', ico: '¶', name: 'Paragraphe',
      css: 'p{line-height:1.7;color:#333;margin:.7rem 0}',
      html: "<p>Votre texte ici. Une page se lit mieux avec des paragraphes courts : trois à quatre lignes suffisent souvent.</p>" },
    { id: 'boutons', ico: '🔘', name: 'Boutons',
      css: '.mb-btn{display:inline-block;padding:.55rem 1.2rem;border-radius:5px;border:1px solid #ccc;background:#f2f2f2;font:inherit;font-size:1rem;cursor:pointer;margin:.2rem}.mb-btn-primary{background:#2b6da0;border-color:#1d507a;color:#fff}',
      html: "<button class=\"mb-btn mb-btn-primary\">Action principale</button>\n<button class=\"mb-btn\">Action secondaire</button>" },
    { id: 'image', ico: '🖼️', name: 'Image',
      css: '.mb-img{max-width:100%;border-radius:6px;display:block}',
      html: "<img class=\"mb-img\" src=\"https://placehold.co/600x300/dce8f2/2b6da0?text=Votre+image\" alt=\"Description de l'image\">" },
    { id: 'cartes', ico: '🗂️', name: 'Cartes',
      css: '.mb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1rem}.mb-card{border:1px solid #ddd;border-radius:8px;padding:1rem;background:#fff}.mb-card h3{margin:0 0 .4rem}.mb-card p{margin:0;color:#666;font-size:.95rem}',
      html: "<div class=\"mb-grid\">\n  <div class=\"mb-card\">\n    <h3>Carte 1</h3>\n    <p>Une courte description de la carte.</p>\n  </div>\n  <div class=\"mb-card\">\n    <h3>Carte 2</h3>\n    <p>Une courte description de la carte.</p>\n  </div>\n</div>" },
    { id: 'alerte', ico: '💬', name: 'Message / alerte',
      css: '.mb-alert{background:#eef5fb;border:1px solid #b9d0e2;color:#1d507a;padding:.8rem 1rem;border-radius:6px}',
      html: "<div class=\"mb-alert\">ℹ️ Info : voici un message important pour le visiteur.</div>" },
    { id: 'badges', ico: '🏷️', name: 'Badges',
      css: '.mb-badge{display:inline-block;padding:.15rem .65rem;border-radius:999px;font-size:.8rem;font-weight:700;margin:.15rem}.mb-b-blue{background:#e3edf5;color:#2b6da0}.mb-b-green{background:#e6f2e6;color:#2e732e}.mb-b-red{background:#f7e3e3;color:#933}',
      html: "<span class=\"mb-badge mb-b-blue\">Nouveau</span>\n<span class=\"mb-badge mb-b-green\">Actif</span>\n<span class=\"mb-badge mb-b-red\">Urgent</span>" },
    { id: 'liste', ico: '📋', name: 'Liste à puces',
      css: 'ul{padding-left:1.3rem}li{margin:.25rem 0}',
      html: "<ul>\n  <li>Premier point important</li>\n  <li>Deuxième point important</li>\n  <li>Troisième point important</li>\n</ul>" },
    { id: 'tableau', ico: '📊', name: 'Tableau',
      css: '.mb-table{border-collapse:collapse;width:100%;font-size:.95rem}.mb-table th,.mb-table td{border:1px solid #ddd;padding:.5rem .7rem;text-align:left}.mb-table th{background:#f2f2f2}',
      html: "<table class=\"mb-table\">\n  <thead>\n    <tr><th>Nom</th><th>Rôle</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Alice</td><td>Développeuse</td></tr>\n    <tr><td>Bob</td><td>Designer</td></tr>\n  </tbody>\n</table>" },
    { id: 'formulaire', ico: '✉️', name: 'Formulaire de contact',
      css: '.mb-form{max-width:380px}.mb-form label{display:block;margin:.6rem 0 .2rem;font-weight:600;font-size:.9rem}.mb-form input,.mb-form textarea{width:100%;padding:.5rem .7rem;border:1px solid #ccc;border-radius:5px;font:inherit}.mb-form button{margin-top:.8rem}.mb-ok{color:#2e732e;font-weight:600}',
      js: 'var f = document.querySelector(".mb-form");\nif (f) {\n  f.addEventListener("submit", function (e) {\n    e.preventDefault();\n    f.innerHTML = \'<p class="mb-ok">✅ Message envoyé ! (démonstration)</p>\';\n  });\n}',
      html: "<form class=\"mb-form\">\n  <label for=\"c-nom\">Nom</label>\n  <input type=\"text\" id=\"c-nom\" placeholder=\"Votre nom\">\n  <label for=\"c-msg\">Message</label>\n  <textarea id=\"c-msg\" rows=\"3\" placeholder=\"Votre message\"></textarea>\n  <button type=\"submit\" class=\"mb-btn mb-btn-primary\">Envoyer</button>\n</form>" },
    { id: 'citation', ico: '❝', name: 'Citation',
      css: '.mb-quote{margin:0;padding:.8rem 1.2rem;border-left:4px solid #2b6da0;background:#f0f6fb;font-style:italic;color:#444}.mb-quote footer{font-style:normal;font-weight:700;margin-top:.4rem}',
      html: "<blockquote class=\"mb-quote\">\n  Une citation marquante va ici.\n  <footer>— Auteur</footer>\n</blockquote>" },
    { id: 'hero', ico: '🚀', name: 'Bannière héro',
      css: '.mb-hero{text-align:center;padding:2.5rem 1.5rem;border-radius:8px;background:#2b6da0;color:#fff}.mb-hero h2{margin:0 0 .4rem}.mb-hero p{margin:0 auto 1.2rem;max-width:420px;opacity:.85}',
      html: "<section class=\"mb-hero\">\n  <h2>Bienvenue !</h2>\n  <p>Une bannière d'accroche avec titre, description et bouton.</p>\n  <button class=\"mb-btn\">Commencer</button>\n</section>" },
    { id: 'footer', ico: '🔻', name: 'Pied de page',
      css: '.mb-footer{margin-top:2rem;border-top:1px solid #ddd;padding-top:.8rem;text-align:center;color:#888;font-size:.9rem}.mb-footer a{color:#2b6da0}',
      html: "<footer class=\"mb-footer\">\n  <p>© 2025 MonSite — <a href=\"#\">Mentions légales</a> — <a href=\"#\">Contact</a></p>\n</footer>" },
    { id: 'separation', ico: '➖', name: 'Séparateur',
      css: 'hr{border:none;border-top:1px solid #ddd;margin:1.6rem 0}',
      html: '<hr>' },
    { id: 'recherche-mb', ico: '🔎', name: 'Barre de recherche',
      css: '.mb-search{display:flex;gap:.4rem;max-width:380px}.mb-search input{flex:1;padding:.5rem .8rem;border:1px solid #ccc;border-radius:5px;font:inherit}',
      js: 'var s = document.querySelector(".mb-search");\nif (s) {\n  s.addEventListener("submit", function (e) {\n    e.preventDefault();\n    alert("Recherche simulée : " + s.querySelector("input").value);\n  });\n}',
      html: "<form class=\"mb-search\" onsubmit=\"return false\">\n  <input type=\"search\" placeholder=\"Rechercher…\" aria-label=\"Rechercher\">\n  <button class=\"mb-btn mb-btn-primary\" type=\"submit\">Chercher</button>\n</form>" },
    { id: 'etapes-mb', ico: '🪜', name: 'Étapes (stepper)',
      css: '.mb-steps{display:flex;gap:.4rem;flex-wrap:wrap;list-style:none;padding:0;margin:0;font-size:.9rem}.mb-steps li{display:flex;align-items:center;gap:.45rem;padding:.3rem .85rem;border:1px solid #ccc;border-radius:999px;color:#888}.mb-steps li .n{width:1.4rem;height:1.4rem;border-radius:50%;background:#eee;color:#555;display:inline-flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700}.mb-steps li.current{border-color:#2b6da0;color:#2b6da0;font-weight:600}.mb-steps li.current .n{background:#2b6da0;color:#fff}',
      html: "<ol class=\"mb-steps\">\n  <li><span class=\"n\">1</span> Panier</li>\n  <li class=\"current\"><span class=\"n\">2</span> Livraison</li>\n  <li><span class=\"n\">3</span> Paiement</li>\n</ol>" },
    { id: 'tarifs-mb', ico: '💳', name: 'Tarifs',
      css: '.mb-pricing{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.mb-price{border:1px solid #ddd;border-radius:8px;padding:1.1rem;text-align:center;background:#fff}.mb-price.featured{border-color:#2b6da0;box-shadow:0 0 0 2px #dce8f2}.mb-price .amount{font-size:1.6rem;font-weight:800;color:#1d507a}.mb-price ul{list-style:none;padding:0;margin:.8rem 0;font-size:.85rem;color:#888}.mb-price li{padding:.15rem 0}',
      html: "<div class=\"mb-pricing\">\n  <div class=\"mb-price\">\n    <h3>Découverte</h3>\n    <div class=\"amount\">0 €</div>\n    <ul><li>1 projet</li><li>Communauté</li></ul>\n    <button class=\"mb-btn\">Choisir</button>\n  </div>\n  <div class=\"mb-price featured\">\n    <h3>Standard</h3>\n    <div class=\"amount\">9 €/mois</div>\n    <ul><li>10 projets</li><li>Support e-mail</li></ul>\n    <button class=\"mb-btn mb-btn-primary\">Choisir</button>\n  </div>\n</div>" },
    { id: 'profil-mb', ico: '👤', name: 'Profil utilisateur',
      css: '.mb-profile{display:flex;align-items:center;gap:1rem;max-width:400px;border:1px solid #ddd;border-radius:8px;padding:1rem;background:#fff}.mb-profile .av{width:3.2rem;height:3.2rem;border-radius:50%;background:#2b6da0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;flex:none}',
      html: "<div class=\"mb-profile\">\n  <span class=\"av\">AL</span>\n  <span style=\"flex:1\">\n    <strong>Alice Martin</strong><br>\n    <span style=\"color:#888;font-size:.85rem\">Développeuse front-end</span>\n  </span>\n  <button class=\"mb-btn\">Suivre</button>\n</div>" }
  ];

  var builderState = [];
  var mbCanvas = document.getElementById('mb-canvas');
  var mbEmpty = document.getElementById('mb-empty');
  var mbPalette = document.getElementById('mb-palette');
  var mbOutputWrap = document.getElementById('mb-output-wrap');
  var mbOutput = document.getElementById('mb-output').querySelector('code');
  var byId = {};
  PALETTE.forEach(function (el) { byId[el.id] = el; });

  PALETTE.forEach(function (el) {
    var chip = document.createElement('div');
    chip.className = 'palette-item';
    chip.draggable = true;
    chip.dataset.el = el.id;
    chip.innerHTML = '<span class="ico">' + el.ico + '</span>' + el.name;
    chip.addEventListener('dragstart', function (e) {
      e.dataTransfer.setData('text/plain', el.id);
    });
    chip.addEventListener('click', function () { addBlock(el.id); });
    mbPalette.appendChild(chip);
  });

  function addBlock(id) {
    if (!byId[id]) return;
    builderState.push(id);
    renderBuilder();
  }

  function moveBlock(index, delta) {
    var target = index + delta;
    if (target < 0 || target >= builderState.length) return;
    var tmp = builderState[index];
    builderState[index] = builderState[target];
    builderState[target] = tmp;
    renderBuilder();
  }

  function buildCode() {
    var cssParts = ['* { box-sizing: border-box; }',
      'body { margin: 0; font-family: "Segoe UI", system-ui, sans-serif; background: #f8fafc; color: #222; line-height: 1.6; }',
      '.page { max-width: 900px; margin: 0 auto; padding: 2rem 1.5rem 3rem; }'];
    var seen = {};
    var jsParts = [];
    builderState.forEach(function (id) {
      if (!seen[id]) {
        seen[id] = true;
        cssParts.push(byId[id].css);
        if (byId[id].js) jsParts.push(byId[id].js);
      }
    });
    var body = builderState.map(function (id) { return byId[id].html; }).join('\n\n');
    var jsBloc = jsParts.length ? '<script>\n' + jsParts.join('\n\n') + '\n<\/script>\n' : '';
    return '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Ma page</title>\n<style>\n' + cssParts.join('\n') + '\n</style>\n</head>\n<body>\n<div class="page">\n\n' + body + '\n\n</div>\n' + jsBloc + '</body>\n</html>';
  }

  function renderBuilder() {
    mbCanvas.querySelectorAll('.mb-item').forEach(function (n) { n.remove(); });
    mbEmpty.style.display = builderState.length ? 'none' : 'block';
    builderState.forEach(function (id, index) {
      var el = byId[id];
      var item = document.createElement('div');
      item.className = 'mb-item';
      item.innerHTML = '<span class="mb-tag">' + el.ico + ' ' + el.name + '</span>' + el.html +
        '<span class="mb-tools">' +
        '<button type="button" title="Monter">↑</button>' +
        '<button type="button" title="Descendre">↓</button>' +
        '<button type="button" title="Supprimer">✕</button>' +
        '</span>';
      var btns = item.querySelectorAll('.mb-tools button');
      btns[0].addEventListener('click', function () { moveBlock(index, -1); });
      btns[1].addEventListener('click', function () { moveBlock(index, 1); });
      btns[2].addEventListener('click', function () {
        builderState.splice(index, 1);
        renderBuilder();
      });
      mbCanvas.appendChild(item);
    });
    if (mbOutputWrap.style.display !== 'none') {
      mbOutput.textContent = buildCode();
    }
  }

  mbCanvas.addEventListener('dragover', function (e) {
    e.preventDefault();
    mbCanvas.classList.add('over');
  });
  mbCanvas.addEventListener('dragleave', function () {
    mbCanvas.classList.remove('over');
  });
  mbCanvas.addEventListener('drop', function (e) {
    e.preventDefault();
    mbCanvas.classList.remove('over');
    addBlock(e.dataTransfer.getData('text/plain'));
  });

  document.getElementById('mb-copy').addEventListener('click', function () {
    if (!builderState.length) { alert('Ajoutez d\'abord des éléments à votre page.'); return; }
    navigator.clipboard.writeText(buildCode()).then(function () {
      var btn = document.getElementById('mb-copy');
      var old = btn.textContent;
      btn.textContent = '✅ Code copié !';
      setTimeout(function () { btn.textContent = old; }, 1800);
    });
  });
  document.getElementById('mb-copy2').addEventListener('click', function () {
    navigator.clipboard.writeText(buildCode());
  });
  document.getElementById('mb-preview').addEventListener('click', function () {
    var show = mbOutputWrap.style.display === 'none';
    mbOutputWrap.style.display = show ? 'block' : 'none';
    if (show && builderState.length) { mbOutput.textContent = buildCode(); }
  });
  document.getElementById('mb-clear').addEventListener('click', function () {
    builderState = [];
    renderBuilder();
  });

}
