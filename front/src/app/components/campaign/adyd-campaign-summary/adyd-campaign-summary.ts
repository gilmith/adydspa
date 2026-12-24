import {Component, computed, inject, input, signal} from '@angular/core';
import {RouterModule} from '@angular/router';

import {FormlyFieldConfig, FormlyModule} from "@ngx-formly/core";
import {Campaign, UpdateCampaignInput} from '../../../service/campaign/campaign.model';
import {FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CampaignGateway} from '../../../service/campaign/campaign.gateway';
import {DatePipe} from '@angular/common';
import {AdydForm, AdydImgEditable} from '@gilmith/components';
import {UpdateCampaignInteractor} from '../../../service/campaign/interactors/campaign/update-campaign.interactor';

@Component({
  imports: [
    RouterModule,
    AdydForm,
    AdydImgEditable,
    FormlyModule,
    ReactiveFormsModule,
    DatePipe
  ],
  selector: 'adyd-campaign-summary',
  styleUrl: './adyd-campaign-summary.css',
  templateUrl: './adyd-campaign-summary.html',
})
export class AdydCampaignSummary {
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
  private updateInterActor = inject(UpdateCampaignInteractor);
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

    if (values.image && values.image !== campaign.imageUrl) {
      updateInput.image = values.image;
    }

    this.detailFormGroup.markAsDirty();
    this.updateInterActor.execute(updateInput);
  }

  public setEditable() {
    this.disabled.update((v) => !v);
  }

}
