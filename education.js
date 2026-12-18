(() => {
    const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
    const C = JSON.parse($('chapters').textContent), J = $('journey'), map = $('map'), img = $('mapimg'), svg = $('route'), path = $('path'), R = [$('rpm')], rg = $('rg'), dg = $('drips'), marks = $('marks'), dot = $('dot'), pan = $('panels'), lamp = document.querySelector('.lamp'), fin = document.querySelector('.final'), intro = document.querySelector('.intro'), stage = document.querySelector('.stage');
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), END = .92;
    let D2 = [], ar = .9, W, H, vw, vh, cw, ch2, len, F = [], active = -1, cp = 0, io, M = [], Pn = [];
    const mk = (t, a = {}, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e };
    function build() {
        const H0 = 1000 / ar; svg.setAttribute('viewBox', `0 0 1000 ${H0}`);
        const pts = C.map(c => [c.x * 10, c.y * H0 / 100]), A = [];
        pts.forEach((a, i) => {
            A.push(a); const b = pts[i + 1]; if (!b) return; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
            [1, 2].forEach(k => { const o = (k == 1 ? 1 : -1) * l * .12 * (i % 2 ? -1 : 1), t = k / 3; A.push([a[0] + dx * t + nx * o, a[1] + dy * t + ny * o]) })
        });
        const seg = []; for (let j = 0; j < A.length - 1; j++) {
            const p0 = A[j - 1] || A[j], p1 = A[j], p2 = A[j + 1], p3 = A[j + 2] || A[j + 1];
            seg.push(`C${p1[0] + (p2[0] - p0[0]) / 6},${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6},${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]},${p2[1]}`)
        }
        const D = `M${A[0]} ` + seg.join('');[path, ...R].forEach(e => e.setAttribute('d', D)); len = path.getTotalLength();
        const tmp = mk('path'); svg.appendChild(tmp);
        F = C.map((_, i) => { tmp.setAttribute('d', `M${A[0]} ` + seg.slice(0, i * 3).join('')); return i ? tmp.getTotalLength() / len : 0 }); tmp.remove();
        R.forEach(e => { e.style.strokeDasharray = len; e.style.strokeDashoffset = len });
        const S = [], N = Math.ceil(len / 3);
        for (let i = 0; i <= N; i++) {
            const u = Math.min(len, i * len / N), a = path.getPointAtLength(u), b = path.getPointAtLength(Math.min(len, u + 1.5)), dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, tp = Math.min(1, u / 50 + .25) * Math.min(1, (len - u) / 30 + .35);
            S.push({ x: a.x, y: a.y, nx: -dy / l, ny: dx / l, w: 6, j: Math.sin(i * 1.9) * .55 + Math.sin(i * 4.3 + 2) * .45 + Math.sin(i * 9.1) * .25 })
        }
        const P = (t, jf) => S.map(s => (s.x + s.nx * (s.w * t + s.j * jf)).toFixed(1) + ',' + (s.y + s.ny * (s.w * t + s.j * jf)).toFixed(1));
        const rib = (wf, off, jf) => 'M' + P(off + wf, jf).join('L') + 'L' + P(off - wf, jf).reverse().join('L') + 'Z';
        mk('path', { d: rib(1, 0, 1), class: 'brush b1' }, rg); mk('path', { d: rib(.55, -.12, .4), class: 'brush b2' }, rg);
        [[-.5, '26 9 14 7'], [.1, '40 12 9 16'], [.45, '18 8 30 10']].forEach(([t, da]) => mk('path', { d: 'M' + P(t, 0).join('L'), class: 'streak', style: `stroke-dasharray:${da}` }, rg));
        mk('path', { d: 'M' + P(-.3, 0).join('L'), class: 'hl' }, rg);
        D2 = [.06, .14, .23, .31, .4, .49, .58, .66, .74, .83, .9].map((f, k) => { const s = S[Math.round(f * N)], ln = 14 + ((k * 7) % 5) * 7, x = s.x.toFixed(1), y = (s.y + s.w).toFixed(1), g = mk('g', { class: 'dr2' }, dg); mk('path', { d: `M${x} ${y} v${ln}` }, g); mk('circle', { cx: x, cy: +y + ln + 2, r: 3.2 }, g); return { el: g, f } });
        const star = 'M' + Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? 5 : 12, a = (k * 36 - 90) * Math.PI / 180; return (r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1) }).join('L') + 'Z';
        pts.forEach((p, i) => {
            const g = mk('g', { class: 'm', transform: `translate(${p[0]} ${p[1]}) scale(.62)` }, marks), sp = mk('g', { class: 'sp' }, g), last = i == C.length - 1;
            for (let k = 0; k < 8; k++) { const a = Math.sin(i * 7.3 + k * 2.1) * 3.14, d = 60 + Math.abs(Math.sin(i * 3.1 + k * 1.7)) * 70, c = mk('circle', { cx: (Math.cos(a) * d).toFixed(0), cy: (Math.sin(a) * d * .8).toFixed(0), r: (2 + Math.abs(Math.sin(i + k * 1.3)) * 6).toFixed(1) }, sp); c.style.setProperty('--d', k) }
            [-22, 14, 38].forEach((dx, k) => { const l = (30 + Math.abs(Math.sin(i + k)) * 40).toFixed(0); mk('path', { class: 'dr', d: `M${dx} 20 v${l}`, style: `stroke-dasharray:${l};stroke-dashoffset:${l}` }, sp) });
            const s = mk('g', { class: 'mi' }, g); mk('circle', { r: 52, class: 'rg' }, s); mk('circle', { r: 44, class: 'rg2' }, s); mk('path', { d: star, class: 'st', transform: 'scale(2.5)' }, s);
            mk('text', { y: 8, 'text-anchor': 'middle', class: 'nm' }, s).textContent = C[i].n; mk('text', { y: last ? -92 : -64, 'text-anchor': 'middle', class: 'ch' }, s).textContent = 'CHAPTER ' + C[i].n;
            if (last) mk('path', { d: 'M-38 -54L0 -72L38 -54L0 -36ZM-20 -45v14q20 11 40 0v-14', class: 'cap' }, s);
            mk('rect', { x: -100, y: 56, width: 200, height: 28, class: 'bn' }, s); mk('text', { y: 75, 'text-anchor': 'middle', class: 'bt' }, s).textContent = C[i].stage.toUpperCase();
            mk('text', { y: 112, 'text-anchor': 'middle' }, s).textContent = C[i].place.toUpperCase(); M.push(g);
            const a = document.createElement('article'); a.className = 'panel banner'; a.innerHTML = `<small class="bn-ch">CHAPTER ${C[i].n}</small><div class="bn-name">${C[i].place}</div><div class="bn-line"></div><div class="bn-sub">${C[i].stage}</div><div class="bn-line"></div><div class="bn-meta">${C[i].title} | ${C[i].when}</div><p class="bn-txt">${C[i].text}</p>`; pan.appendChild(a)
        });
        Pn = [...pan.children]
    }
    function setActive(i) { if (i === active || i < 0) return; active = i; Pn.forEach((p, k) => p.classList.toggle('on', k == i)); M.forEach((m, k) => { m.classList.toggle('active', k == i); m.classList.toggle('past', k < i) }) }
    function layout() {
        vw = innerWidth; vh = innerHeight; cw = vw * 1.3; ch2 = vh * 1.3; W = Math.max(cw * 1.02, ch2 * ar * 1.6); H = W / ar; map.style.width = W + 'px'; map.style.height = H + 'px';
        document.querySelectorAll('.sen').forEach(e => e.remove()); io && io.disconnect();
        io = new IntersectionObserver(() => { let a = 0; document.querySelectorAll('.sen').forEach((s, i) => { if (s.getBoundingClientRect().top <= vh / 2) a = i }); setActive(a) }, { rootMargin: '-45% 0px -45% 0px' });
        C.forEach((_, i) => { const s = document.createElement('div'); s.className = 'sen'; s.dataset.i = i; s.style.top = (F[i] * END * (J.offsetHeight - vh) + vh / 2) + 'px'; J.appendChild(s); io.observe(s) });
        active = -1; setActive(0)
    }
    function frame() {
        const r = J.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) { requestAnimationFrame(frame); return }
        const p = clamp(-r.top / (r.height - vh)); cp += (p - cp) * (RM ? 1 : .12); if (Math.abs(p - cp) < 1e-4) cp = p;
        const rp = clamp(cp / END), pt = path.getPointAtLength(len * rp), k = W / 1000, s = RM ? 1 : 1 + .1 * rp;
        R.forEach(e => e.style.strokeDashoffset = len * (1 - rp)); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
        const x = clamp(cw * .5 - pt.x * k * s, cw - W * s, 0), y = clamp(ch2 * (vw < 800 ? .4 : .6) - pt.y * k * s, ch2 - H * s - ch2 * .35, 0);
        map.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`; lamp.style.transform = `translate3d(${pt.x * k * s + x}px,${pt.y * k * s + y}px,0)`;
        M.forEach((m, i) => m.classList.toggle('reached', rp >= F[i] - .002)); D2.forEach(d => d.el.classList.toggle('on', rp >= d.f));
        intro.style.opacity = 1 - clamp(cp / .04); stage.classList.toggle('end', cp > .955); fin.classList.toggle('show', cp > .955);
        { let a = 0; F.forEach((f, i) => { if (p / END >= f - .002) a = i }); setActive(a) }
        requestAnimationFrame(frame)
    }
    function start() { build(); layout(); let lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (innerWidth != lw || Math.abs(innerHeight - lh) > 150) { lw = innerWidth; lh = innerHeight; layout() } }); requestAnimationFrame(frame) }
    let go = 0; const run = () => { if (!go) { go = 1; start() } }, ok = () => { ar = img.naturalWidth / img.naturalHeight; run() }, bad = () => { console.warn('Add assets/img/rdr2-map.jpg'); img.remove(); map.classList.add('nomap'); run() };
    if (img.complete) (img.naturalWidth ? ok : bad)(); else { img.addEventListener('load', ok); img.addEventListener('error', bad) }
})();