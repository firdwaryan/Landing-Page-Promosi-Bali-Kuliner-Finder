document.addEventListener('DOMContentLoaded', function() {

  const header = document.querySelector('header');
  const heroSection = document.querySelector('#beranda, .page-header');
  const showNavPoint = heroSection ? heroSection.offsetHeight * 0.6 : 300;

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > showNavPoint) {
      header.classList.add('is-visible');
    } else {
      header.classList.remove('is-visible');
    }
    lastScroll = currentScroll;
  });

  const animatedElements = document.querySelectorAll('.card, .section-subtitle, h2, .about-text, .about-image');
  const observerOptions = { 
    threshold: 0.15, 
    rootMargin: '0px 0px -50px 0px' 
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delayIndex = entry.target.dataset.index || 0;
        entry.target.style.transitionDelay = `${delayIndex * 100}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach((el, index) => {
    el.dataset.index = index % 6; 
    observer.observe(el);
  });

  const searchForm = document.querySelector('form[action="/search"]');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = searchForm.querySelector('input[name="search"]');
      const searchValue = input.value.trim();

      if (searchValue) {
        showTropicalNotification(`Mencari "${searchValue}"...`);
        setTimeout(() => {
          searchForm.reset();
        }, 1500);
      } else {
        showTropicalNotification('Silakan masukkan kata kunci pencarian!', 'warning');
      }
    });
  }

  function showTropicalNotification(message, type = 'success') {
    const existingNotif = document.querySelector('.tropical-notification');
    if (existingNotif) existingNotif.remove();

    const notification = document.createElement('div');
    notification.className = `tropical-notification ${type}`;
    notification.textContent = message;

    Object.assign(notification.style, {
      position: 'fixed',
      top: '100px',
      right: '20px',
      background: type === 'success' ? 'linear-gradient(135deg, #81B29A, #3D5A80)' : 'linear-gradient(135deg, #E07A5F, #D4AF37)',
      color: 'white',
      padding: '15px 25px',
      borderRadius: '50px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
      zIndex: '10000',
      fontSize: '1em',
      fontWeight: '600',
      opacity: '0',
      transform: 'translateX(400px)',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      fontFamily: "'Nunito', sans-serif",
      maxWidth: '90vw',
      wordBreak: 'break-word'
    });

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 500);
    }, 3000);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({ 
          top: offsetTop, 
          behavior: 'smooth' 
        });
      }
    });
  });

  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });

  const aboutImage = document.querySelector('.about-image img');
  if (aboutImage) {
    aboutImage.style.animation = 'gentleFloat 6s ease-in-out infinite';
  }

  const navLinks = document.querySelectorAll('header nav a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
      document.body.style.opacity = '1';
    }, 100);
  });

  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  Object.assign(progressBar.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    height: '3px',
    background: 'linear-gradient(90deg, #E07A5F, #D4AF37, #81B29A)',
    width: '0%',
    zIndex: '10001',
    transition: 'width 0.1s ease',
    boxShadow: '0 2px 10px rgba(224, 122, 95, 0.5)'
  });
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });

  const heroText = document.querySelector('#beranda p');
  if (heroText && !heroText.dataset.typed) {
    const originalText = heroText.textContent;
    heroText.textContent = '';
    heroText.dataset.typed = 'true';
    let charIndex = 0;
    
    function typeWriter() {
      if (charIndex < originalText.length) {
        heroText.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 30);
      }
    }
    setTimeout(typeWriter, 500);
  }

  const backToTop = document.createElement('button');
  backToTop.innerHTML = '↑';
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Kembali ke atas');
  Object.assign(backToTop.style, {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #E07A5F, #D4AF37)',
    color: 'white',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    opacity: '0',
    transform: 'scale(0)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: '9999',
    boxShadow: '0 5px 25px rgba(224, 122, 95, 0.4)',
    fontWeight: 'bold'
  });
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTop.style.opacity = '1';
      backToTop.style.transform = 'scale(1)';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.transform = 'scale(0)';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  });
  
  backToTop.addEventListener('mouseenter', () => {
    backToTop.style.transform = 'scale(1.1)';
    backToTop.style.boxShadow = '0 8px 35px rgba(224, 122, 95, 0.6)';
  });
  
  backToTop.addEventListener('mouseleave', () => {
    if (window.scrollY > 500) {
      backToTop.style.transform = 'scale(1)';
    }
    backToTop.style.boxShadow = '0 5px 25px rgba(224, 122, 95, 0.4)';
  });

  const fadeSections = document.querySelectorAll('.fade-section');
  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  fadeSections.forEach(section => fadeObserver.observe(section));

  console.log('%c🌴 Bali Kuliner Finder 🌴', 'font-size: 20px; color: #E07A5F; font-weight: bold;');
  console.log('%cSelamat datang di surga kuliner Bali!', 'font-size: 14px; color: #81B29A;');
  console.log('%cDibuat dengan ❤️ dan rasa lapar', 'font-size: 12px; color: #D4AF37;');

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(() => {
        scrollTimeout = null;

      }, 10);
    }
  });

});