import {ActivatedRouteSnapshot, ResolveFn} from '@angular/router';
import {inject} from '@angular/core';
import {Store} from '@ngrx/store';
import {tap} from 'rxjs';
import {Campaign, CampaignPage} from '../../service/campaign/campaign.model';
import {GetCampaignsInteractor} from '../../service/campaign/interactors/campaigns/get-campaigns.interactor';
import {GetCampaignInteractor} from '../../service/campaign/interactors/campaign/get-campaign.interactor';
import {setCampaigns} from '../../redux/campaign/campaign.action';

export const getAllCampaignResolver: ResolveFn<CampaignPage> = () => {
  const store = inject(Store);
  return inject(GetCampaignsInteractor)
    .execute({page: 0, size: 1000})
    .pipe(tap((page: CampaignPage) => store.dispatch(setCampaigns({campaigns: page.content}))));
};

export const getCampaignResolver: ResolveFn<Campaign> = (route: ActivatedRouteSnapshot) => {
  const id = Number(route.paramMap.get('id'));
  return inject(GetCampaignInteractor).execute(id);
};
