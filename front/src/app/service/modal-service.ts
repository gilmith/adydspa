import {ComponentRef, inject, inputBinding, outputBinding, Service, Type, ViewContainerRef,} from '@angular/core';
import {AdydModal} from '@gilmith/components';

@Service()
export class ModalService {
  private readonly vcr = inject(ViewContainerRef);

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
    });

    const contentRef = dialogRef.instance.openWithComponent(component, options?.inputs);

    return { dialogRef, contentRef };
  }
}
