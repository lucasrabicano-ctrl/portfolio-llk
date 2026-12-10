(() => {

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const desktop = matchMedia('(min-width: 850px)');
    const ease = 'cubic-bezier(.22,1,.36,1)';
    const seen = new WeakSet();
    const reveals = new Map();
    let cleanup = () => {};

    function configure() {
        cleanup();
        if (!motion.matches) return;
        const controller = new AbortController();
        const listen = { signal: controller.signal, passive: true };

        const observer = 'IntersectionObserver' in window && 'animate' in Element.prototype
            ? new IntersectionObserver(entries => {
                if (controller.signal.aborted) return;
                let stagger = 0;
                for (const { target, isIntersecting } of entries) {
                    if (!isIntersecting || seen.has(target)) continue;
                    seen.add(target);
                    observer.unobserve(target);
                    if (target.contains(document.activeElement)) continue;
                    const animation = target.animate([
                        { opacity: .3, translate: '0 16px' },
                        { opacity: 1, translate: '0 0' },
                    ], { duration: 540, delay: Math.min(stagger++, 3) * (desktop.matches ? 65 : 30), easing: ease, fill: 'backwards' });
                    reveals.set(target, animation);
                    animation.onfinish = animation.oncancel = () => reveals.delete(target);
                }
            }, { threshold: .08, rootMargin: '0px 0px -6% 0px' })
            : null;
        document.querySelectorAll('.home-intro, .work-card, .practice-grid article, .home-results, .arch-gallery-stage').forEach(el => {
            if (!seen.has(el)) observer?.observe(el);
        });
        document.addEventListener('focusin', event => {
            for (const [element, animation] of reveals) {
                if (element.contains(event.target)) animation.cancel();
            }
        }, listen);
        cleanup = () => {
            controller.abort();
            observer?.disconnect();
            for (const animation of reveals.values()) animation.cancel();
            reveals.clear();
        };
    }
    for (const query of [motion, desktop]) query.addEventListener('change', configure);
    configure();
})();
