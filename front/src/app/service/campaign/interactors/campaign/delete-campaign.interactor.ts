import {inject, Injector, Service, Signal} from '@angular/core';
import {catchError, map, Observable, of} from 'rxjs';
import {CampaignGateway} from '../../campaign.gateway';
import {isFiniteNumber} from '../utils';
import {toSignal} from '@angular/core/rxjs-interop';
import {Campaign} from '../../campaign.model';
import {HttpResponse} from '@angular/common/http';

@Service()
export class DeleteCampaignInteractor {

  private readonly gateway = inject(CampaignGateway);
  private readonly injector = inject(Injector);


  executeAsSignal(id: number): Signal<boolean | null> {
    if (!isFiniteNumber(id) || id <= 0) {
      throw new Error(`Identificador de campaña inválido: ${id}`);
    }
    const obs$ = this.gateway.delete(id).pipe(
      map(() => true),
      catchError(() => of(false))
    );
    return toSignal(
      obs$,
      {
        initialValue: null,
        injector: this.injector
      }
    );
  }
}
