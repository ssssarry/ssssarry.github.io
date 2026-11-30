/* ── Sarry Dwairy · portfolio app ──────────────────────────────────────────
   Renders every page from js/projects.js. Routes (hash-based, so it works on
   GitHub Pages and when opening index.html straight from disk):
     #/               work index
     #/work/<id>      a project
     #/about          about + CV
     #/contact        contact
   You should not need to edit this file to change content. */
(function () {
  'use strict';

  var app = document.getElementById('app');
  var CATS = { thesis: 'Thesis', academic: 'Academic', freelance: 'Freelance' };
  var filter = 'all';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var paras = function (t) {
    return [].concat(t || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  };

  /* An image, or a labelled placeholder box when `src` is still empty. */
  function media(img, opts) {
    img = img || {};
    opts = opts || {};
    var label = img.label || img.caption || 'Image';
    var ratio = img.ratio || opts.ratio || '4 / 3';
    if (!img.src) {
      return '<div class="ph" style="aspect-ratio:' + esc(ratio) + '"><span>' + esc(label) + '</span></div>';
    }
    // img.w: draw this image smaller than its frame, e.g. '75%', so drawings
    // at the same scale keep their true relative size side by side
    var w = img.w ? ' style="--w:' + esc(img.w) + '"' : '';
    return '<img src="' + esc(img.src) + '" alt="' + esc(img.caption || label) + '" loading="lazy"' + w +
      ' data-label="' + esc(label) + '" data-ratio="' + esc(ratio) + '"' +
      (opts.zoom ? ' data-zoom' : '') + '>';
  }

  /* A broken image path becomes a red-labelled placeholder, so a typo in
     projects.js is obvious instead of leaving an empty gap. */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t.tagName !== 'IMG' || t.closest('.lb')) return;
    var d = document.createElement('div');
    d.className = 'ph ph--missing';
    d.style.aspectRatio = t.dataset.ratio || '4 / 3';
    d.innerHTML = '<span>Missing file: ' + esc(t.getAttribute('src')) + '</span>';
    t.replaceWith(d);
  }, true);

  /* ── pages ───────────────────────────────────────────────────────────── */

  function home() {
    var cats = ['all'].concat(Object.keys(CATS).filter(function (c) {
      return PROJECTS.some(function (p) { return p.category === c; });
    }));

    var cards = PROJECTS.map(function (p, i) {
      return '<a class="card' + (p.featured ? ' card--wide' : '') + '" href="#/work/' + esc(p.id) + '" data-cat="' + esc(p.category) + '">' +
        '<div class="card__media">' + media(p.cover, { ratio: p.featured ? '16 / 9' : '4 / 3' }) + '</div>' +
        '<div class="card__meta">' +
          '<span class="card__num">' + pad(i + 1) + '</span>' +
          '<span class="card__title">' + esc(p.title) + '</span>' +
          '<span class="card__cat">' + esc(CATS[p.category] || p.category) + ' · ' + esc(p.year) + '</span>' +
          (p.subtitle ? '<span class="card__sub">' + esc(p.subtitle) + '</span>' : '') +
        '</div>' +
      '</a>';
    }).join('');

    return '<div class="view wrap">' +
      '<section class="intro">' +
        '<h1>' + esc(SITE.name) + '</h1>' +
        '<p class="intro__role">' + esc(SITE.role) + (SITE.location ? '<br>' + esc(SITE.location) : '') + '</p>' +
        '<p class="intro__statement">' + esc(SITE.statement) + '</p>' +
      '</section>' +
      '<section>' +
        '<div class="work-head">' +
          '<h2>Selected work</h2>' +
          '<div class="filters" role="group" aria-label="Filter projects">' +
            cats.map(function (c) {
              return '<button type="button" data-filter="' + c + '" aria-pressed="' + (c === filter) + '"' +
                (c === filter ? ' class="is-on"' : '') + '>' + (c === 'all' ? 'All' : CATS[c]) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="grid">' + cards + '</div>' +
      '</section>' +
    '</div>';
  }

  /* ── editorial blocks ──────────────────────────────────────────────────────
     A project section can list `blocks` instead of a plain `images` gallery.
     Every figure gets a running number ("Fig. 07") and an optional scale. */
  var figN = 0;

  function cap(img) {
    if (!img.caption && !img.scale) return '';
    figN++;
    return '<figcaption class="cap"><span class="cap__n">Fig. ' + pad(figN) + '</span>' +
      '<span class="cap__t">' + esc(img.caption || '') + '</span>' +
      (img.scale ? '<span class="cap__s">' + esc(img.scale) + '</span>' : '') + '</figcaption>';
  }

  // o.plate: drawing mounted on the paper plate · o.ratio: fixed frame · o.blend:false keeps photos untinted
  function fig(img, o) {
    o = o || {};
    var cls = 'fig' + (o.plate ? ' is-plate' : '') + (o.plate && o.blend === false ? ' no-blend' : '') + (o.cls ? ' ' + o.cls : '');
    var st = o.ratio ? ' style="--r:' + esc(o.ratio) + '"' : '';
    return '<figure class="' + cls + '"><div class="fig__m' + (o.ratio ? ' has-r' : '') + '"' + st + '>' +
      media(img, { zoom: true, ratio: o.ratio }) + '</div>' + cap(img) + '</figure>';
  }

  function legend(items) {
    if (!items) return '';
    return '<ul class="legend">' + items.map(function (l) {
      return '<li><i style="background:' + esc(l.color) + '"></i>' + esc(l.label) + '</li>';
    }).join('') + '</ul>';
  }

  function block(b) {
    var o = { plate: b.plate, ratio: b.ratio, blend: b.blend };
    switch (b.type) {
      case 'full':
        return '<div class="blk blk--full">' + fig(b.img) + '</div>';
      case 'plate':
        return '<div class="blk blk--plate blk--' + (b.size || 'wide') + '">' + fig(b.img, { plate: true, blend: b.blend }) + legend(b.legend) + '</div>';
      case 'grid':
        return '<div class="blk blk--grid c' + (b.cols || 3) + '">' + b.items.map(function (it) {
          return fig(it, { plate: b.plate, ratio: b.ratio, blend: b.blend, cls: 'tile' });
        }).join('') + '</div>' + legend(b.legend);
      case 'stack':
        return '<div class="blk blk--stack">' + b.items.map(function (it) { return fig(it); }).join('') + '</div>';
      case 'split':
        var m = b.imgs
          ? '<div class="split__pair">' + b.imgs.map(function (it) { return fig(it, o); }).join('') + '</div>'
          : fig(b.img, o);
        return '<div class="blk blk--split' + (b.side === 'right' ? ' is-rev' : '') + '">' +
          '<div class="split__m">' + m + legend(b.legend) + '</div>' +
          '<div class="split__t">' + (b.heading ? '<h3>' + esc(b.heading) + '</h3>' : '') + paras(b.text) + '</div></div>';
      case 'stats':
        return '<div class="blk blk--stats">' + b.items.map(function (s) {
          return '<div class="stat"><span class="stat__v">' + esc(s.value) + '</span><span class="stat__l">' + esc(s.label) + '</span></div>';
        }).join('') + '</div>';
      case 'steps':
        return '<div class="blk blk--steps">' + (b.heading ? '<h3 class="blk__h">' + esc(b.heading) + '</h3>' : '') +
          '<ol>' + b.items.map(function (s, k) {
            return '<li><span class="steps__n">' + pad(k + 1) + '</span><div><strong>' + esc(s.title) + '</strong><p>' + esc(s.text) + '</p></div></li>';
          }).join('') + '</ol></div>';
      case 'flow':
        return '<div class="blk blk--flow">' + (b.heading ? '<h3 class="blk__h">' + esc(b.heading) + '</h3>' : '') +
          b.rows.map(function (r) {
            return '<div class="flow__row"><span class="flow__dir">' + esc(r.label) + '</span><ol class="flow__steps">' +
              r.steps.map(function (s, k) {
                return (k ? '<li class="flow__arrow" aria-hidden="true"></li>' : '') + '<li class="flow__step">' + esc(s) + '</li>';
              }).join('') + '</ol></div>';
          }).join('') + '</div>';
      case 'quote':
        return '<blockquote class="blk blk--quote"><p>' + esc(b.text) + '</p></blockquote>';
      default:
        return '';
    }
  }

  function project(p) {
    figN = 0;
    var i = PROJECTS.indexOf(p);
    var prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    var next = PROJECTS[(i + 1) % PROJECTS.length];

    var facts = (p.facts || []).filter(function (f) { return f[1]; }).map(function (f) {
      return '<dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd>';
    }).join('');

    var sections = (p.sections || []).map(function (s) {
      if (s.blocks) {
        return '<section class="p-sec">' +
          '<div class="p-sec__head">' +
            '<h2>' + (s.label ? '<span class="label">' + esc(s.label) + '</span>' : '') + esc(s.heading) + '</h2>' +
            (s.text ? '<p>' + esc(s.text) + '</p>' : '') +
          '</div>' + s.blocks.map(block).join('') + '</section>';
      }
      var imgs = (s.images || []).map(function (im) {
        return '<figure class="' + (im.wide ? 'is-wide' : '') + '">' + media(im, { zoom: true }) +
          (im.caption ? '<figcaption>' + esc(im.caption) + '</figcaption>' : '') + '</figure>';
      }).join('');
      return '<section class="p-sec">' +
        '<div class="p-sec__head">' +
          '<h2>' + (s.label ? '<span class="label">' + esc(s.label) + '</span>' : '') + esc(s.heading) + '</h2>' +
          (s.text ? '<p>' + esc(s.text) + '</p>' : '') +
        '</div>' +
        (imgs ? '<div class="gallery">' + imgs + '</div>' : '') +
      '</section>';
    }).join('');

    return '<article class="view wrap project">' +
      '<a class="back" href="#/">← All work</a>' +
      '<header class="p-head">' +
        '<p class="kicker">' + pad(i + 1) + ' — ' + esc(CATS[p.category] || p.category) + ' · ' + esc(p.year) + '</p>' +
        '<h1>' + esc(p.title) + '</h1>' +
        (p.subtitle ? '<p class="sub">' + esc(p.subtitle) + '</p>' : '') +
      '</header>' +
      '<div class="p-hero">' + media(p.hero || p.cover, { ratio: '16 / 8' }) + '</div>' +
      '<div class="p-info">' +
        '<dl class="facts">' + facts + '</dl>' +
        '<div class="p-text">' + paras(p.summary) + '</div>' +
      '</div>' +
      sections +
      '<nav class="p-next" aria-label="More projects">' +
        '<a href="#/work/' + esc(prev.id) + '"><span class="label">← Previous</span><strong>' + esc(prev.title) + '</strong></a>' +
        '<a href="#/work/' + esc(next.id) + '"><span class="label">Next →</span><strong>' + esc(next.title) + '</strong></a>' +
      '</nav>' +
    '</article>';
  }

  function about() {
    var a = SITE.about || {};
    var list = function (title, rows) {
      if (!rows || !rows.length) return '';
      return '<h2>' + esc(title) + '</h2><ul>' + rows.map(function (r) {
        return '<li><span class="yr">' + esc(r.years) + '</span><div>' + esc(r.title) +
          (r.place ? '<span>' + esc(r.place) + '</span>' : '') + '</div></li>';
      }).join('') + '</ul>';
    };
    var skills = Object.keys(a.skills || {}).map(function (k) {
      return { years: k, title: a.skills[k].join(', ') };
    });

    var btns = '';
    if (SITE.cv) btns += '<a class="btn" href="' + esc(SITE.cv) + '" target="_blank" rel="noopener">Download CV ↓</a>';
    if (SITE.portfolioPdf) btns += '<a class="btn" href="' + esc(SITE.portfolioPdf) + '" target="_blank" rel="noopener">Portfolio PDF ↓</a>';

    return '<div class="view wrap about">' +
      '<div class="about__img">' + media(a.portrait, { ratio: '4 / 5' }) + '</div>' +
      '<div class="about__body">' +
        '<h1>About</h1>' +
        '<div class="about__bio">' + paras(a.bio) + '</div>' +
        (btns ? '<div class="btns">' + btns + '</div>' : '') +
        '<div class="cv">' +
          list('Education', a.education) +
          list('Experience', a.experience) +
          list('Awards & exhibitions', a.awards) +
          list('Skills', skills) +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function contact() {
    return '<div class="view wrap contact">' +
      '<p class="kicker">Contact</p>' +
      '<a class="contact__mail" href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>' +
      (SITE.contactNote ? '<p class="contact__note">' + esc(SITE.contactNote) + '</p>' : '') +
      '<div class="contact__links">' + (SITE.links || []).map(function (l) {
        return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
      }).join('') + '</div>' +
    '</div>';
  }

  /* ── router ──────────────────────────────────────────────────────────── */

  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/');
    var page = parts[0] || 'work';
    var html, title = SITE.name + ' — Architecture Portfolio';

    if (page === 'work' && parts[1]) {
      var p = PROJECTS.find(function (x) { return x.id === parts[1]; });
      if (p) { html = project(p); title = p.title + ' — ' + SITE.name; }
    } else if (page === 'about') { html = about(); title = 'About — ' + SITE.name; }
    else if (page === 'contact') { html = contact(); title = 'Contact — ' + SITE.name; }

    if (!html) { html = home(); page = 'work'; }

    app.innerHTML = html;
    document.title = title;
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('is-active', a.dataset.nav === page);
    });
    if (page === 'work' && !parts[1]) { applyFilter(true); drawBrand(); }
    window.scrollTo({ top: 0, behavior: 'instant' });
    reveal();
  }

  /* Each arrival on the homepage rebuilds the small logo top-left from its
     lines, then uncovers the name. Not while the first-visit intro is on. */
  var brand = document.getElementById('brand');
  function drawBrand() {
    if (document.documentElement.classList.contains('is-intro')) return;
    brand.classList.remove('is-drawing');
    void brand.offsetWidth;               // restart the animation
    brand.classList.add('is-drawing');
  }
  // clicking Home or the logo while already on the homepage replays it too
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="#/"]');
    if (!a || location.hash.replace(/^#\/?/, '') !== '') return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    drawBrand();
  });

  /* ── motion ──────────────────────────────────────────────────────────────
     Three quiet moves, nothing else:
       1. leaving a page: the content fades up and out (220 ms)
       2. arriving: each block fades up into place, one after another
       3. scrolling: images and sections fade up as they enter the screen
     For visitors whose system asks for reduced motion (e.g. Windows with
     "Animation effects" off) the CSS drops the movement and keeps only a
     short, plain fade. */
  var RV = '.intro h1, .intro__role, .intro__statement, .work-head, .card,' +
           '.back, .kicker, .p-head h1, .p-head .sub, .p-hero, .facts, .p-text,' +
           '.p-sec__head, .gallery figure, .p-next,' +
           '.blk--full, .blk--plate, .blk--stack, .blk--split, .blk--quote, .tile, .stat,' +
           '.blk--steps li, .blk__h, .flow__row,' +
           '.about__img, .about__body h1, .about__bio, .btns, .cv h2, .cv li,' +
           '.contact__mail, .contact__note, .contact__links';
  var STEP = 70;      // ms between blocks arriving together
  var io = null;

  function reveal() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) return;
    io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', Math.min(n++, 8) * STEP + 'ms');
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    app.querySelectorAll(RV).forEach(function (el) {
      el.classList.add('rv');
      io.observe(el);
    });
  }

  var firstRoute = true, leaveTimer = null;
  function go() {
    if (firstRoute) { firstRoute = false; route(); return; }
    clearTimeout(leaveTimer);
    app.classList.add('is-leaving');
    leaveTimer = setTimeout(function () {
      route();
      app.classList.remove('is-leaving');
    }, 220);
  }

  function applyFilter(quiet) {
    app.querySelectorAll('.card').forEach(function (c) {
      c.hidden = filter !== 'all' && c.dataset.cat !== filter;
      // the wide featured card only spans two columns in the unfiltered view
      c.classList.toggle('card--wide', filter === 'all' && PROJECTS.some(function (p) {
        return p.featured && c.getAttribute('href') === '#/work/' + p.id;
      }));
    });
    app.querySelectorAll('[data-filter]').forEach(function (b) {
      var on = b.dataset.filter === filter;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
    });
    // on a filter click, the remaining cards settle back in one by one
    if (!quiet) {
      var n = 0;
      app.querySelectorAll('.card:not([hidden])').forEach(function (c) {
        if (io) io.unobserve(c);
        c.classList.add('rv');
        c.classList.remove('is-in');
        c.style.setProperty('--d', Math.min(n++, 8) * STEP + 'ms');
        void c.offsetWidth;               // restart the transition
        c.classList.add('is-in');
      });
    }
  }

  app.addEventListener('click', function (e) {
    var f = e.target.closest('[data-filter]');
    if (f) { filter = f.dataset.filter; applyFilter(); return; }
    var z = e.target.closest('img[data-zoom]');
    if (z) openLb(z);
  });

  /* ── lightbox ────────────────────────────────────────────────────────── */

  var lb = document.getElementById('lb');
  var lbImg = lb.querySelector('.lb__img');
  var lbCap = lb.querySelector('.lb__cap');
  var lbList = [], lbAt = 0, lbReturn = null;

  function showLb(i) {
    lbAt = (i + lbList.length) % lbList.length;
    var im = lbList[lbAt];
    lbImg.src = im.src;
    lbImg.alt = im.alt;
    lbImg.classList.remove('is-swap');   // restart the soft settle-in
    void lbImg.offsetWidth;
    lbImg.classList.add('is-swap');
    var f = im.closest('figure');
    var parts = f ? [].map.call(f.querySelectorAll('.cap__n, .cap__t, .cap__s'), function (n) { return n.textContent; }).filter(Boolean) : [];
    if (f && !parts.length && f.querySelector('figcaption')) parts = [f.querySelector('figcaption').textContent];
    parts.push((lbAt + 1) + ' / ' + lbList.length);
    lbCap.textContent = parts.join('  ·  ');
  }
  function openLb(img) {
    lbList = Array.prototype.slice.call(app.querySelectorAll('img[data-zoom]'));
    lbReturn = img;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    showLb(lbList.indexOf(img));
    lb.querySelector('.lb__close').focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lbReturn) lbReturn.focus && lbReturn.focus();
  }
  lb.addEventListener('click', function (e) {
    if (e.target.closest('.lb__prev')) showLb(lbAt - 1);
    else if (e.target.closest('.lb__next')) showLb(lbAt + 1);
    else if (e.target.closest('.lb__close') || e.target === lb || e.target.classList.contains('lb__fig')) closeLb();
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(lbAt - 1);
    if (e.key === 'ArrowRight') showLb(lbAt + 1);
  });

  /* ── chrome ──────────────────────────────────────────────────────────── */

  var top = document.querySelector('.top');
  window.addEventListener('scroll', function () {
    top.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  document.querySelector('#brand .brand__name').textContent = SITE.name;
  document.getElementById('footName').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.name;
  document.getElementById('footYear').textContent = SITE.role;

  /* ── dark mode ───────────────────────────────────────────────────────────
     No saved choice → follow the system. Pressing the button saves the
     opposite of whatever is showing now. */
  var root = document.documentElement;
  var themeBtn = document.getElementById('themeBtn');
  var sysDark = window.matchMedia('(prefers-color-scheme: dark)');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : sysDark.matches;
  }
  function syncThemeBtn() {
    var d = isDark();
    themeBtn.setAttribute('aria-pressed', d);
    themeBtn.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.title = d ? 'Light mode' : 'Dark mode';
  }
  themeBtn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode: still works for this visit */ }
    syncThemeBtn();
  });
  if (sysDark.addEventListener) sysDark.addEventListener('change', syncThemeBtn);
  syncThemeBtn();

  /* ── first-visit intro ─────────────────────────────────────────────────────
     index.html has already removed #ia if it was seen this visit or if the
     visitor prefers reduced motion. Otherwise it lifts after ~2.6 s, or at
     once on a click, key, scroll or touch; then the page arrives as usual. */
  var ia = document.getElementById('ia');
  // every route already starts at the top; stop the browser restoring an old
  // scroll position underneath the intro, which would jump once it lifts
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (ia) {
    var iaDone = false;
    var endIntro = function () {
      if (iaDone) return;
      iaDone = true;
      ia.classList.add('is-out');
      root.classList.remove('is-intro');
      try { sessionStorage.setItem('introSeen', '1'); } catch (e) { /* private mode */ }
      setTimeout(function () { if (ia.parentNode) ia.parentNode.removeChild(ia); }, 700);
    };
    setTimeout(endIntro, 2600);
    ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, endIntro, { once: true, passive: true });
    });
  }

  window.addEventListener('hashchange', go);
  go();
})();
