/* site.js: page transitions, the before/after line, dataset switch, sortable table, copy button */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- page to page
     Paper pages name their figures in CSS. On the home page only the figure that is
     on screen gets the same names, so it is the one that glides to its new place. */
  const slug = url => (new URL(url).pathname.match(/(bmd-cd|aas-u-net)(?:\.html)?$/) || [])[1];
  const names = figure => {
    const parts = figure ? $$('[data-part]', figure) : [];
    parts.forEach(p => { p.style.viewTransitionName = 'fig-' + p.dataset.part; });
    return () => parts.forEach(p => { p.style.viewTransitionName = ''; });
  };
  const onScreen = s => $$(`[data-figure="${s}"]`).find(f => {
    const b = f.getBoundingClientRect();
    return b.bottom > 80 && b.top < innerHeight - 80;
  });
  if ($('[data-figure]')) {
    addEventListener('pageswap', e => {
      const s = e.viewTransition && e.activation && slug(e.activation.entry.url);
      if (s) e.viewTransition.finished.finally(names(onScreen(s)));
    });
    addEventListener('pagereveal', e => {
      const from = e.viewTransition && window.navigation && navigation.activation && navigation.activation.from;
      const s = from && from.url && slug(from.url);
      if (s) e.viewTransition.finished.finally(names(onScreen(s)));
    });
  }
  if (!('CSSViewTransitionRule' in window) && !calm.matches) {
    root.classList.add('no-vt');
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
      if (a.origin !== location.origin || !/\.html$|\/$/.test(a.pathname) || a.pathname === location.pathname) return;
      e.preventDefault();
      root.classList.add('leaving');
      setTimeout(() => { location.href = a.href; }, 190);
    });
    addEventListener('pageshow', () => root.classList.remove('leaving'));
  }

  /* ---- before and after */
  $$('.cmp').forEach(box => {
    const range = $('input', box);
    const set = v => {
      v = Math.max(0, Math.min(100, v));
      range.value = v;
      box.style.setProperty('--at', v + '%');
      range.setAttribute('aria-valuetext', `${Math.round(v)}% ${box.dataset.first}, ${100 - Math.round(v)}% ${box.dataset.second}`);
    };
    const at = e => { const b = box.getBoundingClientRect(); return (e.clientX - b.left) / b.width * 100; };
    let start = null;
    box.addEventListener('pointerdown', e => {
      if (e.button) return;
      start = e.clientX;
      box.setPointerCapture(e.pointerId);
      set(at(e));                                   // the line glides to the finger...
    });
    box.addEventListener('pointermove', e => {
      if (start === null) return;
      if (Math.abs(e.clientX - start) > 3) box.classList.add('drag');   // ...then follows it exactly
      set(at(e));
    });
    const end = () => { start = null; box.classList.remove('drag'); };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    range.addEventListener('input', () => set(+range.value));
    set(50);
  });

  /* ---- switch the example shown in a figure, with a short cross-fade */
  const swap = async (img, src, alt) => {
    const next = new Image();
    next.src = src;
    try { await next.decode(); } catch { /* show it anyway */ }
    if (calm.matches) { img.src = src; img.alt = alt; return; }
    const ghost = img.cloneNode();
    ghost.alt = '';
    img.after(ghost);
    img.src = src; img.alt = alt;
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease' }).finished.finally(() => ghost.remove());
  };
  $$('.viewer[data-set]').forEach(fig => {
    const set = JSON.parse($('script[type="application/json"]', fig).textContent);
    const buttons = $$('.pick button', fig), say = $('[data-say]', fig);
    const warm = () => Object.values(set).forEach(x => Object.values(x.img).forEach(([s]) => { new Image().src = s; }));
    fig.addEventListener('pointerenter', warm, { once: true });
    buttons.forEach(b => b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      const s = set[b.value];
      Object.entries(s.img).forEach(([k, [src, alt]]) => swap($(`img[data-img="${k}"]`, fig), src, alt));
      if (say) say.textContent = s.say;
    }));
  });

  /* ---- big results table: choose a measure, sort by a column, show every row */
  $$('table[data-measures]').forEach(table => {
    const wrap = table.closest('.table'), body = table.tBodies[0];
    const heads = $$('thead th[data-col]', table), rows = [...body.rows];
    const all = $('.all', wrap), buttons = $$('.metric button', wrap);
    let measure = 'f1', col = heads.findIndex(h => h.getAttribute('aria-sort') === 'descending');
    const data = new Map(rows.map(r => [r, JSON.parse(r.dataset.v)]));
    const num = (r, c) => { const v = data.get(r)[measure][c]; return v === null ? -1 : +v; };
    const glide = change => {
      const was = new Map([...body.rows].map(r => [r, r.offsetParent ? r.getBoundingClientRect().top : null]));
      change();
      if (calm.matches) return;
      [...body.rows].forEach(r => {
        if (!r.offsetParent) return;
        const old = was.get(r), dy = old === null ? 0 : old - r.getBoundingClientRect().top;
        if (old === null) r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease' });
        else if (dy) r.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.45,0,.1,1)' });
      });
    };
    const paint = () => {
      const best = heads.map((_, c) => Math.max(...rows.map(r => num(r, c))));
      rows.forEach(r => heads.forEach((h, c) => {
        const cell = r.cells[h.cellIndex], v = data.get(r)[measure][c];
        cell.textContent = v === null ? '–' : v;
        cell.classList.toggle('best', v !== null && +v === best[c]);
      }));
      heads.forEach((h, c) => c === col ? h.setAttribute('aria-sort', 'descending') : h.removeAttribute('aria-sort'));
      [...rows].sort((a, b) => num(b, col) - num(a, col) || rows.indexOf(a) - rows.indexOf(b)).forEach(r => body.append(r));
    };
    heads.forEach((h, c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = h.textContent; b.title = `Sort by ${h.textContent}`;
      h.replaceChildren(b);
      b.addEventListener('click', () => glide(() => { col = c; paint(); }));
    });
    buttons.forEach(b => b.addEventListener('click', () => {
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      glide(() => { measure = b.value; paint(); });
    }));
    if (all) {
      const more = all.textContent;
      table.classList.add('short');
      all.addEventListener('click', () => {
        glide(() => { const short = table.classList.toggle('short'); all.textContent = short ? more : 'Show fewer methods'; });
      });
    }
    paint();
  });

  /* ---- mark the part being read */
  const parts = $$('.parts a[href^="#"]');
  if (parts.length) {
    const spots = parts.map(a => document.getElementById(a.hash.slice(1)));
    const mark = () => {
      let on = 0;
      spots.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .38) on = i; });
      if (innerHeight + scrollY > root.scrollHeight - 4) on = parts.length - 1;
      parts.forEach((a, i) => i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    };
    addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', mark);
    mark();
  }

  /* ---- copy the citation */
  $$('[data-copy]').forEach(b => {
    const label = b.textContent, from = $(b.dataset.copy);
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(from.textContent.trim()); b.textContent = 'Copied'; }
      catch {
        const r = document.createRange(); r.selectNodeContents(from);
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
        b.textContent = 'Selected, press Ctrl+C';
      }
      setTimeout(() => { b.textContent = label; }, 2200);
    });
  });
})();
