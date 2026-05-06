function setActiveNavLink() {
  const raw = window.location.pathname.split('/').pop();
  const current = raw === '' ? 'index.html' : raw.split('?')[0].split('#')[0];
  const links = document.querySelectorAll('header .nav-links a');
  if (!links) return;
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    if (href === current) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

document.addEventListener('includesLoaded', setActiveNavLink);
document.addEventListener('DOMContentLoaded', function() {
  setActiveNavLink();
});
