// action.js — All Scripts

document.addEventListener('DOMContentLoaded', function () {
    // ================
    // MOBILE CAROUSEL
    // ================
    const mobileCarousel = document.getElementById('mobileCarouselInner');
    const mobilePrevBtn = document.getElementById('mobilePrevBtn');
    const mobileNextBtn = document.getElementById('mobileNextBtn');
    const mobileDotsContainer = document.getElementById('mobileDotsContainer');

    if (mobileCarousel) {
        const cards = Array.from(mobileCarousel.children);
        const totalCards = cards.length;
        let currentCard = 0;

        // Generate dots
        for (let i = 0; i < totalCards; i++) {
            const dot = document.createElement('div');
            dot.classList.add('w-3', 'h-3', 'rounded-full', 'bg-gray-500', 'cursor-pointer');
            dot.addEventListener('click', () => goToCard(i));
            mobileDotsContainer.appendChild(dot);
        }

        const dots = Array.from(mobileDotsContainer.children);

        function updateDots() {
            dots.forEach((dot, index) => {
                if (index === currentCard) {
                    dot.classList.remove('bg-gray-500');
                    dot.classList.add('bg-purple-500');
                } else {
                    dot.classList.remove('bg-purple-500');
                    dot.classList.add('bg-gray-500');
                }
            });
        }

        function updateCarouselPosition() {
            const cardWidth = cards[0].offsetWidth;
            const offset = currentCard * cardWidth;
            mobileCarousel.style.transform = `translateX(-${offset}px)`;
        }

        function goToCard(cardIndex) {
            if (cardIndex < 0 || cardIndex >= totalCards) return;
            currentCard = cardIndex;
            updateCarouselPosition();
            updateDots();
        }

        mobilePrevBtn.addEventListener('click', () => {
            currentCard = (currentCard - 1 + totalCards) % totalCards;
            goToCard(currentCard);
        });

        mobileNextBtn.addEventListener('click', () => {
            currentCard = (currentCard + 1) % totalCards;
            goToCard(currentCard);
        });

        updateCarouselPosition();
        updateDots();
    }

    // ================
    // DESKTOP CAROUSEL
    // ================
    const carousel = document.getElementById('carouselInner');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dotsContainer');
    const carouselContainer = document.getElementById('servicesCarousel');

    if (carousel) {
        const slides = Array.from(carousel.children);
        const totalSlides = 3;
        let currentSlide = 0;

        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('w-3', 'h-3', 'rounded-full', 'bg-gray-500', 'cursor-pointer');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        const dots = Array.from(dotsContainer.children);

        function updateDots() {
            dots.forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.remove('bg-gray-500');
                    dot.classList.add('bg-purple-500');
                } else {
                    dot.classList.remove('bg-purple-500');
                    dot.classList.add('bg-gray-500');
                }
            });
        }

        function updateCarouselPosition() {
            const slideWidth = slides[0].offsetWidth + 24; // + gap
            const offset = currentSlide * slideWidth;
            carousel.style.transform = `translateX(-${offset}px)`;
        }

        function goToSlide(slideIndex) {
            if (slideIndex < 0 || slideIndex >= totalSlides) return;
            currentSlide = slideIndex;
            updateCarouselPosition();
            updateDots();
            resetAutoSlide();
        }

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            goToSlide(currentSlide);
        });

        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        });

        let autoSlideInterval;
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % totalSlides;
                goToSlide(currentSlide);
            }, 3000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoSlideInterval);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            startAutoSlide();
        });

        updateCarouselPosition();
        updateDots();
        startAutoSlide();

        window.addEventListener('resize', () => {
            updateCarouselPosition();
        });
    }

    // ====================
    // SKILLS: Infinite Scroll
    // ====================

    const skillsInner = document.getElementById('skillsInner');
    if (skillsInner) {
        const tools = [
            { name: 'Bootstrap', src: 'assets/tools/bootstrap.png' },
            { name: 'Canva', src: 'assets/tools/canva.png' },
            { name: 'Figma', src: 'assets/tools/figma.png' },
            { name: 'GitHub', src: 'assets/tools/github.png' },
            { name: 'JavaScript', src: 'assets/tools/js.png' },
            { name: 'Next.js', src: 'assets/tools/nextjs.png' },
            { name: 'Node.js', src: 'assets/tools/nodejs.png' },
            { name: 'Ruby on Rails', src: 'assets/tools/rails.png' },
            { name: 'React.js', src: 'assets/tools/reactjs.png' },
            { name: 'Ruby', src: 'assets/tools/ruby.png' },
            { name: 'Tailwind CSS', src: 'assets/tools/tailwind.png' },
            { name: 'HTML', src: 'assets/tools/html.png' },
            { name: 'CSS', src: 'assets/tools/css.png' },
        ];

        // Generate HTML
        tools.forEach((tool) => {
            const item = document.createElement('div');
            item.className = 'w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl bg-gray-800 hover:bg-gray-700 hover:scale-110 transition-all duration-300';
            item.innerHTML = `<img src="${tool.src}" alt="${tool.name}" class="w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16 object-contain" />`;
            skillsInner.appendChild(item);
        });

        // Duplicate for seamless loop
        tools.forEach((tool) => {
            const item = document.createElement('div');
            item.className = 'w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl bg-gray-800 hover:bg-gray-700 hover:scale-110 transition-all duration-300';
            item.innerHTML = `<img src="${tool.src}" alt="${tool.name}" class="w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16 object-contain" />`;
            skillsInner.appendChild(item);
        });

        // Animation with auto-reset
        const skillItems = Array.from(skillsInner.children);
        const totalItems = tools.length;
        const itemWidth = skillItems[0].offsetWidth + 32; //= gap-8
        let position = 0;
        let lastTime = 0;
        let frameId = null;

        function animate(currentTime) {
            if (!lastTime) lastTime = currentTime;
            const deltaTime = currentTime - lastTime;
            lastTime = currentTime;

            // Scroll speed
            position -= 0.5 * (deltaTime / 16); // 16ms = ~60fps

            // Auto-reset when reaching end of track
            if (position <= -itemWidth * totalItems) {
                position = 0;
                // Reset transform to prevent lag
                skillsInner.style.transform = `translateX(${position}px)`;
            }

            skillsInner.style.transform = `translateX(${position}px)`;

            frameId = requestAnimationFrame(animate);
        }

        // Start animation
        frameId = requestAnimationFrame(animate);

        // Pause on hover
        skillsInner.parentElement.addEventListener('mouseenter', () => {
            cancelAnimationFrame(frameId);
        });

        skillsInner.parentElement.addEventListener('mouseleave', () => {
            lastTime = 0; // Reset timer to prevent jump
            frameId = requestAnimationFrame(animate);
        });

        // Handle resize to prevent lag
        window.addEventListener('resize', () => {
            position = 0;
            skillsInner.style.transform = `translateX(${position}px)`;
            lastTime = 0;
        });
    }

    // ====================
    // STICKY HEADER: Show on scroll down, hide on scroll up
    // ====================

    const header = document.getElementById('home');
    let lastScrollY = window.scrollY;

    function updateHeader() {
        if (window.scrollY === 0) {
            // Jika di paling atas, tampilkan header
            header.style.transform = 'translateY(0)';
        } else if (window.scrollY > lastScrollY) {
            // Scroll ke bawah -> tampilkan header
            header.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    }

    window.addEventListener('scroll', updateHeader);

    // Handle resize untuk mencegah bug
    window.addEventListener('resize', () => {
        header.style.transform = 'translateY(0)';
        lastScrollY = window.scrollY;
    });
});
