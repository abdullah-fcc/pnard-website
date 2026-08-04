document.addEventListener('DOMContentLoaded', function () {
    if (window.matchMedia('(max-width: 991px)').matches) return;

    var list = document.querySelector('.about-services-stack-list');
    var endEl = document.querySelector('.about-services-stack-end');
    var cards = list ? Array.from(list.querySelectorAll('.about-service-card')) : [];
    if (!list || !endEl || !cards.length) return;

    var STACK_POSITION = 140;   // px from viewport top where cards pin (matches the left column's sticky offset)
    var SCALE_END_POSITION = 60;
    var ITEM_STACK_DISTANCE = 26; // cascade offset per stacked card
    var ITEM_DISTANCE = 56;       // gap left in normal flow between cards
    var RELEASE_WINDOW = 240;     // how long (px of scroll) each card stays pinned before releasing
    var BASE_SCALE = 0.90;
    var ITEM_SCALE = 0.025;

    var naturalTop = [];
    var topCardIndex = -1;

    cards.forEach(function (card, i) {
        card.style.willChange = 'transform';
        if (i < cards.length - 1) card.style.marginBottom = ITEM_DISTANCE + 'px';
    });

    function measure() {
        // list itself is never transformed, so its own document-top is a
        // stable reference point. card.offsetTop is relative to list (its
        // offsetParent) and, being a layout property, stays correct even
        // after a transform is applied to the card (unlike
        // getBoundingClientRect, which reflects the post-transform position).
        var listDocTop = list.getBoundingClientRect().top + window.scrollY;
        cards.forEach(function (card, i) {
            naturalTop[i] = listDocTop + card.offsetTop;
        });
    }

    function clamp01(v) {
        return Math.max(0, Math.min(1, v));
    }

    function update() {
        var scrollTop = window.scrollY;
        var newTopIndex = -1;

        cards.forEach(function (card, i) {
            // Each card's pin window is bounded to its own position (not a
            // shared far-away marker) — this guarantees a fixed, known
            // "frozen" offset once it releases, so it can always fully
            // scroll away regardless of how much content follows the stack.
            var triggerStart = naturalTop[i] - STACK_POSITION - ITEM_STACK_DISTANCE * i;
            var triggerEnd = naturalTop[i] - SCALE_END_POSITION;
            var pinStart = triggerStart;
            var pinEnd = naturalTop[i] + RELEASE_WINDOW;

            var scaleProgress = clamp01((scrollTop - triggerStart) / Math.max(1, (triggerEnd - triggerStart)));
            var targetScale = BASE_SCALE + i * ITEM_SCALE;
            var scale = 1 - scaleProgress * (1 - targetScale);

            var translateY = 0;
            if (scrollTop >= pinStart && scrollTop <= pinEnd) {
                translateY = scrollTop - naturalTop[i] + STACK_POSITION + ITEM_STACK_DISTANCE * i;
            } else if (scrollTop > pinEnd) {
                translateY = RELEASE_WINDOW + STACK_POSITION + ITEM_STACK_DISTANCE * i;
            }

            card.style.transform = 'translate3d(0,' + Math.round(translateY) + 'px,0) scale(' + scale.toFixed(3) + ')';

            if (scrollTop >= triggerStart) newTopIndex = i;
        });

        if (newTopIndex !== topCardIndex) {
            if (topCardIndex >= 0 && cards[topCardIndex]) cards[topCardIndex].classList.remove('is-active');
            if (newTopIndex >= 0 && cards[newTopIndex]) cards[newTopIndex].classList.add('is-active');
            topCardIndex = newTopIndex;
        }
    }

    measure();
    update();

    // Plain scroll listener, rAF-throttled — reads native scroll position
    // only, never calls preventDefault or otherwise touches scroll physics,
    // so it cannot interfere with the page's normal scrolling.
    var ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(function () {
                update();
                ticking = false;
            });
        }
    }, { passive: true });

    var resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            measure();
            update();
        }, 150);
    });
});
