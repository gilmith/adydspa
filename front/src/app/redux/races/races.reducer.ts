import { createReducer, on } from '@ngrx/store';
import {RaceModel} from '../../service/races/races.model';
import {setAllRaces} from './races.actions';

export const racesReduxFeatureKey = 'racesRedux';

export interface State {
  allRaces: RaceModel[];

}

export const initialState: State = {

  allRaces: []

};

export const raceReducer = createReducer(
  initialState,
  on(setAllRaces, (state,{allRaces}) =>({...state, allRaces}))
);

