  document.addEventListener('DOMContentLoaded', function () {
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', function () {
      burger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });
  });









const sliderInner = document.querySelector('.explore_container--slider--slides');
const allSlides = document.querySelectorAll('.explore_container--slider--slides--slide');
const prevBtn = document.querySelector('.explore_container--previous');
const nextBtn = document.querySelector('.explore_container--next');
const dots = document.querySelectorAll('.explore_container--slider--dots--dot');

let currentIndex = 0;
const slideGap = 31; 

function getSlideConfig() {
    const screenWidth = window.innerWidth;
    if (screenWidth <= 1200) {
        return { slideWidth: 314, visibleSlides: 2, totalSlides: allSlides.length };
    } else if (screenWidth <= 1500) {
        return { slideWidth: 314, visibleSlides: 3, totalSlides: allSlides.length };
    } else {
        return { slideWidth: 405, visibleSlides: 3, totalSlides: allSlides.length };
    }
}

function updateSlider() {
    const config = getSlideConfig();
    const { slideWidth } = config;
    
    const maxIndex = 4;

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;
    
    const offset = currentIndex * (slideWidth + slideGap);
    sliderInner.style.transform = `translateX(-${offset}px)`; 

    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
    }
}

nextBtn.addEventListener('click', () => {
    const maxIndex = 4;
    currentIndex = (currentIndex === maxIndex) ? 0 : currentIndex + 1;
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    const maxIndex = 4;
    currentIndex = (currentIndex === 0) ? maxIndex : currentIndex - 1;
    updateSlider();
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlider();
    });
});

window.addEventListener('resize', updateSlider);
updateSlider();








const scrollToTopBtn = document.querySelector('.scroll-to-top');
const footer = document.querySelector('.footer');

const observerOptions = {
    root: null, 
    rootMargin: '0px',
    threshold: 0.1 
};

const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
}, observerOptions);

footerObserver.observe(footer);

scrollToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});







document.addEventListener('DOMContentLoaded', function() {
    const showMoreLinks = document.querySelectorAll('.show-more-link');

    showMoreLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); 

            const textBlock = this.previousElementSibling;
          
            textBlock.classList.toggle('expanded');

            if (textBlock.classList.contains('expanded')) {
                this.textContent = 'Show less';
            } else {
                this.textContent = 'Show more';
            }
        });
    });
});