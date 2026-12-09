import {inject, Service, Signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {PermissionGateway} from './permission.gateway.ts';

@Service()
export class PermissionInteractor {
  private readonly apiPermission = inject(PermissionGateway);

  readonly permissions: Signal<string[]> = toSignal(
    this.apiPermission.getPermission(),
    { initialValue: [] }
  );
}
