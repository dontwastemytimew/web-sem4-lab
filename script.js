// СЛАЙДЕР
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;
const intervalTime = 4000;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

// Автоматичне гортання
let slideInterval = setInterval(nextSlide, intervalTime);

// Ручне гортання кнопками
if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, intervalTime);
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, intervalTime);
    });
}

// МОДАЛЬНЕ ВІКНО
const openBtn = document.getElementById('open-feedback');
const closeBtn = document.getElementById('close-feedback');
const modal = document.getElementById('feedback-modal');

if (openBtn && modal && closeBtn) {
    openBtn.onclick = function(e) {
        e.preventDefault();
        modal.classList.add('show');
    }

    closeBtn.onclick = function() {
        modal.classList.remove('show');
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.classList.remove('show');
        }
    }
}