const animContainer = document.querySelector('.anim-container');
const carousels = [...document.querySelectorAll('.carousel')];
const indicators = [...document.querySelectorAll('.indicators span')];
const lamboCarousel = document.querySelector('.lambo-carousel');
let carousel_index = 0;
let slideInterval;

function setActiveSlide(index) {
    // Update indicators
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
    
    // Update carousel slides
    carousels.forEach((carousel, i) => {
        carousel.classList.remove('active', 'previous', 'next');
        
        if (i === index) {
            carousel.classList.add('active');
        } else if (i < index) {
            carousel.classList.add('previous');
        } else {
            carousel.classList.add('next');
        }
    });
}

function nextSlide() {
    carousel_index = (carousel_index + 1) % carousels.length;
    setActiveSlide(carousel_index);
}

function startCarousel() {
    // Clear any existing interval
    if (slideInterval) clearInterval(slideInterval);
    
    // Start new interval
    slideInterval = setInterval(nextSlide, 5000);
}

// Initialize carousel
setTimeout(() => {
    if (animContainer) {
        animContainer.remove();
    }
    
    setActiveSlide(0);
    startCarousel();
    
    // Pause on hover
    lamboCarousel.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    // Resume when mouse leaves
    lamboCarousel.addEventListener('mouseleave', () => {
        startCarousel();
    });
    
}, 3500);

// Handle indicator clicks
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        carousel_index = index;
        setActiveSlide(carousel_index);
        // Restart the interval after manual navigation
        startCarousel();
    });
});