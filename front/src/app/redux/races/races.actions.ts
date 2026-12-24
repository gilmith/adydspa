import { createAction } from '@ngrx/store';
import { RaceModel } from '../../service/races/races.model';

export const setAllRaces = createAction('[Races] Set All Races', (allRaces: RaceModel[]) => ({ allRaces }));