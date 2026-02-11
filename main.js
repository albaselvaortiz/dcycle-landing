// =============================================
// Dcycle Landing Page — main.js
// =============================================

// Mobile menu
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('open');
});
document.querySelectorAll('#mobile-menu a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobile-menu').classList.remove('open'));
});

// Mobile accordions
document.querySelectorAll('.mobile-accordion').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = body.style.maxHeight !== '0px' && body.style.maxHeight !== '';
    // Close all
    document.querySelectorAll('.mobile-accordion-body').forEach(b => { b.style.maxHeight = '0px'; });
    document.querySelectorAll('.mobile-accordion .chevron').forEach(c => { c.style.transform = ''; });
    if (!isOpen) {
      body.style.maxHeight = body.scrollHeight + 'px';
      btn.querySelector('.chevron').style.transform = 'rotate(180deg)';
    }
  });
});

// Desktop mega-menu — hover-based with intent delay
(function() {
  let closeTimer = null;
  let currentOpen = null;

  document.querySelectorAll('[data-mega]').forEach(wrapper => {
    const trigger = wrapper.querySelector('.nav-dropdown-trigger');
    const panel = wrapper.querySelector('.mega-panel');

    function open() {
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      // Close other panels
      document.querySelectorAll('[data-mega]').forEach(w => {
        if (w !== wrapper) {
          w.querySelector('.mega-panel').classList.remove('open');
          w.querySelector('.nav-dropdown-trigger').classList.remove('open');
          w.querySelector('.nav-dropdown-trigger').setAttribute('aria-expanded', 'false');
        }
      });
      panel.classList.add('open');
      trigger.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      currentOpen = wrapper;
    }

    function close() {
      closeTimer = setTimeout(() => {
        panel.classList.remove('open');
        trigger.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
        currentOpen = null;
      }, 120);
    }

    wrapper.addEventListener('mouseenter', open);
    wrapper.addEventListener('mouseleave', close);

    // Also handle click for touch devices
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        trigger.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        open();
      }
    });
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (currentOpen && !currentOpen.contains(e.target)) {
      currentOpen.querySelector('.mega-panel').classList.remove('open');
      currentOpen.querySelector('.nav-dropdown-trigger').classList.remove('open');
      currentOpen.querySelector('.nav-dropdown-trigger').setAttribute('aria-expanded', 'false');
      currentOpen = null;
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentOpen) {
      currentOpen.querySelector('.mega-panel').classList.remove('open');
      currentOpen.querySelector('.nav-dropdown-trigger').classList.remove('open');
      currentOpen.querySelector('.nav-dropdown-trigger').setAttribute('aria-expanded', 'false');
      currentOpen = null;
    }
  });
})();

// Language selector
const langToggle = document.getElementById('lang-toggle');
const langDrop = document.getElementById('lang-dropdown');
const langCurrent = document.getElementById('lang-current');
if (langToggle && langDrop) {
  langToggle.addEventListener('click', (e) => { e.stopPropagation(); langDrop.classList.toggle('hidden'); });
  document.querySelectorAll('.lang-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      langCurrent.textContent = btn.dataset.lang;
      langDrop.classList.add('hidden');
    });
  });
  document.addEventListener('click', (e) => {
    if (!document.getElementById('lang-wrapper').contains(e.target)) langDrop.classList.add('hidden');
  });
}

// Scroll reveal
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

// Step nav
const panels = document.querySelectorAll('.step-panel');
const pills = document.querySelectorAll('.step-pill');
const stepObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const idx = Array.from(panels).indexOf(e.target);
      pills.forEach((p, i) => p.setAttribute('data-active', i === idx ? 'true' : 'false'));
    }
  });
}, { threshold: 0.45, rootMargin: '-80px 0px -35% 0px' });
panels.forEach(p => stepObs.observe(p));
pills.forEach((p, i) => p.addEventListener('click', () => panels[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })));

// Counter animation
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target, target = +el.dataset.target, suffix = el.dataset.suffix || '';
      const start = performance.now(), dur = 1000;
      (function tick(now) {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(start);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(c => counterObs.observe(c));

// Killer feature animation — progress bars + percent counters
const kf = document.getElementById('kf-diagram');
if (kf) {
  const kfObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        kf.classList.add('kf-active');
        // Animate progress bars to their target width
        kf.querySelectorAll('.kf-progress-bar').forEach(bar => {
          const w = bar.dataset.width;
          setTimeout(() => { bar.style.width = w + '%'; }, 50);
        });
        // Animate percent counters
        kf.querySelectorAll('.kf-percent').forEach(el => {
          const target = +el.dataset.target;
          const delay = 800;
          setTimeout(() => {
            const start = performance.now(), dur = 800;
            (function tick(now) {
              const p = Math.min((now - start) / dur, 1);
              el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + '%';
              if (p < 1) requestAnimationFrame(tick);
            })(performance.now());
          }, delay);
        });
        kfObs.unobserve(kf);
      }
    });
  }, { threshold: 0.2 });
  kfObs.observe(kf);
}

