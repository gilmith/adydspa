import {inject, Injector, Service, Signal} from '@angular/core';
import {PlayerClassGateway} from '../player-class.gateway';
import {GetCampaignsQuery} from '../../campaign/campaign.model';
import {toSignal} from '@angular/core/rxjs-interop';
import {PlayerClassModel} from '../player-class.model';
import {Observable} from 'rxjs';

@Service()
export class GetallPlayerClassInteractor{

  private readonly gateway = inject(PlayerClassGateway);
  private readonly injector = inject(Injector);

  executeAsObservable(query: GetCampaignsQuery = {}) : Observable<PlayerClassModel[]>{
    return this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
  }


  executeAsSignal(query: GetCampaignsQuery = {}): Signal<PlayerClassModel[]| null> {
    const obs$ = this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
    return toSignal(obs$, {
      initialValue: null,
      injector: this.injector
    });
  }


}
