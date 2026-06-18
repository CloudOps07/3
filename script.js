document.addEventListener('DOMContentLoaded', function () {

  // ===== Preloader =====
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', function () {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  });
  setTimeout(function () {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);

  // ===== Header Scroll Effect =====
  const header = document.getElementById('header');
  let lastScroll = 0;
  window.addEventListener('scroll', function () {
    const scrollY = window.scrollY;
    if (scrollY > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  });

  // ===== Mobile Nav Toggle =====
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const navLinks = nav.querySelectorAll('a');

  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    nav.querySelector('.nav-list').classList.toggle('open');
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      nav.querySelector('.nav-list').classList.remove('open');
    });
  });

  // ===== Hero Slider =====
  const slides = document.querySelectorAll('.hero-slide');
  const prevBtn = document.querySelector('.hero-nav-btn.prev');
  const nextBtn = document.querySelector('.hero-nav-btn.next');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides.forEach(function (slide) {
      slide.classList.remove('active');
    });
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlideFn() {
    goToSlide(currentSlide - 1);
  }

  function startSlideInterval() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetSlideInterval() {
    clearInterval(slideInterval);
    startSlideInterval();
  }

  if (slides.length > 1) {
    startSlideInterval();
    prevBtn.addEventListener('click', function () {
      prevSlideFn();
      resetSlideInterval();
    });
    nextBtn.addEventListener('click', function () {
      nextSlide();
      resetSlideInterval();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        prevSlideFn();
        resetSlideInterval();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
        resetSlideInterval();
      }
    });
  }

  // ===== Menu Tabs =====
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuContents = document.querySelectorAll('.menu-content');

  menuTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const target = tab.getAttribute('data-menu');
      menuTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      menuContents.forEach(function (c) { c.classList.remove('active'); });
      document.getElementById('menu-' + target).classList.add('active');
    });
  });

  // ===== Specials Carousel =====
  const track = document.getElementById('specialsTrack');
  const specPrev = document.querySelector('.specials-btn.prev');
  const specNext = document.querySelector('.specials-btn.next');
  let specIndex = 0;

  if (track && specPrev && specNext) {
    const cards = track.querySelectorAll('.special-card');
    function getVisibleCards() {
      if (window.innerWidth < 768) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    }
    function getCardWidth() {
      const gap = 24;
      const containerWidth = track.parentElement.offsetWidth;
      const visible = getVisibleCards();
      return (containerWidth - gap * (visible - 1)) / visible;
    }
    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCards());
    }

    function updateCarousel() {
      const cardWidth = getCardWidth() + 24;
      const maxIndex = getMaxIndex();
      if (specIndex > maxIndex) specIndex = maxIndex;
      track.style.transform = 'translateX(-' + (specIndex * cardWidth) + 'px)';
    }

    specNext.addEventListener('click', function () {
      const maxIndex = getMaxIndex();
      if (specIndex < maxIndex) {
        specIndex++;
        updateCarousel();
      } else {
        specIndex = 0;
        updateCarousel();
      }
    });

    specPrev.addEventListener('click', function () {
      const maxIndex = getMaxIndex();
      if (specIndex > 0) {
        specIndex--;
        updateCarousel();
      } else {
        specIndex = maxIndex;
        updateCarousel();
      }
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  // ===== Testimonials =====
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let testiIndex = 0;

  function showTestimonial(index) {
    testimonialCards.forEach(function (c) { c.classList.remove('active'); });
    dots.forEach(function (d) { d.classList.remove('active'); });
    testiIndex = (index + testimonialCards.length) % testimonialCards.length;
    testimonialCards[testiIndex].classList.add('active');
    dots[testiIndex].classList.add('active');
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      showTestimonial(parseInt(dot.getAttribute('data-index')));
    });
  });

  if (testimonialCards.length > 1) {
    setInterval(function () {
      showTestimonial(testiIndex + 1);
    }, 5000);
  }

  // ===== Scroll Reveal =====
  const revealElements = document.querySelectorAll('[data-reveal]');

  function checkReveal() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowHeight - 80) {
        el.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  window.addEventListener('load', checkReveal);

  // ===== Active Nav Link on Scroll =====
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-list a');

  function updateActiveNav() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        current = section.getAttribute('id');
      }
    });
    navLinksAll.forEach(function (link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // ===== Back to Top Button =====
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== Reservation Form =====
  const reservationForm = document.getElementById('reservationForm');
  if (reservationForm) {
    reservationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = reservationForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Reservation Confirmed!';
      btn.style.background = '#25d366';
      reservationForm.reset();
      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 3000);
    });
  }

  // ===== Contact Form =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Message Sent!';
      btn.style.background = '#25d366';
      contactForm.reset();
      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.background = '';
      }, 3000);
    });
  }

  // ===== Newsletter Form =====
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const btn = newsletterForm.querySelector('button');
      const originalHTML = btn.innerHTML;
      input.value = '';
      btn.innerHTML = '&#10003;';
      btn.style.background = '#25d366';
      setTimeout(function () {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
      }, 2000);
    });
  }

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
