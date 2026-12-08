import {inject, Service} from '@angular/core';
import {CampaignGateway} from '../../campaign.gateway';

@Service()
export class DelRaceToCampaignInteractor {

  private readonly campaignGateway = inject(CampaignGateway);

  execute(campaignId: number, raceId: number) {
    this.campaignGateway
      .delRaceToCampaign(campaignId, raceId)
      .subscribe({ next: () => console.log("OK")})
  }
}
