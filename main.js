(() => {
    const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = (s, c = document) => [...c.querySelectorAll(s)];
    // loader (once per session)
    const L = document.getElementById('loader');
    if (L) { if (sessionStorage.seen || RM) L.remove(); else { sessionStorage.seen = 1; setTimeout(() => L.classList.add('done'), 1500) } }
    const nav = document.querySelector('nav');
    addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });
    // reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15 });
    $('.reveal').forEach(el => io.observe(el));
    // parallax
    const px = $('[data-parallax]');
    if (px.length && !RM) addEventListener('mousemove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; px.forEach(el => el.style.transform = `translate(${x * -+el.dataset.parallax}px,${y * -+el.dataset.parallax}px)`) });
    // dust
    const cv = document.getElementById('dust');
    if (cv && !RM) {
        const c = cv.getContext('2d'); let W, H; const r = () => { W = cv.width = innerWidth; H = cv.height = innerHeight }; r(); addEventListener('resize', r);
        const P = Array.from({ length: innerWidth < 700 ? 30 : 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: Math.random() * 2 + .4, v: Math.random() * .4 + .1, d: Math.random() * 6 }));
        (function f() { c.clearRect(0, 0, W, H); P.forEach(p => { p.d += .01; p.x += Math.sin(p.d) * .3 + p.v; p.y -= p.v * .4; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; c.fillStyle = 'rgba(212,190,140,' + (.15 + p.s * .12) + ')'; c.beginPath(); c.arc(p.x, p.y, p.s, 0, 7); c.fill() }); requestAnimationFrame(f) })()
    }
    // cursor
    const cu = document.querySelector('.cur');
    if (cu && matchMedia('(pointer:fine)').matches && !RM) {
        document.body.classList.add('hascur'); let x = 0, y = 0, tx = 0, ty = 0;
        addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY }); (function f() { x += (tx - x) * .2; y += (ty - y) * .2; cu.style.transform = `translate(${x}px,${y}px)`; requestAnimationFrame(f) })();
        document.addEventListener('mouseover', e => cu.classList.toggle('big', !!e.target.closest('a,button,input,textarea')))
    }
    // weapon wheel: revolver cylinder with brass cartridges
    const wh = document.querySelector('.wheel');
    if (wh) {
        const S = JSON.parse(wh.dataset.skills), n = S.length, st = 360 / n, d = document.querySelector('.detail'), Rr = 118, f = v => v.toFixed(1);
        const pol = (r, deg) => [200 + r * Math.cos(deg * Math.PI / 180), 200 + r * Math.sin(deg * Math.PI / 180)];
        const notches = S.map((_, k) => { const [x, y] = pol(194, k * st + st / 2 - 90); return `<circle cx="${f(x)}" cy="${f(y)}" r="21" fill="#000"/>` }).join('');
        const flutes = S.map((_, k) => { const [x, y] = pol(194, k * st + st / 2 - 90); return `<circle cx="${f(x)}" cy="${f(y)}" r="22.5" fill="none" stroke="#9aa6b0" stroke-opacity=".5" stroke-width="2"/><circle cx="${f(x)}" cy="${f(y)}" r="20" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2"/>` }).join('');
        const lbl = (s, x, y, X, Y) => { const N = s.n.toUpperCase(), w = N.split(' '), two = N.length > 9 && w.length > 1, L = two ? w : [N], h = two ? 34 : 22; return `<g class="lbl" style="transform-origin:${X}px ${Y}px"><rect class="pl" x="${f(x - 37)}" y="${f(y - h / 2)}" width="74" height="${h}" rx="4"/>${L.map((t, k) => `<text class="nm2" x="${X}" y="${f(y - (L.length - 1) * 6.5 + k * 13 + 4.2)}" text-anchor="middle">${t}</text>`).join('')}</g>` };
        const slots = S.map((s, i) => {
            const [x, y] = pol(Rr, i * st - 90), X = f(x), Y = f(y);
            return `<g class="slot" tabindex="0" role="button" aria-label="${s.n}" data-i="${i}"><g transform="rotate(${i * st} ${X} ${Y})"><circle class="hole" cx="${X}" cy="${Y}" r="54"/><circle cx="${X}" cy="${Y}" r="56" fill="none" stroke="url(#bev)" stroke-width="3"/><circle cx="${X}" cy="${Y}" r="51" fill="url(#deep)"/><circle cx="${+X + 3}" cy="${+Y + 4}" r="47" fill="#000" opacity=".55"/><g class="br"><circle class="brass" cx="${X}" cy="${Y}" r="47"/><image href="assets/img/brass-wear.webp" x="${f(x - 47)}" y="${f(y - 47)}" width="94" height="94" transform="rotate(${(i * 83) % 360} ${X} ${Y})"/><circle class="rim" cx="${X}" cy="${Y}" r="47"/><circle class="ring" cx="${X}" cy="${Y}" r="33"/><circle class="prim" cx="${X}" cy="${Y}" r="17"/><circle class="pdot" cx="${X}" cy="${Y}" r="9"/></g></g>${lbl(s, x, y, X, Y)}</g>`
        }).join('');
        const star = 'M' + Array.from({ length: 16 }, (_, k) => pol(k % 2 ? 17 : 38, k * 22.5).map(f).join(',')).join('L') + 'Z';
        wh.insertAdjacentHTML('afterbegin', `<svg viewBox="0 -34 400 434" role="group" aria-label="Skill revolver cylinder"><defs><radialGradient id="st" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#66707a"/><stop offset=".5" stop-color="#363c42"/><stop offset="1" stop-color="#16181b"/></radialGradient><radialGradient id="bs" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#e2c57c"/><stop offset=".55" stop-color="#b48a35"/><stop offset="1" stop-color="#5f4216"/></radialGradient><radialGradient id="pm" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#d2b066"/><stop offset="1" stop-color="#6e5020"/></radialGradient><radialGradient id="pin" cx=".35" cy=".3"><stop offset="0" stop-color="#eef2f5"/><stop offset="1" stop-color="#6b7580"/></radialGradient><radialGradient id="gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="bev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5b1bb"/><stop offset=".5" stop-color="#4a535b"/><stop offset="1" stop-color="#14171a"/></linearGradient><radialGradient id="deep" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#050607"/><stop offset="1" stop-color="#1a1410"/></radialGradient><clipPath id="bclip"><circle cx="200" cy="200" r="196"/></clipPath><mask id="cut"><rect x="-10" y="-10" width="420" height="420" fill="#fff"/>${notches}</mask></defs>
 <g id="cyl"><circle cx="200" cy="200" r="196" fill="url(#st)" stroke="#07090b" stroke-width="4" mask="url(#cut)"/><circle cx="200" cy="200" r="193" fill="none" stroke="url(#bev)" stroke-width="3" mask="url(#cut)"/><circle cx="200" cy="200" r="178" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="3"/><circle cx="200" cy="200" r="176" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/><circle cx="200" cy="200" r="62" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="3"/><image href="assets/img/cylinder-wear.webp" x="0" y="0" width="400" height="400" preserveAspectRatio="none" mask="url(#cut)"/><g clip-path="url(#bclip)">${flutes}</g>${slots}<circle cx="200" cy="200" r="46" fill="#0d1115" stroke="#050607" stroke-width="3"/><circle cx="200" cy="200" r="51" fill="none" stroke="#0a0c0e" stroke-width="5" stroke-dasharray="2 3" opacity=".8"/><path d="${star}" fill="#4d565f" stroke="#15191d" stroke-width="2"/><path d="${star}" fill="url(#gl)" opacity=".5"/><circle cx="200" cy="200" r="11" fill="url(#pin)" stroke="#2a3138" stroke-width="2"/><path d="M193 201h14" stroke="#1a1d20" stroke-width="2.2" stroke-linecap="round"/></g>
 <ellipse cx="150" cy="120" rx="130" ry="70" fill="url(#gl)" transform="rotate(-30 200 200)" pointer-events="none"/>
 <path d="M172 -30h56l-8 22q-20 12-40 0z" fill="#1b2026" stroke="#C49A58" stroke-width="2"/><path d="M200 -2l-9-13h18z" fill="#C49A58"/></svg><p class="hint">Click a cartridge, or use the buttons, to spin the cylinder.</p>`);
        const cyl = wh.querySelector('#cyl'), sl = [...wh.querySelectorAll('.slot')]; let rot = 0, cur = 0, auto;
        const lb = [...wh.querySelectorAll('.lbl')], turn = () => { cyl.style.transform = `rotate(${rot}deg)`; lb.forEach(e => e.style.transform = `rotate(${-rot}deg)`) };
        const show = i => { const s = S[i]; d.querySelector('.bn-name').textContent = s.n; d.querySelector('.bn-sub').textContent = s.l >= 70 ? 'Daily driver' : 'Still learning'; d.querySelector('.bn-meta').textContent = 'Proficiency | ' + s.l + '%'; d.querySelector('.bn-txt').textContent = s.t; d.classList.remove('in'); void d.offsetWidth; d.classList.add('in') };
        const pick = (i, spin) => { cur = i; sl.forEach((e, k) => e.classList.toggle('on', k == i)); const t = -i * st; let dl = (((t - rot) % 360) + 540) % 360 - 180; if (spin) dl += (dl >= 0 ? 1 : -1) * 360 * (spin === true ? 1 : spin); rot += dl; turn(); show(i) };
        const stop = () => clearInterval(auto);
        sl.forEach((e, i) => { e.addEventListener('click', () => { stop(); pick(i, true) }); e.addEventListener('keydown', k => { if (k.key == 'Enter' || k.key == ' ') { k.preventDefault(); stop(); pick(i, true) } }) });
        wh.insertAdjacentHTML('beforeend', '<div class="wbtns"><button class="btn" data-w="prev"><span class="arr" style="transform:scaleX(-1)">→</span> PREV</button><button class="btn" data-w="spin">SPIN</button><button class="btn" data-w="next">NEXT <span class="arr">→</span></button></div>');
        wh.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { stop(); const w = b.dataset.w; if (w == 'prev') pick((cur - 1 + n) % n, false); else if (w == 'next') pick((cur + 1) % n, false); else { let r; do { r = Math.floor(Math.random() * n) } while (r == cur); pick(r, 2) } }));
        sl.forEach(e => e.classList.remove('on')); if (!RM) auto = setInterval(() => { rot += st; turn() }, 4500)
    }
    // contact form
    const f = document.getElementById('telegram');
    if (f) {
        f.addEventListener('submit', async e => {
            e.preventDefault(); const st = document.getElementById('status'), url = f.dataset.endpoint;
            if (url.includes('YOUR_FORM_ID')) { st.textContent = 'Form not connected yet: add your Formspree endpoint (see README).'; return }
            st.textContent = 'Sending telegram…'; try { const r = await fetch(url, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } }); if (r.ok) { f.reset(); st.textContent = 'Telegram delivered. I will write back soon.' } else throw 0 } catch { st.textContent = 'Delivery failed. Please try again or email me directly.' }
        })
    }
})();
