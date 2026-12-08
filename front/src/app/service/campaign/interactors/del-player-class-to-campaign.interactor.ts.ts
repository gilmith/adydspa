import {inject, Injector, Service} from '@angular/core';
import {CampaignGateway} from '../campaign.gateway';
import {ignoreElements, Observable} from 'rxjs';

@Service()
export class DelPlayerClassToCampaignInteractor {

  private readonly api = inject(CampaignGateway);
  private readonly injector = inject(Injector);

  executeAsSignal(campaignId: number, playerClassId: number) {
    this.api.delRaceToCampaign(campaignId, playerClassId).subscribe({ next: () => console.log("OK")})
  }


}
