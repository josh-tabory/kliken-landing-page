document.addEventListener("DOMContentLoaded", function () {
    const testimoialSlides = document.querySelectorAll(".testimonial-slider .slide");
    const prevButton = document.querySelector(".testimonial-controls .prev");
    const nextButton = document.querySelector(".testimonial-controls .next");
    const testimoialIndicators = document.querySelectorAll(".testimonial-indicators .indicator");
    const strategyItems = document.querySelectorAll(".strategy .container > ul li");
    const strategySlides = document.querySelectorAll(".strategy-content .slide");
    const strategyIndicators = document.querySelectorAll(".strategy-indicators .indicator");
    let currentTestimonial = 0;
    let currentStrategy = 0;


    // mobile navigation
    document.querySelector('.main-nav_icon').addEventListener('click', function() {
        document.querySelector('.main-nav').classList.toggle('nav-open');
    });

    // strategy section slider
    function setActive(index) {
        // Slide out the current slide
        strategySlides[currentStrategy].classList.remove("active");

        // Slide in the new slide
        strategySlides[index].classList.add("active");

        // Update active classes for list items and indicators
        strategyItems[currentStrategy].classList.remove("active");
        strategyIndicators[currentStrategy].classList.remove("active");

        strategyItems[index].classList.add("active");
        strategyIndicators[index].classList.add("active");

        // Update current slide index
        currentStrategy = index;
    }

    // Add click event listeners to each list item
    strategyItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            setActive(index);
        });
    });

    // Add click event listeners to each indicator
    strategyIndicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => {
            setActive(index);
        });
    });

    // Initialize first item as active
    setActive(0);



    // testimoial slider
    function showSlide(index) {
        testimoialSlides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
            testimoialIndicators[i].classList.toggle("active", i === index);
        });
    }

    function nextSlide() {
        currentTestimonial = (currentTestimonial + 1) % testimoialSlides.length;
        showSlide(currentTestimonial);
    }

    function prevSlide() {
        currentTestimonial = (currentTestimonial - 1 + testimoialSlides.length) % testimoialSlides.length;
        showSlide(currentTestimonial);
    }

    prevButton.addEventListener("click", prevSlide);
    nextButton.addEventListener("click", nextSlide);

    testimoialIndicators.forEach((indicator, i) => {
        indicator.addEventListener("click", () => {
            currentTestimonial = i;
            showSlide(currentTestimonial);
        });
    });

    showSlide(currentTestimonial);
});
