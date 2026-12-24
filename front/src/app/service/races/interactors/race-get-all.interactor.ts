import {inject, Injector, Service, Signal} from '@angular/core';
import {Observable} from 'rxjs';
import {GetCampaignsQuery} from '../../campaign/campaign.model';
import {RaceModel, RacePage} from '../races.model';
import {toSignal} from '@angular/core/rxjs-interop';
import {RaceApiGateway} from '../race-api.gateway';

@Service()
export class RaceGetAllInteractor {

  private readonly gateway = inject(RaceApiGateway);
  private readonly injector = inject(Injector);

  execute(query: GetCampaignsQuery = {}): Observable<RaceModel[]> {
    return this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
  }

  executeAsSignal(query: GetCampaignsQuery = {}): Signal<RaceModel[]| null> {
    return toSignal(this.execute(query), {
      initialValue: null,
      injector: this.injector
    });
  }
}
