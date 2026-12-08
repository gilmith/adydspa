import {inject, Service, Signal} from '@angular/core';
import {Observable} from 'rxjs';
import {CampaignGateway} from '../../campaign.gateway';
import {CampaignPage, GetCampaignsQuery} from '../../campaign.model';
import {toSignal} from '@angular/core/rxjs-interop';

@Service()
export class GetCampaignsInteractor {

  private readonly gateway = inject(CampaignGateway);

  execute(query: GetCampaignsQuery = {}): Observable<CampaignPage> {
    return this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
  }

  executeAsSignal(query: GetCampaignsQuery = {}) : Signal<CampaignPage|null> {
    const obs$ = this.gateway.getAll(query.page ?? 0, query.size ?? 1000, query.sort);
    return toSignal(obs$, {initialValue: null});
  }

}
