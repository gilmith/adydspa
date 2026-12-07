import {Component, effect, input, signal} from '@angular/core';
import {AdydSpinner} from '../../../../../.yalc/components/projects/components/src/lib/adyd-spinner/adyd-spinner';
import {RaceAndRaceCampaign, RaceModel} from '../../../service/races/races.model';
import {AdydChip} from '../../../../../.yalc/components/projects/components/src/lib/adyd-chip/adyd-chip';
import {AdydChipItem} from '../../../../../.yalc/components/projects/components/src/lib/model/adyd-chip-item';
import {FormsModule} from '@angular/forms';
import {CampaignRaceModel} from '../../../service/campaign/campaign.model';

@Component({
  imports: [
    AdydSpinner,
    AdydChip,
    FormsModule
  ],
  selector: 'adyd-campaign-races',
  styleUrl: './adyd-campaign-races.css',
  templateUrl: './adyd-campaign-races.html',
})
export class AdydCampaignRaces {

  public raceData = input.required<RaceAndRaceCampaign|null>();
  public allChips = signal<AdydChipItem[]>([]);
  public raceChips = signal<AdydChipItem[]>([]);
  private allItemsBck?: RaceModel[];
  private raceItemsBck?: CampaignRaceModel;
  constructor() {
    effect(() => {
      const data = this.raceData();
      if (data !== null) {
        this.allItemsBck = data.all;
        this.raceItemsBck = data.raceByCampaignId;
        const filteredAll = this.diff(data.all, data.raceByCampaignId.races)
        this.allChips.set(this.toChip(filteredAll, false));
        this.raceChips.set(this.toChip(data.raceByCampaignId.races, true))
      }
    });
  }

  private diff(all: RaceModel[], races: RaceModel[]) : RaceModel[] {
    const raceIdsSet = new Set(races.map(r => r.id));
    return all.filter(race => !raceIdsSet.has(race.id));
  }

  private toChip(raceList: RaceModel[], direction: boolean) : AdydChipItem[] {
    const adydChips: AdydChipItem[] = [];
    raceList.forEach(race => {
      const adydChip : AdydChipItem = {
        direction: direction, id: race.id, label: race.name, lastModificationDate: race.lastUpdate
      }
      adydChips.push(adydChip);
    });
    return adydChips;
  }


  protected alterList($event: AdydChipItem) {
    if ($event.direction) {
      this.raceChips.update((current) => [...current, $event] );
      this.allChips.update((current) => current.filter(race => race.id !== $event.id) );
    } else {
      this.allChips.update((current) => [...current, $event]);
      this.raceChips.update((current) => current.filter(race => race.id !== $event.id));
    }

  }

  protected updateCampaignRaces() {
    console.log(this.allChips());
    if(this.raceItemsBck?.races){
      // Extraer IDs de los chips actuales
      const chipIdsSet = new Set(this.allChips().map(chip => chip.id));
      // Filtrar las razas del backup que NO están en los chips actuales
      const newRaces = this.raceItemsBck.races.filter(race => !chipIdsSet.has(race.id));
      console.log("Nuevas razas encontradas:", newRaces);
    }
  }
}
