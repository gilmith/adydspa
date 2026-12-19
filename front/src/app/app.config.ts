import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import {provideFormlyCore} from '@ngx-formly/core';
import {withFormlyBootstrap} from '@ngx-formly/bootstrap';
import {routes} from './app-routing';
import {
  createInterceptorCondition,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  IncludeBearerTokenCondition,
  includeBearerTokenInterceptor,
  provideKeycloak
} from 'keycloak-angular';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {provideApi} from 'adydspa-api-client';
import {AuthServiceImpl} from './service/auth-service';
import {CampaignGateway} from './service/campaign/campaign.gateway';
import {CampaignApiGateway} from './service/campaign/campaign-api.gateway';
import {RacesGateway} from './service/races/races.gateway';
import {RaceApiGateway} from './service/races/race-api.gateway';
import {PlayerClassGateway} from './service/player-class/player-class.gateway';
import {PlayerClassApiGateway} from './service/player-class/player-class-api.gateway';
import {AUTH_SERVICE} from '@gilmith/components';
import {PermissionGateway} from './service/permission/permission.gateway.ts';
import {PermissionApiGateway} from './service/permission/permission-api.gateway.ts';
import {provideStore} from '@ngrx/store';
import {campaignReducer} from './redux/campaign/campaign.reducer';
import {provideStoreDevtools} from "@ngrx/store-devtools";


const localhostCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
  urlPattern: /^(http:\/\/localhost:10000)(\/.*)?$/i
});

export const appConfig: ApplicationConfig = {

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideFormlyCore(withFormlyBootstrap()),
    provideKeycloak({
      config: {
        url: 'http://localhost:8070',
        realm: 'adyd',
        clientId: 'adyd_web_admin'
      },
      initOptions:{
        onLoad:'login-required',
        redirectUri: 'http://localhost:4200',
        silentCheckSsoRedirectUri: window.location.origin+'/silent-check-sso.html',
        checkLoginIframe: false,
      },
      providers: [
        {
          provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
          useValue: [localhostCondition]
        }
      ]
    }),
    provideHttpClient(withInterceptors([includeBearerTokenInterceptor])),
    provideApi({
      basePath: 'http://localhost:10000',
    }),
    provideStore({campaignReducer}),
    provideStoreDevtools({
      maxAge: 25
    }),
    {provide: AUTH_SERVICE, useClass: AuthServiceImpl},
    {provide: CampaignGateway, useClass: CampaignApiGateway},
    {provide: RacesGateway, useClass: RaceApiGateway},
    {provide: PlayerClassGateway, useClass: PlayerClassApiGateway},
    {provide: PermissionGateway, useClass: PermissionApiGateway}
  ]
};
