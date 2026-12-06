import {Inject, Injectable, PLATFORM_ID} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {isPlatformBrowser, isPlatformServer} from '@angular/common';


@Injectable()
export class TranslateService {
    data: any = {};

    constructor(
        @Inject(PLATFORM_ID) private platformId: any,
        // @Inject('LOCALSTORAGE') private localStorage: any,
        private http: HttpClient,
    ) {
    }

    use(lang: string): Promise<{}> {


        if (lang === 'default') {

            if (isPlatformBrowser(this.platformId)) {
                // window.localStorage.setItem('Lang', 'pl');
                // console.log(window.localStorage.getItem('Lang'));
                // // localStorage will be available: we can use it.

                // get lang fromm stored Localstorage

                // if (window.localStorage.getItem('Lang')) {
                //     lang = window.localStorage.getItem('Lang');
                // } else {
                //     lang = 'pl';
                // }

            }
            if (isPlatformServer(this.platformId)) {
                // localStorage will be null.
            }
            // get lang fromm stored Cookie

            // if (this.cookieService.get('Lang')) {
            //     lang = this.cookieService.get('Lang');
            // } else {
            //     lang = 'pl';
            // }

            // console.log(this.cookieService.get('Lang'));

        }
         // console.log('wybrany lang is :' + lang);

        return new Promise<{}>((resolve, reject) => {
            const langPath = `/assets/i18n/${lang || 'en'}.json`;
            this.http.get<{}>(langPath).subscribe(
                translation => {
                    this.data = Object.assign({}, translation || {});
                    // localStorage.setItem('Lang', translation['Lang']);
                    // this.cookieService.set('Lang', translation['Lang']);
                    resolve(this.data);
                },
                error => {
                    this.data = {};
                    resolve(this.data);
                }
            );
        });
    }
}