(() => {
  'use strict';

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Hero slider ---------- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const DELAY = 9000; // keep in step with --slide-time in style.css
    const SWEEP = 1350;
    const slides = [...hero.querySelectorAll('.slide')];
    const tabs = [...hero.querySelectorAll('.tabs button')];
    const toggle = hero.querySelector('[data-toggle]');
    let index = 0;
    let timer = 0;
    let sweepTimer = 0;
    let wantsPlay = !reduceMotion.matches;

    const schedule = () => {
      clearTimeout(timer);
      const run = wantsPlay && !document.hidden;
      // Restart the progress bar together with the timer.
      hero.classList.remove('is-playing');
      if (run) {
        void hero.offsetWidth;
        hero.classList.add('is-playing');
        timer = setTimeout(() => go(index + 1), DELAY);
      }
      toggle.setAttribute('aria-label', wantsPlay ? 'Pause slideshow' : 'Play slideshow');
    };

    const go = (to, back = false) => {
      const next = (to + slides.length) % slides.length;
      if (next === index) return;
      clearTimeout(sweepTimer);
      hero.classList.remove('is-moving', 'is-back');
      slides.forEach((s) => s.classList.remove('is-leaving'));
      slides[index].classList.replace('is-active', 'is-leaving');
      slides[index].inert = true;
      tabs[index].removeAttribute('aria-current');

      index = next;
      void hero.offsetWidth; // restart the sweep if one was mid-flight
      slides[index].inert = false;
      slides[index].classList.add('is-active');
      tabs[index].setAttribute('aria-current', 'true');

      const settle = () => {
        slides.forEach((s) => s.classList.remove('is-leaving'));
        hero.classList.remove('is-coating');
      };
      if (reduceMotion.matches) {
        settle();
      } else {
        // is-moving stays on until the next change so text delays don't restart.
        hero.classList.add('is-moving');
        hero.classList.toggle('is-back', back);
        sweepTimer = setTimeout(settle, SWEEP);
      }
      schedule();
    };

    hero.querySelector('[data-prev]').addEventListener('click', () => go(index - 1, true));
    hero.querySelector('[data-next]').addEventListener('click', () => go(index + 1));
    toggle.addEventListener('click', () => { wantsPlay = !wantsPlay; schedule(); });
    tabs.forEach((tab, i) => tab.addEventListener('click', () => go(i, i < index)));
    document.addEventListener('visibilitychange', schedule);

    // Someone tabbing to a slide's links shouldn't have them pulled away.
    hero.querySelector('.slides').addEventListener('focusin', (e) => {
      if (wantsPlay && e.target.matches(':focus-visible')) { wantsPlay = false; schedule(); }
    });

    let startX = null;
    hero.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), dx > 0);
    }, { passive: true });

    schedule();
  }

  /* ---------- Navigation ---------- */
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const groups = [...document.querySelectorAll('.nav .has')];
  const setGroup = (li, on) => {
    li.classList.toggle('on', on);
    li.querySelector('button').setAttribute('aria-expanded', String(on));
  };
  const setNav = (on) => {
    nav.classList.toggle('on', on);
    burger.setAttribute('aria-expanded', String(on));
  };
  groups.forEach((li) => {
    li.querySelector('button').addEventListener('click', () => {
      const on = !li.classList.contains('on');
      groups.forEach((g) => setGroup(g, g === li && on));
    });
  });
  burger.addEventListener('click', () => setNav(!nav.classList.contains('on')));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) { groups.forEach((g) => setGroup(g, false)); setNav(false); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = groups.find((g) => g.classList.contains('on'));
    if (open) { setGroup(open, false); open.querySelector('button').focus(); }
    else if (nav.classList.contains('on')) { setNav(false); burger.focus(); }
  });

  /* ---------- Reviews ---------- */
  const track = document.querySelector('.track');
  document.querySelectorAll('[data-review]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = track.firstElementChild.offsetWidth + 16;
      const max = track.scrollWidth - track.clientWidth;
      const dir = Number(btn.dataset.review);
      let left = track.scrollLeft + dir * step;
      if (dir > 0 && track.scrollLeft >= max - 4) left = 0;
      if (dir < 0 && track.scrollLeft <= 4) left = max;
      track.scrollTo({ left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Forms ----------
     No backend here, so each form opens a pre-filled email to Reliant.
     Replace with the site's own form handler when this goes live. */
  document.querySelectorAll('form[data-mail]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const body = [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`).join('\n');
      location.href = `mailto:info@reliantfinishingsystems.com?subject=${encodeURIComponent(form.dataset.mail)}&body=${encodeURIComponent(body)}`;
    });
  });
})();
