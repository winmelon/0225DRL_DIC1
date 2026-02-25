/**
 * anime.js  —  Qi Rong Portfolio Animations
 * Uses anime.js v3 (loaded via CDN)
 *
 * Sections:
 *  1.  Live Clock
 *  2.  Cursor Glow
 *  3.  Page-load entrance sequence
 *  4.  Badge continuous float loop
 *  5.  Scroll-triggered: Section labels
 *  6.  Scroll-triggered: Bento cards
 *  7.  Scroll-triggered: Skill pills
 *  8.  Scroll-triggered: Number counters
 *  9.  Scroll-triggered: Timeline rows
 * 10.  Scroll-triggered: CTA section
 * 11.  Scroll-triggered: Footer
 * 12.  Card 3-D tilt on hover
 * 13.  Deco-circle pulse loop
 * 14.  Magnetic CTA button
 * 15.  Clock digit pulse
 */

/* ─────────────────────────────────────────
   Helpers
───────────────────────────────────────── */
/**
 * Creates an IntersectionObserver that fires once per target.
 * @param {Function} cb  - callback(entry)
 * @param {Object}   opt - IntersectionObserver options
 */
function onceVisible(cb, opt = {}) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      cb(entry);
      io.unobserve(entry.target);
    });
  }, opt);
  return io;
}

/* ─────────────────────────────────────────
   1. LIVE CLOCK
───────────────────────────────────────── */
const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function pad(n) { return String(n).padStart(2, '0'); }

let prevSecond = -1;

