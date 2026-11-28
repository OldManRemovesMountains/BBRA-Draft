/*
=====
 MENU
=====
*/

const menuButton = document.querySelector('[data-js="menu-toggle"]');
const menuLinks = document.querySelector('[data-js="menu-links"]');

function openMenu() {
  menuButton.classList.add('is-open');
  menuLinks.classList.add('is-open');
  menuButton.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
  menuButton.classList.remove('is-open');
  menuLinks.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}

if (menuButton && menuLinks) {
  menuLinks.classList.add('nav__links--menu');
  menuButton.hidden = false;
  closeMenu();

  menuButton.addEventListener('click', function() {
    if (menuLinks.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && menuLinks.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener('click', function(event) {
    const clickedMenu = menuLinks.contains(event.target);
    const clickedButton = menuButton.contains(event.target);

    if (!clickedMenu && !clickedButton) {
      closeMenu();
    }
  });
}

/*
=========
 CAROUSEL
=========
*/

const SWIPE_DISTANCE = 50;

function setUpCarousel(carousel) {
  const viewport = carousel.querySelector('[data-js="carousel-viewport"]');
  const slides = carousel.querySelectorAll('[data-js="carousel-slide"]');
  const prevButton = carousel.querySelector('[data-js="carousel-prev"]');
  const nextButton = carousel.querySelector('[data-js="carousel-next"]');
  const dotBox = carousel.querySelector('[data-js="carousel-dots"]');

  const dots = [];
  let current = 0;
  let swipeStartX = null;
  let swipeStartY = null;

  if (slides.length < 2) {
    return;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].setAttribute('aria-label', `${i + 1} of ${slides.length}`);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel__dot';
    dot.setAttribute('aria-label', `Show slide ${i + 1} of ${slides.length}`);
    dot.addEventListener('click', function() {
      showSlide(i);
    });

    dotBox.appendChild(dot);
    dots.push(dot);

    if (slides[i].classList.contains('is-active')) {
      current = i;
    }
  }

  function showSlide(index) {
    if (index < 0) {
      index = slides.length - 1;
    } else if (index >= slides.length) {
      index = 0;
    }

    slides[current].classList.remove('is-active');
    dots[current].removeAttribute('aria-current');

    current = index;

    slides[current].classList.add('is-active');
    dots[current].setAttribute('aria-current', 'true');
  }

  prevButton.addEventListener('click', function() {
    showSlide(current - 1);
  });

  nextButton.addEventListener('click', function() {
    showSlide(current + 1);
  });

  carousel.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
      showSlide(current - 1);
    } else if (event.key === 'ArrowRight') {
      showSlide(current + 1);
    } else {
      return;
    }

    event.preventDefault();

    if (dots.includes(document.activeElement)) {
      dots[current].focus();
    }
  });

  viewport.addEventListener('pointerdown', function(event) {
    if (event.pointerType === 'mouse') {
      return;
    }

    swipeStartX = event.clientX;
    swipeStartY = event.clientY;
  });

  viewport.addEventListener('pointerup', function(event) {
    if (swipeStartX === null) {
      return;
    }

    const distanceX = event.clientX - swipeStartX;
    const distanceY = event.clientY - swipeStartY;
    swipeStartX = null;
    swipeStartY = null;

    if (Math.abs(distanceX) < SWIPE_DISTANCE ||
        Math.abs(distanceX) <= Math.abs(distanceY)) {
      return;
    }

    if (distanceX < 0) {
      showSlide(current + 1);
    } else {
      showSlide(current - 1);
    }
  });

  viewport.addEventListener('pointercancel', function() {
    swipeStartX = null;
    swipeStartY = null;
  });

  prevButton.hidden = false;
  nextButton.hidden = false;
  dotBox.hidden = false;
  showSlide(current);
}

const carousels = document.querySelectorAll('[data-js="carousel"]');

for (let i = 0; i < carousels.length; i++) {
  setUpCarousel(carousels[i]);
}
