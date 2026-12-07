import {Component, effect, input, signal} from '@angular/core';
import {JsonPipe} from '@angular/common';
import {AdydSpinner} from '../../../../../.yalc/components/projects/components/src/lib/adyd-spinner/adyd-spinner';
import {RaceAndRaceCampaign, RaceModel} from '../../../service/races/races.model';
import {AdydChip} from '../../../../../.yalc/components/projects/components/src/lib/adyd-chip/adyd-chip';
import {AdydChipItem} from '../../../../../.yalc/components/projects/components/src/lib/model/adyd-chip-item';

@Component({
  imports: [
    JsonPipe,
    AdydSpinner,
    AdydChip
  ],
  selector: 'adyd-campaign-races',
  styleUrl: './adyd-campaign-races.css',
  templateUrl: './adyd-campaign-races.html',
})
export class AdydCampaignRaces {

  public raceData = input.required<RaceAndRaceCampaign|null>();
  public allChips = signal<AdydChipItem[]>([]);
  public raceChips = signal<AdydChipItem[]>([]);
  constructor() {
    effect(() => {
      const data = this.raceData();
      if (data !== null) {
        const filteredAll = this.calculateAllChips(data.all, data.raceByCampaignId.races)
        this.allChips.set(this.toChip(filteredAll, false));
        this.raceChips.set(this.toChip(data.raceByCampaignId.races, true))
      }
    });
  }

  private calculateAllChips(all: RaceModel[], races: RaceModel[]) : RaceModel[] {
    // Crea un Set de los IDs de races para búsqueda eficiente
    const raceIdsSet = new Set(races.map(r => r.id));
    // Filtra los elementos de 'all' que no están en 'races'
    return all.filter(race => !raceIdsSet.has(race.id));
  }

  private toChip(raceList: RaceModel[], direction: boolean) : AdydChipItem[] {
    const adydChips: AdydChipItem[] = [];
    raceList.forEach(race => {
      const adydChip : AdydChipItem = {
        direction: direction, id: race.id, label: race.name
      }
      adydChips.push(adydChip);
    });
    return adydChips;
  }


  protected alterList($event: AdydChipItem) {
    if ($event.direction) {
      console.log('añade la derecha');
      this.raceChips.update((current) => [...current, $event] );
      this.allChips.update((current) => current.filter(race => race.id !== $event.id) );
    } else {
      console.log('añade la izquierda')
      this.allChips.update((current) => [...current, $event]);
      this.raceChips.update((current) => current.filter(race => race.id !== $event.id));
    }

  }
}
