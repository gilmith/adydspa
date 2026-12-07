import {Component, effect, input} from '@angular/core';
import {JsonPipe} from '@angular/common';
import {AdydSpinner} from '../../../../../.yalc/components/projects/components/src/lib/adyd-spinner/adyd-spinner';
import {RaceAndRaceCampaign} from '../../../service/races/races.model';

@Component({
  imports: [
    JsonPipe,
    AdydSpinner
  ],
  selector: 'adyd-campaign-races',
  styleUrl: './adyd-campaign-races.css',
  templateUrl: './adyd-campaign-races.html',
})
export class AdydCampaignRaces {

  public raceData = input.required<RaceAndRaceCampaign|null>();

  constructor() {
    effect(() => {
      const data = this.raceData();

      console.log('Valor actual de raceDate:', data);

      if (data !== null) {
        console.log('¡Han llegado los datos!', data);
      }
    });
  }
}
