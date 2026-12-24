import {Routes} from '@angular/router';
import {provideState} from '@ngrx/store';
import {AdydRacesGrid} from './adyd-races-grid/adyd-races-grid';
import {racesReduxFeatureKey, raceReducer} from '../../redux/races/races.reducer';


export const routes: Routes = [
  {
    path: '',
    component: AdydRacesGrid,
    providers: [provideState(racesReduxFeatureKey, raceReducer)]
  }
  // },
  // {
  //   path: ':id',
  //   component: AdydCampaignDetail,
  //   title: 'Detalle de Campaña',
  //   resolve: {
  //     campaign: getCampaignResolver,
  //     racesCampaign: getRacesCampaignResolver,
  //     playerClassCampaign: getPlayerClassCampaignResolver
  //   }
  // }
];
