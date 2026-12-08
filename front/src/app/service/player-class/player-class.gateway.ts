import {PlayerClassModel} from './player-class.model';
import {Observable} from 'rxjs';

export abstract class PlayerClassGateway {

  abstract getAll(page: number, size: number, sort?: string): Observable<PlayerClassModel[]>;

}
