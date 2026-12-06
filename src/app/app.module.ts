import {BrowserModule} from '@angular/platform-browser';
import {NgModule, APP_INITIALIZER} from '@angular/core';
import {RouterModule} from '@angular/router';
import {AppComponent} from './app.component';
import {HomeComponent} from './home/home.component';
import {TransferHttpCacheModule} from '@nguniversal/common';
import {TranslateService} from './translate.service';
import {TranslatePipe} from './translate.pipe';
import {HttpClientModule} from '@angular/common/http';
import {CookieService} from 'ngx-cookie-service';

// export function getLocalStorage() {
//   return (typeof window !== 'undefined') ? window.localStorage : null;
// }
export function setupTranslateFactory(
    service: TranslateService): Function {
    return () => service.use('pl');
}

@NgModule({
    declarations: [
        AppComponent,
        HomeComponent,
        TranslatePipe
    ],
    imports: [
        HttpClientModule,
        BrowserModule.withServerTransition({appId: 'my-app'}),
        RouterModule.forRoot([
            {path: '', component: HomeComponent, pathMatch: 'full'},
            // { path: 'lazy', loadChildren: './lazy/lazy.module#LazyModule'},
            // { path: 'lazy/nested', loadChildren: './lazy/lazy.module#LazyModule'},
            {path: 'aviator', component: HomeComponent, pathMatch: 'full', data: [{page: 'aviator'}]},
            {path: 'cranelamp', component: HomeComponent, pathMatch: 'full', data: [{page: 'cranelamp'}]},
            {path: 'strapchair', component: HomeComponent, pathMatch: 'full', data: [{page: 'strapchair'}]},
            {path: 'bolttable', component: HomeComponent, pathMatch: 'full', data: [{page: 'bolttable'}]},
        ]),
        TransferHttpCacheModule,
    ],
    providers: [
        CookieService,
        // {provide: 'LOCALSTORAGE', useFactory: getLocalStorage},
        TranslateService,
        {
            provide: APP_INITIALIZER,
            useFactory: setupTranslateFactory,
            deps: [TranslateService],
            multi: true
        }
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
