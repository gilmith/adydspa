import {ActivatedRouteSnapshot, ResolveFn} from '@angular/router';
import {inject} from '@angular/core';
import {Campaign, CampaignPage} from '../../service/campaign/campaign.model';
import {GetCampaignsInteractor} from '../../service/campaign/interactors/campaigns/get-campaigns.interactor';
import {GetCampaignInteractor} from '../../service/campaign/interactors/campaign/get-campaign.interactor';

export const getAllCampaignResolver: ResolveFn<CampaignPage> = () =>
  inject(GetCampaignsInteractor).execute({page: 0, size: 1000});

export const getCampaignResolver: ResolveFn<Campaign> = (route: ActivatedRouteSnapshot) => {
  const id = Number(route.paramMap.get('id'));
  return inject(GetCampaignInteractor).execute(id);
};
