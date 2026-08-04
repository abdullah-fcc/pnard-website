document.addEventListener('DOMContentLoaded', function () {
    var rows = document.querySelectorAll('.services-scroll-list .services-row');
    var visualImg = document.querySelector('.services-visual-img');
    var section = document.querySelector('.services-scroll-section');
    if (!rows.length || !visualImg || !section) return;

    var currentImage = visualImg.getAttribute('src');
    var ticking = false;

    function setActive(row) {
        var image = row.getAttribute('data-image');
        rows.forEach(function (r) { r.classList.remove('active'); });
        row.classList.add('active');

        if (image && image !== currentImage) {
            currentImage = image;
            visualImg.classList.add('is-fading');
            setTimeout(function () {
                visualImg.setAttribute('src', image);
                visualImg.classList.remove('is-fading');
            }, 200);
        }
    }

    function updateActiveRow() {
        ticking = false;

        var sectionRect = section.getBoundingClientRect();
        // Before the list has scrolled into its "active zone", keep row 1.
        // After the last row's midpoint passes the line, keep the last row.
        var line = window.innerHeight * 0.4;

        var chosen = rows[0];
        var chosenDistance = Infinity;

        rows.forEach(function (row) {
            var rect = row.getBoundingClientRect();
            var mid = rect.top + rect.height / 2;
            var distance = Math.abs(mid - line);
            if (mid <= line || distance < chosenDistance) {
                if (mid <= line) {
                    // Prefer the last row whose midpoint has already passed the line.
                    chosen = row;
                    chosenDistance = 0;
                } else if (chosenDistance !== 0 && distance < chosenDistance) {
                    chosen = row;
                    chosenDistance = distance;
                }
            }
        });

        // Only react while the section itself is actually on screen.
        if (sectionRect.bottom > 0 && sectionRect.top < window.innerHeight) {
            setActive(chosen);
        }
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateActiveRow);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateActiveRow();
});
