import {Component, effect, inject, input, signal} from '@angular/core';
import {RaceAndRaceCampaign, RaceModel} from '../../../service/races/races.model';
import {FormsModule} from '@angular/forms';
import {CampaignRaceModel} from '../../../service/campaign/campaign.model';
import {AddRaceToCampaignInteractor} from '../../../service/campaign/interactors/races/add-race-to-campaign.interactor';
import {DelRaceToCampaignInteractor} from '../../../service/campaign/interactors/races/del-race-to-campaign.interactor';
import {AdydChip, AdydChipItem, AdydSpinner} from '@gilmith/components';
import {updateRaces} from '../../../redux/campaign/campaign.action';
import {Store} from '@ngrx/store';
import {selectRaceData} from '../../../redux/campaign/campaign.selector.selectors';
import {toSignal} from '@angular/core/rxjs-interop';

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
  private readonly store = inject(Store);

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
    if (added.length > 0) {
      const pendientes = [...added];
      while (pendientes.length > 0) {
        const chip = pendientes.shift()!;
        //Busca la raza por id y actualiza el store
        const race = this.allItemsBck?.find(r => r.id === chip.id);
        if (!race) continue;
        this.addRaceToCampaignInteractor.execute(this.campaignId(), race.id);
        const campaignRace: CampaignRaceModel = {
          campaignName: this.raceItemsBck?.campaignName ?? '',
          races: [...(this.raceItemsBck?.races ?? []), race]
        };
        this.raceItemsBck = campaignRace;
        this.store.dispatch(updateRaces({ allRaces: this.allItemsBck ?? [], campaignRace }));
      }
    }
    if (removed.length > 0) {
      const pendientes = [...removed];
      while (pendientes.length > 0) {
        const race = pendientes.shift()!;
        this.delRaceToCampaignInteractor.execute(this.campaignId(), race.id);
        const campaignRace: CampaignRaceModel = {
          campaignName: this.raceItemsBck?.campaignName ?? '',
          races: (this.raceItemsBck?.races ?? []).filter(r => r.id !== race.id)
        };
        this.raceItemsBck = campaignRace;
        this.store.dispatch(updateRaces({ allRaces: this.allItemsBck ?? [], campaignRace }));
      }
    }
  }
}
