import {
  ComponentRef,
  inject,
  Injectable,
  inputBinding,
  outputBinding,
  ViewContainerRef,
} from '@angular/core';
import { AdydMessageType, AdydToast } from '@gilmith/components';

/**
 * Servicio de toasts con alcance de componente.
 *
 * Debe proveerse en el componente donde quieres que viva el toast:
 * `providers: [ToastService]`. El `ViewContainerRef` se resuelve en el
 * injector de ese componente, por lo que el toast se inserta en su
 * contenedor de vista (junto al componente, dentro de su padre) y no en
 * `document.body`.
 */
@Injectable()
export class ToastService {
  private readonly vcr = inject(ViewContainerRef);

  public show(title: string, message: string, type: AdydMessageType = 'info'): ComponentRef<AdydToast> {
    const ref: ComponentRef<AdydToast> = this.vcr.createComponent(AdydToast, {
      bindings: [
        inputBinding('title', () => title),
        inputBinding('message', () => message),
        inputBinding('type', () => type),
        outputBinding<void>('onClosed', () => ref.destroy()),
      ],
    });

    return ref;
  }
}
