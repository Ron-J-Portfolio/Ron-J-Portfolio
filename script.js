/*
 * RON-J PORTFOLIO — MAIN SETTINGS
 * ------------------------------------------------------------------
 * EDIT YOUR PUBLIC CONTACT DETAILS HERE. The email and phone number
 * are displayed on the live website, so only put details you are happy
 * for employers and the public to see.
 *
 * To update the portrait or samples, replace files inside:
 *   assets/creative/       (profile photo and original design samples)
 *   assets/evidence/       (academic evidence previews)
 * Keep the same filenames, or update the matching <img src="..."> in
 * index.html / the relevant projects/*.html page.
 */
const SITE_CONFIG = {
  contactEmail: "Ronaldopatungan56@gmail.com",
  contactPhone: "+639925504864"
};

// MOBILE NAVIGATION — menu behavior for narrow screens.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('open');
    });
  });
}

// FOOTER YEAR — updates automatically each calendar year.
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

// CONTACT LINKS — change SITE_CONFIG above; no need to edit this logic.
const emailLink = document.getElementById('email-link');
if (emailLink) {
  const email = String(SITE_CONFIG.contactEmail || '').trim();
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailLink.href = `mailto:${email}?subject=${encodeURIComponent('Portfolio inquiry - Ronaldo Pakoy Patungan Jr.')}`;
    emailLink.textContent = `Email: ${email}`;
  } else {
    emailLink.href = '#contact';
    emailLink.textContent = 'Add an email address in script.js';
  }
}

const phoneLink = document.getElementById('phone-link');
if (phoneLink) {
  const phone = String(SITE_CONFIG.contactPhone || '').trim();
  const digits = phone.replace(/[^0-9]/g, '');
  if (digits.length >= 10) {
    phoneLink.href = `tel:+${digits}`;
    phoneLink.textContent = `Call: ${phone}`;
  } else {
    phoneLink.hidden = true;
  }
}

// ACCESSIBILITY — show a clear focus outline for keyboard navigation.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') document.documentElement.classList.add('keyboard-user');
});
document.addEventListener('pointerdown', () => {
  document.documentElement.classList.remove('keyboard-user');
}, { once: true });
