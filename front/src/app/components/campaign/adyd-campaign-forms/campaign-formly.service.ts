import {Service} from '@angular/core';
import {Campaign} from '../../../service/campaign/campaign.model';
import {FormlyFieldConfig} from '@ngx-formly/core';
import {FormlySelectOption} from '@ngx-formly/core/select';
import {distinctUntilChanged, tap} from 'rxjs';

@Service()
export class CampaignFormlyService {

  /**
   * Genera la config del select de campañas para la barra. `onSelectionChange`
   * se llama cada vez que cambia el control (`null` al limpiar); Formly suscribe
   * el observable devuelto por `hooks.onInit` y lo cancela al destruir el campo.
   */
  campaignToSelectFormlyFieldConfig(campaign: Campaign[], onSelectionChange: (campaignId: number | null) => void): FormlyFieldConfig[] {
    const options: FormlySelectOption[] = [];
    options.push({label: '', value: null});
    campaign.forEach((c: Campaign) => {
      const record : FormlySelectOption ={
        label: c.name,
        value: c.id
      }
      options.push(record);
    });

    return [{
      type: 'select',
      key: 'campaignId',
      className: 'adnd-select-top',
      props: {
        label: 'Campaign',
        options: options
      },
      hooks: {
        onInit: field => {
          console.log('[formly] onInit', field.key, !!field.formControl);
          if(!field.formControl){
            return;
          }
          return field.formControl.valueChanges.pipe(
            distinctUntilChanged(),
            tap(value => {
              onSelectionChange(value as number | null);
            })
          )
        }
      }

    }];
  }


  createNewCampaignForm(): FormlyFieldConfig[] {
    return [
      {
        key: 'name',
        type: 'input',
        props: {
          label: 'Campaign Name',
          required: true
        }
      },
      {
        key: 'description',
        type: 'input',
        props: {
          label: 'Campaign Description',
          required: true
        }
      }
    ];
  }

  // updateCampaignForm() : FormlyFieldConfig[] {
  //   return [
  //     {
  //       key: 'name',
  //       type: 'input',
  //       props: {
  //         label: 'Campaign Title',
  //         required: true,
  //         disabled: this.disabled()
  //       },
  //       expressions: {
  //         'props.disabled': () => this.disabled()
  //       }
  //     },
  //     {
  //       key: 'description',
  //       type: 'input',
  //       props: {
  //         label: 'Campaign Description',
  //         required: true,
  //         disabled: this.disabled()
  //       },
  //       expressions: {
  //         'props.disabled': () => this.disabled()
  //       }
  //     }
  //   ]
  // }
}
