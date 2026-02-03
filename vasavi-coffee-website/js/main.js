// ========================================
// VASAVI TRADING COMPANY - MAIN JAVASCRIPT
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initGallerySlider();
    initPlayButton();
    initSmoothScroll();
    initScrollAnimations();
});

// ========================================
// GALLERY SLIDER
// ========================================
function initGallerySlider() {
    const track = document.getElementById('galleryTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');

    if (!track || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    const items = track.querySelectorAll('.gallery-item');
    const totalItems = items.length;

    // Calculate items per view based on screen width
    function getItemsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        return 3;
    }

    let itemsPerView = getItemsPerView();
    let maxIndex = Math.max(0, totalItems - itemsPerView);

    function updateSlider() {
        const itemWidth = items[0].offsetWidth + 20; // Include gap
        track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;

        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === Math.floor(currentIndex / itemsPerView));
        });
    }

    function slideNext() {
        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
        updateSlider();
    }

    function slidePrev() {
        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
        updateSlider();
    }

    // Event listeners
    nextBtn.addEventListener('click', slideNext);
    prevBtn.addEventListener('click', slidePrev);

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index * itemsPerView;
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            updateSlider();
        });
    });

    // Handle resize
    window.addEventListener('resize', () => {
        itemsPerView = getItemsPerView();
        maxIndex = Math.max(0, totalItems - itemsPerView);
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        updateSlider();
    });

    // Auto-slide every 5 seconds
    let autoSlide = setInterval(slideNext, 5000);

    // Pause auto-slide on hover
    track.parentElement.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });

    track.parentElement.addEventListener('mouseleave', () => {
        autoSlide = setInterval(slideNext, 5000);
    });

    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(autoSlide);
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        autoSlide = setInterval(slideNext, 5000);
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (diff > swipeThreshold) {
            slideNext();
        } else if (diff < -swipeThreshold) {
            slidePrev();
        }
    }
}

// ========================================
// VIDEO PLAY BUTTON
// ========================================
function initPlayButton() {
    const playBtn = document.getElementById('playBtn');

    if (!playBtn) return;

    playBtn.addEventListener('click', function() {
        // Create video modal
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="video-modal-content">
                <button class="video-modal-close">&times;</button>
                <div class="video-placeholder">
                    <i class="fas fa-play-circle"></i>
                    <p>Video would play here</p>
                    <p class="small">Add your YouTube or Vimeo embed URL</p>
                </div>
            </div>
        `;

        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            animation: fadeIn 0.3s ease;
        `;

        const content = modal.querySelector('.video-modal-content');
        content.style.cssText = `
            position: relative;
            width: 90%;
            max-width: 800px;
            background: #1a1a1a;
            border-radius: 10px;
            overflow: hidden;
        `;

        const closeBtn = modal.querySelector('.video-modal-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 15px;
            font-size: 2rem;
            color: #fff;
            background: none;
            border: none;
            cursor: pointer;
            z-index: 1;
        `;

        const placeholder = modal.querySelector('.video-placeholder');
        placeholder.style.cssText = `
            padding: 100px 20px;
            text-align: center;
            color: #fff;
        `;

        placeholder.querySelector('i').style.fontSize = '4rem';
        placeholder.querySelector('i').style.marginBottom = '20px';
        placeholder.querySelector('i').style.display = 'block';
        placeholder.querySelector('.small').style.cssText = 'font-size: 0.8rem; color: #888; margin-top: 10px;';

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Close modal
        function closeModal() {
            modal.remove();
            document.body.style.overflow = '';
        }

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animateElements = document.querySelectorAll(
        '.history-wrapper, .morning-wrapper, .goal-wrapper, .gallery-header, .crop-wrapper'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add CSS for animate-in class
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Parallax effect for hero section (optional enhancement)
window.addEventListener('scroll', debounce(function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrolled <= heroHeight) {
            const coffeeImage = document.querySelector('.hero-coffee-image');
            if (coffeeImage) {
                coffeeImage.style.transform = `translateX(-50%) translateY(${scrolled * 0.3}px)`;
            }
        }
    }
}, 10));
