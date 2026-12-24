import {createFeatureSelector, createSelector, createReducer, on} from '@ngrx/store';
import {Campaign, CampaignRaceModel} from '../../service/campaign/campaign.model';
import {
  createCampaign,
  deleteCampaign,
  setCampaigns,
  updateCampaign,
  updatePlayerClass,
  updateRaces
} from './campaign.action';
import {RaceAndRaceCampaign, RaceModel} from '../../service/races/races.model';
import {CampaignPlayerClassModel, PlayerClassAndCampaign, PlayerClassModel} from '../../service/player-class/player-class.model';

export interface State {
  campaigns: Campaign[];
  isLoading: boolean;
  allRaces: RaceModel[];
  campaignRaceModel: CampaignRaceModel | null;
  allPlayerClass: PlayerClassModel[];
  playerClassByCampaign: CampaignPlayerClassModel |null

}

export const initialState: State = {
  campaigns: [] as Campaign[],
  isLoading: true,
  allRaces: [] as RaceModel[],
  campaignRaceModel: null,
  allPlayerClass: [] as PlayerClassModel[],
  playerClassByCampaign: null
};

export const campaignReducer = createReducer(
  initialState,
  on(setCampaigns, (state, {campaigns}): State => ({...state, campaigns})),
  on(createCampaign, (state, {campaign}): State => ({...state, campaigns: [...state.campaigns, campaign]})),
  on(deleteCampaign, (state, {id}): State => ({...state, campaigns: state.campaigns.filter((c) => c.id !== id)})),
  on(updateCampaign, (state, {campaign}): State => ({
    ...state,
    campaigns: state.campaigns.map((c) => (c.id === campaign.id ? campaign : c))
  })),
  on(updateRaces, (state, {allRaces, campaignRace}): State => ({
    ...state,
    allRaces,
    campaignRaceModel: campaignRace
  })),
  on(updatePlayerClass, (state, {allPlayerClass, playerClassByCampaign}): State => ({
    ...state,
    allPlayerClass,
    playerClassByCampaign
  }))

  );


