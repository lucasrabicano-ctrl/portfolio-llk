(() => {
    const root = document.querySelector('.helix-hero');
    if (!root) return;
    const find = selector => root.querySelector(selector);
    const stage = find('.helix-stage');
    const opening = find('.helix-opening');
    const view = find('.helix-view');
    const lift = find('.helix-lift');
    const screw = find('.helix-screw');
    const gallery = find('.helix-gallery');
    const tiles = find('.helix-tiles');
    const rail = find('.helix-rail');
    const skip = find('.helix-skip');
    const header = document.querySelector('.home-header');
    const media = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 540px)');
    const works = [...document.querySelectorAll('.work-grid .work-card')].map(card => ({
        id: card.id, src: card.querySelector('img').src, title: card.querySelector('h3').textContent,
        link: card.querySelector('a.work-link')
    }));
    if (!works.length || !window.ResizeObserver || !CSS.supports('transform-style','preserve-3d')) return;

    // Use the same public covers and destinations as the project list, after localization.
    const selected = works.filter(work => work.id !== 'vini-imoveis-crm').slice(0, 6);
    const slices = [];
    const segments = 4;
    const step = 2 * Math.PI / 7;
    const fraction = (p, a, b) => Math.max(0, Math.min(1, (p-a)/(b-a)));
    const smooth = t => t * t * (3 - 2 * t);
    const px = n => n.toFixed(2) + 'px';
    const degrees = n => (n * 180 / Math.PI).toFixed(3) + 'deg';
    let size, frame = 0, active = false, visible = true;

    function build() {
        if (slices.length) return;
        const ribbon = document.createDocumentFragment();
        for (const [i, work] of [...works].reverse().entries()) {
            for (let j = 0; j < segments; j++) {
                for (const back of [false, true]) {
                    const face = document.createElement('i');
                    face.className = 'helix-slice';
                    face.style.backgroundImage = 'url(' + JSON.stringify(work.src) + ')';
                    if (back) face.style.filter = 'brightness(.74)';
                    slices.push({ face, j, back, angle: (i + (j + .5) / segments) * step });
                    ribbon.append(face);
                }
            }
        }
        screw.append(ribbon);
        for (const work of selected) {
            const a = document.createElement('a');
            a.className = 'helix-tile';
            a.href = work.link.href;
            a.target = work.link.target;
            a.rel = work.link.rel;
            const img = new Image();
            img.alt = '';
            img.decoding = 'async';
            img.src = work.src;
            const caption = document.createElement('span');
            caption.textContent = work.title;
            a.append(img, caption);
            tiles.append(a);
        }
        let index = 0;
        root.querySelectorAll('[data-letters]').forEach(word => {
            const letters = [...word.textContent].map(letter => {
                const span = document.createElement('span');
                span.className = 'helix-char';
                span.style.setProperty('--letter-index', index++);
                span.textContent = letter;
                return span;
            });
            word.replaceChildren(...letters);
        });
    }

    function layout() {
        root.style.setProperty('--chrome', px(header.offsetHeight));
        root.classList.toggle('helix-on', media.matches);
        active = media.matches && opening.offsetHeight + rail.offsetHeight + header.offsetHeight + 70 < stage.clientHeight;
        root.classList.toggle('helix-on', active);
        if (!active) {
            view.hidden = gallery.hidden = gallery.inert = true;
            return;
        }
        build();
        const w = stage.clientWidth, h = stage.clientHeight;
        const unit = Math.min(w, h * 1.5);
        const card = unit * (w < 670 ? .56 : .4);
        const radius = card / step, pitch = card * .91, height = card / 1.6;
        const width = 2 * radius * Math.sin(step / segments / 2);
        const dy = pitch * step / segments / (2 * Math.PI);
        size = { w, h, radius, pitch, height, span: pitch * (works.length - 1) / 7,
            run: root.offsetHeight - h };
        view.style.perspective = px(unit * 1.16);
        for (const {face, j, back, angle} of slices) {
            face.style.width = px(width + 1.4);
            face.style.height = px(height);
            face.style.backgroundSize = px(width * segments) + ' ' + px(height);
            face.style.backgroundPosition = px(.7 - (back ? segments - j - 1 : j) * width) + ' 0';
            const y = -pitch * angle / (2 * Math.PI) - height / 2 + dy / 2;
            face.style.transform = 'rotateY('+degrees(angle)+') translate3d('+px(-width/2-.7)+','+px(y)+','+px(radius)+') skewY('+degrees(-Math.atan2(dy,width))+')'
                + (back ? ' translate3d('+px(width+1.4)+',0,-.35px) rotateY(180deg)' : '');
        }
        draw();
    }

    function draw() {
        frame = 0;
        if (!active || !size) return;
        const { w, h, radius, pitch, height, span, run } = size;
        const p = fraction(-root.getBoundingClientRect().top, 0, run);
        const split = smooth(fraction(p,.035,.33));
        root.style.setProperty('--line-shift', px(w * 1.04 * split));
        root.style.setProperty('--name-alpha', 1 - fraction(p,.19,.32));
        root.style.setProperty('--copy-alpha', 1 - fraction(p,0,.09));

        const t = fraction(p,.035,.68);
        view.hidden = t === 0 || t === 1;
        if (!view.hidden) {
            const spin = (-.85 + 2.1 * t) * Math.PI;
            const reach = h / 2 + span / 2 + height * 1.5;
            const rise = reach * (1 - 2 * (.65*t + .35*smooth(t)));
            const screwY = -pitch * spin / (2 * Math.PI);
            lift.style.transform = 'translate3d('+px(-w*.015)+','+px(rise+span/2-screwY)+','+px(-radius)+') rotateZ(-17deg) rotateX(-9deg)';
            screw.style.transform = 'rotateY('+degrees(spin)+') translateY('+px(screwY)+')';
        }
        const accessible = p >= .86;
        if (!accessible && gallery.contains(document.activeElement)) skip.focus({ preventScroll:true });
        gallery.inert = !accessible;
        gallery.hidden = p <= .59;
        if (!gallery.hidden) {
            gallery.firstElementChild.style.opacity = fraction(p,.59,.69);
            [...tiles.children].forEach((tile,i) => {
                const t = fraction(p,.59 + i*.023,.745 + i*.023);
                const k = (1-t) ** 3;
                tile.style.opacity = Math.min(1, t*3);
                tile.style.transform = 'translate3d('+px((i%2 ? 1 : -1)*w*.22*k)+','+px((i<3 ? -1 : 1)*h*.48*k)+',0) rotate('+((i%2 ? 5 : -5)*k)+'deg)';
            });
        }
    }
    function schedule() {
        if (active && visible && !frame) frame = requestAnimationFrame(draw);
    }
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(header);
    ro.observe(stage);
    document.fonts?.ready.then(layout);
    media.addEventListener('change', layout);
    window.addEventListener('scroll', schedule, { passive: true });
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
        io.observe(root);
    }
})();
