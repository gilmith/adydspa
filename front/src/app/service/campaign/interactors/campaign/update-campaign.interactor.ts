import {inject, Service} from '@angular/core';
import {Observable} from 'rxjs';
import {CampaignGateway} from '../../campaign.gateway';
import {Campaign, UpdateCampaignInput} from '../../campaign.model';
import {isFiniteNumber} from '../utils';
import {Store} from "@ngrx/store";
import {updateCampaign} from '../../../../redux/campaign/campaign.action';

@Service()
export class UpdateCampaignInteractor {

  private readonly gateway = inject(CampaignGateway);
  private readonly store = inject(Store);

  execute(input: UpdateCampaignInput): void {
    if (!isFiniteNumber(input.id) || input.id < 0) {
      throw new Error(`Identificador de campaña inválido: ${input.id}`);
    }
    this.gateway.update(input).subscribe(next => this.store.dispatch(updateCampaign({campaign: next})))
  }
}
