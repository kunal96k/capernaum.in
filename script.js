document.addEventListener('DOMContentLoaded', function () {

    /* Hero elements: fire once, immediately on page load, staggered.
       These are NOT scroll-triggered because the hero is visible on load. */
    var heroEls = document.querySelectorAll('.hero-init');
    heroEls.forEach(function (el, i) {
        setTimeout(function () {
            el.classList.add('hero-play');
        }, 150 + i * 120);
    });

    /* Everything else: fire the first time the element scrolls into view */
    var revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        });

        revealEls.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        /* Fallback for very old browsers: just show everything */
        revealEls.forEach(function (el) {
            el.classList.add('is-visible');
        });
    }

    /* Back to Top Toggler Button (LG screens only) */
    var backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.innerWidth >= 1024 && window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});