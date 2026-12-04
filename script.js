(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IMG = n => `assets/img/${n}.webp`;

  /* ---------- DATA (from the Glims Facebook page) ---------- */
  const BRANCHES = [
    { id: 'tapuac', name: 'Dagupan · Tapuac', short: 'Tapuac', addr: 'Tapuac St., Dagupan City, Pangasinan', open: 9.5, close: 18.5, phones: ['0917 583 4933', '(075) 633 5520'], sms: '09175834933', q: 'Glims Skin and Body Clinic Tapuac Dagupan City' },
    { id: 'arellano', name: 'Dagupan · One Grande Arellano', short: 'Arellano', addr: 'Shop 3, One Grande Building, Arellano St., Dagupan City', open: 9.5, close: 18.5, phones: ['0917 583 4933', '(075) 202 0456'], sms: '09175834933', q: 'One Grande Building Arellano Street Dagupan City' },
    { id: 'urdaneta', name: 'Urdaneta · The Grounds', short: 'Urdaneta', addr: 'The Grounds, Bypass Rd., Urdaneta City, Pangasinan', open: 10, close: 19, phones: ['0917 878 4933'], sms: '09178784933', q: 'The Grounds Bypass Road Urdaneta City Pangasinan' }
  ];

  const T = {
    facials: { label: 'Facials', items: [
      ['AcneLuxx Facial', 'Acne care', 'A facial for acne-prone skin. See the before-and-afters in our results.'],
      ['Acne Out Luxx', 'Acne care', 'Another acne-focused treatment for clearer-looking skin.'],
      ['Acne Gone Facial', 'Acne care', 'One client saw a visible change in just 2 sessions.'],
      ['Aqua Reboot Facial', 'New', 'Our newest facial, to refresh your regular skin-care routine.'],
      ['Dermalux Facial', 'Glow', 'A facial for radiant skin, and a confidence boost too.'],
      ['Skin Reboot with Exosomes Facial', 'Renewal', 'A reboot facial with exosomes for tired-looking skin.'],
      ['Nanosure Whitening Laser Facial', 'Glow', 'For that lit-from-within glow. Pair it with Nanosure underarms in one visit.'],
      ['Jet Peel', 'Hydration', 'Hydration pushed into the skin with an oxygen jet, not just moisturizer on top.'],
      ['Celluma PRO Red Light', 'LED', 'Red light helps skin look brighter and more rejuvenated.']
    ] },
    lasers: { label: 'Lasers & devices', items: [
      ['Pico Iris', 'New', 'Our newest pico laser. Ask us what it can do for your skin.'],
      ['Pico Laser', 'Laser', 'A popular laser treatment at Glims. Your skin is assessed first.'],
      ['CO2 Laser', 'Laser', 'Talk with our team about CO2 laser options for your skin concerns.'],
      ['HYCOOX', 'New', 'One of our newest machines. Dra. Gissle trained hands-on before launching it.'],
      ['Vivace', 'Collagen', 'Helps jumpstart collagen production for visible skin renewal.'],
      ['Microneedling', 'Texture', 'Can soften wrinkles, tighten the look of pores and improve acne scars.'],
      ['Nanosure Porcelain White Laser', 'Underarms & neck', 'For smoother, brighter-looking underarms and other dark areas.'],
      ['Diode Sheer Ultima Pro Hair Removal', 'Hair removal', 'Less regrowth and no razor bumps. Consistency is part of the process.'],
      ['IPL Hair Removal', 'Hair removal', 'IPL for underarm hair removal.']
    ] },
    inject: { label: 'Boosters & injectables', items: [
      ['Profhilo', 'Skin booster', 'Injectable skincare, not a filler. It improves hydration and skin quality without changing your features.'],
      ['Profhilo + Botox', 'Combination', 'Profhilo restores hydration and skin quality, while Botox smooths dynamic lines.'],
      ['Botox', 'Lines', 'Smooths dynamic expression lines.'],
      ['SkinFill Bacio (lips)', 'Lips', 'Vitamin B12 + hyaluronic acid to hydrate lips from within. No duck lips, no downtime.'],
      ['NCTF 135HA', 'Skin booster', 'Preventive or restorative care for natural, subtle rejuvenation and healthier, glowing skin.'],
      ['Exosomes', 'Regenerative', 'Supports cellular repair and collagen for better skin texture.'],
      ['Rejuran', 'Repair', 'Part of our tailored skin-repair options, from NCTF to exosomes.'],
      ['Whitening Infusion', 'Glow', 'For a brighter, more even-looking complexion.'],
      ['Dermal Fillers', 'Contour', 'Ask about filler options during your consultation.']
    ] },
    body: { label: 'Body & wellness', items: [
      ['Venus Legacy', 'Body', 'For firmer, smoother-looking arms and tummy.'],
      ['Muscle Sculpt', 'Body', 'Body sculpting at Glims. Ask us if it suits your goals.'],
      ['Medical Weight Loss', 'Doctor-guided', 'Assessment, support, adjustment and progress. Medical, personalized and careful, never rushed.'],
      ['RejuvaNAD+ / NAD+ IV Therapy', 'Wellness', 'Doctor-administered NAD+ for energy, focus and cellular renewal.']
    ] },
    hair: { label: 'Hair & scalp', items: [
      ['Hair Filler', 'Hair', 'A scalp treatment for thinning hair. See our before-and-afters.'],
      ['PRP Treatment', 'Hair', 'Platelet-rich plasma from your own blood for the scalp.'],
      ['Steroid Injection', 'Hair', 'For patchy hair loss, after a doctor checks your scalp.']
    ] },
    concerns: { label: 'Skin concerns', items: [
      ['Keloid Scar Treatment', 'Scars', 'One session, noticeable change, as shared on our page.'],
      ['Warts Removal', 'Skin', 'Removal of skin warts by our medical team.'],
      ['Skin Rashes', 'Skin', 'Care for irritated skin and rashes, starting with a consultation.'],
      ['Personalized Skincare', 'Plan', 'A skin plan built around your concerns, budget and schedule.'],
      ['Nail Spa', 'Pamper', 'Fresh nails at Glims Nail Spa. Pair it with a facial for a full Glims day.']
    ] }
  };

  const FINDER = [
    { id: 'acne', label: 'Acne & breakouts', img: 'r-acneluxx', title: 'Clearer skin, step by step.', text: 'Acne treatments at Glims start with a look at your skin, then a plan you can keep.', items: ['AcneLuxx Facial', 'Acne Out Luxx', 'Acne Gone Facial', 'Personalized Skincare'] },
    { id: 'glow', label: 'Dull or uneven skin', img: 'r-whitening', title: 'Bring back the glow.', text: 'For skin that looks tired, dull or uneven.', items: ['Whitening Infusion', 'Nanosure Whitening Laser Facial', 'Dermalux Facial', 'Aqua Reboot Facial', 'Pico Iris'] },
    { id: 'ua', label: 'Dark underarms', img: 'r-nanosure', title: 'Smooth, bright underarms.', text: "A razor alone won't get you there. These treatments target darkness and hair.", items: ['Nanosure Porcelain White Laser', 'Diode Sheer Ultima Pro Hair Removal', 'IPL Hair Removal'] },
    { id: 'hair', label: 'Unwanted hair', img: 'r-ipl', title: 'Goodbye, razor bumps.', text: 'Laser hair removal for underarms, legs, beard and more. Consistency is part of the process.', items: ['Diode Sheer Ultima Pro Hair Removal', 'IPL Hair Removal'] },
    { id: 'age', label: 'Fine lines & firmness', img: 'r-profhilo-botox', title: 'Natural-looking renewal.', text: "Fine lines aren't fixed by one treatment. They're fixed by the right combination.", items: ['Profhilo', 'Profhilo + Botox', 'NCTF 135HA', 'Vivace', 'Exosomes'] },
    { id: 'lips', label: 'Dry, thin lips', img: 'r-bacio', title: 'The lip hydration era.', text: 'Hydration at the skin level, not volume. Smoother, softer, naturally rosy lips.', items: ['SkinFill Bacio (lips)'] },
    { id: 'loss', label: 'Hair loss', img: 'r-hairfiller', title: 'Fuller-looking hair.', text: 'Scalp treatments for thinning hair and patchy hair loss, after a doctor checks your scalp.', items: ['Hair Filler', 'PRP Treatment', 'Steroid Injection'] },
    { id: 'scars', label: 'Scars, keloids & warts', img: 'r-keloid', title: 'Smoother skin texture.', text: 'From acne scars to keloids and warts, our team will assess what can help.', items: ['Keloid Scar Treatment', 'Microneedling', 'CO2 Laser', 'Warts Removal'] },
    { id: 'body', label: 'Body & weight', img: 'f-weight', title: 'Guided, not rushed.', text: 'Body contouring and doctor-guided weight management.', items: ['Venus Legacy', 'Muscle Sculpt', 'Medical Weight Loss'] },
    { id: 'pamper', label: 'Just pamper me', img: 'nail-red', title: 'A Glims kind of day.', text: 'Sometimes all you need is a facial, fresh nails and a moment to unwind.', items: ['Nail Spa', 'Dermalux Facial', 'Jet Peel', 'Celluma PRO Red Light'] }
  ];

  const RESULTS = [
    ['r-acneluxx', 'AcneLuxx Facial'], ['r-bacio', 'SkinFill Bacio'], ['r-profhilo-botox', 'Profhilo + Botox'], ['r-nanosure', 'Nanosure White Laser'],
    ['r-whitening', 'Whitening Infusion'], ['r-hairfiller', 'Hair Filler'], ['r-acneout', 'Acne Out Luxx'], ['r-keloid', 'Keloid Scar Treatment'],
    ['r-prp', 'PRP Treatment'], ['r-vivasce', 'Vivace + ASCE+ + NCTF'], ['r-jetpeel', 'Jet Peel + Dermalux'], ['r-ipl', 'IPL Hair Removal'],
    ['r-steroid', 'Steroid Injection'], ['r-acneluxx2', 'AcneLuxx Facial'], ['r-personal', 'Personalized Skincare'], ['r-warts', 'Warts Removal']
  ];

  const REVIEWS = [
    ['Excellent service and very approachable ang mga staff. The doctor is kind too, the ambiance is very relaxing. Highly recommended clinic. One of the best clinic in Urdaneta.', 'Jhun B.'],
    ['Excellent service and very accommodating staffs. The clinic is clean and professional, and the facial treatment left my skin refreshed and glowing.', 'Jolena B.'],
    ["It's always been luxurious feeling everytime I visit Glims. The staff are very accomodating and friendly. The services are top tier. I've been a Glims client since 2021.", 'Karen F.'],
    ['Super happy with my Glims results! My skin became clearer, smoother, and brighter, with fewer pimples. Definitely worth it!', 'Khrisya E.'],
    ['I tried Diode Hair removal for my beard and I can say there\'s really an improvement. You just need to be consistent. Thumbs up Glims, plus ang babait ng mga staff.', 'John B.'],
    ['Staffs, aesthetician, and Doc was very accommodating and very friendly. The ambiance and the environment is very calming and relaxing. I could sleep all day here. LOL', 'Pamela U.'],
    ["My husband & I have been consistent clients for quite some time, and we're always happy with their service and our results. Definitely our go-to for skin treatments.", 'Rona G.'],
    ["This is my 2nd underarm laser session, and I've had a great experience every time. The staff were very friendly and professional.", 'Kcmae H.'],
    ['The best service I ever had in my life. The staff are very accomodating.', 'Dianne M.']
  ];

  const FEED_A = ['f-why', 'f-collagen', 'f-exosomes', 'f-redlight', 'f-profhilo', 'f-nad', 'f-microneedling', 'f-sunscreen'];
  const FEED_B = ['f-tailor', 'f-vivace', 'f-weight', 'f-nctf', 'f-laser', 'f-wrinkles', 'f-redlight2', 'f-nadiv'];

  /* ---------- PH time ---------- */
  function phNow() {
    const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date());
    const g = t => +p.find(x => x.type === t).value;
    return { y: g('year'), m: g('month') - 1, d: g('day'), h: g('hour') % 24, min: g('minute') };
  }
  function fmtH(h) { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return ((hh + 11) % 12 + 1) + (mm ? ':' + String(mm).padStart(2, '0') : '') + (hh < 12 ? 'am' : 'pm'); }
  function status(b) {
    const n = phNow(), t = n.h + n.min / 60;
    if (t >= b.open && t < b.close) return { open: true, text: 'Open now · until ' + fmtH(b.close) };
    if (t < b.open) return { open: false, text: 'Opens today ' + fmtH(b.open) };
    return { open: false, text: 'Closed · opens tomorrow ' + fmtH(b.open) };
  }

  /* ---------- Headline ---------- */
  $$('.split').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w, i) => `<span class="w"><span style="transition-delay:${0.2 + i * 0.1}s">${w === 'confidence' ? '<em>confidence</em>' : esc(w)}</span></span>`).join(' ');
    setTimeout(() => el.classList.add('in'), 120);
  });

  /* ---------- Build: finder ---------- */
  const flat = {}; Object.values(T).forEach(g => g.items.forEach(([n, tg, d]) => flat[n] = { tg, d }));
  const concerns = $('#concerns'), match = $('#match');
  concerns.innerHTML = FINDER.map((f, i) => `<button class="concern ${i ? '' : 'on'}" role="tab" aria-selected="${!i}" data-f="${f.id}">${f.label}</button>`).join('');
  function showFinder(id, anim) {
    const f = FINDER.find(x => x.id === id);
    $$('.concern').forEach(b => { const on = b.dataset.f === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    match.innerHTML = `<div class="match-img"><img src="${IMG(f.img)}" alt="${esc(f.label)}"></div>
      <div><h3>${f.title}</h3><p>${f.text}</p>
      <div class="mlist">${f.items.map(n => `<div class="mitem"><div><b>${esc(n)}</b><small>${esc(flat[n] ? flat[n].d : '')}</small></div><button data-book data-pick="${esc(n)}">Book</button></div>`).join('')}</div>
      <button class="btn btn-cream" data-book data-pick="Consultation (not sure yet)">Not sure? Book a consultation</button></div>`;
    if (anim) { match.classList.remove('swap'); void match.offsetWidth; match.classList.add('swap'); }
  }
  showFinder('acne');
  concerns.addEventListener('click', e => { const b = e.target.closest('.concern'); if (b) showFinder(b.dataset.f, true); });

  /* ---------- Build: treatments ---------- */
  const tabs = $('#tabs'), panels = $('#panels');
  tabs.insertAdjacentHTML('afterbegin', Object.entries(T).map(([k, g], i) => `<button role="tab" class="tab ${i ? '' : 'on'}" data-tab="${k}" aria-selected="${!i}">${g.label}</button>`).join(''));
  panels.innerHTML = Object.entries(T).map(([k, g], i) => `<div class="tpanel ${i ? '' : 'on'}" data-panel="${k}" ${i ? 'hidden' : ''}>${g.items.map(([n, tg, d]) => `<div class="tcard"><span class="tg">${esc(tg)}</span><h3>${esc(n)}</h3><p>${esc(d)}</p><button data-book data-pick="${esc(n)}">Book →</button></div>`).join('')}</div>`).join('');
  const ink = $('.tab-ink');
  const moveInk = t => { ink.style.left = t.offsetLeft + 'px'; ink.style.width = t.offsetWidth + 'px'; };
  tabs.addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t) return;
    $$('.tab').forEach(x => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
    $$('.tpanel').forEach(p => { const on = p.dataset.panel === t.dataset.tab; p.hidden = !on; p.classList.toggle('on', on); });
    moveInk(t); t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  requestAnimationFrame(() => moveInk($('.tab.on'))); addEventListener('resize', () => moveInk($('.tab.on')));

  /* ---------- Build: results + lightbox ---------- */
  const rail = $('#resRail'), rbar = $('#rBar');
  rail.innerHTML = RESULTS.map(([f, l], i) => `<button class="res" data-i="${i}" aria-label="View ${esc(l)} result"><img src="${IMG(f)}" alt="${esc(l)} before and after" loading="lazy"><span>${esc(l)}</span></button>`).join('');
  const updBar = () => { const max = rail.scrollWidth - rail.clientWidth; const w = Math.min(100, rail.clientWidth / rail.scrollWidth * 100); rbar.style.width = w + '%'; rbar.style.left = (max ? rail.scrollLeft / max : 0) * (100 - w) + '%'; };
  rail.addEventListener('scroll', updBar, { passive: true }); addEventListener('resize', updBar); setTimeout(updBar, 300);
  $('#rPrev').onclick = () => rail.scrollBy({ left: -298, behavior: 'smooth' });
  $('#rNext').onclick = () => rail.scrollBy({ left: 298, behavior: 'smooth' });
  const lb = $('#lightbox'); let lbi = 0, lbLast;
  const showLb = i => { lbi = (i + RESULTS.length) % RESULTS.length; const [f, l] = RESULTS[lbi]; $('#lbImg').src = IMG(f); $('#lbImg').alt = l + ' before and after'; $('#lbCap').textContent = l + ' · from the Glims Facebook page'; };
  rail.addEventListener('click', e => { const r = e.target.closest('.res'); if (!r) return; lbLast = r; showLb(+r.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('[data-lb-close]').focus(); });
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lbLast && lbLast.focus(); };
  lb.addEventListener('click', e => { if (e.target.closest('[data-lb]')) showLb(lbi + +e.target.closest('[data-lb]').dataset.lb); else if (e.target.closest('[data-lb-close]') || e.target === lb) closeLb(); });

  /* ---------- Build: feed ---------- */
  const feedHTML = (arr, hide) => arr.map(f => `<img src="${IMG(f)}" alt="${hide ? '' : 'Glims Facebook post'}" ${hide ? 'aria-hidden="true"' : ''} loading="lazy">`).join('');
  $('#feedA').innerHTML = feedHTML(FEED_A) + feedHTML(FEED_A, true);
  $('#feedB').innerHTML = feedHTML(FEED_B) + feedHTML(FEED_B, true);

  /* ---------- Reviews ---------- */
  const qs = $('#quoteStage'), qd = $('#qDots'); let qi = 0, qTimer;
  qs.innerHTML = REVIEWS.map(([t, n], i) => `<div class="q ${i ? '' : 'on'}"><span class="stars" aria-label="5 stars">★★★★★</span><p>“${esc(t)}”</p><cite><b>${esc(n)}</b> · Glims client</cite></div>`).join('');
  qd.innerHTML = REVIEWS.map((_, i) => `<button role="tab" aria-label="Review ${i + 1}" class="${i ? '' : 'on'}"></button>`).join('');
  const showQ = i => { qi = (i + REVIEWS.length) % REVIEWS.length; $$('.q').forEach((q, k) => q.classList.toggle('on', k === qi)); $$('#qDots button').forEach((d, k) => { d.classList.toggle('on', k === qi); d.setAttribute('aria-selected', k === qi); }); };
  const autoQ = () => { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => showQ(qi + 1), 6500); };
  qd.addEventListener('click', e => { const i = $$('#qDots button').indexOf(e.target); if (i > -1) { showQ(i); autoQ(); } });
  autoQ();

  /* ---------- Nail stack ---------- */
  const nails = $$('#nailStack img'); let ni = 0;
  const layNails = () => nails.forEach((im, k) => { im.className = 'p' + ((k - ni + nails.length) % nails.length); });
  layNails();
  let nTimer = reduce ? null : setInterval(() => { ni = (ni + 1) % nails.length; layNails(); }, 3200);
  $('#nailStack').addEventListener('click', () => { ni = (ni + 1) % nails.length; layNails(); clearInterval(nTimer); nTimer = null; });

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = ((i % 4) * 0.08) + 's'; io.observe(el); });
  function countUp(el, end, suf) {
    if (reduce) { el.textContent = end + suf; return; }
    const t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(f); })(t0);
  }
  const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cio.unobserve(e.target); countUp(e.target, +e.target.dataset.count, e.target.dataset.suffix || ''); } }), { threshold: 0.5 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Scroll ---------- */
  const nav = $('#nav'), bar = $('.progress span'), fb = $('.float-book');
  const secs = $$('main section[id]'), navLinks = $$('.links a');
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 60);
    fb.classList.toggle('show', y > innerHeight * 0.9);
    bar.style.width = Math.min(100, y / h * 100) + '%';
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Menu ---------- */
  const burger = $('#burger'), links = $('#links');
  const setMenu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('.links a, .links button').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Sparkles ---------- */
  const cv = $('#sparkle');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H; const ps = [];
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    const N = innerWidth < 640 ? 34 : 70;
    for (let i = 0; i < N; i++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() < .18 ? 3 + Math.random() * 4 : .6 + Math.random() * 1.6, s: .08 + Math.random() * .3, ph: Math.random() * 6.28, sp: .01 + Math.random() * .03 });
    let mx = -999, my = -999, vis = true;
    cv.parentElement.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(cv);
    const star = (x, y, r, a) => {
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = '#f4dc9c'; ctx.shadowColor = 'rgba(244,220,156,.9)'; ctx.shadowBlur = r * 3;
      ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, r * 2); ctx.quadraticCurveTo(0, 0, -r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill(); ctx.restore();
    };
    (function tick() {
      if (vis) {
        ctx.clearRect(0, 0, W, H);
        for (const p of ps) {
          p.y -= p.s; p.ph += p.sp;
          const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
          if (d < 120 && d > 0) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
          if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
          const a = .25 + Math.abs(Math.sin(p.ph)) * .75;
          if (p.r > 2.5) star(p.x, p.y, p.r * (.6 + .4 * Math.abs(Math.sin(p.ph))), a * .9);
          else { ctx.globalAlpha = a * .7; ctx.fillStyle = '#f4dc9c'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- Pointer motion ---------- */
  if (!reduce && fine) {
    const stage = $('.arch-stage');
    $('.hero').addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      stage.style.translate = `${x * -22}px ${y * -16}px`;
      $$('.chip').forEach((c, i) => c.style.translate = `${x * (14 + i * 8)}px ${y * (10 + i * 6)}px`);
    });
    $$('.magnet').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    $$('.tilt').forEach(t => {
      t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; t.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; });
      t.addEventListener('pointerleave', () => t.style.transform = '');
    });
  }

  /* ---------- Branches ---------- */
  const mapFrame = $('#mapFrame');
  const mapSrc = b => `https://maps.google.com/maps?q=${encodeURIComponent(b.q)}&z=16&output=embed`;
  let curBranch = 'tapuac';
  function renderBranches() {
    $('#branchList').innerHTML = BRANCHES.map(b => {
      const st = status(b), on = b.id === curBranch;
      return `<div class="branch ${on ? 'on' : ''}" data-b="${b.id}" role="button" tabindex="0" aria-pressed="${on}">
        <h3>${b.name} <span class="status ${st.open ? 'open' : ''}"><i></i>${st.text}</span></h3>
        <p>${b.addr}</p>
        <div class="meta"><span>Mon–Sun · ${fmtH(b.open)}–${fmtH(b.close)}</span>${b.phones.map(p => `<a href="tel:${p.replace(/[^0-9]/g, '')}">${p}</a>`).join('')}</div>
        <button class="bk" data-book data-branch="${b.id}">Book at this branch →</button></div>`;
    }).join('');
    const b = BRANCHES.find(x => x.id === curBranch);
    if (mapFrame.dataset.b !== curBranch) { mapFrame.src = mapSrc(b); mapFrame.dataset.b = curBranch; }
  }
  renderBranches(); setInterval(renderBranches, 60000);
  $('#branchList').addEventListener('click', e => { const c = e.target.closest('.branch'); if (c && !e.target.closest('[data-book],a')) { curBranch = c.dataset.b; renderBranches(); } });
  $('#branchList').addEventListener('keydown', e => { const c = e.target.closest('.branch'); if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); curBranch = c.dataset.b; renderBranches(); $(`.branch[data-b="${curBranch}"]`).focus(); } });

  /* ---------- Modal ---------- */
  let lastFocus;
  const openModal = m => { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeModal = m => { m.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); };
  document.addEventListener('keydown', e => {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') showLb(lbi + 1); if (e.key === 'ArrowLeft') showLb(lbi - 1); return; }
    const m = $$('.modal').find(x => !x.hidden);
    if (m) {
      if (e.key === 'Escape') closeModal(m);
      if (e.key === 'Tab') {
        const f = $$('button:not(:disabled),input,select,a[href]', m).filter(x => x.offsetParent);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    } else if (e.key === 'Escape' && !chat.hidden) closeChat();
  });

  /* ---------- Booking ---------- */
  const bm = $('#book'), B = { branch: null, service: null, date: null, time: null, step: 0 };
  const sel = $('#bService');
  sel.innerHTML = `<optgroup label="Not sure yet"><option>Consultation (not sure yet)</option></optgroup>` + Object.values(T).map(g => `<optgroup label="${esc(g.label)}">${g.items.map(([n]) => `<option>${esc(n)}</option>`).join('')}</optgroup>`).join('');
  $('#bBranches').innerHTML = BRANCHES.map(b => `<button type="button" class="bopt" data-id="${b.id}"><span><b>${b.name}</b><small>${b.addr}</small></span><small>Mon–Sun<br> ${fmtH(b.open)}–${fmtH(b.close)}</small></button>`).join('');
  $('#bBranches').addEventListener('click', e => { const o = e.target.closest('.bopt'); if (!o) return; B.branch = o.dataset.id; $$('.bopt').forEach(x => x.classList.toggle('on', x === o)); B.time = null; refreshNav(); setTimeout(() => go(1), 250); });
  sel.addEventListener('change', () => { B.service = sel.value; refreshNav(); });

  let calY, calM;
  const today = () => { const n = phNow(); return new Date(n.y, n.m, n.d); };
  function renderCal() {
    const t = today(), first = new Date(calY, calM, 1), days = new Date(calY, calM + 1, 0).getDate();
    const max = new Date(t); max.setDate(max.getDate() + 60);
    $('#calTitle').textContent = first.toLocaleDateString('en-PH', { month: 'long', year: 'numeric' });
    $('#calPrev').disabled = calY === t.getFullYear() && calM === t.getMonth();
    $('#calNext').disabled = new Date(calY, calM + 1, 1) > max;
    let h = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<span class="dow">${d}</span>`).join('');
    for (let i = 0; i < first.getDay(); i++) h += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const dt = new Date(calY, calM, d), dis = dt < t || dt > max;
      const isSel = B.date && dt.getTime() === B.date.getTime();
      h += `<button type="button" data-d="${d}" ${dis ? 'disabled' : ''} class="${isSel ? 'sel' : ''} ${dt.getTime() === t.getTime() ? 'today' : ''}" aria-label="${dt.toDateString()}">${d}</button>`;
    }
    $('#calGrid').innerHTML = h;
  }
  $('#calGrid').addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; B.date = new Date(calY, calM, +b.dataset.d); B.time = null; renderCal(); renderSlots(); refreshNav(); });
  $('#calPrev').onclick = () => { calM--; if (calM < 0) { calM = 11; calY--; } renderCal(); };
  $('#calNext').onclick = () => { calM++; if (calM > 11) { calM = 0; calY++; } renderCal(); };
  function renderSlots() {
    const g = $('#slotGrid');
    if (!B.date) { $('#slotTitle').textContent = 'Pick a date'; g.innerHTML = ''; return; }
    const br = BRANCHES.find(b => b.id === B.branch), n = phNow(), isToday = B.date.getTime() === today().getTime();
    $('#slotTitle').textContent = B.date.toLocaleDateString('en-PH', { weekday: 'long', month: 'short', day: 'numeric' });
    let h = '';
    for (let t = br.open; t <= br.close - 1; t += 0.5) {
      const past = isToday && t <= n.h + n.min / 60 + 1;
      h += `<button type="button" data-t="${t}" ${past ? 'disabled' : ''} class="${B.time === t ? 'sel' : ''}">${fmtH(t)}</button>`;
    }
    g.innerHTML = h;
    if (!$('button:not(:disabled)', g)) g.innerHTML = '<p class="hint">No more times today. Please pick another date.</p>';
  }
  $('#slotGrid').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; B.time = +b.dataset.t; renderSlots(); refreshNav(); });

  const panes = $$('.bpane'), stepsEl = $$('#bsteps li'), bNext = $('#bNext'), bBack = $('#bBack'), bnav = $('#bnav');
  const canNext = () => [B.branch, B.service, B.date && B.time != null, true][B.step];
  function refreshNav() { bNext.disabled = !canNext(); bBack.style.visibility = B.step ? 'visible' : 'hidden'; bNext.style.display = B.step >= 3 ? 'none' : ''; }
  function go(s) {
    B.step = s;
    panes.forEach(p => p.classList.toggle('on', +p.dataset.step === s));
    stepsEl.forEach((li, i) => { li.classList.toggle('on', i === s); li.classList.toggle('done', i < s); });
    $('#bsteps').hidden = s === 4; bnav.hidden = s === 4; $('#bookT').hidden = s === 4; $('.kicker', bm).hidden = s === 4;
    if (s === 1 && !B.service) B.service = sel.value;
    if (s === 2) { const t = today(); if (calY == null) { calY = t.getFullYear(); calM = t.getMonth(); } renderCal(); renderSlots(); }
    if (s === 3) $('#bSummary').innerHTML = `<b>Branch:</b> ${brObj().name}<br><b>Treatment:</b> ${esc(B.service)}<br><b>Schedule:</b> ${dateTxt()}`;
    refreshNav();
    const f = $('.bpane.on button:not(:disabled), .bpane.on select, .bpane.on input', bm); f && setTimeout(() => f.focus(), 60);
  }
  bNext.onclick = () => canNext() && go(B.step + 1);
  bBack.onclick = () => go(Math.max(0, B.step - 1));
  $('#bsteps').addEventListener('click', e => { const i = stepsEl.indexOf(e.target.closest('li')); if (i > -1 && i < B.step) go(i); });
  const brObj = () => BRANCHES.find(b => b.id === B.branch);
  const dateTxt = () => B.date.toLocaleDateString('en-PH', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }) + ', ' + fmtH(B.time);

  function openBooking(o = {}) {
    Object.assign(B, { branch: o.branch || B.branch, time: null, date: null });
    if (o.service) { sel.value = o.service; if (sel.value !== o.service) { sel.add(new Option(o.service, o.service), 0); sel.value = o.service; } }
    B.service = sel.value;
    $$('.bopt').forEach(x => x.classList.toggle('on', x.dataset.id === B.branch));
    openModal(bm);
    go(B.branch ? (o.service ? 2 : 1) : 0);
  }
  let via = 'ms';
  $$('.send-row button').forEach(b => b.addEventListener('click', () => via = b.dataset.via));
  $('#bForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target), b = brObj();
    const msg = `Hi Glims! I'd like to book an appointment.\n\nName: ${fd.get('name')}\nMobile: ${fd.get('phone')}\nBranch: ${b.name}\nTreatment: ${B.service}\nPreferred schedule: ${dateTxt()}` + (fd.get('notes') ? `\nNotes: ${fd.get('notes')}` : '') + `\n\n(Sent from the Glims website)`;
    let url, note;
    if (via === 'ms') { try { await navigator.clipboard.writeText(msg); } catch {} url = 'https://m.me/GlimsSkinAndBody'; note = 'We copied your booking details. Paste them in Messenger and press send.'; }
    else if (via === 'sms') { url = `sms:${b.sms}?&body=${encodeURIComponent(msg)}`; note = `We opened your messages app with your details for the ${b.short} branch. Just press send.`; }
    else { url = `mailto:glimsdagupan@yahoo.com?subject=${encodeURIComponent('Booking request · ' + B.service)}&body=${encodeURIComponent(msg)}`; note = 'We opened your email app with your booking details. Just press send.'; }
    if (via === 'sms') location.href = url; else window.open(url, '_blank', 'noopener');
    try { const all = JSON.parse(localStorage.getItem('glims-bookings') || '[]'); all.push({ branch: b.name, service: B.service, when: dateTxt() }); localStorage.setItem('glims-bookings', JSON.stringify(all.slice(-5))); } catch {}
    const s = new Date(B.date); s.setHours(Math.floor(B.time), (B.time % 1) * 60);
    const en = new Date(s.getTime() + 60 * 60000);
    const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Glims//Booking//EN', 'BEGIN:VEVENT', `UID:${Date.now()}@glims`, `DTSTART;TZID=Asia/Manila:${f(s)}`, `DTEND;TZID=Asia/Manila:${f(en)}`, `SUMMARY:Glims · ${B.service} (to be confirmed)`, `LOCATION:${b.addr}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    $('#icsLink').href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    $('#doneText').textContent = note + ' The Glims team will confirm your schedule.';
    e.target.reset(); go(4);
  });

  /* ---------- Global clicks ---------- */
  document.addEventListener('click', e => {
    const bk = e.target.closest('[data-book]');
    if (bk) { e.preventDefault(); if (!chat.hidden && bk.closest('.chat')) closeChat(); openBooking({ service: bk.dataset.pick, branch: bk.dataset.branch }); return; }
    if (e.target.closest('[data-chat]')) { e.preventDefault(); openChat(); return; }
    if (e.target.closest('[data-close]')) { closeModal(e.target.closest('.modal')); return; }
    if (e.target.classList.contains('modal')) closeModal(e.target);
  });

  /* ---------- Assistant ---------- */
  const chat = $('#chat'), log = $('#chatLog'), chips = $('#chatChips'), fab = $('.chat-fab');
  const allBr = () => BRANCHES.map(b => `<li><b>${b.name}</b>: ${b.addr}. Mon–Sun, ${fmtH(b.open)}–${fmtH(b.close)}. ${b.phones.join(' / ')}. <i>${status(b).text}</i></li>`).join('');
  const BOOK = (svc, t = 'Book now') => ({ t, book: svc || '' });
  const list = names => '<ul>' + names.map(n => `<li><b>${n}</b>${flat[n] ? ': ' + flat[n].d : ''}</li>`).join('') + '</ul>';
  const K = [
    { k: ['hi', 'hello', 'hey', 'kumusta', 'musta', 'good morning', 'good afternoon', 'good evening'], a: () => ["Hi! ✦ I'm the Glims assistant. Ask me about facials, lasers, Profhilo, lips, hair, nails, branches or booking."] },
    { k: ['price', 'prices', 'magkano', 'how much', 'cost', 'presyo', 'rate', 'rates', 'promo', 'promos', 'discount', 'package', 'mura', 'budget'], w: 1.6, a: () => ["Prices depend on your skin and the treatment plan, so our team gives you an exact quote after a quick consultation. Clients often mention that Glims has promos and fair prices. Message us or book a consultation to get yours.", [{ t: 'Message on Messenger', href: 'https://m.me/GlimsSkinAndBody' }, BOOK('Consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['where', 'saan', 'branch', 'branches', 'location', 'address', 'dagupan', 'urdaneta', 'tapuac', 'arellano', 'one grande', 'grounds', 'bypass', 'map', 'directions', 'pangasinan'], a: () => [`We have 3 branches:<ul>${allBr()}</ul>`, [{ t: 'Open map', go: '#branches' }, BOOK('', 'Book a visit')]] },
    { k: ['open', 'hours', 'oras', 'bukas', 'sarado', 'closed', 'sunday', 'linggo', 'today', 'holiday', 'time'], a: () => [`We're open <b>Monday to Sunday</b>. Right now (PH time):<ul>${allBr()}</ul>Holiday schedules are posted on our Facebook page.`, [BOOK('', 'Book a visit')]] },
    { k: ['book', 'booking', 'appointment', 'reserve', 'pa book', 'pabook', 'magpabook', 'schedule', 'sched', 'slot', 'walk in', 'walkin'], a: () => ["Sure! Pick your branch, treatment, date and time, and I'll prepare the request for Messenger, text or email. The team confirms your slot.", [BOOK('', 'Start booking')]] },
    { k: ['contact', 'phone', 'number', 'call', 'email', 'messenger', 'text', 'tawag', 'landline', 'instagram', 'ig'], a: () => ["Reach us here:<ul><li>Dagupan (Tapuac & Arellano): <b>0917 583 4933</b></li><li>Tapuac landline: (075) 633 5520</li><li>Arellano landline: (075) 202 0456</li><li>Urdaneta: <b>0917 878 4933</b></li><li>Email: glimsdagupan@yahoo.com</li><li>Instagram: @glims.official</li></ul>", [{ t: 'Messenger', href: 'https://m.me/GlimsSkinAndBody' }, { t: 'Call Dagupan', href: 'tel:09175834933' }, { t: 'Call Urdaneta', href: 'tel:09178784933' }]] },
    { k: ['acne', 'pimple', 'pimples', 'tigyawat', 'breakout', 'breakouts', 'acneluxx', 'oily'], a: () => ['For acne, we have:' + list(['AcneLuxx Facial', 'Acne Out Luxx', 'Acne Gone Facial', 'Personalized Skincare']) + "Don't judge your skin journey by one session. Stay consistent!", [BOOK('AcneLuxx Facial', 'Book AcneLuxx'), { t: 'See results', go: '#results' }]] },
    { k: ['scar', 'scars', 'peklat', 'keloid', 'pores', 'texture', 'microneedling', 'co2'], a: () => ['For scars and texture:' + list(['Keloid Scar Treatment', 'Microneedling', 'CO2 Laser', 'Vivace']) + 'The doctor will check your skin first and recommend the best option.', [BOOK('Consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['whitening', 'white', 'puti', 'pumuti', 'glow', 'glowing', 'dull', 'brighten', 'dark spots', 'melasma', 'pico', 'iris'], a: () => ['To bring back your glow:' + list(['Whitening Infusion', 'Nanosure Whitening Laser Facial', 'Pico Iris', 'Dermalux Facial', 'Aqua Reboot Facial']), [BOOK('Whitening Infusion', 'Book Whitening Infusion'), BOOK('Pico Iris', 'Book Pico Iris')]] },
    { k: ['underarm', 'underarms', 'kili', 'kilikili', 'nanosure', 'dark neck', 'batok', 'singit'], a: () => ['For smooth, bright underarms:' + list(['Nanosure Porcelain White Laser', 'Diode Sheer Ultima Pro Hair Removal', 'IPL Hair Removal']) + 'Short on time? Do a Nanosure facial and Nanosure underarms in one appointment.', [BOOK('Nanosure Porcelain White Laser', 'Book Nanosure')]] },
    { k: ['hair removal', 'laser hair', 'diode', 'ipl', 'shave', 'shaving', 'ahit', 'buhok sa', 'legs', 'beard', 'balbas', 'bikini'], w: 1.5, a: () => ['For hair removal:' + list(['Diode Sheer Ultima Pro Hair Removal', 'IPL Hair Removal']) + 'One client said: "I tried Diode Hair removal for my beard and there\'s really an improvement. You just need to be consistent."', [BOOK('Diode Sheer Ultima Pro Hair Removal', 'Book Diode')]] },
    { k: ['profhilo', 'booster', 'skin booster', 'hydration', 'dry skin', 'nctf', 'exosome', 'exosomes', 'rejuran', 'vivace'], a: () => ['Skin boosters at Glims:' + list(['Profhilo', 'NCTF 135HA', 'Exosomes', 'Rejuran', 'Vivace']) + "Profhilo is <b>not a filler</b>. It works beneath the skin without adding volume or changing your shape.", [BOOK('Profhilo', 'Book Profhilo')]] },
    { k: ['botox', 'wrinkle', 'wrinkles', 'lines', 'fine lines', 'aging', 'anti aging', 'antiaging', 'kulubot', 'sagging', 'filler', 'fillers'], a: () => ["Fine lines aren't fixed by one treatment. They're fixed by the right combination:" + list(['Profhilo + Botox', 'Botox', 'Profhilo', 'Dermal Fillers']), [BOOK('Profhilo + Botox', 'Book Profhilo + Botox')]] },
    { k: ['lip', 'lips', 'labi', 'bacio', 'skinfill', 'pout'], w: 1.5, a: () => ["<b>SkinFill Bacio</b> is a Vitamin B12 + hyaluronic acid lip treatment that hydrates from within. It improves texture and elasticity and softens fine lines. <b>Not a filler, no duck lips, no downtime</b>, just healthier-looking lips.", [BOOK('SkinFill Bacio (lips)', 'Book SkinFill Bacio')]] },
    { k: ['hair loss', 'nalalagas', 'kalbo', 'bald', 'thinning', 'hair filler', 'prp', 'scalp', 'alopecia', 'hair fall', 'hairfall'], w: 1.5, a: () => ['For hair loss and thinning:' + list(['Hair Filler', 'PRP Treatment', 'Steroid Injection']) + 'A doctor checks your scalp first to find the right treatment.', [BOOK('Hair Filler', 'Book Hair Filler'), { t: 'See results', go: '#results' }]] },
    { k: ['body', 'arms', 'braso', 'tummy', 'tiyan', 'belly', 'venus', 'legacy', 'sculpt', 'contour', 'cellulite', 'fat'], a: () => ['For the body:' + list(['Venus Legacy', 'Muscle Sculpt']) + 'A favorite combo: Dermalux Facial + Venus Legacy for the arms.', [BOOK('Venus Legacy', 'Book Venus Legacy')]] },
    { k: ['weight', 'pumayat', 'payat', 'taba', 'diet', 'slim', 'mounjaro', 'tirzepatide', 'glp', 'ozempic'], w: 1.5, a: () => ["Our <b>Medical Weight Loss</b> program is guided, not rushed: assessment, support, adjustment and progress. It's medical and personalized, and any medicine is used only when the doctor says it's right for you.", [BOOK('Medical Weight Loss', 'Book a consultation')]] },
    { k: ['nad', 'nad+', 'iv', 'drip', 'energy', 'pagod', 'tired', 'rejuvanad'], a: () => ['<b>RejuvaNAD+ / NAD+ IV Therapy</b> is doctor-administered for your safety, for energy, focus and cellular renewal. Ask our team if it suits you.', [BOOK('RejuvaNAD+ / NAD+ IV Therapy', 'Book NAD+')]] },
    { k: ['facial', 'facials', 'jet peel', 'dermalux', 'aqua', 'reboot', 'hycoox', 'red light', 'celluma', 'new'], a: () => ['Our facials and newest treatments:' + list(['Aqua Reboot Facial', 'Dermalux Facial', 'Skin Reboot with Exosomes Facial', 'Jet Peel', 'HYCOOX', 'Celluma PRO Red Light']), [{ t: 'See all treatments', go: '#treatments' }, BOOK('', 'Book a facial')]] },
    { k: ['nail', 'nails', 'kuko', 'manicure', 'mani', 'pedicure', 'pedi', 'gel'], a: () => ['Yes! <b>Glims Nail Spa</b> is part of our Skin & Body + Nail Spa. Life isn\'t perfect, but your nails can be 💅 Pair it with a facial for a full Glims day.', [BOOK('Nail Spa', 'Book Nail Spa'), { t: 'See Nail Spa', go: '#nails' }]] },
    { k: ['wart', 'warts', 'kulugo', 'rash', 'rashes', 'allergy', 'eczema', 'itchy', 'kati'], a: () => ['We can help with:' + list(['Warts Removal', 'Skin Rashes']) + 'Book a consultation so our doctor can check your skin.', [BOOK('Consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['doctor', 'doc', 'dra', 'derma', 'dermatologist', 'gissle', 'who', 'staff', 'aesthetician'], a: () => ["Glims is led by <b>Dra. Gissle Fernandez-Lim</b>, who keeps training in new techniques: the Profhilo Structura Exclusive Workshop, PRX Plus Training, the SYLFIRM X Expert Summit, and hands-on HYCOOX training. Clients often say our staff are \"very accommodating and friendly.\"", [{ t: 'Meet the doctor', go: '#doctor' }]] },
    { k: ['safe', 'ligtas', 'pain', 'masakit', 'sakit', 'anesthesia', 'numbing', 'side effect', 'pregnant', 'buntis', 'downtime'], a: () => ['Every treatment starts with a <b>consultation</b> so the team can check your skin, history and goals. Ask about numbing, downtime and aftercare then. If you\'re pregnant, breastfeeding or have a medical condition, tell the doctor first.', [BOOK('Consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['product', 'products', 'unicity', 'bios', 'unimate', 'feel great', 'deo', 'spray', 'deodorant'], a: () => ['At Glims you can also buy <b>Bios Life S + Unimate</b>, the <b>Unicity Feel Great Bundle</b>, and the <b>Glims Underarm Whitening Antiperspirant Deo Spray</b>. Grab them on the day of your visit.'] },
    { k: ['about', 'history', 'since', 'years', 'anniversary', 'kailan', 'story'], a: () => ['Glims celebrated its <b>8th anniversary</b> this year, with five new machines. We have three branches: Tapuac and One Grande Arellano in Dagupan, and The Grounds in Urdaneta. Because you deserve only the best ✦'] },
    { k: ['men', 'male', 'lalaki', 'guy', 'guys'], a: () => ['Good skin has no gender! Men deserve facials too. Popular with our male clients: <b>Profhilo + Botox</b> and <b>Diode hair removal for beards</b>.', [BOOK('', 'Book now')]] },
    { k: ['my booking', 'my appointment', 'booked', 'na book ko'], a: () => { let l = []; try { l = JSON.parse(localStorage.getItem('glims-bookings') || '[]'); } catch {} return l.length ? [`Requests from this device:<ul>${l.map(x => `<li>${esc(x.service)} · ${esc(x.branch)} · ${esc(x.when)}</li>`).join('')}</ul>The team confirms each one by message.`] : ["I don't see any booking requests from this device yet.", [BOOK('', 'Book now')]]; } },
    { k: ['services', 'service', 'serbisyo', 'serbisyo nyo', 'offer', 'offers', 'treatments', 'treatment', 'procedures', 'procedure', 'what do you do', 'ano meron', 'anong meron', 'available', 'specialize'], w: .7, a: () => [`Here's what we offer at Glims:<ul>${Object.values(T).map(g => `<li><b>${g.label}</b>: ${g.items.slice(0, 4).map(i => i[0]).join(', ')}${g.items.length > 4 ? ' and more' : ''}</li>`).join('')}<li><b>Glims Nail Spa</b></li></ul>Prices depend on your skin and the treatment plan, so our team gives you an exact quote after a quick consultation. Book a consultation or message us on Messenger.`, [{ t: 'See all treatments', go: '#treatments' }, { t: 'Messenger', href: 'https://m.me/GlimsSkinAndBody' }, BOOK('Consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['thanks', 'thank you', 'salamat', 'ty', 'ok', 'okay', 'sige'], a: () => ["You're welcome! ✦ Anything else?"] }
  ];
  const norm = s => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+\s-]/g, ' ').replace(/\s+/g, ' ') + ' ';
  function reply(q) {
    const t = norm(q); let best = null, score = 0;
    for (const it of K) {
      let s = 0; for (const k of it.k) if (t.includes(' ' + k + ' ') || (k.length > 4 && t.includes(k))) s += (k.includes(' ') ? 2 : 1) * (it.w || 1);
      if (s > score) { score = s; best = it; }
    }
    if (!best) return ["I'm not sure about that yet. Try asking about <b>acne, glow, lasers, Profhilo, lips, hair, nails, branches</b> or <b>booking</b>, or message the team directly.", [{ t: 'Messenger', href: 'https://m.me/GlimsSkinAndBody' }, BOOK('', 'Book now')]];
    return best.a();
  }
  function add(html, who = 'bot', acts) {
    const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html;
    if (acts && acts.length) {
      const a = document.createElement('div'); a.className = 'acts';
      acts.forEach(x => {
        if (x.href) a.insertAdjacentHTML('beforeend', `<a href="${x.href}" ${x.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${x.t}</a>`);
        else if (x.go) { const b = document.createElement('button'); b.textContent = x.t; b.onclick = () => { closeChat(); $(x.go).scrollIntoView({ behavior: 'smooth' }); }; a.append(b); }
        else a.insertAdjacentHTML('beforeend', `<button data-book data-pick="${esc(x.book)}">${x.t}</button>`);
      });
      d.append(a);
    }
    log.append(d); log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    if (!q.trim()) return;
    add(esc(q), 'me');
    const ty = document.createElement('div'); ty.className = 'msg bot typing'; ty.innerHTML = '<i></i><i></i><i></i>'; log.append(ty); log.scrollTop = log.scrollHeight;
    setTimeout(() => { ty.remove(); const [h, acts] = reply(q); add(h, 'bot', acts); }, 600 + Math.random() * 500);
  }
  const CHIPS = ['Branches & hours', 'Book now', 'Acne', 'Underarms', 'Profhilo', 'Lips', 'Hair loss', 'Nail Spa', 'Prices', 'Contact'];
  chips.innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatIn'); ask(i.value); i.value = ''; });
  let greeted = false;
  function openChat() {
    chat.hidden = false; fab.style.display = 'none';
    if (!greeted) { greeted = true; add(`Hi! ✦ Welcome to <b>Glims Skin &amp; Body Clinic</b>. Ask me about treatments, results, branches or booking.<br><small style="color:#6f5a70">Tapuac: ${status(BRANCHES[0]).text} · Urdaneta: ${status(BRANCHES[2]).text}</small>`); }
    setTimeout(() => $('#chatIn').focus(), 100);
  }
  function closeChat() { chat.hidden = true; fab.style.display = ''; }
  $('[data-chat-close]').onclick = closeChat;
})();
