// Video poster lightbox — same Magnific Popup iframe behavior as the theme's
// default .popup-youtube, but routes YouTube embeds through the
// youtube-nocookie.com domain, which avoids the "Watch on YouTube" consent
// card browsers show for standard youtube.com embeds when third-party
// cookies are blocked.
$(function () {
    $('.popup-youtube-nocookie').magnificPopup({
        disableOn: 700,
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false,
        iframe: {
            patterns: {
                youtube: {
                    index: 'youtube.com',
                    id: 'v=',
                    src: 'https://www.youtube-nocookie.com/embed/%id%?autoplay=1&rel=0&modestbranding=1'
                }
            }
        }
    });
});
