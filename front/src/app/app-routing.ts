import {Routes} from '@angular/router';
import {getAllCampaignResolver} from './components/campaign/campaign-resolver';
import {getAllRacesResolver} from './components/races/adyd-races.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'default',
    pathMatch: 'full'
  },
  {
    path: 'default',
    loadComponent:() => import('./components/default-intro/default-intro')
      .then(m => m.DefaultIntro)
  },
  {
    path: 'campaign',
    loadChildren: () =>
      import('./components/campaign/campaign-router')
        .then(m => m.routes),
    resolve: {
      campaigns: getAllCampaignResolver
    }
  },
  {
    path: 'races',
    loadChildren: () =>
      import('./components/races/races-router')
        .then(m => m.routes),
    resolve: {
      races: getAllRacesResolver
    }
  }
];
