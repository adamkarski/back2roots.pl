$(window).on('load', function () {

    setTimeout(function () {
        $('body').removeClass('is-preload');
        $('#spinner, .back_spinner').fadeOut(600);

    }, 300);

    setTimeout(function () {
        $('.center_logo').fadeTo(2600, 0.8);
    }, 1200);

// Sprawdzenie adresu na starcie z hash

    //this.href.substr(location.href.lastIndexOf('/') + 1)
    // console.log(location.href.substr(location.href.lastIndexOf('/') + 1));
    // console.log(location.href);

    if (location.href.substr(location.href.lastIndexOf('/') + 1)) {
        subPage = location.href.substr(location.href.lastIndexOf('/') + 1);

        console.log(subPage);

        if ($('.zs-slide :input[value="' + subPage + '"]').length == 1) {

           // alert('istnie article ' + subPage);
            $('.zs-slide').removeClass('active');
            $('.zs-slide :input[value="' + subPage + '"]').parent().addClass('active');
            $('.titleHeader').html($('.zs-slide.active .textTitle').html());
        }
    }
});

jQuery(document).ready(function () {


    var iOS = !!navigator.platform && /iPad|iPhone|iPod/.test(navigator.platform);

    if (iOS == true) {

        $('body').addClass('ios');
    }


    (function ($) {


        var $window = $(window),
            $body = $('body'),
            $wrapper = $('#wrapper'),
            $header = $('#header'),
            $footer = $('#footer'),
            $main = $('#main'),
            $menu_left = $('.menu_left'),
            $main_articles = $main.children('article');

        // Breakpoints.
        // breakpoints({
        //   xlarge: ['1281px', '1680px'],
        //   large: ['981px', '1280px'],
        //   medium: ['801px', '980px'],
        //   small: ['481px', '800px'],
        //   xsmall: ['361px', '480px'],
        //   xxsmall: [null, '360px']
        // });

        // Play initial animations on page load.
        // $window.on('load', function() {
        //
        //
        //
        //
        //
        // });


        // // Fix: Flexbox min-height bug on IE.
        // if (browser.name == 'ie') {
        //
        //   var flexboxFixTimeoutId;
        //
        //   $window.on('resize.flexbox-fix', function () {
        //
        //     clearTimeout(flexboxFixTimeoutId);
        //
        //     flexboxFixTimeoutId = setTimeout(function () {
        //
        //       if ($wrapper.prop('scrollHeight') > $window.height())
        //         $wrapper.css('height', 'auto');
        //       else
        //         $wrapper.css('height', '100vh');
        //
        //     }, 250);
        //
        //   }).triggerHandler('resize.flexbox-fix');
        //
        // }

        // Nav.
        var $nav = $header.children('nav'),
            $nav_li = $nav.find('li');

        // Add "middle" alignment classes if we're dealing with an even number of items.
        if ($nav_li.length % 2 == 0) {

            $nav.addClass('use-middle');
            $nav_li.eq(($nav_li.length / 2)).addClass('is-middle');

        }

        // Main.
        var delay = 325,
            locked = false;

        // Methods.


        $(document).on('click', '.menu-box', function () {

            $('.swipe.home').fadeToggle("fast", "linear");

            $(this).toggleClass('exit');
            $('.langSeting').toggleClass('margin');

            $('.menu_left ul').toggleClass('active');


            $('.menu_left .menu_container').toggleClass('active');


        })

        $(document).on('click', '.menu_left a', function () {

            $('.menu-box').toggleClass('exit');
            $('.menu_left ul').removeClass('active');
            $('.menu_container').removeClass('active');

        });

        _showMenuLeft = function () {

            $('.langSeting').removeClass('margin');

            setTimeout(function () {
                $('.menu_left').fadeIn();
            }, 500);


        };

        _hideMenuLeft = function () {


            $('.menu_left').fadeOut();
            setTimeout(function () {

            }, 100);


        };

        stateA = 'wait';
        state = 'home';


        function initGaleryControlls() {

            images = [];

            images.push($('.zs-slide.active').css('background-image').replace('url(', '').replace(')', '').replace(/\"/gi, ""));


            $('.zs-slide.active .imagesContent img').each(function () {
                images.push($(this).attr('src'))
            });

            count = $('.zs-slide.active .imagesContent .imgCurrent').val();


            function switchGalleryImage(nextIndex) {
                var $slide = $(".zs-slide.active");
                var src = images[nextIndex];
                var preload = new Image();
                var fadedOut = false;
                var loaded = false;

                function applyAndFadeIn() {
                    if (!fadedOut || !loaded) return;
                    $slide.css('background-image', 'url("' + src + '")');
                    if (src.indexOf('lamp/slide.jpg') !== -1) {
                        $slide.css('background-position', $(window).width() <= 768 ? '20% 50%' : '50% 50%');
                    } else if (src.indexOf('lamp/slide-2.jpg') !== -1) {
                        $slide.css('background-position', $(window).width() <= 768 ? '68% 50%' : '50% 50%');
                    } else {
                        $slide.css('background-position', '50% 50%');
                    }
                    $slide.css('opacity', '1');
                }

                preload.onload = preload.onerror = function () {
                    loaded = true;
                    applyAndFadeIn();
                };
                preload.src = src;

                $slide.css('opacity', '0');
                setTimeout(function () {
                    fadedOut = true;
                    applyAndFadeIn();
                }, 450);
            }

            $(document).off('click', '#menuImage .nextImage').on('click', '#menuImage .nextImage', function () {
                if (count <= images.length - 2) {
                    count++;
                } else {
                    count = 0;
                }
                switchGalleryImage(count);
            });

            $(document).off('click', '#menuImage .prevImage').on('click', '#menuImage .prevImage', function () {
                if (count <= images.length - 2) {
                    count--;
                }
                if (count <= -1) {
                    count = images.length - 2;
                }
                switchGalleryImage(count);
            });


            $('.zs-slide.active .imagesContent .imgCurrent').val(count);

            // Initialise keyboard navigation


            $window.on('keyup', function (event) {


                switch (event.keyCode) {

                    case 27:

                        // Article visible? Hide.
                        if ('1' == '1')
                            backToMenu();


                    case 37:
                        if (state == 'article' && stateA == "waiting")
                            $('.prevImage').trigger('click');

                    case 39:
                        if (state == 'article' && stateA == "waiting")
                            $('.nextImage').trigger('click');

                    default:
                        break;

                }

            });


        }

        $(document).on('click', '.more_button', function () {


            $('.images_galery_more .textContent').html($('.zs-slide.active .textContent').html());
            $('.images_galery_more .textContent h1').html($('.zs-slide.active .textTitle').html());

            //  location.hash = $('.zs-slide.active .hash').val();

            if (state == 'home') {
                goToArticle();
            }
            $(this).hide();


        })

        // Swipe functions
        var xDown = null;
        var yDown = null;

        function getTouches(evt) {
            return evt.touches ||             // browser API
                evt.originalEvent.touches; // jQuery
        }

        function handleTouchStart_galery(evt) {
            xDown = getTouches(evt)[0].clientX;
            yDown = getTouches(evt)[0].clientY;
        };

        function handleTouchMove_galery(evt) {
            if (!xDown || !yDown) {
                return;
            }

            var xUp = evt.touches[0].clientX;
            var yUp = evt.touches[0].clientY;

            var xDiff = xDown - xUp;
            var yDiff = yDown - yUp;

            if (Math.abs(xDiff) > Math.abs(yDiff)) {/*most significant*/
                if (xDiff > 0) {

                    $('#menuImage .nextImage').click();
                } else {

                    $('#menuImage .prevImage').click();
                }
            } else {
                if (yDiff > 0) {
                    // alert('swipe up')
                } else {
                    // alert('swipe down')
                }
            }
            /* reset values */
            xDown = null;
            yDown = null;
        };


        // Swipe functions


        function goToArticle() {


            $('.menu_container .menu-box').removeClass('exit');
            $('.menu_container .menu').removeClass('active');

            $('.stateRef').val('article');

            document.addEventListener('touchstart', handleTouchStart_galery, false);
            document.addEventListener('touchmove', handleTouchMove_galery, false);


            // document.removeEventListener('touchstart', handleTouchStart_front, false);
            // document.removeEventListener('touchmove', handleTouchMove_front, false);


            $(document).on('click', '.zs-slideshow, .images_galery_more .close', function () {
                backToMenu();
            });


            $('.vinette, .dots_').fadeOut();


            stateA = 'animation';
            $('header').fadeOut('slow');
            $('.zs-slide.active').addClass('slideIn');
            $('body').addClass('is-preload');
            $('.images_galery_more').addClass('visible').fadeIn('slow');
            $('#menuImage').fadeIn(300, function () {


            });


            _hideMenuLeft();
            // setInterval(function(){
            //
            //
            //
            // }, 400);


            initGaleryControlls();


            state = 'article';
            stateA = 'waiting';

        }


        function backToMenu() {
            // $('body').off('click');

            // document.addEventListener('touchstart', handleTouchStart_front, false);
            // document.addEventListener('touchmove', handleTouchMove_front, false);
            $('.langSeting').removeClass('margin');


            document.removeEventListener('touchstart', handleTouchStart_galery, false);
            document.removeEventListener('touchmove', handleTouchMove_galery, false);

            $('#menuImage').fadeOut();
            $('html,body').animate({scrollTop: 0}, 'slow', function () {

                $('#menuImage .prevImage').unbind('click')
                $('#menuImage .nextImage').unbind('click')

                $('.vinette, .dots_').fadeIn();

            });
            $('.images_galery_more').fadeOut('slow', function () {


                $('header ').fadeIn('slow');
                $('.zs-slide.active').removeClass('slideIn');
                $('body').removeClass('is-preload');
                $('.images_galery_more').attr("class", "images_galery_more");
                state = 'home';
                stateA = 'waiting';

                $('.more_button').show();
                _showMenuLeft()

            });
            $('.stateRef').val('home')

        }


        $main._show = function (id, initial) {
            if (id == "kontakt") {
                $('.articles_bg').css({'background-image': "url(/assets/home/images/bg/slide.jpg)"})
            }
            if (id == "onas") {
                $('.articles_bg').css({'background-image': "url(/assets/home/images/bg/slide-3.jpg)"})
            }


            _hideMenuLeft();
            $('.swipe.home').show();


            var $article = $main_articles.filter('#' + id);

            // No such article? Bail.
            if ($article.length == 0)
                return;
            // Handle lock.
            // Already locked? Speed through "show" steps w/o delays.
            if (locked || (typeof initial != 'undefined' && initial === true)) {
                $body.addClass('is-switching');
                $body.addClass('is-article-visible');
                $main_articles.removeClass('active');
                $header.hide();
                $footer.hide();
                _hideMenuLeft();
                $main.show();
                $article.show();
                $article.addClass('active');
                locked = false;

                setTimeout(function () {
                    $body.removeClass('is-switching');
                }, (initial ? 1000 : 0));
                return;

            }
            $('html, body, .zs-enabled').css('overflow', 'auto');
            // Lock.
            locked = true;
            if ($body.hasClass('is-article-visible')) {
                // Deactivate current article.
                var $currentArticle = $main_articles.filter('.active');
                $currentArticle.removeClass('active');
                // Show article.
                setTimeout(function () {
                    // Hide current article.
                    $currentArticle.hide();
                    // Show article.
                    $article.show();
                    // Activate article.
                    setTimeout(function () {
                        $article.addClass('active');
                        // Window stuff.
                        $window
                            .scrollTop(0)
                            .triggerHandler('resize.flexbox-fix');
                        // Unlock.
                        setTimeout(function () {
                            locked = false;
                        }, delay);
                    }, 25);
                }, delay);
            }
            // Otherwise, handle as normal.
            else {
                // Mark as visible.
                $body
                    .addClass('is-article-visible');
                // Show article.
                setTimeout(function () {
                    // Hide header, footer.
                    $header.hide();
                    $footer.hide();
                    // Show main, article.
                    $main.show();
                    $article.show();
                    // Activate article.
                    setTimeout(function () {
                        $article.addClass('active');
                        // Window stuff.
                        $window
                            .scrollTop(0)
                            .triggerHandler('resize.flexbox-fix');
                        // Unlock.
                        setTimeout(function () {
                            locked = false;
                        }, delay);
                    }, 25);
                }, delay);
            }
        };

        $main._hide = function (addState) {
            _showMenuLeft();
            var $article = $main_articles.filter('.active');
            // Article not visible? Bail.
            if (!$body.hasClass('is-article-visible'))
                return;
            // Add state?
            if (typeof addState != 'undefined'
                && addState === true)
                history.pushState(null, null, '');
            // Handle lock.

            // Already locked? Speed through "hide" steps w/o delays.
            if (locked) {
                // Mark as switching.
                $body.addClass('is-switching');
                // Deactivate article.
                $article.removeClass('active');
                // Hide article, main.
                $article.hide();
                $main.hide();

                // Show footer, header.
                $footer.show();
                $header.show();

                // Unmark as visible.
                $body.removeClass('is-article-visible');

                // Unlock.
                locked = false;
                // Unmark as switching.
                $body.removeClass('is-switching');
                // Window stuff.
                $window
                    .scrollTop(0)
                    .triggerHandler('resize.flexbox-fix');
                return;
            }

            // Lock.
            locked = true;
            // Deactivate article.
            $article.removeClass('active');
            // Hide article.
            setTimeout(function () {
                // Hide article, main.
                $article.hide();
                $main.hide();
                $('html, body, .zs-enabled').css('overflow', 'hidden');
                // Show footer, header.
                $footer.show();
                $header.show();

                // Unmark as visible.
                setTimeout(function () {
                    _showMenuLeft();
                    $body.removeClass('is-article-visible');

                    // Window stuff.
                    $window
                        .scrollTop(0)
                        .triggerHandler('resize.flexbox-fix');

                    // Unlock.
                    setTimeout(function () {
                        locked = false;
                    }, delay);
                }, 25);
            }, delay);
        };

        // Articles.
        $main_articles.each(function () {

            var $this = $(this);

            // Close.
            $('<div class="close">Close</div>')
                .appendTo($this)
                .on('click', function () {

                   // console.log('close - clicked');

                    if ($body.hasClass('is-article-visible'))
                        $main._hide(true);
                    _showMenuLeft();
                    // $main_articles.hide();
                    //$main.hide(true);
                    //$main_articles.hide();
                    //backToMenu();
// $footer.show();$


                });
            $('#kontakt .reset').unbind('click');

            $(document).on('click', '#kontakt .reset', function (e) {

                location.hash = '';

            });

            // Prevent clicks from inside article from bubbling.
            $this.on('click', function (event) {
                event.stopPropagation();
            });

        });

        // Events.
        // $body.on('click', function(event) {
        //
        //   // Article visible? Hide.
        //   if ($body.hasClass('is-article-visible'))
        //     $main._hide(true);
        //
        // });

        $window.on('keyup', function (event) {
            switch (event.keyCode) {
                case 27:
                    // Article visible? Hide.
                    if ($body.hasClass('is-article-visible'))
                        $main._hide(true);
                    _showMenuLeft();
                case 37:
                    if (state == 'home')
                        $('.prev').trigger('click');
                    break;
                default:
                    break;
            }
        });

        window.onload = function() {

            if(location.hash){
                if($main_articles.filter(location.hash).length > 0){
                   window.setTimeout(function(){
                        //$main._hide();

                        $main._show(location.hash.substr(1), true);
                        //_hideMenuLeft();

                    }, 600);


                }

            }



        };


        $(document).on('click', '.menu_item', function (e) {

            e.preventDefault();

            if(location.hash==e.currentTarget.hash){


            }else{

               // location = e.currentTarget.hash;
                window.setTimeout(function(){
                    //$mai  n._hide();
                    //document.title = response.pageTitle;
                    history.pushState(null, null, e.currentTarget.hash);
                    //window.history.pushState({"html":response.html,"pageTitle":response.pageTitle},"", urlPath);
                    console.log(e.currentTarget.hash);
                    $main._show(e.currentTarget.hash.substr(1));
                    $main_articles.filter('active').show();

                  //  $('#main').children('article').filter(e.currentTarget.hash).addClass('active').show();
                    //console.log(e.currentTarget.hash);

                    console.log('active from click');


                }, 200);
            }
        });



        // $main_articles.filter(location.hash).length > 0

        // $main._show(location.hash.substr(1));



                //
                //         // Prevent default.
                //         event.preventDefault();
                //         event.stopPropagation();
                //
                //         // Show article.
                //
                //
                //     }

            // if (location.hash === 'kontakt' || location.hash === 'onas') {
            //
            //
            //     console.log("Location is valid page");
            //     // Prevent default.
            //     event.preventDefault();
            //     event.stopPropagation();
            //
            //     // Hide.
            //     $main._hide();
            //
            //     $main._show(location.hash.substr(1), true);
            //
            //
            //     // if ($main_articles.filter(location.hash).length > 0)
            //     // {
            //     //     $main._show(location.hash.substr(1));
            //     //
            //     //
            //     // }
            //
            //
            // }



        // $window.on('hashchange', function (event) {
        //
        //     console.log('hash change');
        //     // Empty hash?
        //     if (location.hash === '' || location.hash === '#') {
        //
        //         // Prevent default.
        //     //    event.preventDefault();
        //        // event.stopPropagation();
        //
        //         // Hide.
        //        // $main._hide();
        //
        //     }
        //
        //     // Otherwise, check for a matching article.
        //     else if ($main_articles.filter(location.hash).length > 0) {
        //
        //         // Prevent default.
        //         event.preventDefault();
        //         event.stopPropagation();
        //
        //         // Show article.
        //         $main._show(location.hash.substr(1));
        //
        //     }
        //
        // });

        // Scroll restoration.
        // This prevents the page from scrolling back to the top on a hashchange.
        if ('scrollRestoration' in history)
            history.scrollRestoration = 'manual';
        else {

            var oldScrollPos = 0,
                scrollPos = 0,
                $htmlbody = $('html,body');

            window
                .on('scroll', function () {

                    oldScrollPos = scrollPos;
                    scrollPos = $htmlbody.scrollTop();

                })
            // .on('hashchange', function () {
            //     $window.scrollTop(oldScrollPos);
            // });

        }

        // Initialize.

        // Hide main, articles.
        $main.hide();
        $main_articles.hide();
        // Initial article.
        // if (location.hash != ''
        //     && location.hash != '#') {
        //     // console.log(location.hash);
        //
        //     window.on('load', function () {
        //
        //         $main._show(location.hash.substr(1), true);
        //     });
        // }


    })(jQuery);


    $('.swipe').on('dragstart', false);


    var form = $("#kontakt form");
    var email = $("#kontakt form #email");
    var message = $("#kontakt form #message");
    var name = $("#kontakt form #name");
    var loading = $("#kontakt .spinner");
    var formMessages = $('#kontakt .form-messages');


    $(document).on('submit', '#kontakt form', function (event) {


        // Stop the browser from submitting the form.
        event.preventDefault();
        loading.show();
        var formData = $(form).serialize();


        $.ajax({
            type: 'POST',
            url: 'http://404.linuxpl.info/b2r_mailer.php',
            data: formData
        }).done(function (response) {
            // Make sure that the formMessages div has the 'success' class.
            $(formMessages).removeClass('error');
            $(formMessages).addClass('success');

            // Set the message text.
            $(formMessages).text(response);

            // Clear the form.
            name.val('');
            email.val('');
            message.val('');

            loading.hide();

            // setTimeout(function () {
            //     location.hash = '';
            //
            //
            // }, 1600);


        }).fail(function (data) {
            // Make sure that the formMessages div has the 'error' class.
            $(formMessages).removeClass('success');
            $(formMessages).addClass('error');

            // Set the message text.
            if (data.responseText !== '') {
                $(formMessages).text(data.responseText);
            } else {
                $(formMessages).text('Oops! An error occured and your message could not be sent.');
            }
            loading.hide();
        });


    });


// function debounce(func, wait = 20, immediate = true) {
//   var timeout;
//   return function () {
//     var context = this,
//       args = arguments;
//     var later = function () {
//       timeout = null;
//       if (!immediate) func.apply(context, args);
//     };
//     var callNow = immediate && !timeout;
//     clearTimeout(timeout);
//     timeout = setTimeout(later, wait);
//     if (callNow) func.apply(context, args);
//   };
// }

    const sliderImages = document.querySelectorAll('.slide-in');

    function checkSlide(e) {
        sliderImages.forEach(sliderImage => {
            // halfway through the image
            const slideInAt = (window.scrollY + window.innerHeight) - sliderImage.height / 4;
            // bottom of the image
            const imageBottom = sliderImage.offsetTop + sliderImage.height;
            const isHalfShown = slideInAt > sliderImage.offsetTop;
            const isNotScrolledPast = window.scrollY < imageBottom;
            if (isHalfShown && isNotScrolledPast) {
                sliderImage.classList.add('active');

            } else {
                sliderImage.classList.remove('active');
            }

        });
    }


    $.fn.isInViewport = function () {
        var elementTop = $(this).offset().top;
        var elementBottom = elementTop + $(this).outerHeight();

        var viewportTop = $(window).scrollTop() + 100;
        var viewportBottom = $(window).scrollTop() + $(window).height() - 300;


        return elementBottom > viewportTop && elementTop < viewportBottom;
    };

    $(window).on('resize scroll', function () {
        $('.slide-in').each(function () {
            if ($(this).isInViewport()) {

                $(this).addClass('active');

            } else {
                $(this).removeClass('active');
            }
        });
    });


})

window.onresize = displayWindowSize;
window.onload = displayWindowSize;

function displayWindowSize() {

    if ($(window).width() <= 600) {
        $('.menu_left .menu_container').addClass('mobile');


    } else {
        $('.menu_left .menu_container').removeClass('mobile');

    }


    // document.getElementById("dimensions").innerHTML = $(document).width() + "x" + $(document).height();
};

/* === TEMPORARY ?debug PHOTO POSITIONER === */
(function () {
    var FILE_URL = '/assets/bg-positions.json';
    var SAVE_URL = 'http://127.0.0.1:4201/save-bg-positions';
    var filePositions = {
        'assets/home/images/gal/lamp/slide.jpg': { mobile: { pos: '20% 50%', size: 'cover' } },
        'assets/home/images/gal/lamp/slide-2.jpg': { mobile: { pos: '68% 50%', size: 'cover' } }
    };
    var pendingPositions = {};

    function getMode() {
        return window.innerWidth <= 768 ? 'mobile' : 'desktop';
    }

    function normalizeEntry(val) {
        if (!val) return { pos: '50% 50%', size: 'cover' };
        if (typeof val === 'string') return { pos: val, size: 'cover' };
        return { pos: val.pos || '50% 50%', size: val.size || 'cover' };
    }

    function loadPositions() {
        var merged = JSON.parse(JSON.stringify(filePositions));
        Object.keys(pendingPositions).forEach(function (k) {
            merged[k] = Object.assign(merged[k] || {}, pendingPositions[k]);
        });
        return merged;
    }

    function saveToProjectFile(cb) {
        var merged = loadPositions();
        fetch(SAVE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(merged)
        }).then(function (r) { return r.json(); }).then(function (res) {
            if (res && res.ok) {
                filePositions = merged;
                pendingPositions = {};
                cb(true);
            } else {
                cb(false);
            }
        }).catch(function () {
            cb(false);
        });
    }

    function getSlideImageKey($slide) {
        if (!$slide || !$slide.length) return '';
        var bg = $slide.css('background-image') || '';
        var m = bg.match(/url\(["']?(.*?)["']?\)/i);
        if (!m) return '';
        var idx = m[1].indexOf('assets/');
        return idx !== -1 ? m[1].substring(idx) : m[1];
    }

    function parsePos(str) {
        var parts = (str || '50% 50%').trim().split(/\s+/);
        var x = parseInt(parts[0], 10);
        var y = parseInt(parts[1], 10);
        return [isNaN(x) ? 50 : x, isNaN(y) ? 50 : y];
    }

    function sizeToCss(sizeVal) {
        if (!sizeVal || sizeVal === 'cover') return 'cover';
        var pct = parseInt(sizeVal, 10);
        if (isNaN(pct)) return 'cover';
        return window.innerHeight > window.innerWidth ? ('auto ' + pct + '%') : (pct + '% auto');
    }

    var isApplying = false;
    function applyCurrentSlidePosition() {
        if (isApplying) return;
        var $slide = $('.zs-slide.active');
        if (!$slide.length) return;
        var key = getSlideImageKey($slide);
        if (!key) return;
        var mode = getMode();
        var map = loadPositions();
        var entry = normalizeEntry(map[key] && map[key][mode]);
        isApplying = true;
        $slide[0].style.setProperty('background-position', entry.pos, 'important');
        $slide[0].style.setProperty('background-size', sizeToCss(entry.size), 'important');
        isApplying = false;
        updateDebugUI(key, mode, entry);
    }

    function updateDebugUI(key, mode, entry) {
        var panel = document.getElementById('b2r-debug-panel');
        if (!panel) return;
        var label = key.replace('assets/home/images/', '');
        var dirty = (pendingPositions[key] && pendingPositions[key][mode]) ? ' *' : '';
        document.getElementById('b2r-dbg-info').textContent = '[' + mode.toUpperCase() + '] ' + label + ' -> ' + entry.pos + dirty;
        var zoomEl = document.getElementById('b2r-dbg-zoom');
        if (zoomEl) zoomEl.textContent = 'Zoom: ' + (entry.size === 'cover' ? 'cover' : entry.size);
    }

    function getCurrentEntry(key, mode) {
        var map = loadPositions();
        return normalizeEntry(map[key] && map[key][mode]);
    }

    function shiftCurrent(dx, dy) {
        var $slide = $('.zs-slide.active');
        if (!$slide.length) return;
        var key = getSlideImageKey($slide);
        if (!key) return;
        var mode = getMode();
        var cur = getCurrentEntry(key, mode);
        var xy = parsePos(cur.pos);
        var nx = Math.max(0, Math.min(100, xy[0] + dx));
        var ny = Math.max(0, Math.min(100, xy[1] + dy));
        if (!pendingPositions[key]) pendingPositions[key] = {};
        pendingPositions[key][mode] = { pos: nx + '% ' + ny + '%', size: cur.size };
        applyCurrentSlidePosition();
    }

    function setZoomCurrent(pct) {
        var $slide = $('.zs-slide.active');
        if (!$slide.length) return;
        var key = getSlideImageKey($slide);
        if (!key) return;
        var mode = getMode();
        var cur = getCurrentEntry(key, mode);
        var clamped = Math.max(50, Math.min(300, pct));
        if (!pendingPositions[key]) pendingPositions[key] = {};
        pendingPositions[key][mode] = { pos: cur.pos, size: clamped + '%' };
        applyCurrentSlidePosition();
    }

    function buildDebugUI() {
        if (window.location.search.indexOf('debug') === -1) return;
        if (document.getElementById('b2r-debug-panel')) return;

        var panel = document.createElement('div');
        panel.id = 'b2r-debug-panel';
        panel.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:2147483647;background:rgba(20,22,25,0.92);color:#fff;padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.22);font-family:monospace;font-size:12px;box-shadow:0 8px 24px rgba(0,0,0,0.5);user-select:none;';
        panel.innerHTML =
            '<div id="b2r-dbg-info" style="margin-bottom:8px;max-width:290px;word-break:break-all;color:#9ee7ff;cursor:move;padding-bottom:4px;border-bottom:1px solid rgba(255,255,255,0.12);" title="Przeciągnij, aby przesunąć panel">Loading...</div>' +
            '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
            '  <button data-dx="5" data-dy="0" title="Przesuń tło w lewo" style="padding:6px 10px;cursor:pointer;background:#2d333b;color:#fff;border:1px solid #555;border-radius:6px;"><i class="fa fa-arrow-left"></i></button>' +
            '  <button data-dx="-5" data-dy="0" title="Przesuń tło w prawo" style="padding:6px 10px;cursor:pointer;background:#2d333b;color:#fff;border:1px solid #555;border-radius:6px;"><i class="fa fa-arrow-right"></i></button>' +
            '  <button data-dx="0" data-dy="5" title="Przesuń tło w górę" style="padding:6px 10px;cursor:pointer;background:#2d333b;color:#fff;border:1px solid #555;border-radius:6px;"><i class="fa fa-arrow-up"></i></button>' +
            '  <button data-dx="0" data-dy="-5" title="Przesuń tło w dół" style="padding:6px 10px;cursor:pointer;background:#2d333b;color:#fff;border:1px solid #555;border-radius:6px;"><i class="fa fa-arrow-down"></i></button>' +
            '  <div id="b2r-dbg-zoom" title="Przytrzymaj i suwaj góra/dół, aby powiększyć lub zmniejszyć" style="padding:6px 10px;cursor:ns-resize;background:#2d2640;color:#d2b8ff;border:1px solid #6b5b95;border-radius:6px;touch-action:none;">Zoom: cover</div>' +
            '  <button id="b2r-dbg-reset" style="padding:6px 8px;cursor:pointer;background:#4a2c2c;color:#fff;border:1px solid #755;border-radius:6px;">Reset</button>' +
            '  <button id="b2r-dbg-save" style="padding:6px 10px;cursor:pointer;background:#1f6feb;color:#fff;border:1px solid #388bfd;border-radius:6px;">Zapisz</button>' +
            '</div>';

        document.body.appendChild(panel);

        // Draggable panel by header
        (function makeDraggable(el, handle) {
            var dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
            function onStart(clientX, clientY) {
                var rect = el.getBoundingClientRect();
                dragging = true;
                startX = clientX;
                startY = clientY;
                origLeft = rect.left;
                origTop = rect.top;
                el.style.bottom = 'auto';
                el.style.right = 'auto';
                el.style.left = origLeft + 'px';
                el.style.top = origTop + 'px';
            }
            function onMove(clientX, clientY) {
                if (!dragging) return;
                var nx = Math.max(0, Math.min(window.innerWidth - el.offsetWidth, origLeft + (clientX - startX)));
                var ny = Math.max(0, Math.min(window.innerHeight - el.offsetHeight, origTop + (clientY - startY)));
                el.style.left = nx + 'px';
                el.style.top = ny + 'px';
            }
            handle.addEventListener('mousedown', function (e) { e.stopPropagation(); onStart(e.clientX, e.clientY); });
            document.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); });
            document.addEventListener('mouseup', function () { dragging = false; });
            handle.addEventListener('touchstart', function (e) {
                if (!e.touches.length) return;
                e.stopPropagation();
                onStart(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            document.addEventListener('touchmove', function (e) {
                if (!dragging || !e.touches.length) return;
                onMove(e.touches[0].clientX, e.touches[0].clientY);
            }, { passive: true });
            document.addEventListener('touchend', function () { dragging = false; });
        })(panel, document.getElementById('b2r-dbg-info'));

        // Scrubbable vertical drag on Zoom pill
        (function makeZoomScrub(zoomEl) {
            var scrubbing = false, startY = 0, startPct = 100;
            function beginScrub(clientY) {
                var $slide = $('.zs-slide.active');
                var key = getSlideImageKey($slide);
                if (!key) return;
                var cur = getCurrentEntry(key, getMode());
                var parsed = parseInt(cur.size, 10);
                startPct = isNaN(parsed) ? 100 : parsed;
                startY = clientY;
                scrubbing = true;
            }
            function moveScrub(clientY) {
                if (!scrubbing) return;
                var delta = Math.round((startY - clientY) / 2);
                setZoomCurrent(startPct + delta);
            }
            zoomEl.addEventListener('mousedown', function (e) {
                e.stopPropagation();
                e.preventDefault();
                beginScrub(e.clientY);
            });
            document.addEventListener('mousemove', function (e) { moveScrub(e.clientY); });
            document.addEventListener('mouseup', function () { scrubbing = false; });
            zoomEl.addEventListener('touchstart', function (e) {
                if (!e.touches.length) return;
                e.stopPropagation();
                beginScrub(e.touches[0].clientY);
            }, { passive: true });
            document.addEventListener('touchmove', function (e) {
                if (!scrubbing || !e.touches.length) return;
                moveScrub(e.touches[0].clientY);
            }, { passive: true });
            document.addEventListener('touchend', function () { scrubbing = false; });
        })(document.getElementById('b2r-dbg-zoom'));

        panel.querySelectorAll('button[data-dx]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                shiftCurrent(parseInt(btn.getAttribute('data-dx'), 10), parseInt(btn.getAttribute('data-dy'), 10));
            });
        });

        document.getElementById('b2r-dbg-reset').addEventListener('click', function (e) {
            e.stopPropagation();
            var $slide = $('.zs-slide.active');
            var key = getSlideImageKey($slide);
            if (!key) return;
            if (!pendingPositions[key]) pendingPositions[key] = {};
            pendingPositions[key][getMode()] = { pos: '50% 50%', size: 'cover' };
            applyCurrentSlidePosition();
        });

        document.getElementById('b2r-dbg-save').addEventListener('click', function (e) {
            e.stopPropagation();
            var btn = document.getElementById('b2r-dbg-save');
            btn.textContent = '...';
            saveToProjectFile(function (ok) {
                applyCurrentSlidePosition();
                btn.textContent = ok ? 'Zapisano!' : 'Błąd';
                setTimeout(function () { btn.textContent = 'Zapisz'; }, 1500);
            });
        });
    }

    function initObserver() {
        var slidesEl = document.querySelector('.zs-slides');
        if (!slidesEl) {
            setTimeout(initObserver, 300);
            return;
        }
        fetch(FILE_URL + '?t=' + Date.now())
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (data) {
                if (data) filePositions = data;
                applyCurrentSlidePosition();
            })
            .catch(function () {});

        buildDebugUI();
        applyCurrentSlidePosition();

        var obs = new MutationObserver(function () {
            applyCurrentSlidePosition();
        });
        obs.observe(slidesEl, { attributes: true, subtree: true, attributeFilter: ['class', 'style'] });
        window.addEventListener('resize', applyCurrentSlidePosition);
    }

    $(window).on('load', function () {
        setTimeout(initObserver, 400);
    });
})();
