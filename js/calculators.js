/* Budget calculators on the product pages.
   <div data-calculator="roi"></div>   Batch vs. automated
   <div data-calculator="oven"></div>  Oven gas and monthly payment (needs sizer-data.js)
   Any starting value can be changed per page: data-price="70000" data-term="84".
   Every starting value and rule is in DEFAULTS and RULES. ESTIMATE marks the ones that
   did not come from Reliant and need Reliant's sign-off. */
(() => {
  'use strict';

  const DEFAULTS = {
    roi: {
      parts: 500,          // ESTIMATE: example volume
      hours: 8,
      days: 250,           // ESTIMATE: 50 five-day weeks
      wage: 33,            // BLS: $23.31 mean wage for coating operators (May 2023), benefits 30% of total pay cost (June 2026)
      priceB: 200000,      // "How much does an industrial-sized system cost": production systems from about $200,000 (2023)
      priceA: 800000,      // Same article: a line costs 3 to 10 times a batch system. ESTIMATE: 4 times
      crewB: 7,            // Same article: 6 to 9 people for batch
      crewA: 4,            // Same article: 3 to 5 people for a basic line
      area: 3,             // "Basics of powder coating coverage": example part
      powder: 5,           // Same article: example price per pound
      teB: 65,             // "Maximizing first-pass transfer efficiency": 60% to 70% baseline
      teA: 65,             // Same for both, so no saving is assumed
      careB: 2,            // ESTIMATE: yearly maintenance as % of price
      careA: 2,            // ESTIMATE: same rate, so the line's dollar cost is higher
      energyB: 25000,      // "Want to bring powder coating in-house": oven costs $10 to $15 an hour, over 2,000 hours
      energyA: 25000,      // ESTIMATE: same as batch until there is a quote
      years: 10,
    },
    oven: {
      cross: '8x8',
      long: 12.5,
      hours: 6,            // ESTIMATE
      days: 21,            // ESTIMATE: working days a month
      fuel: 'gas',
      gasPrice: 1.25,      // EIA: US commercial average $12.87 per 1,000 cu ft, August 2026
      share: 40,           // ESTIMATE: average burner output once the oven is hot
      bill: '',
      price: 50000,        // Homepage: gas ovens start at less than $50,000
      down: 10,            // ESTIMATE
      rate: 8,             // ESTIMATE: varies with credit
      term: 60,
    },
  };

  const RULES = {
    coverage: 192.3,       // Coverage article: sq ft per lb at 1 mil, specific gravity 1.0, no waste
    gravity: 1.5,          // Coverage article: example powder
    mils: 2,               // Coverage article: example film thickness
    warmUp: 0.25,          // Airflow article: 10 to 15 minutes to reach 400 F, burner at full output
    btu: { gas: 100000, propane: 91452 }, // per therm, per gallon
    fuelPrice: { gas: 1.25, propane: 2.8 }, // EIA: propane US residential average $2.82 a gallon, December 21, 2026
  };

  /* ---------- Formatting ---------- */
  const usd = (n, cents = 0) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: cents, maximumFractionDigits: cents })}`;
  // Calculated totals: nearest $100 once they pass $10,000, so they don't look exact
  const about = (n) => usd(Math.abs(n) >= 10000 ? Math.round(n / 100) * 100 : n);
  const short = (n) => (n >= 1e6 ? `$${(n / 1e6).toFixed(n % 1e6 ? 1 : 0)}M` : `$${Math.round(n / 1000)}K`);
  const ft = (n) => (n % 1 ? `${Math.floor(n)}′${Math.round((n % 1) * 12)}″` : `${n}′`);
  const span = (years) => {
    const months = Math.max(1, Math.round(years * 12));
    return months < 24 ? `${months} month${months === 1 ? '' : 's'}` : `${years.toFixed(1)} years`;
  };

  /* ---------- Math ---------- */
  const roi = (v) => {
    const partsYear = v.parts * v.days;
    const side = (k) => {
      const perPound = (RULES.coverage / RULES.gravity / RULES.mils) * (Math.max(1, v[`te${k}`]) / 100);
      const labor = v[`crew${k}`] * v.hours * v.days * v.wage;
      const powder = (partsYear * v.area / perPound) * v.powder;
      const care = v[`price${k}`] * v[`care${k}`] / 100;
      const energy = v[`energy${k}`];
      const yearly = labor + powder + care + energy;
      const total = v[`price${k}`] + yearly * v.years;
      return { price: v[`price${k}`], labor, powder, care, energy, yearly, total, perPart: partsYear ? total / (partsYear * v.years) : null };
    };
    const batch = side('B');
    const line = side('A');
    const extra = line.price - batch.price;
    const saving = batch.yearly - line.yearly;
    return { batch, line, extra, saving, payback: extra > 0 && saving > 0 ? extra / saving : null };
  };

  const oven = (v, burner) => {
    const warm = Math.min(v.hours, RULES.warmUp);
    const btuDay = burner * (warm + (v.hours - warm) * v.share / 100);
    const units = btuDay / RULES.btu[v.fuel] * v.days;
    const gas = units * v.gasPrice;
    const financed = v.price * (1 - v.down / 100);
    const r = v.rate / 1200;
    const payment = r ? financed * r / (1 - (1 + r) ** -v.term) : financed / v.term;
    const month = gas + payment;
    const hours = v.hours * v.days;
    return { units, gas, financed, payment, month, hourly: hours ? gas / hours : 0, daily: v.days ? month / v.days : 0, interest: payment * v.term - financed };
  };

  /* ---------- Form pieces ---------- */
  const box = (name, label, { pre = '', post = '', max = 1e9 } = {}) =>
    `<span class="box${pre ? ' has-pre' : ''}">${pre ? `<i aria-hidden="true">${pre}</i>` : ''}<input name="${name}" aria-label="${label}" inputmode="decimal" autocomplete="off" data-max="${max}">${post ? `<i class="post" aria-hidden="true">${post}</i>` : ''}</span>`;
  const row = (name, label, opt = {}) => `<div class="calc-row"><span>${label}${opt.hint ? `<small>${opt.hint}</small>` : ''}</span>${opt.html || box(name, label, opt)}</div>`;
  const pair = (name, label, opt = {}) => `<div class="calc-row two"><span>${label}${opt.hint ? `<small>${opt.hint}</small>` : ''}</span>${box(`${name}B`, `${label}, batch`, opt)}${box(`${name}A`, `${label}, automated`, opt)}</div>`;
  const pick = (name, label, options) => `<select name="${name}" aria-label="${label}">${options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
  const actions = `<div class="calc-acts"><button class="btn" type="button" data-do="quote">Get a quote with these numbers</button>
    <button class="btn btn-black" type="button" data-do="print">Print or save PDF</button>
    <button class="btn btn-black" type="button" data-do="link">Copy link</button></div><p class="calc-said" role="status"></p>`;

  const VIEWS = {
    roi: {
      name: 'Batch vs. automated estimate',
      form: () => `
        <fieldset><legend>Your operation</legend>
          ${row('parts', 'Parts per day')}
          ${row('hours', 'Hours per day', { max: 24 })}
          ${row('days', 'Working days per year', { max: 366 })}
          ${row('wage', 'Labor cost per hour', { pre: '$', hint: 'Pay plus taxes and benefits' })}
        </fieldset>
        <fieldset><legend>The two systems</legend>
          <div class="calc-row two calc-heads" aria-hidden="true"><span></span><b>Batch</b><b>Automated</b></div>
          ${pair('price', 'Installed price', { pre: '$', hint: 'A line often costs 3 to 10 times more' })}
          ${pair('crew', 'People to run it', { max: 500, hint: 'Typically 6–9 and 3–5' })}
        </fieldset>
        <details><summary>Powder, maintenance and energy</summary>
          ${row('area', 'Coated area per part', { post: 'sq ft' })}
          ${row('powder', 'Powder price per pound', { pre: '$' })}
          <div class="calc-row two calc-heads" aria-hidden="true"><span></span><b>Batch</b><b>Automated</b></div>
          ${pair('te', 'Transfer efficiency', { post: '%', max: 100, hint: '60–70% is a fair baseline' })}
          ${pair('care', 'Yearly maintenance', { post: '%', max: 100, hint: 'Share of the installed price' })}
          ${pair('energy', 'Energy per year', { pre: '$' })}
        </details>
        ${row('years', 'Compare over', { html: pick('years', 'Years to compare', [[5, '5 years'], [10, '10 years'], [15, '15 years']]) })}`,
      sources: `<ul>
        <li><strong>Prices:</strong> our <a href="../how-much-does-an-industrial-sized-powder-coating-system-cost/">system cost guide</a> puts production systems at about $200,000 to $2,000,000 installed in 2023, with automated lines at 3 to 10 times the price of batch. We start at 4 times. Building work and utility hookups are extra.</li>
        <li><strong>People:</strong> the same guide gives 6 to 9 for batch and 3 to 5 for a basic line.</li>
        <li><strong>Labor cost:</strong> about $23 an hour in pay for coating operators, plus benefits, from US Bureau of Labor Statistics averages.</li>
        <li><strong>Powder:</strong> uses our <a href="../the-basics-of-powder-coating-coverage/">coverage formula</a> with a 2 mil film and 1.5 specific gravity. <a href="../maximizing-powder-coating-first-pass-transfer-efficiency-8-essential-factors/">Transfer efficiency</a> starts the same for both.</li>
        <li><strong>Maintenance:</strong> 2% of the price a year is a planning assumption.</li>
        <li><strong>Energy:</strong> $12.50 an hour for a midsize oven, for 2,000 hours a year. It starts the same for both.</li>
        <li><strong>Not included:</strong> loan interest, taxes, training, <a href="../the-instant-powder-coating-system-expert-how-to-reduce-rework-in-a-powder-coating-operation/">rework</a> and downtime. It also assumes both systems can keep up with your volume, so <a href="../the-instant-powder-coating-system-expert-how-to-calculate-powder-coating-throughput-real-finishing-capacity/">check your throughput</a> first.</li></ul>`,
      draw(v) {
        const r = roi(v);
        const { batch: b, line: a } = r;
        let big = 'No payback';
        let text;
        if (r.payback) {
          big = span(r.payback);
          text = `for the automated line to pay back its extra ${usd(r.extra)}. It costs ${about(r.saving)} a year less to run.`;
        } else if (r.extra > 0) {
          text = `The automated line costs ${usd(r.extra)} more to buy and ${r.saving ? `${about(-r.saving)} a year more` : 'the same'} to run. Batch is the better buy on these numbers.`;
        } else if (r.saving >= 0) {
          big = 'Automated wins';
          text = 'It costs no more to buy or run on these numbers. Check the price you entered.';
        } else {
          big = span(r.extra / r.saving);
          text = `before the batch system’s lower running costs make up its higher price. It costs ${about(-r.saving)} a year less to run.`;
        }
        const line = (label, x, y, cls = '') => `<tr${cls}><th scope="row">${label}</th><td>${x}</td><td>${y}</td></tr>`;
        const money = (label, k, cls) => line(label, about(b[k]), about(a[k]), cls);
        return {
          html: `<p class="calc-big"><strong>${big}</strong> ${text}</p>
            <figure class="calc-chart"><figcaption>Total spent, purchase plus running costs</figcaption><div data-plot></div></figure>
            <table><thead><tr><td></td><th scope="col">Batch</th><th scope="col">Automated</th></tr></thead><tbody>
            ${line('Installed price', usd(b.price), usd(a.price))}${money('Labor per year', 'labor')}${money('Powder per year', 'powder')}${money('Maintenance per year', 'care')}${money('Energy per year', 'energy')}
            ${money('Running cost per year', 'yearly', ' class="sum"')}${money(`Total over ${v.years} years`, 'total', ' class="sum"')}
            ${b.perPart === null ? '' : line('Cost per part', usd(b.perPart, 2), usd(a.perPart, 2), ' class="sum"')}</tbody></table>`,
          plot: { years: v.years, batch: b, line: a, cross: r.extra * r.saving > 0 ? r.extra / r.saving : null },
          facts: {
            Volume: `${v.parts.toLocaleString('en-US')} parts a day, ${v.hours} hours, ${v.days} days a year`,
            'Batch system': `${usd(b.price)} installed, ${v.crewB} people, ${about(b.yearly)} a year to run`,
            'Automated line': `${usd(a.price)} installed, ${v.crewA} people, ${about(a.yearly)} a year to run`,
            'Estimated result': r.payback ? `Automated pays back in ${span(r.payback)}` : big,
          },
        };
      },
    },

    oven: {
      name: 'Oven gas and payment estimate',
      form: () => `
        <fieldset><legend>Oven and gas</legend>
          ${row('cross', 'Height × width', { hint: 'Inside the oven', html: pick('cross', 'Oven height and width', window.SIZER_DATA.ovens.map(([h, w]) => [`${h}x${w}`, `${h}′ × ${w}′`])) })}
          ${row('long', 'Length', { html: pick('long', 'Oven length', []) })}
          ${row('hours', 'Hours per day', { max: 24 })}
          ${row('days', 'Days per month', { max: 31 })}
          ${row('fuel', 'Fuel', { html: pick('fuel', 'Fuel', [['gas', 'Natural gas'], ['propane', 'Propane']]) })}
          ${row('gasPrice', '<span data-unit></span>', { pre: '$', hint: 'From your utility bill' }).replace(/aria-label="[^"]*"/, 'aria-label="Fuel price"')}
          ${row('share', 'Average burner output', { post: '%', max: 100, hint: 'Once the oven is hot' })}
          ${row('bill', 'Your oven gas bill now', { pre: '$', hint: 'Per month, optional' })}
        </fieldset>
        <fieldset><legend>Financing</legend>
          ${row('price', 'Equipment price', { pre: '$', hint: '<span data-pricehint></span>' })}
          ${row('down', 'Down payment', { post: '%', max: 100 })}
          ${row('rate', 'Interest rate', { post: '%', max: 100, hint: 'Yearly, depends on your credit' })}
          ${row('term', 'Term', { html: pick('term', 'Loan term', [36, 48, 60, 72, 84].map((m) => [m, `${m} months`])) })}
        </fieldset>`,
      sources: `<ul>
        <li><strong>Gas:</strong> the burner rating of the standard oven you pick, at full output for a 15-minute warm-up and at the average output you set after that. The 40% average is a planning assumption. Heavy loads and frequent door openings use more.</li>
        <li><strong>Fuel price:</strong> starts near the US average for businesses on natural gas ($1.25 a therm), or for homes on propane ($2.80 a gallon), from US Energy Information Administration data for late 2026.</li>
        <li><strong>Price:</strong> our gas-fueled ovens start at less than $50,000 and our powder spray booths at less than $20,000. Larger sizes cost more.</li>
        <li><strong>Payment:</strong> a standard fixed-rate loan. The rate and down payment are planning assumptions, not an offer of credit.</li>
        <li><strong>Not included:</strong> electricity for fans, freight, installation, taxes and lender fees.</li></ul>`,
      draw(v) {
        const [h, w] = v.cross.split('x').map(Number);
        const burner = window.SIZER_DATA.ovens.find((o) => o[0] === h && o[1] === w)[2].find((o) => o[0] === v.long)[1] * 1000;
        const r = oven(v, burner);
        const unit = v.fuel === 'gas' ? 'therms' : 'gallons';
        const size = `${ft(h)} H × ${ft(w)} W × ${ft(v.long)} L`;
        const line = (label, value, cls = '') => `<tr${cls}><th scope="row">${label}</th><td>${value}</td></tr>`;
        const gap = v.bill - r.gas;
        return {
          html: `<p class="calc-big"><strong>${usd(r.month)}<span> a month</span></strong> for the payment and oven gas together${r.daily ? `, or ${usd(r.daily)} per working day` : ''}.</p>
            <table><tbody>
            ${line('Monthly payment', usd(r.payment))}${line('Oven gas per month', usd(r.gas))}${line('Total per month', usd(r.month), ' class="sum"')}</tbody></table>
            <table><tbody>
            ${line('Burner rating', `${(burner / 1000).toLocaleString('en-US')},000 BTU/hr`)}${line('Fuel used per month', `${Math.round(r.units).toLocaleString('en-US')} ${unit}`)}${line('Gas cost per hour', usd(r.hourly, 2))}
            ${line('Down payment', usd(v.price - r.financed))}${line('Amount financed', usd(r.financed))}${line('Interest over the term', usd(r.interest))}</tbody></table>
            ${v.bill ? `<p class="calc-note">${Math.abs(gap) < 1 ? 'That matches your bill now.' : `That gas estimate is <strong>${usd(Math.abs(gap))} a month ${gap > 0 ? 'less' : 'more'}</strong> than your bill now.`} It’s only a fair comparison if the hours, loads and oven size are similar.</p>` : ''}`,
          facts: {
            Oven: `${size}, ${v.fuel === 'gas' ? 'natural gas' : 'propane'}`,
            Use: `${v.hours} hours a day, ${v.days} days a month`,
            'Budget entered': `${usd(v.price)}, ${v.down}% down, ${v.rate}% over ${v.term} months`,
            'Estimated result': `${usd(r.payment)} payment + ${usd(r.gas)} gas a month`,
          },
        };
      },
    },
  };

  /* ---------- Chart ---------- */
  const plot = (el, { years, batch, line, cross }) => {
    const W = Math.max(260, el.clientWidth);
    const H = 250;
    const m = { t: 14, r: 88, b: 28, l: 50 };
    const at = (s, y) => s.price + s.yearly * y;
    const top = Math.max(at(batch, years), at(line, years), 1);
    const raw = top / 4;
    const mag = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].find((n) => n * mag >= raw) * mag;
    const max = Math.ceil(top / step) * step;
    const x = (y) => m.l + (y / years) * (W - m.l - m.r);
    const y = (n) => H - m.b - (n / max) * (H - m.t - m.b);
    const rows = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step);
    const ticks = Array.from({ length: years + 1 }, (_, i) => i).filter((i) => i % (years > 5 ? years / 5 : 1) === 0);
    const path = (s) => `M${x(0)} ${y(s.price)}L${x(years)} ${y(at(s, years))}`;
    let [yb, ya] = [y(at(batch, years)), y(at(line, years))];
    if (Math.abs(yb - ya) < 18) { const mid = (yb + ya) / 2; const up = yb <= ya ? -9 : 9; yb = mid + up; ya = mid - up; }
    const shown = cross !== null && cross <= years;
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Total spent over ${years} years. Batch reaches ${about(at(batch, years))}, automated reaches ${about(at(line, years))}.${shown ? ` The lines cross at ${span(cross)}.` : ''}">
      ${rows.map((n) => `<path class="g" d="M${m.l} ${y(n)}H${W - m.r}"/><text x="${m.l - 8}" y="${y(n) + 4}" text-anchor="end">${n ? short(n) : '$0'}</text>`).join('')}
      ${ticks.map((t) => `<text x="${x(t)}" y="${H - 6}" text-anchor="middle">${t ? t : 'Start'}</text>`).join('')}
      <text x="${W - m.r + 10}" y="${H - 6}">years</text>
      <path class="b" d="${path(batch)}"/><path class="a" d="${path(line)}"/>
      ${shown ? `<circle cx="${x(cross)}" cy="${y(at(batch, cross))}" r="6"/>` : ''}
      <text class="n" x="${W - m.r + 8}" y="${yb + 4}">Batch</text><text class="n" x="${W - m.r + 8}" y="${ya + 4}">Automated</text>
      <path class="h" d="" /></svg><p class="calc-tip" hidden></p>`;
    const tip = el.querySelector('.calc-tip');
    const hair = el.querySelector('.h');
    el.onpointermove = (e) => {
      const yr = Math.min(years, Math.max(0, Math.round((e.clientX - el.getBoundingClientRect().left - m.l) / (W - m.l - m.r) * years)));
      hair.setAttribute('d', `M${x(yr)} ${m.t}V${H - m.b}`);
      tip.innerHTML = `<b>${yr ? `Year ${yr}` : 'Start'}</b>Batch ${about(at(batch, yr))}<br>Automated ${about(at(line, yr))}`;
      tip.hidden = false;
      tip.style.left = `${Math.min(W - tip.offsetWidth, Math.max(0, x(yr) + (yr > years / 2 ? -tip.offsetWidth - 10 : 10)))}px`;
    };
    el.onpointerleave = () => { tip.hidden = true; hair.setAttribute('d', ''); };
  };

  /* ---------- Set up ---------- */
  document.querySelectorAll('[data-calculator]').forEach((root) => {
    const kind = root.dataset.calculator;
    const view = VIEWS[kind];
    const start = { ...DEFAULTS[kind] };
    Object.keys(start).forEach((k) => { if (root.dataset[k.toLowerCase()]) start[k] = root.dataset[k.toLowerCase()]; });
    const linked = new URLSearchParams(location.search);
    const fromLink = Object.keys(start).some((k) => linked.has(k));

    root.innerHTML = `<p class="calc-print"><strong>Reliant Finishing Systems</strong> · (256) 513-6139 · reliantfinishingsystems.com</p><form class="calc-form" novalidate>${view.form()}</form>
      <div class="calc-out"><div data-result></div>${actions}
      <details class="calc-src"><summary>Where these numbers come from</summary><div class="prose">${view.sources}</div></details>
      <p class="calc-fine">Planning estimate only, not a quote.</p></div>`;
    const form = root.querySelector('form');
    const f = form.elements;
    const result = root.querySelector('[data-result]');
    const said = root.querySelector('.calc-said');

    const number = (el) => Math.min(Number(el.dataset.max) || Infinity, parseFloat(el.value.replace(/[^\d.]/g, '')) || 0);
    const tidy = (el) => {
      if (el.tagName !== 'INPUT' || (el.name === 'bill' && !el.value.trim())) return;
      const n = number(el);
      el.value = n.toLocaleString('en-US', { minimumFractionDigits: el.name === 'gasPrice' ? 2 : 0, maximumFractionDigits: 2 });
    };
    const lengths = () => {
      if (kind !== 'oven') return;
      const [h, w] = f.cross.value.split('x').map(Number);
      const list = window.SIZER_DATA.ovens.find((o) => o[0] === h && o[1] === w)[2];
      const keep = Number(f.long.value || start.long);
      f.long.innerHTML = list.map(([l]) => `<option value="${l}">${ft(l)}</option>`).join('');
      f.long.value = list.reduce((best, [l]) => (Math.abs(l - keep) < Math.abs(best - keep) ? l : best), list[0][0]);
    };
    const set = (k, value) => {
      const el = f[k];
      if (el.tagName === 'SELECT' && ![...el.options].some((o) => o.value === String(value))) return;
      el.value = value;
      tidy(el);
    };
    Object.entries(start).forEach(([k, v]) => { if (k !== 'long') set(k, v); });
    // Skip the length until the size it belongs to is known
    Object.keys(start).forEach((k) => { if (k !== 'long' && linked.has(k)) set(k, linked.get(k)); });
    if (kind === 'oven') {
      if (linked.has('fuel') && !linked.has('gasPrice')) set('gasPrice', RULES.fuelPrice[f.fuel.value]);
      lengths();
      set('long', linked.has('long') ? linked.get('long') : start.long);
    }

    const read = () => Object.fromEntries(Object.keys(start).map((k) => {
      const el = f[k];
      if (el.tagName === 'INPUT') return [k, number(el)];
      return [k, Number.isNaN(Number(el.value)) ? el.value : Number(el.value)];
    }));

    const target = document.querySelector('#quote form[data-mail]');
    let attached = null;
    const attach = (facts) => {
      attached.innerHTML = '';
      Object.entries({ Calculator: view.name, ...facts }).forEach(([k, v]) => {
        const div = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        const hidden = Object.assign(document.createElement('input'), { type: 'hidden', name: k, value: v });
        dt.textContent = k;
        dd.textContent = v;
        div.append(dt, dd, hidden);
        attached.append(div);
      });
    };

    let now;
    const update = () => {
      if (kind === 'oven') {
        root.querySelector('[data-unit]').textContent = f.fuel.value === 'gas' ? 'Gas price per therm' : 'Propane price per gallon';
        root.querySelector('[data-pricehint]').textContent = number(f.price) === Number(start.price)
          ? 'Starting price. Larger sizes cost more.' : 'The price you entered';
      }
      now = view.draw(read());
      result.innerHTML = now.html;
      if (now.plot) plot(result.querySelector('[data-plot]'), now.plot);
      if (attached) attach(now.facts);
      said.textContent = '';
    };

    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('focusin', (e) => { if (e.target.tagName === 'INPUT') e.target.select(); });
    form.addEventListener('focusout', (e) => tidy(e.target));
    form.addEventListener('input', (e) => {
      if (e.target.name === 'cross') lengths();
      if (e.target.name === 'fuel') { f.gasPrice.value = RULES.fuelPrice[f.fuel.value]; tidy(f.gasPrice); }
      update();
    });
    root.addEventListener('click', async (e) => {
      const action = e.target.closest('[data-do]')?.dataset.do;
      if (action === 'quote' && target) {
        if (!attached) {
          attached = document.createElement('dl');
          attached.className = 'calc-facts';
          target.prepend(attached);
        }
        attach(now.facts);
        document.getElementById('quote').scrollIntoView();
        target.elements.Name.focus({ preventScroll: true });
      }
      if (action === 'print') window.print();
      if (action === 'link') {
        const query = new URLSearchParams(Object.entries(read()).filter(([k, v]) => k !== 'bill' || v));
        const url = `${location.origin === 'null' ? '' : location.origin}${location.pathname}?${query}#calculator`;
        try {
          await navigator.clipboard.writeText(url);
          said.textContent = 'Link copied. It opens this page with your numbers filled in.';
        } catch {
          history.replaceState(null, '', url);
          said.textContent = 'Your numbers are now in this page’s address. Copy it from the address bar.';
        }
      }
    });
    // Printing gives a summary of the calculator, not the whole product page
    let opened = [];
    window.addEventListener('beforeprint', () => {
      document.body.classList.add('print-calc');
      opened = [...root.querySelectorAll('details:not([open])')];
      opened.forEach((d) => { d.open = true; });
      if (now.plot) { const el = result.querySelector('[data-plot]'); el.style.width = '620px'; plot(el, now.plot); }
    });
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('print-calc');
      opened.forEach((d) => { d.open = false; });
      if (now.plot) { result.querySelector('[data-plot]').style.width = ''; plot(result.querySelector('[data-plot]'), now.plot); }
    });

    update();
    let width = root.clientWidth;
    new ResizeObserver(() => {
      if (root.clientWidth === width || !now.plot || document.body.classList.contains('print-calc')) return;
      width = root.clientWidth;
      plot(result.querySelector('[data-plot]'), now.plot);
    }).observe(root);
    if (fromLink || location.hash === '#calculator') document.getElementById('calculator').scrollIntoView();
  });
  window.CALCULATORS = { roi, oven, DEFAULTS };
})();
