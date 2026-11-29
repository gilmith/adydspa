import {Component, computed, effect, inject, input, signal} from '@angular/core';
import {AdydNavTab} from '../../../../../.yalc/components/projects/components/src/lib/adyd-nav-tab/adyd-nav-tab';
import {AdydTab} from '../../../../../.yalc/components/projects/components/src/lib/adyd-nav-tab/adyd-tab';
import {RouterModule} from '@angular/router';
import {AdydForm} from '../../../../../.yalc/components/projects/components/src/lib/adyd-form/adyd-form';
import {
  AdydImgEditable
} from '../../../../../.yalc/components/projects/components/src/lib/adyd-img-editable/adyd-img-editable';
import {FormlyFieldConfig, FormlyModule} from "@ngx-formly/core";
import {AdydFormConfig} from '../../../../../.yalc/components/projects/components/src/lib/model/AdydFormConfig';
import {
  ApiApplicationsEnum
} from '../../../../../.yalc/components/projects/components/src/lib/services/enum/enum-api-aplications';
import {Campaign, UpdateCampaignInput} from '../../../service/campaign/campaign.model';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CampaignGateway} from '../../../service/campaign/campaign.gateway';

@Component({
  imports: [
    AdydNavTab,
    AdydTab,
    RouterModule,
    AdydForm,
    AdydImgEditable,
    FormlyModule,
    ReactiveFormsModule
  ],
  selector: 'adyd-campaign-detail',
  styleUrl: './adyd-campaign-detail.css',
  templateUrl: './adyd-campaign-detail.html',
})
export class AdydCampaignDetail {

  /** Resuelto por `getCampaignResolver` y enlazado por `withComponentInputBinding`. */
  public readonly campaign = input.required<Campaign>();
  protected readonly showButtons = signal<boolean>(false);
  public readonly initialModel = computed<Record<string, unknown>>(() => {
    const campaign = this.campaign();
    return {
      campaignId: campaign.id,
      name: campaign.name,
      description: campaign.description ?? ''
    };
  });
  public detailFormGroup: FormGroup = new FormGroup({});
  protected campaignGateway = inject(CampaignGateway);
  protected disabled = signal<boolean>(true);
  protected model = computed<Record<string, unknown>>(() => this.initialModel());
  protected formFields = computed<FormlyFieldConfig[]>(() => [
      {
        key: 'name',
        type: 'input',
        props: {
          label: 'Campaign Title',
          required: true,
          disabled: this.disabled()
        },
        expressions: {
          'props.disabled': () => this.disabled()
        }
      },
      {
        key: 'description',
        type: 'input',
        props: {
          label: 'Campaign Description',
          required: true,
          disabled: this.disabled()
        },
        expressions: {
          'props.disabled': () => this.disabled()
        }
      }
    ]);


  public save() {
    const values = this.detailFormGroup.value;
    const campaign = this.campaign();

    const updateInput: UpdateCampaignInput = {
      id: campaign.id,
      name: values.name ?? campaign.name,
      description: values.description ?? campaign.description,
    };

    // Solo añadir image si hay valor
    if (values.image && values.image !== campaign.imageUrl) {
      updateInput.image = values.image;
    }

    console.log('Update input:', updateInput);
    this.detailFormGroup.markAsDirty();
    this.campaignGateway.update(updateInput).subscribe(newValue => {console.log(newValue)});
  }

  public setEditable() {
    this.disabled.update((v) =>!v)
  }
}
