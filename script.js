// JavaScript
console.log('Hello world!');

// 1. サイトを開いた時に大きい文字をフェードインさせる
window.addEventListener('DOMContentLoaded', () => {
  const title = document.querySelector('.hero-title');

  setTimeout(() => {
    title.classList.add('is-visible');
  }, 300);
});

// 2. 枠の中の画像をスライド（切り替え）させる
const slides = document.querySelectorAll('.arch-slider .slide');
let currentSlide = 0;

if (slides.length > 0) {
  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 4000); // 4秒ごとに切り替え
}

// 3. 背景クリックで「薄い紫 ↔ 薄いオレンジ」を切り替える
const bgColors = [
  '#e6dff2', // 0: 薄い紫（初期色）
  '#fbe5d6'  // 1: 薄いオレンジ
];
let colorIndex = 0;

document.addEventListener('click', (event) => {
  if (event.target.closest('.arch-slider') || event.target.closest('.hero-title')) {
    return;
  }

  colorIndex = (colorIndex + 1) % bgColors.length;
  document.body.style.backgroundColor = bgColors[colorIndex];
});