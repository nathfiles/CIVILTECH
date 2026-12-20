(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Sticky header
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  const btn = $('.menu-btn'), nav = $('#nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // Feature tabs
  const tabs = $$('.tabs [role=tab]'), panels = $$('.panel');
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    panels.forEach((p, j) => p.classList.toggle('show', i === j));
  }));

  // Hero: flowing terrain contour lines
  const cv = $('#contours') || document.createElement('canvas'), ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !$('#contours');
  let W, H, t = 0, raf;
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const n = W < 600 ? 14 : 22;
    for (let i = 0; i < n; i++) {
      ctx.beginPath();
      const y0 = H * (0.12 + i / n * 0.95);
      for (let x = 0; x <= W; x += 12) {
        const y = y0 + Math.sin(x * 0.004 + i * 0.35 + t) * 26 + Math.sin(x * 0.011 - t * 1.3 + i) * 9;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = i % 5 === 0 ? 'rgba(232,181,58,.45)' : 'rgba(150,170,230,.16)';
      ctx.lineWidth = i % 5 === 0 ? 1.4 : 1;
      ctx.stroke();
    }
    if (!still) { t += 0.004; raf = requestAnimationFrame(draw); }
  };
  size(); draw();
  addEventListener('resize', () => { size(); if (still) draw(); });
  document.addEventListener('visibilitychange', () => {
    if (still) return;
    document.hidden ? cancelAnimationFrame(raf) : draw();
  });

  // Lead form (opens email client until you connect a backend)
  const form = $('#lead') || document.createElement('form'), note = $('.note', form) || {};
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email)) {
      note.textContent = 'Enter your name and a valid work email.'; return;
    }
    const body = `Name: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\n\n${d.msg}`;
    location.href = `mailto:connect@sbl.ltd?subject=${encodeURIComponent('CIVILTECH.AI demo request')}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app to send the request.';
  });

  $('#yr').textContent = new Date().getFullYear();
})();
