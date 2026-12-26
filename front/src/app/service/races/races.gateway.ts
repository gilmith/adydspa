import {Observable} from 'rxjs';
import {RaceModel} from './races.model';

export abstract class RacesGateway {

  abstract getAll(page: number, size: number, sort?: string): Observable<RaceModel[]>;

  abstract delete(id: number): Observable<boolean>;

}
