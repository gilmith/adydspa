import {Component, effect, inject, input, signal} from '@angular/core';
import {AdydSpinner} from '../../../../../.yalc/components/projects/components/src/lib/adyd-spinner/adyd-spinner';
import {RaceAndRaceCampaign, RaceModel} from '../../../service/races/races.model';
import {AdydChip} from '../../../../../.yalc/components/projects/components/src/lib/adyd-chip/adyd-chip';
import {AdydChipItem} from '../../../../../.yalc/components/projects/components/src/lib/model/adyd-chip-item';
import {FormsModule} from '@angular/forms';
import {CampaignRaceModel} from '../../../service/campaign/campaign.model';
import {AddRaceToCampaignInteractor} from '../../../service/campaign/interactors/add-race-to-campaign.interactor';
import {DelRaceToCampaignInteractor} from '../../../service/campaign/interactors/del-race-to-campaing.interactor.ts';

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
  public campaignId = input.required<number>();
  public allChips = signal<AdydChipItem[]>([]);
  public raceChips = signal<AdydChipItem[]>([]);
  private allItemsBck?: RaceModel[];
  private raceItemsBck?: CampaignRaceModel;
  private readonly addRaceToCampaignInteractor = inject(AddRaceToCampaignInteractor);
  private readonly delRaceToCampaignInteractor = inject(DelRaceToCampaignInteractor);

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
    const originalIds = new Set(
      this.raceItemsBck?.races.map(race => race.id) ?? []
    );
    const currentIds = new Set(
      this.raceChips().map(chip => chip.id)
    );
    // Razas añadidas desde que se cargaron los datos
    const added = this.raceChips().filter(
      chip => !originalIds.has(chip.id)
    );
    // Razas eliminadas desde que se cargaron los datos
    const removed = this.raceItemsBck?.races.filter(
      race => !currentIds.has(race.id)
    ) ?? [];
    if(added.length > 0) {
      added.forEach(race => {
        this.addRaceToCampaignInteractor.execute(this.campaignId(), race.id);
      })
    }
    if(removed.length > 0) {
      removed.forEach(race => {
        this.delRaceToCampaignInteractor.execute(this.campaignId(),race.id);
      })
    }
  }
}
