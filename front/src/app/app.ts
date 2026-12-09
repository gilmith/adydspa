import {Component, computed, inject, Signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {AdydLi, AdydNavbar} from '@gilmith/components';
import {PermissionInteractor} from './service/permission/permission.interactor';

interface PermissionRoute {
  readonly label: string;
  readonly link: string;
}

/**
 * Tabla de correspondencia entre los permisos que devuelve el backend
 * y las rutas de la aplicación.
 */
const PERMISSION_ROUTES: Readonly<Record<string, PermissionRoute>> = {
  CAMPAIGN_ADMIN: {label: 'Campaigns', link: 'campaign'},
  RACE_ADMIN: {label: 'Races', link: '/race'},
  PLAYER_CLASS_ADMIN: {label: 'PlayerClass', link: '/playerclass'},
};

@Component({
  imports: [RouterOutlet, AdydNavbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  /**
   * Se guarda la SIGNAL, no su valor. Si se llamara aquí (`permissions()`),
   * se leería una única vez en la construcción del componente y nunca se
   * enteraría de la respuesta HTTP.
   */
  private readonly permissions: Signal<string[] | null> =
    inject(PermissionInteractor).permissions;

  /**
   * `computed` es la herramienta correcta: deriva estado de otra signal.
   * No se usa `effect` porque los efectos no producen valores para la
   * plantilla; además se evita escribir señales dentro de un efecto.
   */
  readonly adydLiSignal = computed<AdydLi[]>(() => {
    const effectivePermission = this.permissions();
    if (!effectivePermission) {
      return [];
    }
    return this.toAdydLi(effectivePermission);
  });

  private toAdydLi(permissions: string[]): AdydLi[] {
    return permissions.flatMap((permission) => {
      const route = PERMISSION_ROUTES[permission];
      if (!route) {
        return [];
      }
      return [{label: route.label, link: route.link}];
    });
  }
}