// Active nav
const secs = document.querySelectorAll('main > section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { threshold: 0.15, rootMargin: '-80px 0px -50% 0px' });
secs.forEach(s => navObs.observe(s));

// Nav hide on scroll (mendesaltaren pattern)
let lastScroll = 0;
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  const curr = window.scrollY;
  if (curr > 100 && curr > lastScroll) {
    nav.classList.add('nav-hidden');
  } else {
    nav.classList.remove('nav-hidden');
  }
  lastScroll = curr;
}, { passive: true });

// White branch draw-in animation (CTA only)
const whiteBranchObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('branch-visible');
      whiteBranchObs.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.branch-motif[data-branch-white]').forEach(b => whiteBranchObs.observe(b));

// Steps branch connector: draw branch paths between How It Works cards
(function() {
  const svg = document.getElementById('steps-branch');
  if (!svg || window.innerWidth < 1024) return;
  const container = svg.parentElement;
  const c1 = container.querySelector('[data-step-card="1"]');
  const c2 = container.querySelector('[data-step-card="2"]');
  const c3 = container.querySelector('[data-step-card="3"]');
  if (!c1 || !c2 || !c3) return;

  function draw() {
    const o = container.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
    const r1 = c1.getBoundingClientRect();
    const r2 = c2.getBoundingClientRect();
    const r3 = c3.getBoundingClientRect();
    const x1 = r1.left + r1.width / 2 - o.left;
    const y1 = r1.bottom - o.top;
    const x2 = r2.left + r2.width / 2 - o.left;
    const y2t = r2.top - o.top;
    const y2b = r2.bottom - o.top;
    const x3 = r3.left + r3.width / 2 - o.left;
    const y3 = r3.top - o.top;
    const R = 16;
    const m1 = y1 + (y2t - y1) / 2;
    const m2 = y2b + (y3 - y2b) / 2;
    const d1 = x2 > x1 ? 1 : -1;
    const d2 = x3 > x2 ? 1 : -1;

    // Two layers: base (#FAFAFA) + blue (#2947FE) overlay
    svg.innerHTML = `
      <g class="branch-base">
        <circle cx="${x1}" cy="${y1}" r="2"/>
        <path d="M ${x1} ${y1} L ${x1} ${m1 - R} Q ${x1} ${m1} ${x1 + R * d1} ${m1} L ${x2 - R * d1} ${m1} Q ${x2} ${m1} ${x2} ${m1 + R} L ${x2} ${y2t}" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
        <circle cx="${x2}" cy="${y2t}" r="2"/>
        <circle cx="${x2}" cy="${y2b}" r="2"/>
        <path d="M ${x2} ${y2b} L ${x2} ${m2 - R} Q ${x2} ${m2} ${x2 + R * d2} ${m2} L ${x3 - R * d2} ${m2} Q ${x3} ${m2} ${x3} ${m2 + R} L ${x3} ${y3}" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
        <circle cx="${x3}" cy="${y3}" r="2"/>
      </g>
      <g class="branch-blue">
        <circle cx="${x1}" cy="${y1}" r="2" data-origin="top"/>
        <path d="M ${x1} ${y1} L ${x1} ${m1 - R} Q ${x1} ${m1} ${x1 + R * d1} ${m1} L ${x2 - R * d1} ${m1} Q ${x2} ${m1} ${x2} ${m1 + R} L ${x2} ${y2t}" data-from="${x1},${y1}"/>
        <circle cx="${x2}" cy="${y2t}" r="2"/>
        <circle cx="${x2}" cy="${y2b}" r="2" data-origin="mid"/>
        <path d="M ${x2} ${y2b} L ${x2} ${m2 - R} Q ${x2} ${m2} ${x2 + R * d2} ${m2} L ${x3 - R * d2} ${m2} Q ${x3} ${m2} ${x3} ${m2 + R} L ${x3} ${y3}" data-from="${x2},${y2b}"/>
        <circle cx="${x3}" cy="${y3}" r="2"/>
      </g>
    `;
    // innerHTML destroyed the old mask; null the ref so setupSvg re-creates it
    svg._inkMaskRect = null;
  }
  draw();
  window.addEventListener('resize', draw);
  window.addEventListener('load', draw);
})();

