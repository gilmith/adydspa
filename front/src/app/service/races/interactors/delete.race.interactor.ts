import {inject, Injector, Service, Signal} from '@angular/core';
import {RacesGateway} from '../races.gateway';
import {toSignal} from '@angular/core/rxjs-interop';

@Service()
export class DeleteRaceInteractor {

  private readonly gateway = inject(RacesGateway);
  private readonly injector = inject(Injector);


  executeAsSignal(id : number) : Signal<boolean> {
    const obs$ = this.gateway.delete(id);
    return toSignal(
      obs$,
      {initialValue: false,
      injector: this.injector}
    );

  }






}
