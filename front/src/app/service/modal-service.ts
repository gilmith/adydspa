import {ComponentRef, inject, Injector, inputBinding, outputBinding, Service, Type, ViewContainerRef,} from '@angular/core';
import {AdydModal} from '@gilmith/components';

@Service()
export class ModalService {
  private readonly vcr = inject(ViewContainerRef);

  /**
   * NodeInjector del componente que provee este servicio (el grid).
   * Al pasarlo como `injector` de AdydModal, el contenido dinámico del modal
   * resuelve dependencias desde los `providers` del grid (p. ej. ADYD_CARD_CONTENT_CONTEXT),
   * que si no estarían en la cadena de DI porque el modal se crea en el VCR de la ruta.
   */
  private readonly hostInjector = inject(Injector);

  public open<T extends object>(
    component: Type<T>,
    options?: {
      title?: string;
      inputs?: Record<string, unknown>;
    }
  ): { dialogRef: ComponentRef<AdydModal>; contentRef: ComponentRef<T> | undefined } {
    const dialogRef = this.vcr.createComponent(AdydModal, {
      bindings: [
        inputBinding('title', () => options?.title ?? ''),
        outputBinding('closed', () => options?.inputs ?? [])
      ],
      injector: this.hostInjector,
    });

    const contentRef = dialogRef.instance.openWithComponent(component, options?.inputs);

    return { dialogRef, contentRef };
  }
}
