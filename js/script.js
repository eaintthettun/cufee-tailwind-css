const menuBtn = document.getElementById('menu-btn');
const closeBtn=document.getElementById('close-btn');
const navLinks = document.getElementById('nav-links');
const buyLinks=document.getElementById('buy-links');

  menuBtn.addEventListener('click', () => {
    navLinks.classList.remove('max-h-0', 'opacity-0');
    navLinks.classList.add('max-h-60', 'opacity-100');
    buyLinks.classList.remove('max-h-0', 'opacity-0');
    buyLinks.classList.add('max-h-60', 'opacity-100');
    menuBtn.classList.add('hidden');
    closeBtn.classList.remove('hidden');
  });
  closeBtn.addEventListener('click', () => {
    navLinks.classList.add('max-h-0', 'opacity-0');
    navLinks.classList.remove('max-h-60', 'opacity-100');
    buyLinks.classList.add('max-h-0', 'opacity-0');
    buyLinks.classList.remove('max-h-60', 'opacity-100');
    closeBtn.classList.add('hidden');
    menuBtn.classList.remove('hidden');
  });