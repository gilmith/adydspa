import {Component, computed, effect, inject, output, signal, Signal} from '@angular/core';
import {FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CampaignFormlyService} from '../../../service/campaign/campaign-formly.service';
import {AdydForm, AdydFormSideDirective, AdydImgEditable} from '@gilmith/components';
import {FormlyFieldConfig} from '@ngx-formly/core';
import {ToastService} from '../../../service/toast-service';
import {CreateCampaignInteractor} from '../../../service/campaign/interactors/campaign/create-campaign.interactor';
import {Campaign, CreateCampaignInput} from '../../../service/campaign/campaign.model';
import {Router} from '@angular/router';
import {Store} from '@ngrx/store';
import {createCampaign} from '../../../redux/campaign/campaign.action';

@Component({
  imports: [
    ReactiveFormsModule,
    FormsModule,
    AdydForm,
    AdydImgEditable,
    AdydFormSideDirective
  ],
  providers:[ToastService],
  selector: 'adyd-new-campaign',
  styleUrl: './adyd-new-campaign.css',
  templateUrl: './adyd-new-campaign.html',
})
export class AdydNewCampaign {

  /** Valores del formulario; `adyd-campaign-grid` la usa para cerrar el modal. */
  public readonly close = output<Record<string, unknown>>();

  public formGroup: FormGroup = new FormGroup({});

  /**
   * Placeholder (asset en `public/`) que se muestra mientras no hay imagen
   * seleccionada. `AdydImgEditable` pinta un `<img [src]>`; con `src` vacío el
   * elemento no tiene tamaño intrínseco y colapsa a 0 de alto, por lo que la
   * columna queda vacía y el botón "Editar Imagen" (que solo aparece en hover)
   * nunca es visible. Con una imagen válida adquiere dimensiones y el botón
   * vuelve a ser usable; al elegir un fichero, `previewUrl()` sustituye este
   * placeholder automáticamente.
   */
  protected readonly placeholderImage = 'placeholder-campaign.svg';

  private readonly campaignFormlyService = inject(CampaignFormlyService);
  private readonly campaignFormlyInput = computed<FormlyFieldConfig[]>(() => {
    return this.campaignFormlyService.createNewCampaignForm();
  })
  public readonly initialModel = computed<Record<string, unknown>>(() => {
    return {
     'name': 'name'
    };
  });
  private readonly newCampaignInteractor = inject(CreateCampaignInteractor);
  private readonly toast = inject(ToastService);
  private readonly route = inject(Router);
  private readonly store = inject(Store);
  /**
   * Señal devuelta por `executeAsSignal()` en el último "save" (`null` mientras
   * no se ha lanzado ninguna creación). Se guarda para poder leerla dentro de
   * un contexto reactivo: la señal nace en el handler del submit, que no es
   * reactivo, y es el `effect()` del constructor quien la observa. Leerla en
   * el handler devolvería el `initialValue` (`null`), no el resultado del POST.
   */
  private readonly creation = signal<Signal<Campaign | null> | null>(null);

  constructor() {
    /**
     * Único consumidor reactivo de la señal de creación. Cuando el gateway
     * responde, `toSignal` actualiza la señal y este efecto se vuelve a
     * ejecutar con la campaña creada; si la petición falla, la señal relanza
     * el error al leerla, de ahí el `try`/`catch` con toast. Solo al resolver
     * con campaña se navega a su detalle y se emite `close` (para que
     * `adyd-campaign-grid` cierre el modal).
     */
    effect(() => {
      const result = this.creation();
      if (result === null) {
        return;
      }

      let campaign: Campaign | null;
      try {
        campaign = result();
      } catch (error) {
        this.toast.show(
          'Error al crear la campaña',
          error instanceof Error ? error.message : String(error),
          'error'
        );
        return;
      }

      if (campaign !== null) {
        this.store.dispatch(createCampaign({campaign}));
        void this.route.navigate(['/campaign', campaign.id]);
        this.closeEvent();
      }
    });
  }

  /**
   * Crea la campaña al pulsar "save". La creación es una acción puntual del
   * `ngSubmit`, no del formulario en vivo: la petición se lanza solo con el
   * submit. `executeAsSignal()` debe llamarse aquí, en el handler y fuera de
   * todo contexto reactivo: suscribe el observable del gateway en el acto y
   * devuelve la señal con el resultado, que se guarda en `creation` para que
   * el `effect` del constructor reaccione (cierre del modal en éxito y toast
   * en error). No puede llamarse dentro de `computed()`/`effect()`: `toSignal`
   * crearía una suscripción nueva en cada evaluación.
   */
  public createNewCampaign(): void {
    if (!this.formGroup.valid) {
      return;
    }
    this.creation.set(this.newCampaignInteractor.executeAsSignal(this.buildCreateInput()));
  }

  /** Construcción del payload esperado por `CreateCampaignInteractor`. */
  private buildCreateInput(): CreateCampaignInput {
    const value = this.formGroup.value;
    return {
      name: value['name'],
      description: value['description'],
      image: value['image']
    };
  }

  protected closeEvent() {
    this.close.emit(this.formGroup.value);
  }
}
