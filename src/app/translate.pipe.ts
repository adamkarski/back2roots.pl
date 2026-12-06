import {Pipe, PipeTransform} from '@angular/core';
import {TranslateService} from './translate.service';

@Pipe({
    name: 'translate',
    pure: false
})
export class TranslatePipe implements PipeTransform {
    constructor(private translate: TranslateService) {
    }

    transform(key: any): any {


        const aray = key.split('.');

        if (aray.length === 3) {

            const v1 = this.translate.data[aray[0]];
            const v2 = v1[aray[1]];

            // console.log(v1);
            // console.log(v2);
            // console.log(v2[aray[2]]);

            return v2[aray[2]];

        }
        if (aray.length === 2) {

            const v1 = this.translate.data[aray[0]];
            return v1[aray[1]];

            // return this.translate.data[array[2]][array[1]][array[0]];

        }
        if (aray.length === 1) {

            return this.translate.data[key];
        }


        //
        // if (key.length === 1) {
        //     return this.translate.data[key[0]];
        //
        // }
        //
        // if (key.length === 2) {
        //     return this.translate.data[key[0]][key[1]];
        //
        // }
        //
        // if (key.length === 3) {
        //     return this.translate.data[key[0]][key[1]][key[2]];
        //
        // }

    }
}
