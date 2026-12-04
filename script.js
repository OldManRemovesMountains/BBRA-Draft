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

function setUpCarousel(carousel) {
  const slides = carousel.querySelectorAll('[data-js="carousel-slide"]');
  const prevButton = carousel.querySelector('[data-js="carousel-prev"]');
  const nextButton = carousel.querySelector('[data-js="carousel-next"]');
  const dotBox = carousel.querySelector('[data-js="carousel-dots"]');

  const dots = [];
  let current = 0;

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


  prevButton.hidden = false;
  nextButton.hidden = false;
  dotBox.hidden = false;
  showSlide(current);
}

const carousels = document.querySelectorAll('[data-js="carousel"]');

for (let i = 0; i < carousels.length; i++) {
  setUpCarousel(carousels[i]);
}

/*
=====
 WORK
=====
*/
 
const workList = document.querySelector('[data-js="work"]');
const workTabs = document.querySelectorAll('[data-js="work-tab"]');
const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 
function openWorkTab(tab) {
  const button = tab.querySelector('[data-js="work-toggle"]');
 
  for (let i = 0; i < workTabs.length; i++) {
    if (workTabs[i] !== tab) {
      closeWorkTab(workTabs[i]);
    }
  }
 
  tab.classList.add('is-open');
  button.setAttribute('aria-expanded', 'true');
 
  let wait = 400;
  let scrollStyle = 'smooth';
 
  if (reduceMotion) {
    wait = 0;
    scrollStyle = 'auto';
  }
 
  setTimeout(function() {
    tab.scrollIntoView({behavior: scrollStyle, block: 'nearest'});
  }, wait);
}
 
function closeWorkTab(tab) {
  const button = tab.querySelector('[data-js="work-toggle"]');
 
  tab.classList.remove('is-open');
  button.setAttribute('aria-expanded', 'false');
}
 
if (workList) {
  workList.classList.add('work--tabs');
 
  for (let i = 0; i < workTabs.length; i++) {
    const tab = workTabs[i];
    const button = tab.querySelector('[data-js="work-toggle"]');
 
    button.hidden = false;
    closeWorkTab(tab);
 
    button.addEventListener('click', function() {
      workList.classList.add('work--animated');
 
      if (tab.classList.contains('is-open')) {
        closeWorkTab(tab);
      } else {
        openWorkTab(tab);
      }
    });
  }
 
  document.addEventListener('keydown', function(event) {
    for (let i = 0; i < workTabs.length; i++) {
      if (event.key === 'Escape' && workTabs[i].classList.contains('is-open')) {
        closeWorkTab(workTabs[i]);
        workTabs[i].querySelector('[data-js="work-toggle"]').focus();
      }
    }
  });
 
  document.addEventListener('click', function(event) {
    for (let i = 0; i < workTabs.length; i++) {
      const clickedTab = workTabs[i].contains(event.target);
 
      if (workTabs[i].classList.contains('is-open') && !clickedTab) {
        closeWorkTab(workTabs[i]);
      }
    }
  });
}