function updateClock() {
  const now    = new Date();
  const h      = pad(now.getHours());
  const m      = pad(now.getMinutes());
  const s      = pad(now.getSeconds());
  const timeStr = `${h}:${m}:${s}`;
  const dateStr = `${DAYS[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

  document.getElementById('clock-time').textContent   = timeStr;
  document.getElementById('clock-date').textContent   = dateStr;
  document.getElementById('bento-clock').textContent  = timeStr;
  document.getElementById('bento-date').textContent   = dateStr;
  document.getElementById('year').textContent         = now.getFullYear();

  /* 15. Subtle scale-pulse on every new second */
  const sec = now.getSeconds();
  if (sec !== prevSecond) {
    prevSecond = sec;
    anime({ targets: '#clock-time, #bento-clock', scale: [1.04, 1], duration: 220, easing: 'easeOutQuad' });
  }
}

updateClock();
setInterval(updateClock, 500);   // 500 ms for smoother second detection

/* ─────────────────────────────────────────
   2. CURSOR GLOW
───────────────────────────────────────── */
const glowEl = document.createElement('div');
glowEl.id = 'cursor-glow';
document.body.appendChild(glowEl);

let mouseX = window.innerWidth  / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  anime({
    targets: '#cursor-glow',
    left: mouseX,
    top:  mouseY,
    duration: 700,
    easing: 'easeOutExpo',
  });
});

/* hide when mouse leaves window */
document.addEventListener('mouseleave', () =>
  anime({ targets: '#cursor-glow', opacity: 0, duration: 300 })
);
document.addEventListener('mouseenter', () =>
  anime({ targets: '#cursor-glow', opacity: 1, duration: 300 })
);

/* ─────────────────────────────────────────
   3. PAGE-LOAD ENTRANCE SEQUENCE
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* --- Nav bar drop-in --- */
  anime({
    targets: 'nav',
    translateY: [-30, 0],
    opacity:    [0, 1],
    duration: 900,
    delay: 100,
    easing: 'easeOutExpo',
  });

  /* --- Hero first name --- */
  anime({
    targets: '.hero-name .first',
    translateY: [60, 0],
    opacity:    [0, 1],
    duration: 950,
    delay: 250,
    easing: 'easeOutExpo',
  });

  /* --- Hero last name (outline) --- */
  anime({
    targets: '.hero-name .last',
    translateY: [60, 0],
    opacity:    [0, 1],
    duration: 950,
    delay: 400,
    easing: 'easeOutExpo',
  });

  /* --- Clock card slides in from right --- */
  anime({
    targets: '.clock-card',
    translateX: [50, 0],
    opacity:    [0, 1],
    duration: 900,
    delay: 450,
    easing: 'easeOutExpo',
  });

  /* --- Tags stagger upward --- */
  anime({
    targets: '.hero-tag-row .tag',
    translateY: [16, 0],
    opacity:    [0, 1],
    duration: 600,
    delay: anime.stagger(90, { start: 550 }),
    easing: 'easeOutExpo',
  });

  /* --- Description text --- */
  anime({
    targets: '.hero-desc',
    translateY: [16, 0],
    opacity:    [0, 1],
    duration: 700,
    delay: 750,
    easing: 'easeOutExpo',
  });

  /* --- Scroll-hint footer --- */
  anime({
    targets: '.hero-footer',
    translateY: [10, 0],
    opacity:    [0, 1],
    duration: 700,
    delay: 900,
    easing: 'easeOutExpo',
  });

  /* --- Floating badge pop-in, then start float loop --- */
  anime({
    targets: '.badge-float',
    scale:   [0.4, 1],
    opacity: [0, 1],
    duration: 700,
    delay: 650,
    easing: 'easeOutBack',
    complete: startBadgeFloat,
  });

  /* ─────────────────────────────────────
     4. BADGE CONTINUOUS FLOAT LOOP
  ───────────────────────────────────── */
  function startBadgeFloat() {
    anime({
      targets: '.badge-float',
      translateY: [0, -12],
      duration: 1800,
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    });
  }

  /* ─────────────────────────────────────
     13. DECO-CIRCLE PULSE LOOP
  ───────────────────────────────────── */
  anime({
    targets: '.deco-circle',
    scale:   [1, 1.12],
    opacity: [0.18, 0.28],
    duration: 3200,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
    delay: anime.stagger(400),
  });

  /* ─────────────────────────────────────
     5. SCROLL — SECTION LABELS
  ───────────────────────────────────── */
  const labelIO = onceVisible(entry => {
    anime({
      targets: entry.target,
      translateX: [-24, 0],
      opacity:    [0, 1],
      duration: 700,
      easing: 'easeOutExpo',
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.section-label').forEach(el => labelIO.observe(el));

  /* ─────────────────────────────────────
     6. SCROLL — BENTO CARDS STAGGER
  ───────────────────────────────────── */
  const bentoIO = onceVisible(entry => {
    anime({
      targets: entry.target.querySelectorAll('.card'),
      translateY: [40, 0],
      scale:      [0.96, 1],
      opacity:    [0, 1],
      duration: 750,
      delay: anime.stagger(70),
      easing: 'easeOutExpo',
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.bento').forEach(el => bentoIO.observe(el));

  /* ─────────────────────────────────────
     7. SCROLL — SKILL PILLS STAGGER
  ───────────────────────────────────── */
  const pillIO = onceVisible(entry => {
    anime({
      targets: entry.target.querySelectorAll('.pill'),
      scale:   [0.6, 1],
      opacity: [0, 1],
      duration: 450,
      delay: anime.stagger(45),
      easing: 'easeOutBack',
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.pill-cloud').forEach(el => pillIO.observe(el));

  /* ─────────────────────────────────────
     8. SCROLL — NUMBER COUNTERS
  ───────────────────────────────────── */
  const counterIO = onceVisible(entry => {
    const el     = entry.target;
    const raw    = el.textContent.trim();   // e.g. "12+"
    const num    = parseInt(raw);
    const suffix = raw.replace(String(num), '');

    anime({
      targets: { val: 0 },
      val: num,
      duration: 1600,
      easing: 'easeOutExpo',
      update(anim) {
        el.textContent = Math.round(anim.animations[0].currentValue) + suffix;
      },
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.card-num').forEach(el => counterIO.observe(el));

  /* ─────────────────────────────────────
     9. SCROLL — TIMELINE ROWS
  ───────────────────────────────────── */
  const tlIO = onceVisible(entry => {
    anime({
      targets: entry.target.querySelectorAll('.tl-item'),
      translateX: [-32, 0],
      opacity:    [0, 1],
      duration: 650,
      delay: anime.stagger(110),
      easing: 'easeOutExpo',
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.timeline').forEach(el => tlIO.observe(el));

  /* ─────────────────────────────────────
     10. SCROLL — CTA SECTION
  ───────────────────────────────────── */
  const ctaIO = onceVisible(entry => {
    /* label */
    anime({
      targets: '.cta-label',
      translateY: [16, 0],
      opacity:    [0, 1],
      duration: 600,
      easing: 'easeOutExpo',
    });

    /* heading */
    anime({
      targets: '.cta-heading',
      translateY: [50, 0],
      opacity:    [0, 1],
      duration: 900,
      delay: 150,
      easing: 'easeOutExpo',
    });

    /* button pop */
    anime({
      targets: '.cta-btn',
      scale:   [0.7, 1],
      opacity: [0, 1],
      duration: 700,
      delay: 350,
      easing: 'easeOutBack',
    });
  }, { threshold: 0.2 });

  const ctaSection = document.querySelector('.cta-section');
  if (ctaSection) ctaIO.observe(ctaSection);

  /* ─────────────────────────────────────
     11. SCROLL — FOOTER
  ───────────────────────────────────── */
  const footerIO = onceVisible(entry => {
    anime({
      targets: 'footer .f-name, footer .f-copy',
      translateY: [16, 0],
      opacity:    [0, 1],
      duration: 600,
      delay: anime.stagger(100),
      easing: 'easeOutExpo',
    });
  }, { threshold: 0.5 });

  const footer = document.querySelector('footer');
  if (footer) footerIO.observe(footer);

  /* ─────────────────────────────────────
     12. CARD 3-D TILT ON HOVER
  ───────────────────────────────────── */
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      anime({
        targets: card,
        rotateY:  x * 10,
        rotateX: -y * 10,
        duration: 350,
        easing: 'easeOutQuad',
      });
    });

    card.addEventListener('mouseleave', () => {
      anime({
        targets: card,
        rotateY: 0,
        rotateX: 0,
        duration: 700,
        easing: 'easeOutElastic(1, .5)',
      });
    });
  });

  /* ─────────────────────────────────────
     14. MAGNETIC CTA BUTTON
  ───────────────────────────────────── */
  const ctaBtn = document.querySelector('.cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('mousemove', e => {
      const r = ctaBtn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.35;
      const y = (e.clientY - r.top  - r.height / 2) * 0.35;
      anime({
        targets: ctaBtn,
        translateX: x,
        translateY: y,
        duration: 300,
        easing: 'easeOutQuad',
      });
    });

    ctaBtn.addEventListener('mouseleave', () => {
      anime({
        targets: ctaBtn,
        translateX: 0,
        translateY: 0,
        duration: 800,
        easing: 'easeOutElastic(1, .6)',
      });
    });

    /* ripple on click */
    ctaBtn.addEventListener('click', () => {
      anime({
        targets: ctaBtn,
        scale: [1, 0.93, 1],
        duration: 360,
        easing: 'easeInOutQuad',
      });
    });
  }

});  /* end DOMContentLoaded */
