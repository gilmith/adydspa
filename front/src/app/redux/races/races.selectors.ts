import { createFeatureSelector, createSelector } from '@ngrx/store';
import {campaignReduxFeatureKey, State} from '../campaign/campaign.reducer';
import {racesReduxFeatureKey} from './races.reducer';


export const selectRaceState = createFeatureSelector<State>(racesReduxFeatureKey);


export const selectAllRaces = createSelector(selectRaceState, (state) => state.allRaces);
