import {createFeatureSelector, createSelector, createReducer, on} from '@ngrx/store';
import {Campaign} from '../../service/campaign/campaign.model';
import {createCampaign, deleteCampaign, setCampaigns} from './campaign.action';

export interface State {
  campaigns: Campaign[];
}

export const initialState: State = {
  campaigns: [] as Campaign[],
};

export const campaignReducer = createReducer(
  initialState,
  on(setCampaigns, (state, {campaigns}): State => ({...state, campaigns})),
  on(createCampaign, (state, {campaign}): State => ({...state, campaigns: [...state.campaigns, campaign]})),
  on(deleteCampaign, (state, {id}): State => ({...state, campaigns: state.campaigns.filter((c) => c.id !== id)})),
);

export const selectCampaignState = createFeatureSelector<State>('campaignReducer');
export const selectCampaigns = createSelector(selectCampaignState, (state) => state.campaigns);

