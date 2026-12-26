import {Observable} from 'rxjs/internal/Observable';
import {RacesGateway} from './races.gateway';
import {RaceModel, RacePage} from './races.model';
import {PaginatedDto, RaceControllerService, RaceDto} from 'adydspa-api-client';
import {inject, Service} from '@angular/core';
import {map} from 'rxjs';
import {getLastUpdate} from '../campaign/interactors/utils';

const API_VERSION = '2.0';
@Service()
export class RaceApiGateway implements RacesGateway {


    delete(id: number): Observable<boolean> {
        return  this.delete(id).pipe(
          map(() => true)
        );
    }


    private api = inject(RaceControllerService)

    getAll(page: number, size: number, sort?: string): Observable<RaceModel[]> {
      return this.api.getAllRaces(API_VERSION, page, size, sort)
          .pipe(map(dto => this.toDataRace(dto)));
    }

  private toDataRace(dto: PaginatedDto): RaceModel[] {
    return  (dto.content as RaceDto[]).map(row => this.toRace(row));
  }

  private toRace(dto: RaceDto): RaceModel {
    return {
      id: dto.id,
      name: dto.name,
      description: '',
      imageUrl: dto.fileStoreUrl,
      lastUpdate: getLastUpdate(dto.lastUpdate),
      lastUpdater: dto.lastUpdater?? ''
    };
  }
}
