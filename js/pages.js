(() => {
  'use strict';

  /* ---------- Article lists: show a batch at a time ---------- */
  document.querySelectorAll('[data-more]').forEach((list) => {
    const step = Number(list.dataset.more);
    const items = [...list.children];
    if (items.length <= step) return;
    let shown = step;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-black more-btn';
    btn.textContent = 'Show more';
    const draw = () => {
      items.forEach((li, i) => { li.hidden = i >= shown; });
      btn.hidden = shown >= items.length;
      btn.style.display = btn.hidden ? 'none' : '';
    };
    btn.addEventListener('click', () => {
      const next = items[shown];
      shown += step;
      draw();
      next.querySelector('a').focus({ preventScroll: true });
    });
    list.after(btn);
    draw();
  });

  /* ---------- Savings calculator ---------- */
  document.querySelectorAll('[data-calc]').forEach((form) => {
    const out = form.querySelector('output');
    const update = () => {
      const revenue = Math.max(0, parseFloat(form.querySelector('[type="number"]').value) || 0);
      const share = [...form.querySelectorAll(':checked')].reduce((sum, box) => sum + Number(box.value), 0);
      out.textContent = `$${(revenue * share).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };
    form.addEventListener('input', update);
    form.addEventListener('submit', (e) => e.preventDefault());
  });

  /* ---------- Search page ---------- */
  const results = document.getElementById('results');
  if (results && window.SITE_INDEX) {
    const query = (new URLSearchParams(location.search).get('s') || '').trim();
    const count = document.getElementById('count');
    document.getElementById('find').value = query;
    if (query) {
      const words = query.toLowerCase().split(/\s+/);
      const hits = window.SITE_INDEX
        .map(([title, url, kind, desc, text]) => {
          const t = title.toLowerCase();
          const d = desc.toLowerCase();
          let score = 0;
          for (const w of words) {
            const s = (t.includes(w) ? 10 : 0) + (d.includes(w) ? 3 : 0) + (text.includes(w) ? 1 : 0);
            if (!s) return null;
            score += s;
          }
          if (kind === 'Page') score += 4;
          if (kind === 'Offer') score -= 6;
          return { title, url, desc, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score);
      count.textContent = hits.length
        ? `${hits.length} result${hits.length === 1 ? '' : 's'} for “${query}”`
        : `Nothing found for “${query}”. Try a shorter word, or call (256) 513-6139.`;
      hits.slice(0, 50).forEach((h) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        const h3 = document.createElement('h3');
        const p = document.createElement('p');
        a.href = `../${h.url}`;
        h3.textContent = h.title;
        p.textContent = h.desc;
        a.append(h3, p);
        li.append(a);
        results.append(li);
      });
    }
  }
})();
