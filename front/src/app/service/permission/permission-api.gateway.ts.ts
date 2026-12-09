import {inject, Service} from '@angular/core';
import {PermissionGateway} from './permission.gateway.ts';
import { Observable } from "rxjs/internal/Observable";
import {PermissionControllerService} from 'adydspa-api-client';

@Service()
export class PermissionApiGateway implements PermissionGateway {

    private readonly api = inject(PermissionControllerService);

    getPermission(): Observable<string[]> {
        return this.api.getPermissions("2.0");
    }
}
