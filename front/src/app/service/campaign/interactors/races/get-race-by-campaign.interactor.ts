import {inject, Injector, Service, Signal} from '@angular/core';
import {map, Observable, take} from 'rxjs';
import {CampaignGateway} from '../../campaign.gateway';
import {CampaignRaceModel} from '../../campaign.model';
import {toSignal} from '@angular/core/rxjs-interop';

@Service()
export class GetRaceByCampaignInteractor {

  private readonly gateway = inject(CampaignGateway);
  private readonly injector = inject(Injector);

  execute(id: number, onSuccess: (data: CampaignRaceModel) => void): void {
    this.gateway
      .getRaceByCampaignId(id)
      .pipe(take(1))
      .subscribe({
        next: (data: CampaignRaceModel) => onSuccess(data),
      });
  }

  executeAsObservable(id: number): Observable<CampaignRaceModel> {
    return this.gateway.getRaceByCampaignId(id);
  }

  executeAsSignal(id: number): Signal<CampaignRaceModel | null> {
    const obs$ =  this.gateway.getRaceByCampaignId(id);
    return toSignal(obs$, {
      initialValue: null,
      injector: this.injector
    });
  }
}
