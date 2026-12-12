import {Component, computed, inject, output} from '@angular/core';
import {FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CampaignFormlyService} from '../campaign-formly.service';
import {AdydForm} from '@gilmith/components';
import {FormlyFieldConfig} from '@ngx-formly/core';
import {ToastService} from '../../../service/toast-service';
import {CreateCampaignInteractor} from '../../../service/campaign/interactors/campaign/create-campaign.interactor';
import {CreateCampaignInput} from '../../../service/campaign/campaign.model';

@Component({
  imports: [
    ReactiveFormsModule,
    FormsModule,
    AdydForm
  ],
  providers:[ToastService],
  selector: 'adyd-new-campaign',
  styleUrl: './adyd-new-campaign.css',
  templateUrl: './adyd-new-campaign.html',
})
export class AdydNewCampaign {

  /** Valores del formulario; `campaign-grid` la usa para cerrar el modal. */
  public readonly close = output<Record<string, unknown>>();

  public formGroup: FormGroup = new FormGroup({});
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

  public createNewCampaign() {
    // console.log(this.formGroup.value);
    // const createCampaignInput : CreateCampaignInput = {
    //   imageUrl: undefined, name: this.formGroup.value.name,
    // }
    // this.newCampaignInteractor.execute(createCampaignInput);
    // this.router.navigate(['/campaign']);
    // hay que cambiar esto para que pueda crearlo con la imagen. Entonces hay que cambiar el backend
    this.close.emit(this.formGroup.value);

    // TODO: llamada al api con el interactor y despues navegacion.
    // Al integrarse, mover este emit al momento del éxito (callback/suscripción)
    // para que el modal se cierre solo tras la creación correcta.
  }

  protected closeEvent() {
    this.close.emit(this.formGroup.value);
  }
}
