import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast-service';

@Component({
  template: '',
  providers: [ToastService],
})
class ToastHostComponent {}

describe('ToastService', () => {
  it('should be created inside a component with a ViewContainerRef', () => {
    const fixture = TestBed.createComponent(ToastHostComponent);
    const service = fixture.componentRef.injector.get(ToastService);

    expect(service).toBeTruthy();
  });

  it('should mount a toast in the component DOM and destroy it on close', () => {
    const fixture = TestBed.createComponent(ToastHostComponent);
    const service = fixture.componentRef.injector.get(ToastService);

    const ref = service.show('Título', 'Mensaje', 'success');
    fixture.detectChanges();

    expect(document.body.contains(ref.location.nativeElement)).toBe(true);

    ref.instance.onClosed.emit();
    fixture.detectChanges();

    expect(document.body.contains(ref.location.nativeElement)).toBe(false);
  });
});
