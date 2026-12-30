/* Size Your System: matches a part to a standard oven and booth.
   Sizes come from sizer-data.js. Every rule of thumb is in RULES. */
(() => {
  'use strict';

  const RULES = {
    // Room left around the load inside the oven, in feet
    offFloor: 10 / 12,     // Oven size guide: biggest parts 10" or more off the floor
    hangSpace: 1,          // Booth size guide: rack and hook take about 1' at the top
    endSpace: 1,           // ESTIMATE: 6" at each end and each side
    gap: 1,                // ESTIMATE: space between parts on the rack
    tierGap: 0.5,          // ESTIMATE: space between stacked rows
    tierMaxHeight: 3,      // ESTIMATE: only parts this short are hung in more than one row
    // Time
    cure: { sheet: 20, plate: 40, heavy: 60 }, // "Choosing your powder coating equipment": 20, 30-40, 45-60 minutes
    handling: 10,          // ESTIMATE: minutes to swap loads
    lostHours: 1,          // Throughput article: an hour or more is lost every shift
    // Heat needed by the metal
    btuPerLb: 40,          // Steel from 70 to 400 F: 0.12 BTU/lb-F x 330 F
    burnerShare: 0.5,      // ESTIMATE: share of burner output that reaches the parts
    holdMinutes: 10,       // "Choosing your powder coating equipment": 400 F for 10 minutes
    maxCure: 120,          // ESTIMATE: longest cure time worth recommending, in minutes
    // Booth
    boothExtraWidth: 2,    // Booth size guide: 2' to 6' wider than the oven
    boothSide: 2,          // FAQ: as little as 2' around the part is workable
    // Limits
    electricMax: [6, 6, 10],  // Gas and electric article: larger ovens are almost always gas
    customOven: [36, 48, 120], // Oven page: tallest, widest, longest custom oven
    lineFrom: 1000,        // Batch or automated article: thousands of similar parts per shift
  };

  const form = document.getElementById('sizer');
  const out = document.getElementById('matches');
  if (!form || !out) return;

  const OVENS = window.SIZER_DATA.ovens.flatMap(([h, w, rows]) => rows.map(([l, btu, cfm]) => ({ h, w, l, btu: btu * 1000, cfm, vol: h * w * l })));
  const BOOTHS = window.SIZER_DATA.booths.map(([h, w, l, cfm, hp, extL]) => ({ h, w, l, cfm, hp, extL: extL / 12, vol: h * w * l }));

  /* ---------- Formatting ---------- */
  const BOOTH_EXT_W = { 8: 8 + 4 / 12, 10: 10, 12: 12.5, 14: 14 + 2 / 12 }; // exterior widths on the live listings
  const ft = (n) => {
    const inches = Math.round(n * 12);
    const f = Math.floor(inches / 12);
    const i = inches % 12;
    return i ? (f ? `${f}′${i}″` : `${i}″`) : `${f}′`;
  };
  const size = (o) => `${ft(o.h)} H × ${ft(o.w)} W × ${ft(o.l)} L`;
  const num = (n) => Math.round(n).toLocaleString('en-US');
  const plural = (n, word) => `${num(n)} ${word}${n === 1 ? '' : 's'}`;

  /* ---------- Matching ---------- */
  const load = (oven, part) => {
    const tall = oven.h - RULES.offFloor - RULES.hangSpace;
    if (part.h > tall + 1e-6) return null;
    const rows = part.h <= RULES.tierMaxHeight ? Math.floor((tall + RULES.tierGap + 1e-6) / (part.h + RULES.tierGap)) : 1;
    let best = null;
    for (const [l, w] of [[part.l, part.w], [part.w, part.l]]) {
      if (l + RULES.endSpace > oven.l || w + RULES.endSpace > oven.w) continue;
      const along = Math.floor((oven.l - RULES.endSpace + RULES.gap + 1e-6) / (l + RULES.gap));
      const across = Math.floor((oven.w - RULES.endSpace + RULES.gap + 1e-6) / (w + RULES.gap));
      const count = along * across * rows;
      if (!best || count > best.count) best = { count, along, across, rows, l, w };
    }
    return best;
  };

  const rate = (oven, job) => {
    const fit = load(oven, job.part);
    if (!fit) return null;
    const run = (count) => {
      const base = RULES.cure[job.metal];
      const heat = job.weight && !electricOk(oven, job)
        ? (count * job.weight * RULES.btuPerLb) / (oven.btu * RULES.burnerShare) * 60 + RULES.holdMinutes : 0;
      const cure = Math.max(base, heat);
      const loads = Math.floor(((job.hours - RULES.lostHours) * 60) / (cure + RULES.handling));
      return { count, cure, loads, perDay: count * loads, heavy: heat > base };
    };
    // A heavy full load can take so long to heat that a part load gets more done.
    let best = null;
    for (let n = fit.count; n > 0; n -= 1) {
      const next = run(n);
      if (next.cure <= RULES.maxCure && (!best || next.perDay > best.perDay)) best = next;
      if (!next.heavy) break;
    }
    if (!best) return null;
    return { oven, fit, booth: pickBooth(oven, fit, false), ...best };
  };

  const electricOk = (oven, job) => job.fuel === 'Electric'
    && oven.h <= RULES.electricMax[0] && oven.w <= RULES.electricMax[1] && oven.l <= RULES.electricMax[2];

  // Short, wide ovens are awkward to load, so a longer one wins when it's close.
  const score = (o) => o.vol * (o.l < o.w ? 1.3 : 1);
  // Smallest oven and booth together: a long, narrow oven often needs a much bigger booth.
  const system = ({ oven, booth: b }) => score(oven) + b.h * b.w * b.l * (b.custom ? 1.2 : 1);
  const smallest = (list, by = system) => list.reduce((a, b) => (!a || by(b) < by(a) ? b : a), null);

  const pickBooth = (oven, fit, roomy) => {
    const good = BOOTHS.filter((b) => b.h >= oven.h && b.l >= oven.l && b.w >= oven.w + RULES.boothExtraWidth);
    const tall = good.filter((b) => b.h >= oven.h + 2);
    const vol = (b) => b.vol;
    const best = (roomy && smallest(tall, vol)) || smallest(good, vol);
    if (best) return { ...best };
    const longest = Math.max(...BOOTHS.map((b) => b.l));
    const close = smallest(BOOTHS.filter((b) => b.h >= oven.h && b.w >= oven.w
      && b.w >= fit.w + RULES.boothSide * 2
      && b.l >= Math.min(oven.l, longest) && b.l >= fit.l + RULES.boothSide * 2), vol);
    if (close) {
      const why = close.l < oven.l
        ? 'Shorter than the oven, so a full oven load is sprayed in more than one round.'
        : `Same width as the oven, which leaves at least ${ft((close.w - fit.w) / 2)} to work on each side of the part. Ask about a wider booth.`;
      return { ...close, note: why };
    }
    const l = Math.max(Math.ceil(oven.l / 5) * 5, Math.ceil((fit.l + RULES.boothSide * 2) / 5) * 5);
    return { h: oven.h, w: oven.w + RULES.boothExtraWidth, l, custom: true, note: 'Custom size: none of the booths listed online is big enough for this oven.' };
  };

  const recommend = (job) => {
    const fits = OVENS.map((o) => rate(o, job)).filter((r) => r && r.loads > 0);
    if (!fits.length) return { picks: [], tooBig: !OVENS.some((o) => load(o, job.part)) };
    const meets = (units) => fits.filter((r) => r.perDay * units >= job.perDay);
    let units = 1;
    while (units < 3 && !meets(units).length) units += 1;
    const able = meets(units);
    if (!able.length) {
      const top = fits.reduce((a, b) => (b.perDay > a.perDay || (b.perDay === a.perDay && score(b.oven) < score(a.oven)) ? b : a));
      return { picks: [], overVolume: true, top };
    }

    const best = smallest(able);
    const picks = [{ ...best, units, label: 'Best match' }];
    const o = best.oven;
    const bigger = able.filter((r) => r.oven.h >= o.h && r.oven.w >= o.w && r.oven.l >= o.l && r.oven.vol >= o.vol * 1.2);
    const faster = bigger.filter((r) => r.perDay >= best.perDay * 1.2);
    // One big part per load: the next size up helps with larger parts, even if output stays the same.
    const grow = smallest(best.count > 1 && faster.length ? faster : bigger);
    if (grow) picks.push({ ...grow, units, label: 'Room to grow', booth: pickBooth(grow.oven, grow.fit, true) });
    else picks.push({ ...best, units: units + 1, label: 'Room to grow' });
    const least = smallest(fits);
    if (units === 1 && least.oven.vol < o.vol * 0.85) {
      picks.push({ ...least, units: 1, label: 'Smallest that fits' });
    } else if (units > 1) {
      const one = fits.reduce((a, b) => (b.perDay > a.perDay || (b.perDay === a.perDay && score(b.oven) < score(a.oven)) ? b : a));
      if (one.oven !== o) picks.push({ ...one, units: 1, label: 'Start with one oven' });
    }
    return { picks, units };
  };

  /* ---------- Drawing ---------- */
  const rect = (x, y, w, h, cls) => `<rect class="${cls}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"/>`;
  const PERSON = 5.75;
  const person = (x, base) => `<g class="d-person"><circle cx="${x + 0.75}" cy="${base - PERSON + 0.45}" r=".45"/><path d="M${x + 0.1} ${base - 4.65}h1.3v2.3h-.25V${base}h-.8v-2.35h-.25z"/></g>`;

  const drawFront = ({ oven, booth, fit }, part) => {
    const top = Math.max(oven.h + 2, booth.h + 2);
    const base = top;
    const ovenW = oven.w + 1;
    const x2 = ovenW + 4.5;
    const total = x2 + booth.w + 0.4;
    const hung = (x, innerW, innerH) => {
      const pw = Math.min(fit.w, innerW);
      const px = x + (innerW - pw) / 2;
      const py = base - RULES.offFloor - part.h;
      return `<path class="d-hook" d="M${px + pw * 0.25} ${py}V${base - innerH}M${px + pw * 0.75} ${py}V${base - innerH}"/>${rect(px, py, pw, part.h, 'd-part')}`;
    };
    return `<svg viewBox="-.3 -.3 ${total + 0.6} ${top + 0.6}" preserveAspectRatio="xMinYMax" role="img" aria-label="Front view to scale: your part in the oven and in the booth, next to a person">
      ${rect(0, base - oven.h - 2, ovenW, oven.h + 2, 'd-shell')}${rect(0.5, base - oven.h, oven.w, oven.h, 'd-oven')}${hung(0.5, oven.w, oven.h)}
      ${person(ovenW + 1.5, base)}
      ${rect(x2, base - booth.h - 1.85, booth.w + 0.35, booth.h + 1.85, 'd-shell b')}${rect(x2 + 0.18, base - booth.h, booth.w, booth.h, 'd-booth')}${hung(x2 + 0.18, booth.w, booth.h)}
      <path class="d-floor" d="M-.3 ${base}H${total + 0.3}"/></svg>`;
  };

  const drawPlan = ({ oven, booth, fit, count }) => {
    const long = Math.max(oven.l + 1, booth.extL || booth.l + 4.5);
    const y2 = oven.w + 3;
    let parts = '';
    let left = count;
    const gapX = (oven.l - fit.along * fit.l) / (fit.along + 1);
    const gapY = (oven.w - fit.across * fit.w) / (fit.across + 1);
    for (let i = 0; i < fit.along; i += 1) {
      for (let j = 0; j < fit.across; j += 1) {
        if (left <= 0) break;
        parts += rect(0.5 + gapX + i * (fit.l + gapX), 0.5 + gapY + j * (fit.w + gapY), fit.l, fit.w, 'd-part');
        left -= fit.rows;
      }
    }
    return `<svg viewBox="-.3 -.3 ${long + 0.6} ${y2 + booth.w + 0.95}" preserveAspectRatio="xMinYMax" role="img" aria-label="Floor plan to scale: oven on top with one load, booth below">
      ${rect(0, 0, oven.l + 1, oven.w + 1, 'd-shell')}${rect(0.5, 0.5, oven.l, oven.w, 'd-oven')}${parts}
      ${rect(0, y2, booth.extL || booth.l + 4.4, booth.w + 0.35, 'd-shell b')}${rect(0.18, y2 + 0.18, booth.l, booth.w, 'd-booth')}</svg>`;
  };

  /* ---------- Results ---------- */
  const spec = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const title = (p) => `${p.units > 1 ? `${p.units} ovens, each ` : 'Oven '}${size(p.oven)}`;
  const boothTitle = (p) => `${p.booth.custom ? 'Custom booth' : 'Booth'} ${size(p.booth)}`;

  const reason = (p, job, best) => {
    const total = p.perDay * p.units;
    const each = p.units > 1 ? 'Each oven holds' : 'Holds';
    const run = `${each} ${p.count > 1 ? 'about ' : ''}${plural(p.count, 'part')} per load. At ${plural(p.loads, 'load')} a day${p.units > 1 ? ' per oven' : ''}, that’s about ${num(total)} parts.`;
    if (total < job.perDay) return `${run} That’s short of the ${num(job.perDay)} you need, so it only works with longer hours or a second oven later.`;
    if (p.label === 'Room to grow') {
      if (p.oven === best.oven) return `${run} There’s no larger standard oven that suits this part, so you’d grow by adding another.`;
      if (total <= best.perDay * best.units) return `${run} Output stays the same, with space for larger parts later.`;
      return `${run} The extra space covers busier days and larger parts.`;
    }
    return `${run} You need ${num(job.perDay)}.`;
  };

  const card = (p, i, job, best) => {
    const electric = electricOk(p.oven, job);
    const o = p.oven;
    const b = p.booth;
    return `<li class="match${i ? '' : ' is-best'}">
      <p class="tag">${p.label}</p>
      <h3>${title(p)} <span>+ ${boothTitle(p)}</span></h3>
      <p>${reason(p, job, best)}</p>
      <div class="views"><figure>${drawFront(p, job.part)}<figcaption>Front view. Oven left, booth right.</figcaption></figure>
      <figure>${drawPlan(p)}<figcaption>From above. Oven top, booth below.</figcaption></figure></div>
      <dl class="specs">
        ${spec('Oven exterior', `${ft(o.h + 2)} H × ${ft(o.w + 1)} W × ${ft(o.l + 1)} L`)}
        ${spec('Oven heat', electric ? 'Electric, sized with your quote' : `${num(o.btu)} BTU/hr max, ${num(o.cfm)}+ CFM`)}
        ${spec('Booth exterior', b.custom ? 'Set with your quote' : `${ft(BOOTH_EXT_W[b.w])} W × ${ft(b.extL)} L with exhaust`)}
        ${spec('Booth exhaust', b.custom ? 'Set with your quote' : `${num(b.cfm)} CFM, ${b.hp} HP fan`)}
        ${spec('Estimated cure time', `${num(p.cure)} minutes per load`)}
        ${job.weight ? spec('Load weight', `${num(p.count * job.weight)} lb`) : ''}
      </dl>
      ${b.note ? `<p class="hint">${b.note}</p>` : ''}
      ${p.units > 1 ? '<p class="hint">One booth is shown. With this many loads a day, you may need more than one.</p>' : ''}
      <button class="btn" type="button" data-pick="${i}">Get my 1-day quote</button>
    </li>`;
  };

  const notes = (job, result) => {
    const list = [];
    const best = result.picks[0];
    if (job.fuel === 'Electric' && best && !electricOk(best.oven, job)) {
      list.push(`You picked electric. Ovens larger than about 6′ × 6′ × 10′ are <a href="../how-do-gas-electric-powder-coating-ovens-work/">almost always heated by gas</a>, so these matches show gas specs. Your quote request will still say electric.`);
    }
    if (best && best.heavy) list.push('Weight sets the pace here. Loads this heavy take longer to reach curing temperature than the metal thickness alone suggests.');
    if (!job.weight) list.push('Add the part weight to check whether the burner can keep up with your load.');
    if (best && (job.perDay >= RULES.lineFrom || result.units > 1)) list.push('At this volume, compare a <a href="../automated-finishing-systems/">conveyorized line</a> too, especially if your parts are similar in size.');
    return list.length ? `<ul class="heads-up">${list.map((n) => `<li>${n}</li>`).join('')}</ul>` : '';
  };

  const special = (heading, text, link = '') => `<ul class="match-list"><li class="match is-best"><p class="tag">Custom system</p><h3>${heading}</h3><p>${text}</p>
    <div class="acts"><button class="btn" type="button" data-pick="custom">Get my 1-day quote</button>${link}</div></li></ul>`;

  /* ---------- Reading the form ---------- */
  const val = (name) => Math.max(0, parseFloat(form.elements[name].value) || 0);
  const read = () => {
    const dim = (k) => val(`${k}f`) + val(`${k}i`) / 12;
    let [l, w] = [dim('l'), dim('w')];
    if (w > l) [l, w] = [w, l];
    return {
      part: { l, w, h: dim('h') },
      weight: val('lb'),
      metal: form.elements.metal.value,
      perDay: Math.ceil(val('qty')),
      hours: Math.min(24, val('hours') || 8),
      fuel: form.elements.fuel.value,
      power: form.elements.power.value,
    };
  };

  const quote = document.getElementById('quote-form');
  const chosen = document.getElementById('chosen');
  const status = document.getElementById('status');
  const blank = out.innerHTML;
  let current = null;

  const fillQuote = (pick) => {
    const { job, result } = current;
    const p = pick === 'custom' ? null : result.picks[pick];
    const metal = form.elements.metal.selectedOptions[0].textContent;
    const facts = {
      System: p ? `${title(p)} + ${boothTitle(p)}` : 'Custom system',
      'Largest part': `${ft(job.part.l)} L × ${ft(job.part.w)} W × ${ft(job.part.h)} H`,
      'Part weight': job.weight ? `${num(job.weight)} lb` : 'Not given',
      Metal: metal,
      Volume: `${num(job.perDay)} parts a day, ${job.hours} hours`,
      'Fuel and power': `${job.fuel === 'Not sure' ? 'Fuel not sure' : job.fuel}, ${job.power === 'Not sure' ? 'power not sure' : job.power}`,
    };
    chosen.innerHTML = '';
    Object.entries(facts).forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      const hidden = document.createElement('input');
      dt.textContent = k;
      dd.textContent = v;
      hidden.type = 'hidden';
      hidden.name = k;
      hidden.value = v;
      row.append(dt, dd, hidden);
      chosen.append(row);
    });
    chosen.hidden = false;
  };

  // Once a system is in the quote form, later edits swap in the new best match.
  let picked = false;
  const syncQuote = () => {
    if (picked && current) fillQuote(current.result.picks.length ? 0 : 'custom');
    else { chosen.hidden = true; chosen.innerHTML = ''; }
  };

  const update = () => {
    const job = read();
    const ready = job.part.l && job.part.w && job.part.h && job.perDay;
    const query = new URLSearchParams([...new FormData(form)].filter(([, v]) => v)).toString();
    history.replaceState(null, '', ready ? `?${query}${location.hash}` : location.pathname + location.hash);
    if (!ready) {
      current = null;
      syncQuote();
      out.innerHTML = blank;
      status.textContent = '';
      return;
    }
    const result = job.hours > RULES.lostHours ? recommend(job) : { picks: [], noHours: true };
    current = { job, result };
    syncQuote();
    if (result.picks.length) {
      out.innerHTML = `${notes(job, result)}<ol class="match-list">${result.picks.map((p, i) => card(p, i, job, result.picks[0])).join('')}</ol>`;
      status.textContent = result.picks.length === 1 ? '1 match' : `${result.picks.length} matches`;
      return;
    }
    if (result.overVolume) {
      out.innerHTML = special('More than three batch ovens', `The largest useful standard oven would cure about ${num(result.top.perDay)} of your ${num(job.perDay)} parts a day. A conveyorized line is probably the better fit, and our team can size one with you.`, '<a class="btn btn-black" href="../automated-finishing-systems/">See automated systems</a>');
    } else if (result.tooBig) {
      const [h, w, l] = RULES.customOven;
      const { part } = job;
      const possible = part.h + RULES.offFloor + RULES.hangSpace <= h && part.w + RULES.endSpace <= w && part.l + RULES.endSpace <= l;
      out.innerHTML = possible
        ? special('Your part needs a custom oven', `It’s larger than our standard ovens can hold once you leave room around it. We build custom ovens up to ${h}′ tall, ${w}′ wide and over ${l}′ long.`, '<a class="btn btn-black" href="../custom-coating-equipment/">See custom equipment</a>')
        : special('Let’s talk through this one', 'A part this size is at or past the limits of the custom ovens we list. Check the measurements, or send them over and we’ll look at it with you.');
    } else {
      out.innerHTML = result.noHours || job.hours < 4
        ? special('Not enough hours for one load', 'We take an hour off each day for start-up and cleaning. Try more hours, or send us the details.')
        : special('This weight needs a closer look', 'A part this heavy would take too long to heat in our standard ovens. Send us the details and we’ll work out the heat system it needs.');
    }
    status.textContent = 'No standard match. See the custom option.';
  };

  /* ---------- Events ---------- */
  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!current) {
      const missing = ['lf', 'wf', 'hf'].find((n) => !(val(n) || val(n.replace('f', 'i')))) || 'qty';
      status.textContent = 'Enter the length, width, height and parts per day to see matches.';
      form.elements[missing].focus();
      return;
    }
    document.getElementById('results').scrollIntoView();
  });
  document.addEventListener('click', (e) => {
    const pick = e.target.closest('[data-pick]');
    if (pick) {
      picked = true;
      fillQuote(pick.dataset.pick === 'custom' ? 'custom' : Number(pick.dataset.pick));
      document.getElementById('quote').scrollIntoView();
      quote.elements.Name.focus({ preventScroll: true });
    }
    const example = e.target.closest('[data-example]');
    if (example) { restore(new URLSearchParams(example.dataset.example)); update(); }
  });

  const restore = (params) => {
    [...form.elements].forEach((el) => {
      if (!el.name || !params.has(el.name)) return;
      if (el.type === 'radio') el.checked = el.value === params.get(el.name);
      else if (el.tagName !== 'SELECT' || [...el.options].some((op) => op.value === params.get(el.name))) el.value = params.get(el.name);
    });
  };
  restore(new URLSearchParams(location.search));
  update();
  window.SIZER = { recommend, OVENS, BOOTHS, RULES };
})();