// ===== BRANCH SCROLL INK: top-to-bottom via SVG mask with soft gradient edge =====
// A mask rect sweeps downward through each SVG. The mask uses a gradient
// so the transition from gray to blue is a soft fade, not a hard edge.
(function() {
  const NS = 'http://www.w3.org/2000/svg';
  let maskId = 0;
  const FEATHER = 0.18; // fraction of viewBox height for soft fade zone

  function setupSvg(svg) {
    const blueGroup = svg.querySelector('.branch-blue');
    if (!blueGroup) return;
    if (svg._inkMaskRect && svg._inkMaskRect.isConnected) return;

    const vbAttr = svg.getAttribute('viewBox');
    let vbX = 0, vbY = 0, vbW = 1200, vbH = 800;
    if (vbAttr) {
      const p = vbAttr.split(/[\s,]+/).map(Number);
      vbX = p[0] || 0; vbY = p[1] || 0; vbW = p[2] || 1200; vbH = p[3] || 800;
    }
    const featherPx = vbH * FEATHER;

    const id = 'ink-mask-' + (maskId++);
    const gradId = id + '-grad';
    const defs = document.createElementNS(NS, 'defs');

    // Vertical gradient: white (opaque) → black (transparent) at bottom edge
    const grad = document.createElementNS(NS, 'linearGradient');
    grad.setAttribute('id', gradId);
    grad.setAttribute('gradientUnits', 'objectBoundingBox');
    grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(NS, 'stop');
    s1.setAttribute('offset', '0'); s1.setAttribute('stop-color', 'white');
    const s2 = document.createElementNS(NS, 'stop');
    s2.setAttribute('offset', '0.65'); s2.setAttribute('stop-color', 'white');
    const s3 = document.createElementNS(NS, 'stop');
    s3.setAttribute('offset', '1'); s3.setAttribute('stop-color', 'black');
    grad.appendChild(s1); grad.appendChild(s2); grad.appendChild(s3);
    defs.appendChild(grad);

    // Mask element
    const mask = document.createElementNS(NS, 'mask');
    mask.setAttribute('id', id);
    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('x', vbX - 10);
    rect.setAttribute('y', vbY);
    rect.setAttribute('width', vbW + 20);
    rect.setAttribute('height', '0');
    rect.setAttribute('fill', 'url(#' + gradId + ')');
    mask.appendChild(rect);
    defs.appendChild(mask);

    svg.insertBefore(defs, svg.firstChild);
    blueGroup.setAttribute('mask', 'url(#' + id + ')');

    svg._inkMaskRect = rect;
    svg._inkGrad = grad;
    svg._inkVbY = vbY;
    svg._inkVbH = vbH;
    svg._inkFeather = featherPx;
  }

  // Setup all static ink SVGs
  document.querySelectorAll('[data-branch-ink]').forEach(setupSvg);

  function updateSvg(svg, t) {
    if (!svg._inkMaskRect) return;
    const vbY = svg._inkVbY;
    const vbH = svg._inkVbH;
    const feather = svg._inkFeather;
    const reveal = Math.max(0, Math.min(1, t));
    // Extra height for feather so full content is eventually visible
    const h = (vbH + feather) * reveal;
    svg._inkMaskRect.setAttribute('height', h);

    // Adjust gradient so feather zone stays at the bottom of the rect
    const stops = svg._inkGrad.querySelectorAll('stop');
    if (h > 0) {
      const solidEnd = Math.max(0, (h - feather) / h);
      stops[1].setAttribute('offset', solidEnd.toFixed(3));
    }

    // Circles: appear when solid part of mask reaches their Y
    const solidH = Math.max(0, h - feather);
    svg.querySelectorAll('.branch-blue circle').forEach(c => {
      const cy = parseFloat(c.getAttribute('cy'));
      c.classList.toggle('ink-visible', solidH >= (cy - vbY));
    });
  }

  function update() {
    const inkY = window.scrollY + window.innerHeight * 0.5;

    document.querySelectorAll('[data-branch-ink]').forEach(svg => {
      const rect = svg.getBoundingClientRect();
      if (rect.height === 0) return;
      const svgTopPage = rect.top + window.scrollY;
      const t = (inkY - svgTopPage) / rect.height;
      updateSvg(svg, t);
    });

    // Steps-branch (dynamic viewBox)
    const stepsSvg = document.getElementById('steps-branch');
    if (stepsSvg && stepsSvg.querySelector('.branch-blue')) {
      setupSvg(stepsSvg);
      const rect = stepsSvg.getBoundingClientRect();
      if (rect.height > 0) {
        const svgTopPage = rect.top + window.scrollY;
        const t = (inkY - svgTopPage) / rect.height;
        updateSvg(stepsSvg, t);
      }
    }
  }

  update();
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; }
  }, { passive: true });
})();
