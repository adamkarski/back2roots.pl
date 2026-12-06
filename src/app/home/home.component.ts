import {AfterViewInit, Component, OnInit, OnChanges} from '@angular/core';
import {ElementRef} from '@angular/core';
import {ViewChild} from '@angular/core';
import * as $ from 'jquery';
import {HostListener} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Meta} from '@angular/platform-browser';
import {TranslateService} from '../translate.service';
import {Title} from '@angular/platform-browser';
import {Injectable, Inject} from '@angular/core';
import {PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser, isPlatformServer} from '@angular/common';
import {CookieService} from 'ngx-cookie-service';

@Component({
    selector: 'app-temporary',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
@Injectable()
export class HomeComponent implements OnInit, AfterViewInit {

    constructor(
        @Inject(PLATFORM_ID) private platformId: any,
        // @Inject('LOCALSTORAGE') private localStorage: any,
        private route: ActivatedRoute,
        private meta: Meta,
        private translate: TranslateService,
        private titleService: Title,
        private cookieService: CookieService
        // private appService: AppService
    ) {
        translate.use('pl').then(() => {
            // console.log(translate.data['TITLE']);
        });
    }

    public activeLangPL = '';
    public activeLangEN = '';
    public translateData = {};
    public check = false;
    public disableButton = true;
    public ogData = {};
    public $slides;
    titleHeaderVar = '';
    public state;
    public stateA = 'ready';

    @ViewChild('currentSlideInput') currentSlideInput: ElementRef;

    @ViewChild('stateRef') stateRef: ElementRef;

    // KEYBOARD ACTIONS ANGULAR WAY
    @HostListener('window:keydown', ['$event'])
    handleKeyDown(event: KeyboardEvent) {

        if (this.stateRef.nativeElement.value === 'home') {
            if (event.key === 'ArrowRight') {
                this.prevSlide();
            }
            if (event.key === 'ArrowLeft') {
                this.nextSlide();
            }
        }
    }

    public setSlides(slide) {

        this.currentSlideInput.nativeElement.value = slide;

    }

    public initialiseSlider(obj) {
        obj = obj.filter('div.zs-enabled');
        obj.find('.zs-slide').each(function () {
            //  $(this).removeClass('active');
        });
        //  $(obj.find('.zs-slide')[0]).addClass('active');
        this.currentSlideInput.nativeElement.value = 0;
        this.$slides = $(obj.find('.zs-slide'));


    }

    public setLang(lang) {
        //  this.translate.use('pl');
        window.localStorage.setItem('lang', lang);
        this.translate.use(lang).then(() => {
            // console.log(translate.data['TITLE']);
            // console.log('set lang involveed & value is: ' + lang);
            this.translateData = this.translate.data;
            if (lang === 'pl') {
                this.activeLangPL = 'active';
                this.activeLangEN = '';

            } else {
                this.activeLangEN = 'active';
                this.activeLangPL = '';
            }
        });


        // if (isPlatformBrowser(this.platformId)) {
        // window.localStorage.setItem('Lang', 'pl');
        // console.log(window.localStorage.getItem('Lang'));
        // localStorage will be available: we can use it.
        // localStorage.setItem('Lang', this.translate.data['Lang']);


        // }
        // if (isPlatformServer(this.platformId)) {
        //   // localStorage will be null.
        // }

        // console.log(window.localStorage.getItem('Lang'));
        // this.cookieService.set('Lang', this.translate.data['Lang']);
        // console.log(this.cookieService.get('Lang'));
    }

    public nextSlide() {

        let currentSlide = this.currentSlideInput.nativeElement.value;
        const input = this.currentSlideInput.nativeElement;
        const slides = this.$slides;

        // console.log(input);

        $('.titleHeader').animate({opacity: 0.0}, 400);
        let bg = $('.zs-slide.active').css('background-image');
        bg = bg.replace('url(', '').replace(')', '').replace(/\"/gi, '');
        $('.gl-flash .gl').each(function () {
            $(this).css({'background': 'url("' + bg + '") no-repeat 50% 10%'});
        });


        // $('.gl-flash').toggleClass('animated');
        // setTimeout(function () {
        //   $('.gl-flash').toggleClass('animated');
        // }, 1000);

        const showX = function (inputxc) {

            // console.log(input);

            slides.each(function () {
                $(this).removeClass('active');
            });


            if (currentSlide >= 3) {
                currentSlide = 0;


            } else {
                currentSlide++;
            }

            inputxc.value = currentSlide;

            $(slides[currentSlide]).addClass('active');
            $('.currentSlide').val(currentSlide);

            const currentPageName = $('.zs-slide.active .hash').val().toString();
            // location.hash = $(slides[currentSlide]).find('.hash').val().toString();
            // console.log(currentPageName);
            window.history.pushState('page2', currentPageName, '/' + currentPageName);

            $('.titleHeader').html($('.zs-slide.active .textTitle').html());
            $('.titleHeader').animate({opacity: 0.9}, 600);

        };

        setTimeout(function () {
            showX(input);

        }, 500);
        return false;

    }

    public prevSlide() {

        let currentSlide = this.currentSlideInput.nativeElement.value;
        const input = this.currentSlideInput.nativeElement;
        const slides = this.$slides;

        $('.titleHeader').animate({opacity: 0.0}, 400);
        let bg = $('.zs-slide.active').css('background-image');
        bg = bg.replace('url(', '').replace(')', '').replace(/\"/gi, '');
        $('.gl-flash .gl').each(function () {
            $(this).css({'background': 'url("' + bg + '") no-repeat 50% 10%'});
        });

        const showX = function (inputxc) {
            slides.each(function () {
                $(this).removeClass('active');
            });

            if (currentSlide <= 0) {
                currentSlide = 3;
            } else {
                currentSlide--;
            }

            inputxc.value = currentSlide;
            $(slides[currentSlide]).addClass('active');
            $('.currentSlide').val(currentSlide);
            const currentPageName = $('.zs-slide.active .hash').val().toString();
            window.history.pushState('page2', currentPageName, '/' + currentPageName);

            $('.titleHeader').html($('.zs-slide.active .textTitle').html());
            $('.titleHeader').animate({opacity: 0.9}, 600);

        };

        setTimeout(function () {
            showX(input);
        }, 500);
        return false;
        // let currentSlide = this.currentSlideInput.nativeElement.value;
        // const input = this.currentSlideInput.nativeElement;
        // const slides = this.$slides;
        //
        // $('.titleHeader').animate({opacity: 0.0}, 400);
        // let bg = $('.zs-slide.active').css('background-image');
        // bg = bg.replace('url(', '').replace(')', '').replace(/\"/gi, '');
        // $('.gl-flash .gl').each(function () {
        //     $(this).css({'background': 'url("' + bg + '") no-repeat 50% 10%'});
        // });


        // $('.gl-flash').toggleClass('animated');
        // setTimeout(function () {
        //   $('.gl-flash').toggleClass('animated');
        // }, 1000);

        // const showX = function (inputxc) {
        //
        //     slides.each(function () {
        //         $(this).removeClass('active');
        //     });
        //
        //
        //     if (currentSlide <= 0) {
        //         currentSlide = 3;
        //
        //
        //     } else {
        //         currentSlide--;
        //     }
        //
        //
        //     inputxc.value = currentSlide;
        //
        //     $(slides[currentSlide]).addClass('active');
        //     $('.currentSlide').val(currentSlide);
        //
        //     // console.log($(slides[currentSlide]).find('.hash'));
        //
        //     location.hash = $(slides[currentSlide]).find('.hash').val().toString();
        //
        //     $('.titleHeader').html($('.zs-slide.active .textTitle').html());
        //     $('.titleHeader').animate({opacity: 0.9}, 600);
        //
        // };
        //
        // setTimeout(function () {
        //     showX(input);
        //
        // }, 500);

    }

    ngAfterViewInit() {

        //  const lang = this.cookieService.get('Lang');

        $('.titleHeader').html($('.zs-slide.active .textTitle').html());

        // $(document).ready(function () {
        //
        //
        //   $('body').fadeIn();
        //
        //
        // });

        // console.log(this.currentSlideInput.nativeElement.value);
        this.initialiseSlider($('div.zs-enabled'));

        let xDown = null;
        let yDown = null;

        function getTouches(evt) {
            return evt.touches ||             // browser API
                evt.originalEvent.touches;
        }

        function handleTouchStart_front(evt) {
            xDown = getTouches(evt)[0].clientX;
            yDown = getTouches(evt)[0].clientY;
        }

        function handleTouchMove_front(evt) {


            if (!xDown || !yDown) {
                return;
            }

            const xUp = evt.touches[0].clientX;
            const yUp = evt.touches[0].clientY;

            const xDiff = xDown - xUp;
            const yDiff = yDown - yUp;


            if ($('.stateRef').val() === 'home') {

                if (Math.abs(xDiff) > Math.abs(yDiff)) {/*most significant*/
                    if (xDiff > 0) {


                        const prev = <HTMLElement>document.querySelector('.prev');
                        prev.click();

                    } else {

                        const next = <HTMLElement>document.querySelector('.next');
                        next.click();
                    }
                } else {
                    if (yDiff > 0) {
                        // alert('swipe up')
                    } else {
                        // alert('swipe down')
                    }
                }


            }


            /* reset values */
            xDown = null;
            yDown = null;
        }

        document.addEventListener('touchstart', handleTouchStart_front, false);
        document.addEventListener('touchmove', handleTouchMove_front, false);


        // SUBSCRIBE TO CHANGE STATE


    }

    ngOnInit() {

        if (isPlatformBrowser(this.platformId)) {
            // window.localStorage.setItem('Lang', 'pl');
            // console.log(window.localStorage.getItem('Lang'));
            // localStorage will be available: we can use it.

            //  console.log('ngOnInit - is browser');

        }
        if (isPlatformServer(this.platformId)) {
            // localStorage will be null.
            // console.log('ngOnInit - is server');
        }


        if (!window.localStorage.getItem('lang')) {
            window.localStorage.setItem('lang', 'pl');
            this.setLang('pl');
        } else {
            this.setLang(window.localStorage.getItem('lang'));
            this.translate.use(window.localStorage.getItem('lang'));
        }
        this.titleService.setTitle(this.translate.data['TITLE']);
        this.translateData = this.translate.data;

        const params = this.route.snapshot.queryParams['l'];
        if (params) {
            if (params === 'e') {

                // window.localStorage.setItem('Lang', 'en');
                // this.cookieService.set('Lang', 'en');

            }

        }


        // this.route.queryParamMap.subscribe((value => {
        //
        //
        //     if (value.params.l === 'e') {
        //
        //         this.cookieService.set('Lang', 'en');
        //     }
        //
        // }));

        this.route.url.subscribe((value => {

            if (value[0]) {
                // console.log('Page adress is:');
                // console.log(value[0].path);
                // console.log('----------------');
                let path = value[0].path;
                if (value[0].path.length > 0) {
                    let object;
                    if (!path) {
                        path = 'aviator';
                    }
                    object = $('.zs-slide .hash[value="' + path + '"]');

                    if (object.length === 1) {
                        // console.log('zmieniam og title');
                        let image = $(object).parent().css('background-image');
                        image = image.replace('url(', '').replace(')', '').replace(/\"/gi, '');
                        // const description = $(object).parent().find('.desc').html();
                       // console.log(description);
                        const descr = $(object).parent().find('.desc').html();
                        const title = $(object).parent().find('.textContent h1').html();
                        this.ogData['title'] = title;
                        // this.ogData['description'] = descr;
                        // this.ogData['image'] = image;
                        // this.ogData['url'] = 'back2roots.pl/' + path;

                        const metadata = [
                            {name: 'title', content: title},
                            {name: 'description', content: descr},
                            {property: 'og:title', content: title},
                            {property: 'og:description', content: descr},
                            {property: 'og:url', content: 'https://back2roots.pl/' + path},
                            {property: 'og:image', content: image}
                        ];
                        metadata.forEach((tag) => {
                            this.meta.updateTag(tag);
                        });

                        // this.meta.updateTag({property: 'og:title', content: title});
                        // this.meta.updateTag({property: 'og:description', content: descr});
                        // this.meta.updateTag({property: 'og:image', content: image});
                        // this.meta.updateTag({property: 'og:url', content: 'back2roots.pl/' + path});

                    } else {
                    }
                }
            }

        }));
        // this.route.data.subscribe((value => {
        //     if (value[0]) {
        //         if (value[0].page.length > 0) {
        //             let object;
        //
        //             let hash = value[0].page;
        //             if (!hash) {
        //                 hash = 'aviator';
        //             }
        //
        //             // console.log('My hash fragment is here => ', hash);
        //             object = $('.zs-slide .hash[value="' + hash + '"]');
        //
        //             if (object.length === 1) {
        //                 let image = $(object).parent().css('background-image');
        //                 image = image.replace('url(', '').replace(')', '').replace(/\"/gi, '');
        //                 const descr = $(object).parent().find('.textContent p').html();
        //                 const title = $(object).parent().find('.textContent h1').html();
        //                 this.ogData['title'] = title;
        //                 this.ogData['description'] = descr;
        //                 this.ogData['image'] = image;
        //                 this.ogData['url'] = 'back2roots.pl/' + hash;
        //                 // this.meta.addTag({ name: 'og:title', content: 'noindex' });
        //                 this.meta.updateTag({property: 'og:title', content: title});
        //                 this.meta.updateTag({property: 'og:description', content: descr});
        //                 this.meta.updateTag({property: 'og:image', content: image});
        //                 this.meta.updateTag({property: 'og:url', content: 'back2roots.pl/' + hash});
        //
        //             } else {
        //             }
        //         }
        //     }
        //
        // }));
        //
        // this.route.fragment.subscribe((hash: string) => {
        //
        //     let object;
        //
        //     if (!hash) {
        //         hash = 'aviator';
        //     }
        //     // console.log('My hash fragment is here => ', hash);
        //     object = $('.zs-slide .hash[value="' + hash + '"]');
        //     if (object.length === 1) {
        //         let image = $(object).parent().css('background-image');
        //         image = image.replace('url(', '').replace(')', '').replace(/\"/gi, '');
        //         const descr = $(object).parent().find('.textContent p').html();
        //         const title = $(object).parent().find('.textContent h1').html();
        //         this.ogData['title'] = title;
        //         this.ogData['description'] = descr;
        //         this.ogData['image'] = image;
        //         this.ogData['url'] = 'back2roots.pl/#' + hash;
        //         // this.meta.addTag({ name: 'og:title', content: 'noindex' });
        //         this.meta.updateTag({property: 'og:title', content: title});
        //         this.meta.updateTag({property: 'og:description', content: descr});
        //         this.meta.updateTag({property: 'og:image', content: image});
        //         this.meta.updateTag({property: 'og:url', content: 'back2roots.pl/#' + hash});
        //
        //     } else {
        //     }
        //
        // });
        // $('body').hide();

    }
}
