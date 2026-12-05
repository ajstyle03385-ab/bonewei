import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Buttery smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync
if (!reduced) {
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(a =>
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href')!);
      if (target) { e.preventDefault(); lenis.scrollTo(target as HTMLElement, { offset: -70 }); }
    }),
  );
}

if (!reduced) {
  // Hero: the plate spins and grows, the title splits apart as you scroll
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: '+=120%', scrub: 1, pin: true } });
    tl.to('[data-hero-plate]', { rotate: 120, scale: 1.35, ease: 'none' }, 0)
      .to('[data-hero-left]', { xPercent: -30, opacity: 0, ease: 'none' }, 0)
      .to('[data-hero-right]', { xPercent: 30, opacity: 0, ease: 'none' }, 0)
      .to('[data-hero-steam]', { y: -160, opacity: 0, ease: 'none' }, 0)
      .to('[data-hero-sub]', { opacity: 0, y: -30, ease: 'none' }, 0);
    gsap.from('[data-hero-plate]', { scale: 0.6, rotate: -60, opacity: 0, duration: 1.6, ease: 'expo.out' });
    gsap.from('[data-hero-left], [data-hero-right]', { yPercent: 100, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
  }

  // Scroll-scrubbed video: frames drawn on a canvas, one per scroll position
  const fx = document.querySelector<HTMLElement>('[data-frames]');
  if (fx) {
    // portrait phones get the vertical (9:16) video when there is one
    const portrait = innerHeight > innerWidth && Number(fx.dataset.countMobile) > 0;
    const folder = portrait ? 'hero-mobile' : 'hero';
    const count = Number(portrait ? fx.dataset.countMobile : fx.dataset.count);
    const ext = fx.dataset.ext;
    const canvas = fx.querySelector<HTMLCanvasElement>('[data-frames-canvas]')!;
    const ctx = canvas.getContext('2d', { alpha: false })!;
    // decoded frames: drawing an already-decoded bitmap never stalls the scroll
    const frames: (ImageBitmap | HTMLImageElement | undefined)[] = new Array(count);
    const src = (i: number) => `/frames/${folder}/${String(i + 1).padStart(4, '0')}.${ext}`;
    const poster = fx.querySelector<HTMLImageElement>('[data-frames-poster]');
    if (poster) poster.src = src(0);
    const state = { frame: 0 };
    let drawn = -1;

    const nearest = (i: number) => { while (i > 0 && !frames[i]) i--; return frames[i]; };
    const paint = (img: ImageBitmap | HTMLImageElement, alpha: number) => {
      const iw = img.width, ih = img.height, { width: w, height: h } = canvas;
      const s = Math.max(w / iw, h / ih), dw = iw * s, dh = ih * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };
    // blend the two frames around the scroll position, so the picture flows instead of stepping
    const draw = (force = false) => {
      const f = Math.min(state.frame, count - 1);
      const key = Math.round(f * 20) / 20;
      if (!force && key === drawn) return;
      const i0 = Math.floor(f), t = f - i0;
      const a = nearest(i0);
      if (!a) return;
      paint(a, 1);
      const b = frames[i0 + 1];
      if (b && t > 0.02) paint(b, t);
      ctx.globalAlpha = 1;
      drawn = key;
    };
    const size = () => {
      // phones: 1.5x is sharp enough for a moving picture and much cheaper to paint
      const dpr = Math.min(devicePixelRatio, portrait ? 1.5 : 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw(true);
    };
    const load = async (i: number) => {
      try {
        const blob = await (await fetch(src(i))).blob();
        frames[i] = 'createImageBitmap' in window ? await createImageBitmap(blob) : await new Promise<HTMLImageElement>(ok => { const im = new Image(); im.onload = () => ok(im); im.src = URL.createObjectURL(blob); });
      } catch { /* a missing frame falls back to the one before it */ }
      if (i === 0) { size(); poster?.remove(); }
    };
    // first frame, then every 8th (so the whole video is roughly there fast), then fill the gaps; 6 at a time
    (async () => {
      await load(0);
      const order = [...Array(count).keys()].slice(1).sort((x, y) => (x % 8 === 0 ? 0 : 1) - (y % 8 === 0 ? 0 : 1) || x - y);
      let next = 0;
      const worker = async () => { while (next < order.length) { const i = order[next++]; await load(i); if (Math.abs(i - state.frame) < 2) draw(true); } };
      await Promise.all(Array.from({ length: 6 }, worker));
    })();
    addEventListener('resize', size);

    // the video plays across the whole section; each story beat fades in and out at its moment.
    // The two videos have their own timing: data-in / data-out (wide) and data-in-m / data-out-m (phone)
    const tl = gsap.timeline({ scrollTrigger: { trigger: fx, start: 'top top', end: 'bottom bottom', scrub: 1.1 } });
    tl.to(state, { frame: count - 1, ease: 'none', onUpdate: () => draw(), duration: 1 }, 0);
    const marks: number[] = [];
    fx.querySelectorAll<HTMLElement>('[data-beat]').forEach(beat => {
      const a = Number(portrait ? beat.dataset.inM : beat.dataset.in), b = Number(portrait ? beat.dataset.outM : beat.dataset.out);
      marks.push(a);
      const lines = beat.querySelectorAll('[data-line]');
      const fades = beat.querySelectorAll('[data-fade]');
      const seal = beat.querySelector('[data-seal]');
      if (a === 0) {
        // first chapter plays in on load
        const intro = gsap.timeline()
          .from(lines, { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.12 }, 0.25)
          .from(seal, { scale: 0.3, rotate: -20, autoAlpha: 0, duration: 1, ease: 'back.out(2)' }, 0.15)
          .from(fades, { autoAlpha: 0, y: 16, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.6);
        // once the visitor scrolls, finish the intro at once so it never fights the scroll timeline
        const finish = () => { intro.progress(1); removeEventListener('scroll', finish); removeEventListener('wheel', finish); removeEventListener('touchmove', finish); };
        if (scrollY > 0) intro.progress(1);
        else ['scroll', 'wheel', 'touchmove'].forEach(e => addEventListener(e, finish, { passive: true }));
      } else {
        tl.set(beat, { autoAlpha: 1 }, a - 0.001)
          .fromTo(seal, { scale: 0.3, rotate: -20, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.035, ease: 'back.out(2)' }, a)
          .fromTo(lines, { yPercent: 110 }, { yPercent: 0, duration: 0.05, stagger: 0.012, ease: 'expo.out' }, a)
          .fromTo(fades, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.035, stagger: 0.008, ease: 'power2.out' }, a + 0.02);
      }
      if (b < 1 && a === 0) {
        // the first chapter's words belong to the page-load intro: the scroll only lifts and fades the
        // whole block, so the two never fight and scrolling back up always shows the full text
        tl.fromTo(beat, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -60, duration: 0.05, ease: 'power2.in', immediateRender: false }, b - 0.05);
      } else if (b < 1) {
        tl.to(lines, { yPercent: -110, duration: 0.04, stagger: 0.008, ease: 'power2.in' }, b - 0.05)
          .to(fades, { autoAlpha: 0, y: -10, duration: 0.03 }, b - 0.05)
          .to(seal, { scale: 0.6, autoAlpha: 0, duration: 0.03 }, b - 0.04)
          .set(beat, { autoAlpha: 0 }, b);
      }
    });
    tl.to('[data-scroll-hint]', { autoAlpha: 0, duration: 0.03 }, 0.02);
    const chapters = fx.querySelectorAll('[data-chapter]');
    ScrollTrigger.create({
      trigger: fx, start: 'top top', end: 'bottom bottom',
      onUpdate: s => {
        const on = marks.filter(m => s.progress >= m).length - 1;
        chapters.forEach((c, i) => c.classList.toggle('is-on', i === on));
      },
    });
    chapters[0]?.classList.add('is-on');
  }

  // Signature dishes slide sideways while the section is pinned
  const track = document.querySelector<HTMLElement>('[data-hscroll]');
  if (track) {
    const cards = track.children.length;
    const count = document.querySelector('[data-hcount]');
    const bar = document.querySelector('[data-hbar]');
    const slide = gsap.to(track, {
      x: () => -(track.scrollWidth - innerWidth + 48),
      ease: 'none',
      scrollTrigger: {
        trigger: '[data-hscroll-wrap]', start: 'top 68px', end: () => '+=' + track.scrollWidth, scrub: 1, pin: true, invalidateOnRefresh: true,
        onUpdate: s => {
          if (count) count.textContent = String(Math.min(cards, 1 + Math.floor(s.progress * cards))).padStart(2, '0');
          if (bar) gsap.set(bar, { scaleX: s.progress });
        },
      },
    });
    // each photo drifts inside its card while the row slides: depth
    track.querySelectorAll<HTMLElement>('[data-hparallax]').forEach(img =>
      gsap.fromTo(img, { xPercent: -18 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true } }),
    );
  }

  // Headings: each word rises out of a mask
  document.querySelectorAll<HTMLElement>('[data-split]').forEach(h => {
    const words: HTMLElement[] = [];
    const wrap = (node: Node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent!.split(/(\s+)/).forEach(part => {
            if (!part.trim()) return frag.append(part);
            const outer = document.createElement('span');
            outer.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.12em;margin-bottom:-.12em';
            const inner = document.createElement('span');
            inner.style.display = 'inline-block';
            inner.textContent = part;
            outer.append(inner);
            words.push(inner);
            frag.append(outer);
          });
          n.replaceWith(frag);
        } else wrap(n);
      });
    };
    wrap(h);
    gsap.from(words, { yPercent: 110, rotate: 4, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
  });

  // Images open like a curtain
  gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el, i) =>
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 26px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 26px)', duration: 1.3, ease: 'expo.inOut', delay: (i % 4) * 0.08,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    }),
  );

  // Reading progress line
  const progress = document.querySelector('[data-progress]');
  if (progress) gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Pointer niceties, only for a real mouse
  if (matchMedia('(pointer: fine)').matches) {
    // cursor: a dot that follows, a ring that trails and grows over links
    const dot = document.querySelector<HTMLElement>('[data-cursor-dot]');
    const ring = document.querySelector<HTMLElement>('[data-cursor-ring]');
    if (dot && ring) {
      document.documentElement.classList.add('has-cursor');
      const dx = gsap.quickTo(dot, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
      const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
      addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); });
      document.addEventListener('pointerover', e => ring.classList.toggle('is-hover', !!(e.target as Element).closest('a,button,input,label,[data-tilt]')));
    }

    // magnetic buttons
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'elastic.out(1,.4)' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'elastic.out(1,.4)' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.35); y((e.clientY - r.top - r.height / 2) * 0.35); });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });

    // 3D tilt on signature cards
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        gsap.to(c, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 10, rotateX: -((e.clientY - r.top) / r.height - 0.5) * 10, transformPerspective: 900, duration: 0.5 });
      });
      c.addEventListener('pointerleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out' }));
    });
  }

  // Parallax images
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el =>
    gsap.fromTo(el, { yPercent: -12 }, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } }),
  );

  // Chinese watermarks float slowly against the scroll
  gsap.utils.toArray<HTMLElement>('[data-drift]').forEach(el =>
    gsap.fromTo(el, { yPercent: 12 }, { yPercent: -12, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }),
  );

  // Fade-up reveals
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
  });
  // Fonts and images change the page height after load: recalculate every trigger
  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// Header: transparent over the hero, solid once it has gone
const header = document.querySelector<HTMLElement>('[data-header][data-overlay]');
const heroEl = document.querySelector('[data-frames], [data-hero]');
if (header) {
  if (!heroEl) header.classList.add('is-solid');
  else ScrollTrigger.create({
    trigger: heroEl, start: 'bottom 88px', end: 'max',
    onToggle: s => header.classList.toggle('is-solid', s.isActive),
  });
}

// Menu tabs: highlight the category in view
const tabs = document.querySelectorAll<HTMLAnchorElement>('[data-tab]');
document.querySelectorAll('[data-category]').forEach(sec =>
  ScrollTrigger.create({
    trigger: sec, start: 'top 50%', end: 'bottom 50%',
    onToggle: s => s.isActive && tabs.forEach(t => t.classList.toggle('is-active', t.dataset.tab === sec.id)),
  }),
);
