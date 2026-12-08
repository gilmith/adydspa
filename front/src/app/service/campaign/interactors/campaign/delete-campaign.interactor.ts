import {inject, Service} from '@angular/core';
import {Observable} from 'rxjs';
import {CampaignGateway} from '../../campaign.gateway';
import {isFiniteNumber} from '../utils';

@Service()
export class DeleteCampaignInteractor {

  private readonly gateway = inject(CampaignGateway);

  execute(id: number): Observable<void> {
    if (!isFiniteNumber(id) || id <= 0) {
      throw new Error(`Identificador de campaña inválido: ${id}`);
    }
    return this.gateway.delete(id);
  }
}
