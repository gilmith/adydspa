import { createFeatureSelector, createSelector } from '@ngrx/store';
import {State, campaignReduxFeatureKey} from './campaign.reducer';
import {RaceAndRaceCampaign} from '../../service/races/races.model';
import {PlayerClassAndCampaign} from '../../service/player-class/player-class.model';


/* ── Selectores ─────────────────────────────────────────────────────────── */
export const selectCampaignState = createFeatureSelector<State>(campaignReduxFeatureKey);
export const selectCampaigns = createSelector(selectCampaignState, (state) => state.campaigns);

/* Razas: piezas crudas + compuesta (forma RaceAndRaceCampaign para la tab) */
export const selectAllRaces = createSelector(selectCampaignState, (state) => state.allRaces);
export const selectCampaignRaces = createSelector(selectCampaignState, (state) => state.campaignRaceModel);
export const selectRaceData = createSelector(
  selectAllRaces,
  selectCampaignRaces,
  (allRaces, campaignRaceModel): RaceAndRaceCampaign | null =>
    campaignRaceModel === null ? null : {all: allRaces, raceByCampaignId: campaignRaceModel}
);

/* Player class: piezas crudas + compuesta (forma PlayerClassAndCampaign para la tab) */
export const selectAllPlayerClass = createSelector(selectCampaignState, (state) => state.allPlayerClass);
export const selectPlayerClassByCampaign = createSelector(selectCampaignState, (state) => state.playerClassByCampaign);
export const selectPlayerClassData = createSelector(
  selectAllPlayerClass,
  selectPlayerClassByCampaign,
  (allPlayerClass, playerClassByCampaign): PlayerClassAndCampaign | null =>
    playerClassByCampaign === null ? null : {all: allPlayerClass, playerClassByCampaignId: playerClassByCampaign}
);
