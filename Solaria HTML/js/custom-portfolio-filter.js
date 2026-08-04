document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.portfolio-filter-btn');
    var items = document.querySelectorAll('.portfolio-grid-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            buttons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            var filter = btn.getAttribute('data-filter');
            items.forEach(function (item) {
                var match = filter === 'all' || item.getAttribute('data-category') === filter;
                item.classList.toggle('is-hidden', !match);
            });
        });
    });
});
