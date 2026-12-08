import {Observable} from "rxjs/internal/Observable";
import {PlayerClassGateway} from './player-class.gateway';
import {PlayerClassModel} from "./player-class.model";
import {inject, Service} from '@angular/core';
import {map} from 'rxjs';
import {PaginatedDto, PlayerClassControllerService, PlayerClassDto} from 'adydspa-api-client';
import {getLastUpdate} from '../campaign/interactors/utils';

@Service()
export class PlayerClassApiGateway implements PlayerClassGateway {

  private readonly api = inject(PlayerClassControllerService);

  getAll(page: number, size: number, sort?: string): Observable<PlayerClassModel[]> {
    return this.api.getAllPlayerClass("2.0", page, size, sort).pipe(
      map((dto) => this.toPlayerClass(dto))
    );
  }

  private toPlayerClass(dto: PaginatedDto): PlayerClassModel[] {
    return (dto.content as PlayerClassDto[]).map(row => this.toModel(row));
  }

  private toModel(row: PlayerClassDto): PlayerClassModel {
    return {
      id: row.id, lastUpdate: getLastUpdate(row.lastUpdate), lastUpdater: row.lastUpdater ?? '', name: row.name
    };
  }
}
