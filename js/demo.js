/* Interactive product demo. Drop <div data-demo></div> on any page. Sample data only. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tenders = [
    ['4-laning of NH corridor, 42 km (EPC)', 'Highways authority · ₹ 612 Cr · closes in 9 days', 94],
    ['Water supply scheme, 6 towns', 'State water board · ₹ 238 Cr · closes in 14 days', 81],
    ['Major bridge over river, 1.2 km', 'State PWD · ₹ 164 Cr · closes in 5 days', 72],
    ['District hospital building', 'Health dept. · ₹ 96 Cr · closes in 21 days', 58]
  ];
  const lines = ['Scope: 4-laning of 42 km, EPC mode, 30 months', 'Eligibility: turnover ₹ 180 Cr, 1 similar work ₹ 245 Cr', 'Bid security: ₹ 6.1 Cr, valid 180 days', 'Liquidated damages: 0.05% per day, capped at 10%'];
  const boq = [['Excavation in soil', '18,400 m³', '142', '26.13'], ['Granular sub-base', '9,200 m³', '1,850', '170.20'], ['Wet mix macadam', '6,100 m³', '2,240', '136.64'], ['Dense bituminous macadam', '3,400 m³', '7,900', '268.60']];
  const cols = [['Discovered', [['Bridge, 1.2 km', 'Due in 5 days']]], ['Preparing', [['NH corridor, 42 km', 'Owner: Estimation'], ['Water supply, 6 towns', 'Owner: Technical']]], ['Submitted', [['Road widening', 'Filed 2 days ago']]], ['Won', [['Culvert package', '₹ 38 Cr awarded']]]];

  const html = `
  <div class="app" role="group" aria-label="CIVILTECH.AI product demo with sample data">
    <div class="chrome"><i></i><i></i><i></i><span>app.civiltech.ai</span></div>
    <div class="body">
      <div class="side" role="tablist">
        <button class="on" role="tab">Tender feed</button><button role="tab">Document AI</button><button role="tab">Estimate</button><button role="tab">Pipeline</button>
      </div>
      <div class="main">
        <div class="scr on"><h4>Matched tenders</h4><p class="meta">Ranked by fit with your profile</p>
          ${tenders.map((t, i) => `<div class="row" style="--i:${i}"><div><b>${t[0]}</b><small>${t[1]}</small></div><div class="match"><em>${t[2]}% match</em><div class="bar"><i style="--w:${t[2]}%"></i></div></div></div>`).join('')}
        </div>
        <div class="scr"><h4>Tender document analysis</h4><p class="meta">NIT, RFP and GCC read in 42 seconds</p>
          <div class="doc"><div class="page"><div class="scan"></div><p></p><p class="hl"></p><p></p><p></p><p class="hl"></p><p></p><p></p><p class="hl"></p><p></p></div>
          <div class="out">${lines.map((l, i) => `<div class="chip ${i === 3 ? 'warn' : 'ok'}"><small>${i === 3 ? 'Risk flagged' : 'Extracted'}</small><span data-type="${l}"></span></div>`).join('')}</div></div>
        </div>
        <div class="scr"><h4>Bid score and estimate</h4><p class="meta">Fit, margin and risk combined</p>
          <div class="score"><div class="ring"><svg viewBox="0 0 140 140" width="140" height="140"><circle class="t" cx="70" cy="70" r="60"/><circle class="v" cx="70" cy="70" r="60" data-p="86"/></svg><b data-count="86">0</b></div>
          <table><thead><tr><th>Item</th><th>Qty</th><th>Rate ₹</th><th>₹ lakh</th></tr></thead><tbody>${boq.map((r, i) => `<tr style="--i:${i}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="3">Sample total</td><td>601.57</td></tr></tfoot></table></div>
        </div>
        <div class="scr"><h4>Bid pipeline</h4><p class="meta">Every bid, owner and deadline in one place</p>
          <div class="kan">${cols.map(c => `<div><h5>${c[0]}</h5>${c[1].map((k, i) => `<div class="card ${c[0] === 'Won' ? 'won' : ''}" style="--i:${i}">${k[0]}<small>${k[1]}</small></div>`).join('')}</div>`).join('')}</div>
        </div>
      </div>
    </div>
  </div><p class="demo-note">Sample data for illustration.</p>`;

  document.querySelectorAll('[data-demo]').forEach(host => {
    host.innerHTML = html;
    const btns = [...host.querySelectorAll('.side button')], scrs = [...host.querySelectorAll('.scr')];
    let cur = 0, timer, hold = false, typing = 0;

    const typeAll = scr => {
      const id = ++typing;
      scr.querySelectorAll('[data-type]').forEach((el, n) => {
        const txt = el.dataset.type; el.textContent = reduce ? txt : '';
        if (reduce) return;
        let i = 0;
        setTimeout(function step() {
          if (id !== typing) return;
          el.classList.add('cur'); el.textContent = txt.slice(0, ++i);
          if (i < txt.length) setTimeout(step, 22); else el.classList.remove('cur');
        }, 500 + n * 900);
      });
    };
    const ring = scr => {
      const v = scr.querySelector('.v'), n = scr.querySelector('[data-count]');
      if (!v) return;
      const p = +v.dataset.p; v.style.strokeDashoffset = 377;
      requestAnimationFrame(() => requestAnimationFrame(() => v.style.strokeDashoffset = 377 * (1 - p / 100)));
      const t0 = performance.now();
      (function tick(t) { const k = reduce ? 1 : Math.min((t - t0) / 1600, 1); n.textContent = Math.round(p * k); if (k < 1) requestAnimationFrame(tick); })(t0);
    };
    const show = i => {
      cur = i;
      btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', j === i); });
      scrs.forEach((s, j) => s.classList.toggle('on', j === i));
      if (i === 1) typeAll(scrs[1]); if (i === 2) ring(scrs[2]);
    };
    btns.forEach((b, i) => b.addEventListener('click', () => { hold = true; show(i); }));
    if (reduce) return;
    new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = setInterval(() => !hold && show((cur + 1) % 4), 6500);
    }, { threshold: .35 }).observe(host);
  });
})();
