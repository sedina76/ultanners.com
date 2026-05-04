/* ═══════════════════════════════════════════
   United Leather Tanners — Main JavaScript
   ═══════════════════════════════════════════ */

/* ── MOBILE MENU ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const menuClose  = document.getElementById('menuClose');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}
if (menuClose) {
  menuClose.addEventListener('click', closeMobileMenu);
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* Close mobile menu when nav link clicked */
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});
document.querySelectorAll('.mobile-nav-actions a').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

/* ── RFQ FORM SUBMISSION ── */
function submitRFQ() {
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('email').value.trim();
  const product = document.getElementById('product').value;

  if (!name || !email || !product) {
    alert('Please fill in the required fields: Name, Email, and Product.');
    return;
  }

  /* Build a WhatsApp pre-fill message from the form */
  const company = document.getElementById('company').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const qty     = document.getElementById('qty').value.trim();
  const dest    = document.getElementById('dest').value.trim();
  const msg     = document.getElementById('msg').value.trim();

  const waText = [
    `Hi Ali, I would like to request a quote.`,
    `Name: ${name}`,
    company  ? `Company: ${company}` : '',
    `Email: ${email}`,
    phone    ? `Phone: ${phone}` : '',
    `Product: ${product}`,
    qty      ? `Quantity: ${qty}` : '',
    dest     ? `Destination: ${dest}` : '',
    msg      ? `Notes: ${msg}` : '',
  ].filter(Boolean).join('\n');

  /* Store in sessionStorage so success page can link to WA with context */
  sessionStorage.setItem('rfq_wa_text', waText);

  /* Show success state */
  document.getElementById('rfqFormBody').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';

  /* Update WA link with actual message */
  const waLink = document.getElementById('waSuccessLink');
  if (waLink) {
    waLink.href = 'https://wa.me/16193650072?text=' + encodeURIComponent(waText);
  }
}

/* ── STICKY NAV ACTIVE STATE ── */
const sections   = document.querySelectorAll('section[id], div[id]');
const navLinks   = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => observer.observe(s));

/* ── SMOOTH SCROLL OFFSET for sticky nav ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; /* nav height */
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── LIGHTBOX ── */
function openLightbox(src, caption) {
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');

  img.src       = src;
  img.alt       = caption || '';
  cap.textContent = caption || '';

  lb.classList.add('active');
  document.body.style.overflow = 'hidden';

  /* Close on Escape key */
  document.addEventListener('keydown', handleLbKey);
}

function closeLightbox(e) {
  /* If click came from inside the image itself, do nothing */
  if (e && e.target && e.target.tagName === 'IMG') return;

  const lb = document.getElementById('lightbox');
  lb.classList.remove('active');
  document.body.style.overflow = '';
  document.removeEventListener('keydown', handleLbKey);

  /* Small delay before clearing src so fade-out looks clean */
  setTimeout(() => {
    document.getElementById('lightboxImg').src = '';
  }, 200);
}

function handleLbKey(e) {
  if (e.key === 'Escape') closeLightbox();
}

/* ── HIDE WHATSAPP BUTTON WHEN CONTACT SECTION IS VISIBLE ── */
(function () {
  const waBtn      = document.querySelector('.wa-float');
  const contactSec = document.getElementById('contact');
  const mapSec     = document.querySelector('.map-section');

  if (!waBtn || !contactSec) return;

  const hideTargets = [contactSec, mapSec].filter(Boolean);

  const waObserver = new IntersectionObserver(entries => {
    const anyVisible = entries.some(e => e.isIntersecting);
    waBtn.classList.toggle('hidden', anyVisible);
  }, {
    threshold: 0.08   /* hide as soon as 8% of the section enters viewport */
  });

  hideTargets.forEach(el => waObserver.observe(el));
})();
