import {inject, Injector, Service, Signal} from '@angular/core';
import {CampaignGateway} from '../../campaign.gateway';
import {CampaignPlayerClassModel} from '../../../player-class/player-class.model';
import {toSignal} from '@angular/core/rxjs-interop';

@Service()
export class GetPlayerClassByCampaign {

  private readonly campaignGateWay = inject(CampaignGateway);
  private readonly injector = inject(Injector);


  executeAsSignal(campaignId: number) : Signal<CampaignPlayerClassModel| null> {
    const obs$ = this.campaignGateWay.getPlayerClassByCampaignId(campaignId);
    return toSignal(obs$, {initialValue: null, injector: this.injector});
  }


}
