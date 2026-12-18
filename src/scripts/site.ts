// Mobile menu, Services dropdown, click-to-load YouTube videos, single-coupon printing and coupon downloads.

const nav = document.getElementById('site-nav');
const menuBtn = document.querySelector<HTMLButtonElement>('.menu-btn');
const scrim = document.querySelector('.scrim');
const closeBtn = document.querySelector<HTMLButtonElement>('.nav-close');

function setNav(open: boolean) {
  if (!nav) return;
  nav.classList.toggle('open', open);
  scrim?.classList.toggle('show', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) closeBtn?.focus();
  else menuBtn?.focus();
}

function closeSubmenus() {
  document.querySelectorAll('.has-sub.open').forEach((li) => {
    li.classList.remove('open');
    li.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false');
  });
}

menuBtn?.addEventListener('click', () => setNav(!nav?.classList.contains('open')));
closeBtn?.addEventListener('click', () => setNav(false));
scrim?.addEventListener('click', () => setNav(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (nav?.classList.contains('open')) setNav(false);
  closeSubmenus();
});

// Services dropdown (click/tap + keyboard; hover also opens it on desktop through CSS)
document.querySelectorAll<HTMLButtonElement>('.sub-toggle').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const li = btn.closest('.has-sub');
    if (!li) return;
    const open = !li.classList.contains('open');
    li.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
});
document.addEventListener('click', (e) => {
  if (nav?.classList.contains('open')) return;
  document.querySelectorAll('.has-sub.open').forEach((li) => {
    if (!li.contains(e.target as Node)) {
      li.classList.remove('open');
      li.querySelector('.sub-toggle')?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Click-to-load YouTube (privacy-enhanced domain)
document.querySelectorAll<HTMLElement>('.video[data-yt]').forEach((box) => {
  const button = box.querySelector('button');
  button?.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.yt ?? '')}?autoplay=1&rel=0`;
    frame.title = box.dataset.title || 'Video';
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
    frame.allowFullscreen = true;
    box.appendChild(frame);
    button.remove();
  });
});

// Print a single coupon
document.querySelectorAll<HTMLButtonElement>('.print-btn[data-print]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.print ?? '');
    if (!target) return;
    document.body.classList.add('print-one');
    target.classList.add('printing');
    const done = () => {
      document.body.classList.remove('print-one');
      target.classList.remove('printing');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    try {
      window.print();
    } catch {
      done();
    }
  });
});

// Download a coupon as a PNG (html-to-image is loaded only when a Download button is clicked)
document.querySelectorAll<HTMLButtonElement>('.download-btn[data-download]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const id = btn.dataset.download ?? '';
    const coupon = document.getElementById(id)?.querySelector<HTMLElement>('.coupon');
    if (!coupon) return;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Preparing…';
    try {
      const { toPng } = await import('html-to-image');
      const url = await toPng(coupon, { pixelRatio: 2, backgroundColor: '#1d1d22', style: { margin: '0' } });
      const a = document.createElement('a');
      a.href = url;
      a.download = `bi-state-auto-${id}.png`;
      a.click();
    } catch (err) {
      console.error('Coupon download failed', err);
      btn.textContent = 'Download failed: try Print';
      setTimeout(() => (btn.textContent = label), 3000);
      return;
    } finally {
      btn.disabled = false;
    }
    btn.textContent = label;
  });
});
