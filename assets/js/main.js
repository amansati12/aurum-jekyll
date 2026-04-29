/* ============================================================
   AURUM BITES — Main JavaScript (Jekyll Edition, no cart)
   ============================================================ */

/* ── Preloader ── */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) setTimeout(() => preloader.classList.add('hidden'), 900);
});

/* ── Navbar Scroll ── */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── Parallax Hero ── */
function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  window.addEventListener('scroll', () => {
    heroBg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.25}px)`;
  });
}

/* ── Menu / Gallery Filter ── */
function initFilter(filterSelector, itemSelector, dataAttr) {
  const btns  = document.querySelectorAll(filterSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.dataset[dataAttr] || btn.dataset.filter;

      items.forEach(item => {
        const match = val === 'all' || item.dataset.category === val || item.dataset.gtag === val;
        if (match) {
          item.style.display = 'block';
          item.style.opacity = '0';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.4s ease';
            item.style.opacity = '1';
          });
        } else {
          item.style.opacity = '0';
          setTimeout(() => { item.style.display = 'none'; }, 380);
        }
      });
    });
  });
}

/* ── Countdown Timer ── */
function initCountdown() {
  document.querySelectorAll('[data-countdown]').forEach(el => {
    const target = new Date(el.dataset.countdown).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { el.innerHTML = '<span style="color:var(--gold)">Offer Expired</span>'; return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.innerHTML = `
        <div style="display:flex;gap:1.5rem;">
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);line-height:1;">${String(h).padStart(2,'0')}</div>
            <div style="font-family:var(--font-accent);font-size:0.55rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;">Hrs</div>
          </div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);line-height:1;">${String(m).padStart(2,'0')}</div>
            <div style="font-family:var(--font-accent);font-size:0.55rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;">Min</div>
          </div>
          <div style="text-align:center;">
            <div style="font-family:var(--font-display);font-size:2rem;font-weight:700;color:var(--gold);line-height:1;">${String(s).padStart(2,'0')}</div>
            <div style="font-family:var(--font-accent);font-size:0.55rem;letter-spacing:0.2em;color:var(--gray-mid);text-transform:uppercase;">Sec</div>
          </div>
        </div>`;
    };
    tick();
    setInterval(tick, 1000);
  });
}

/* ── Contact Form ── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim()) { field.style.borderColor = '#e74c3c'; valid = false; }
    });
    const email = form.querySelector('input[type="email"]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#e74c3c'; valid = false;
    }
    if (valid) {
      const btn = form.querySelector('[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<span>Message Sent ✦</span>';
      btn.style.background = 'linear-gradient(135deg,#27ae60,#2ecc71)';
      form.reset();
      setTimeout(() => { btn.innerHTML = orig; btn.style.background = ''; }, 3000);
    }
  });
}

/* ── Newsletter ── */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) { input.value = ''; alert('Welcome to the inner circle ✦'); }
  });
}

/* ── Gallery Lightbox ── */
function initLightbox() {
  const items = document.querySelectorAll('.masonry-item');
  if (!items.length) return;

  const images = [];
  items.forEach(item => {
    const img = item.querySelector('img');
    const cap = item.querySelector('.masonry-overlay-text');
    if (img) images.push({ src: img.src.replace('w=800', 'w=1200'), caption: cap ? cap.textContent : '' });
  });

  let current = 0;

  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.97);z-index:9999;display:none;align-items:center;justify-content:center;';
  lb.innerHTML = `
    <button onclick="document.getElementById('lightbox').style.display='none';document.body.style.overflow='';" style="position:absolute;top:1.5rem;right:1.5rem;background:none;border:1px solid rgba(201,168,76,0.4);color:#C9A84C;width:44px;height:44px;border-radius:50%;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>
    <button id="lb-prev" style="position:absolute;top:50%;left:1.5rem;transform:translateY(-50%);background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3);color:#C9A84C;width:48px;height:48px;border-radius:50%;font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">‹</button>
    <img id="lb-img" src="" style="max-width:90vw;max-height:88vh;object-fit:contain;border:1px solid rgba(201,168,76,0.25);border-radius:8px;">
    <button id="lb-next" style="position:absolute;top:50%;right:1.5rem;transform:translateY(-50%);background:rgba(201,168,76,0.1);border:1px solid rgba(201,168,76,0.3);color:#C9A84C;width:48px;height:48px;border-radius:50%;font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">›</button>
    <div id="lb-cap" style="position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);font-family:'Playfair Display',serif;font-style:italic;font-size:1rem;color:#F5E6C0;white-space:nowrap;"></div>
  `;
  document.body.appendChild(lb);

  const show = (idx) => {
    current = (idx + images.length) % images.length;
    document.getElementById('lb-img').src  = images[current].src;
    document.getElementById('lb-cap').textContent = images[current].caption;
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  };

  document.getElementById('lb-prev').onclick = e => { e.stopPropagation(); show(current - 1); };
  document.getElementById('lb-next').onclick = e => { e.stopPropagation(); show(current + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) { lb.style.display = 'none'; document.body.style.overflow = ''; } });
  document.addEventListener('keydown', e => {
    if (lb.style.display === 'none') return;
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft')  show(current - 1);
    if (e.key === 'Escape') { lb.style.display = 'none'; document.body.style.overflow = ''; }
  });

  items.forEach((item, i) => { item.addEventListener('click', () => show(i)); });
}

/* ── Active Nav Link ── */
function setActiveNav() {
  const page = location.pathname.replace(/\/$/, '').split('/').pop() || 'index';
  document.querySelectorAll('.nav-link-luxury').forEach(link => {
    const href = (link.getAttribute('href') || '').replace(/\/$/, '').split('/').pop();
    if (href === page || (page === '' && (href === '' || href === 'index'))) {
      link.classList.add('active');
    }
  });
}

/* ── FAQ Accordion ── */
function initFaq() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ── Rating Bar Animation ── */
function initRatingBars() {
  const bars = document.querySelectorAll('.rating-bar-fill');
  if (!bars.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const t = entry.target;
        const w = t.style.width;
        t.style.width = '0';
        setTimeout(() => { t.style.width = w; }, 100);
        obs.unobserve(t);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}

/* ── Init All ── */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initParallax();
  initFilter('.filter-btn', '[data-category]', 'filter');
  initFilter('[data-gfilter]', '.masonry-item', 'gfilter');
  initCountdown();
  initContactForm();
  initNewsletter();
  initLightbox();
  initFaq();
  initRatingBars();

  // Re-observe newly added elements
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
});
