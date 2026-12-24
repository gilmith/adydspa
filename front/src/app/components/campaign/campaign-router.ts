import {Routes} from '@angular/router';
import {CampaignGrid} from './adyd-campaign-grid/campaign-grid';
import {AdydCampaignDetail} from './adyd-campaign-detail/adyd-campaign-detail';
import {getCampaignResolver, getPlayerClassCampaignResolver, getRacesCampaignResolver} from './campaign-resolver';
import {provideState} from '@ngrx/store';
import {campaignReducer, campaignReduxFeatureKey} from '../../redux/campaign/campaign.reducer';

export const routes: Routes = [
  {
    path: '',
    component: CampaignGrid,
    providers: [provideState(campaignReduxFeatureKey, campaignReducer)],
  },
  {
    path: ':id',
    component: AdydCampaignDetail,
    title: 'Detalle de Campaña',
    providers: [provideState(campaignReduxFeatureKey, campaignReducer)],
    resolve: {
      campaign: getCampaignResolver,
      racesCampaign: getRacesCampaignResolver,
      playerClassCampaign: getPlayerClassCampaignResolver
    }
  }
];
