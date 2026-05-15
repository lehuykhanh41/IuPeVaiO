const button = document.getElementById('loveBtn');
const floatingContainer = document.querySelector('.floating-hearts');

/* Click tạo trái tim */
button.addEventListener('click', () => {
  for (let i = 0; i < 2; i++) { // giảm từ 3 -> 2
    createHeart();
  }
});

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.textContent = '❤️';

  const rect = button.getBoundingClientRect();
  heart.style.left = rect.left + rect.width/2 + 'px';
  heart.style.top = rect.top - 10 + 'px'; // giảm offset

  heart.style.setProperty('--x', (Math.random()*60-30) + 'px'); // đường bay hẹp hơn
  heart.style.setProperty('--r', (Math.random()*60-30) + 'deg');

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1500);
}

/* Floating hearts nền */
for(let i=0;i<10;i++){ // giảm từ 20 -> 10
  const fHeart = document.createElement('span');
  fHeart.textContent = '❤️';
  fHeart.style.left = Math.random()*100 + 'vw';
  fHeart.style.animationDuration = (5 + Math.random()*5) + 's';
  fHeart.style.fontSize = (8 + Math.random()*15) + 'px';
  floatingContainer.appendChild(fHeart);
}