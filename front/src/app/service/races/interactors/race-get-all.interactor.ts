import {inject, Injector, Service, Signal} from '@angular/core';
import {GetCampaignsQuery} from '../../campaign/campaign.model';
import {RaceModel, RacePage} from '../races.model';
import {toSignal} from '@angular/core/rxjs-interop';
import {RaceApiGateway} from '../race-api.gateway';

@Service()
export class RaceGetAllInteractor {

  private readonly gateway = inject(RaceApiGateway);
  private readonly injector = inject(Injector);

  executeAsSignal(query: GetCampaignsQuery = {}): Signal<RaceModel[]| null> {
    const obs$ = this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
    return toSignal(obs$, {
      initialValue: null,
      injector: this.injector
    });
  }
}
