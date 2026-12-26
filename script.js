// ── CAROUSEL ──
  let carouselIndex = 0;
  const totalCards = document.querySelectorAll('.project-card').length;

  function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    track.style.transform = `translateX(-${carouselIndex * 100}%)`;
    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === carouselIndex);
    });
  }

  function carouselNext() {
    carouselIndex = (carouselIndex + 1) % totalCards;
    updateCarousel();
  }

  function carouselPrev() {
    carouselIndex = (carouselIndex - 1 + totalCards) % totalCards;
    updateCarousel();
  }

  function carouselGoTo(index) {
    carouselIndex = index;
    updateCarousel();
  }

  // ── PROJECT DETAIL ──
  function openProjectDetail() {
    const page = document.getElementById('project-detail-page');
    page.classList.add('active');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectDetail() {
    const page = document.getElementById('project-detail-page');
    page.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Fechar com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProjectDetail(); closeSecAuditDetail(); }
  });

  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  const reveals = document.querySelectorAll('.reveal, .tl-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
  function openSecAuditDetail() {
    const page = document.getElementById('secaudit-detail-page');
    page.classList.add('active');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeSecAuditDetail() {
    const page = document.getElementById('secaudit-detail-page');
    page.classList.remove('active');
    document.body.style.overflow = '';
  }
  function toggleMenu(btn) {
    const links = document.getElementById('navLinks');
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  }));
