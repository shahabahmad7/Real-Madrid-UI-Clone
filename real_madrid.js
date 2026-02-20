// Burger Menu Functionality
const burgerMenu = document.getElementById('burgerMenu');
const navbar = document.getElementById('navbar');

burgerMenu.addEventListener('click', () => {
  navbar.classList.toggle('active');
  burgerMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = navbar.querySelectorAll('a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    burgerMenu.classList.remove('active');
  });
});

// Carousel Functionality
const cardContainer = document.getElementById('cardContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIndex = 0;
const matchCards = cardContainer.querySelectorAll('.match-card');
const cardWidth = 362; // width of match-card in pixels
const gap = 48; // gap between cards in pixels
const totalWidth = cardWidth + gap;

function showCard(index) {
  // Wrap around for carousel effect
  if (index < 0) {
    currentIndex = matchCards.length - 1;
  } else if (index >= matchCards.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  // Scroll to the card
  const scrollAmount = currentIndex * totalWidth;
  cardContainer.scrollLeft = scrollAmount;
}

nextBtn.addEventListener('click', () => {
  showCard(currentIndex + 1);
});

prevBtn.addEventListener('click', () => {
  showCard(currentIndex - 1);
});

// Optional: Allow keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    showCard(currentIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    showCard(currentIndex - 1);
  }
});
