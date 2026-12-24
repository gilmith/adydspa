import {ActivatedRouteSnapshot, ResolveFn} from '@angular/router';
import {computed, inject, Signal} from '@angular/core';
import {Store} from '@ngrx/store';
import {forkJoin, tap} from 'rxjs';
import {Campaign, CampaignPage} from '../../service/campaign/campaign.model';
import {GetCampaignInteractor} from '../../service/campaign/interactors/campaign/get-campaign.interactor';
import {setCampaigns, updateCampaign, updatePlayerClass, updateRaces} from '../../redux/campaign/campaign.action';
import {GetCampaignsInteractor} from '../../service/campaign/interactors/campaign/get-campaigns.interactor';
import {RaceAndRaceCampaign} from '../../service/races/races.model';
import {GetRaceByCampaignInteractor} from '../../service/campaign/interactors/races/get-race-by-campaign.interactor';
import {GetPlayerClassByCampaign} from '../../service/campaign/interactors/player-class/get-player-class-by-campaign';
import {RaceGetAllInteractor} from '../../service/races/interactors/race-get-all.interactor';
import {GetallPlayerClassInteractor} from '../../service/player-class/interactors/getall-player-class.interactor';
import {PlayerClassAndCampaign} from '../../service/player-class/player-class.model';

export const getAllCampaignResolver: ResolveFn<CampaignPage> = () => {
  const store = inject(Store);
  return inject(GetCampaignsInteractor)
    .execute({page: 0, size: 1000})
    .pipe(tap((page: CampaignPage) => store.dispatch(setCampaigns({campaigns: page.content}))));
};

export const getCampaignResolver: ResolveFn<Campaign> = (route: ActivatedRouteSnapshot) => {
  const id = Number(route.paramMap.get('id'));
  const store = inject(Store);
  return inject(GetCampaignInteractor).execute(id).pipe(
    tap((campaign: Campaign) => store.dispatch(updateCampaign({campaign})))
  );

};

export const getRacesCampaignResolver: ResolveFn<RaceAndRaceCampaign> = (route: ActivatedRouteSnapshot) => {
  const id = Number(route.paramMap.get('id'));
  const store = inject(Store);
  return forkJoin({
    all: inject(RaceGetAllInteractor).execute(),
    raceByCampaignId: inject(GetRaceByCampaignInteractor).executeAsObservable(id),
  }).pipe(
    tap(({all, raceByCampaignId}) => store.dispatch(updateRaces({allRaces: all, campaignRace: raceByCampaignId})))
  );
};

export const getPlayerClassCampaignResolver: ResolveFn<PlayerClassAndCampaign> = (route: ActivatedRouteSnapshot)=> {
  const id = Number(route.paramMap.get('id'));
  const store = inject(Store);
  return forkJoin({
    all: inject(GetallPlayerClassInteractor).executeAsObservable(),
    playerClassByCampaignId: inject(GetPlayerClassByCampaign).executeAsObservable(id)
  }).pipe(
    tap(({all, playerClassByCampaignId}) => store.dispatch(updatePlayerClass({allPlayerClass: all, playerClassByCampaign: playerClassByCampaignId})))
  );

};

