// ===== Section nav: highlights the section you're reading =====
const navLinks = Array.from(document.querySelectorAll('.topnav-links a'));
const sections = navLinks.map(function (a) {
  return document.querySelector(a.getAttribute('href'));
});

function updateNav() {
  const line = window.innerHeight * 0.35;   // a section counts once it passes 35% down the screen
  let current = -1;
  sections.forEach(function (s, i) {
    if (s.getBoundingClientRect().top <= line) current = i;
  });
  navLinks.forEach(function (a, i) {
    a.classList.toggle('is-active', i === current);
  });
}
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);
updateNav();

// ===== Image viewer: click any image to see it bigger =====
const lightbox    = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const closeBtn    = lightbox.querySelector('.lightbox-close');

document.querySelectorAll('.zoomable img').forEach(function (img) {
  img.addEventListener('click', function () {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
    closeBtn.focus();
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = '';
}
lightbox.addEventListener('click', closeLightbox);   // click anywhere to close
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
});