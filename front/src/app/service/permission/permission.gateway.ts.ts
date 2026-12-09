import {Observable} from 'rxjs';

export abstract class PermissionGateway {

  abstract getPermission() : Observable<any>;


}
