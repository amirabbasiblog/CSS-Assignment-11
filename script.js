document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  });
});


const carousel = document.querySelector('.card-carousel');
let cards = Array.from(carousel.children);

const visibleCards = 3; // LG screen me kitne cards visible

// Clone last visibleCards cards & insert at beginning
for(let i = cards.length - visibleCards; i < cards.length; i++) {
  const clone = cards[i].cloneNode(true);
  carousel.insertBefore(clone, carousel.firstChild);
}

// Clone first visibleCards cards & append at end
for(let i = 0; i < visibleCards; i++) {
  const clone = cards[i].cloneNode(true);
  carousel.appendChild(clone);
}

// Update cards array
cards = Array.from(carousel.children);

let index = visibleCards; // start from first original card

function getCardWidth() {
  const style = getComputedStyle(carousel);
  const gap = parseInt(style.gap) || 0;
  return cards[0].offsetWidth + gap;
}

let cardWidth = getCardWidth();
carousel.style.transform = `translateX(-${index * cardWidth}px)`;

// Handle responsive resize
window.addEventListener('resize', () => {
  cardWidth = getCardWidth();
  carousel.style.transition = 'none';
  carousel.style.transform = `translateX(-${index * cardWidth}px)`;
});

function slideCards() {
  index++;
  carousel.style.transition = 'transform 0.5s ease';
  carousel.style.transform = `translateX(-${index * cardWidth}px)`;

  carousel.addEventListener('transitionend', () => {
    if(index >= cards.length - visibleCards) {
      carousel.style.transition = 'none';
      index = visibleCards; // reset to first original
      carousel.style.transform = `translateX(-${index * cardWidth}px)`;
    }
  }, { once: true });
}

// Auto slide
setInterval(slideCards, 2000);







const realCardCount = cards.length - 4; // clones ke baghair
const dotsContainer = document.querySelector('.carousel-dots');

// dots create
for (let i = 0; i < realCardCount; i++) {
  const dot = document.createElement('span');
  if (i === 0) dot.classList.add('active');

  dot.addEventListener('click', () => {
    index = i + 1; // clone offset
    carousel.style.transition = 'transform 0.5s ease';
    carousel.style.transform = `translateX(-${index * cardWidth}px)`;
    updateDots();
  });

  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.carousel-dots span');

function updateDots() {
  dots.forEach(dot => dot.classList.remove('active'));

  // normalize index
  let activeIndex = (index - 1) % realCardCount;
  if (activeIndex < 0) activeIndex += realCardCount;

  dots[activeIndex].classList.add('active');
}


updateDots();

carousel.addEventListener('transitionend', () => {
  if (index >= cards.length - 1) {
    carousel.style.transition = 'none';
    index = 1;
    carousel.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  if (index <= 0) {
    carousel.style.transition = 'none';
    index = cards.length - 2;
    carousel.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  updateDots(); // 🔥 MUST
});



