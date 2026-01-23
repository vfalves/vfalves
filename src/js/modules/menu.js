export default function initMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-overlay__link');
  const body = document.body;

  if (!menuToggle || !navOverlay) {
    console.error('Elementos do menu não encontrados.');
    return;
  }

  function toggleMenu() {
    const isActive = navOverlay.classList.contains('active');
    
    menuToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    
    body.style.overflow = isActive ? 'initial' : 'hidden';
    menuToggle.setAttribute('aria-expanded', !isActive);
    navOverlay.setAttribute('aria-hidden', isActive);
  }

  menuToggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navOverlay.classList.contains('active')) {
      toggleMenu();
    }
  });
  
  console.log('Módulo de Menu inicializado.');
}