// Interaction simple pour le bouton
document.querySelector('.btn-green').addEventListener('click', () => {
    alert("Redirection vers l'éditeur de CV...");
});
const images = document.querySelectorAll('.carousel-image');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
let current = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.remove('active');
    if (i === index) img.classList.add('active');
  });
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % images.length;
  showImage(current);
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + images.length) % images.length;
  showImage(current);
});

// Autoplay
setInterval(() => {
  current = (current + 1) % images.length;
  showImage(current);
}, 5000);
