// Мобильное меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.textContent = '☰';
    });
  });
}

// Анимации при скролле
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

if (typeof IntersectionObserver !== 'undefined') {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  document
    .querySelectorAll('.animate-on-scroll, .slide-in-left, .slide-in-right')
    .forEach(el => observer.observe(el));
}

// Год в футере
(function(){
  try {
    if (typeof document === 'undefined') return;
    var spans = document.querySelectorAll('.footer-year');
    if (!spans || !spans.length) return;

    var now = new Date();
    if (isNaN(now.getTime())) return;

    var year = now.getFullYear();
    for (var i = 0; i < spans.length; i++) {
      if (spans[i]) spans[i].textContent = year;
    }
  } catch(e) {}
})();

// Галерея
const galleryContainer = document.getElementById('galleryContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let isDown = false;
let startX;
let scrollLeft;

function updateGallery() {
  if (!galleryContainer || !prevBtn || !nextBtn) return;
  const scrollPos = galleryContainer.scrollLeft;
  const maxScroll = galleryContainer.scrollWidth - galleryContainer.clientWidth;
  prevBtn.disabled = scrollPos <= 0;
  nextBtn.disabled = scrollPos >= maxScroll - 5;
}

if (galleryContainer && prevBtn && nextBtn) {
  galleryContainer.addEventListener('scroll', updateGallery);
  galleryContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - galleryContainer.offsetLeft;
    scrollLeft = galleryContainer.scrollLeft;
  });
  galleryContainer.addEventListener('mouseleave', () => {
    isDown = false;
  });
  galleryContainer.addEventListener('mouseup', () => {
    isDown = false;
  });
  galleryContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - galleryContainer.offsetLeft;
    const walk = (x - startX) * 2;
    galleryContainer.scrollLeft = scrollLeft - walk;
  });
  galleryContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].pageX - galleryContainer.offsetLeft;
    scrollLeft = galleryContainer.scrollLeft;
  }, { passive: true });
  galleryContainer.addEventListener('touchmove', (e) => {
    const x = e.touches[0].pageX - galleryContainer.offsetLeft;
    const walk = (x - startX) * 2;
    galleryContainer.scrollLeft = scrollLeft - walk;
  }, { passive: true });

  prevBtn.addEventListener('click', () => {
    galleryContainer.scrollLeft -= 344;
  });
  nextBtn.addEventListener('click', () => {
    galleryContainer.scrollLeft += 344;
  });

  updateGallery();
}

// Mailto‑кнопки
function decodeEmail() {
  const parts = ['he','ll','o','@','oh','-','no','.','ru'];
  return parts.join('');
}

document.querySelectorAll('[data-mailto]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const email = decodeEmail();
    const subject = 'Хочу участвовать в альфа-тестировании';
    const body = 'Здравствуйте!\n\nХочу принять участие в альфа-тестировании Oh-no.\n\nМоё имя:\nEmail:\nНемного о себе:';
    window.location.href = 'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
});

document.querySelectorAll('[data-mailto-cta]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    const email = decodeEmail();
    const subject = 'Хочу участвовать в альфа-тестировании Oh-no';
    const body = 'Здравствуйте!\n\nХочу принять участие в альфа-тестировании Oh-no и стать одним из первых пользователей.\n\nМоё имя:\nEmail:\nТелефон (опционально):\n\nНемного о себе и почему меня интересует Oh-no:\n';
    window.location.href = 'mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });
});

// email в виде текста
document.addEventListener('DOMContentLoaded', function () {
  var nodes = document.querySelectorAll('.email-protect');
  nodes.forEach(function (el) {
    var user = el.getAttribute('data-user');
    var domain = el.getAttribute('data-domain');
    el.textContent = user + '@' + domain;
  });
});

// FAQ‑аккордеон
const faqItems = document.querySelectorAll('.faq-item');

if (faqItems && faqItems.length) {
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(i => {
        i.classList.remove('active');
        const q = i.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// Плавный скролл по якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (!href) return;

    e.preventDefault();

    if (href === '#top' || href === '#') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Cookie‑баннер
const cookieBanner = document.getElementById('cookieBanner');
const cookieAccept = document.getElementById('cookieAccept');
const cookieDecline = document.getElementById('cookieDecline');
const COOKIE_NAME = 'oh_no_cookie_consent';

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = `expires=${date.toUTCString()}`;
  document.cookie = `${name}=${value};${expires};path=/`;
}

function showCookieBanner() {
  if (!cookieBanner) return;
  cookieBanner.style.display = 'block';
  setTimeout(() => {
    cookieBanner.classList.add('show');
  }, 1000);
}

function hideCookieBanner() {
  if (!cookieBanner) return;
  cookieBanner.classList.remove('show');
  const transitionDuration = 400;
  setTimeout(() => {
    cookieBanner.style.display = 'none';
  }, transitionDuration);
}

if (cookieAccept && cookieDecline && cookieBanner) {
  cookieAccept.addEventListener('click', () => {
    setCookie(COOKIE_NAME, 'accepted', 365);
    hideCookieBanner();
  });

  cookieDecline.addEventListener('click', () => {
    hideCookieBanner();
  });

  if (!getCookie(COOKIE_NAME)) {
    showCookieBanner();
  }
}