(function () {:
    var nav = document.createElement('div');
    nav.id = 'mob-nav';
    nav.innerHTML =
        '<div class="mob-nav-inner">' +
            '<a href="#home" class="mob-logo-link">' +
                '<img src="img/capernaum-12-baiybs1n-1.png" class="mob-logo" alt="Capernaum" />' +
            '</a>' +
            '<button class="mob-hamburger" id="mob-hamburger" aria-label="Toggle menu" aria-expanded="false">' +
                '<span></span><span></span><span></span>' +
            '</button>' +
        '</div>' +
        '<div class="mob-menu" id="mob-menu" aria-hidden="true">' +
            '<nav class="mob-links">' +
                '<a href="#home" class="mob-link">Home</a>' +
                '<a href="#approach" class="mob-link">Approach</a>' +
                '<a href="#growth-engine" class="mob-link">Growth Engine</a>' +
                '<a href="#outcomes" class="mob-link">Outcomes</a>' +
                '<a href="#results" class="mob-link">Results</a>' +
            '</nav>' +
            '<a href="#results" class="mob-cta">Partner With Us</a>' +
        '</div>';

    var site = document.querySelector('.capernoum-website');
    if (!site) return;
    document.body.insertBefore(nav, site);

    var btn = document.getElementById('mob-hamburger');
    var menu = document.getElementById('mob-menu');

    btn.addEventListener('click', function () {
        var open = menu.classList.toggle('mob-menu--open');
        btn.setAttribute('aria-expanded', open);
        btn.classList.toggle('mob-hamburger--open', open);
    });

    var links = menu.querySelectorAll('.mob-link, .mob-cta');
    links.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                var target = document.querySelector(href);
                if (target) {
                    var yOffset = -70;
                    var y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }
            menu.classList.remove('mob-menu--open');
            btn.classList.remove('mob-hamburger--open');
            btn.setAttribute('aria-expanded', 'false');
        });
    });

    var desktopLinks = document.querySelectorAll('.nav-link');
    desktopLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            var href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                var target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    function checkSize() {
        nav.style.display = window.innerWidth >= 1024 ? 'none' : 'block';
    }
    checkSize();
    window.addEventListener('resize', checkSize);
})();
