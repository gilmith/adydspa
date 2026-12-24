import {ResolveFn} from '@angular/router';
import {inject} from '@angular/core';
import {Store} from '@ngrx/store';
import {tap} from 'rxjs';
import {RaceModel} from '../../service/races/races.model';
import {RaceGetAllInteractor} from '../../service/races/interactors/race-get-all.interactor';
import {setAllRaces} from '../../redux/races/races.actions';

export const getAllRacesResolver: ResolveFn<RaceModel[]> = (route, state) => {
  const store = inject(Store);
  const raceInteractor = inject(RaceGetAllInteractor);
  return raceInteractor.execute().pipe(
    tap((races) => store.dispatch(setAllRaces(races)))
  );
};