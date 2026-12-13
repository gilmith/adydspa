import {inject, Injector, Service, Signal} from '@angular/core';
import {CampaignGateway} from '../../campaign.gateway';
import {Campaign, CreateCampaignInput} from '../../campaign.model';
import {trimString} from '../utils';
import {toSignal} from '@angular/core/rxjs-interop';

@Service()
export class CreateCampaignInteractor {

  private readonly gateway = inject(CampaignGateway);
  private readonly injector = inject(Injector);

  executeAsSignal(input: CreateCampaignInput): Signal<Campaign | null> {
    if (!input.name || !input.name.trim()) {
      throw new Error('El nombre de la campaña es obligatorio');
    }
    const obs$ =  this.gateway.create({...input, name: trimString(input.name)});
    return toSignal<Campaign>(
      obs$,
      {initialValue: null,
      injector: this.injector}
    );
  }
}
