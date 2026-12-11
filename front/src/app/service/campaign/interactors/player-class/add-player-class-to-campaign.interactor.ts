import {inject, Injector, Service} from '@angular/core';
import {CampaignGateway} from '../../campaign.gateway';
import {ToastService} from '../../../toast-service';
import {AdydMessageType} from "@gilmith/components";

@Service()
export class AddPlayerClassToCampaignInteractor {

  private readonly api = inject(CampaignGateway);
  private readonly injector = inject(Injector);
  private toast = inject(ToastService);

  executeAsSignal(campaignId: number, playerClassId: number)  {
    this.toast.show('Campaña modificada', 'OK', 'success')
    this.api.addPlayerToCampaign(campaignId, playerClassId).subscribe({ next: () =>
        this.toast.show('Campaña modificada', 'OK', 'success')})
  }


}
