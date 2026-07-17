/**
 * scale-fix.js
 * Proportionally scales the .capernoum-website canvas
 * to fit any desktop viewport (1024px+), preserving the 1440px design.
 *
 * Mobile (<=767px) and Tablet (768-1023px) use mobile.css instead.
 * This script does nothing on those breakpoints.
 */

(function () {
    var DESIGN_WIDTH = 1440;
    var TABLET_BREAK = 1024; // below this, mobile.css handles layout

    function applyScale() {
        var vw = window.innerWidth;
        var site = document.querySelector('.capernoum-website');
        if (!site) return;

        // On mobile/tablet: remove any scale, let mobile.css do the work
        if (vw < TABLET_BREAK) {
            site.style.transform = '';
            site.style.width = '';
            site.style.transformOrigin = '';
            site.style.marginBottom = '';
            document.body.style.height = '';
            document.body.style.overflow = '';
            document.body.style.overflowY = '';
            return;
        }

        // On large/ultra-wide monitors (>= 1440px): no scaling needed
        if (vw >= DESIGN_WIDTH) {
            site.style.transform = '';
            site.style.width = '';
            site.style.transformOrigin = '';
            site.style.marginBottom = '';
            document.body.style.height = '';
            document.body.style.overflow = '';
            document.body.style.overflowY = '';
            return;
        }

        // Desktop range: 1024px - 1439px → scale proportionally
        var ratio = vw / DESIGN_WIDTH;

        site.style.transformOrigin = 'top left';
        site.style.transform = 'scale(' + ratio + ')';
        site.style.width = DESIGN_WIDTH + 'px';

        // Compensate document height after scaling using negative margin-bottom
        requestAnimationFrame(function () {
            site.style.marginBottom = '0px';
            var naturalH = site.offsetHeight || site.scrollHeight;
            var scaledH = naturalH * ratio;
            var unusedH = naturalH - scaledH;
            site.style.marginBottom = '-' + unusedH + 'px';
            document.body.style.height = '';
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        applyScale();
    });

    window.addEventListener('load', applyScale);
    window.addEventListener('resize', applyScale);
})();

