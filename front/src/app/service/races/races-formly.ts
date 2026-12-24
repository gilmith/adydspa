import { Service } from '@angular/core';
import {RaceModel} from './races.model';
import {FormlyFieldConfig} from '@ngx-formly/core';
import {FormlySelectOption} from '@ngx-formly/core/select';
import {distinctUntilChanged, tap} from 'rxjs';

@Service()
export class RacesFormly {

  public getSelectOptions(allRaces: RaceModel[], onSelectionChange: (raceId: number | null) => void): FormlyFieldConfig[]{
    const options: FormlySelectOption[] = [];
    options.push({label: '', value: null});
    allRaces.forEach((c: RaceModel) => {
      const record : FormlySelectOption ={
        label: c.name,
        value: c.id
      }
      options.push(record);
    });
    return [{
      type: 'select',
      key: 'raceId',
      className: 'adnd-select-top',
      props: {
        label: 'Race',
        options: options
      },
      hooks: {
        onInit: field => {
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




}
