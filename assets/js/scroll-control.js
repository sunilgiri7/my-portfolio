const scrollControl = document.querySelector('.scroll-control');

function updateScrollControl() {
  const isScrolled = window.scrollY > 64;
  scrollControl.setAttribute('href', isScrolled ? '#top' : '#portfolio');
  scrollControl.setAttribute('aria-label', isScrolled ? 'Back to top' : 'Scroll down to selected work');
}

updateScrollControl();
window.addEventListener('scroll', updateScrollControl, { passive: true });
window.addEventListener('pageshow', updateScrollControl);
