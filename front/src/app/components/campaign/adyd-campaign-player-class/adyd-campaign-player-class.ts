import {Component, effect, inject, input, signal} from '@angular/core';
import {PlayerClassAndCampaign, PlayerClassModel} from '../../../service/player-class/player-class.model';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {AdydChip, AdydChipItem, AdydSpinner} from '@gilmith/components';
import {
  AddPlayerClassToCampaignInteractor
} from '../../../service/campaign/interactors/player-class/add-player-class-to-campaign.interactor';
import {
  DelPlayerClassToCampaignInteractor
} from '../../../service/campaign/interactors/player-class/del-player-class-to-campaign.interactor';
import {ToastService} from '../../../service/toast-service';


@Component({
  imports: [
    AdydChip,
    AdydSpinner,
    FormsModule,
    ReactiveFormsModule
  ],
  // Se proveen aquí para que el toast use el ViewContainerRef de este componente
  // y no el contenedor global de la aplicación.
  providers: [ToastService, AddPlayerClassToCampaignInteractor],
  selector: 'adyd-campaign-player-class',
  styleUrl: './adyd-campaign-player-class.css',
  templateUrl: './adyd-campaign-player-class.html',
})
export class AdydCampaignPlayerClass {

  public campaignId = input.required<number>();
  public playerClassData = input.required<PlayerClassAndCampaign|null>();
  private allItemsBck: PlayerClassModel[] = [];
  private playerItemsBck: PlayerClassModel[] = [];
  private allChips = signal<AdydChipItem[]>([]);
  private playerChips = signal<AdydChipItem[]>([]);
  private readonly addPlayerClass = inject(AddPlayerClassToCampaignInteractor)
  private readonly delPlayerClass = inject(DelPlayerClassToCampaignInteractor)

  constructor() {
    effect(() => {
      const data = this.playerClassData();
      if (data !== null) {
        this.allItemsBck = data.all;
        this.playerItemsBck = data.playerClassByCampaignId.playerClass;
        const filteredAll = this.diff(data.all, data.playerClassByCampaignId.playerClass)
        this.allChips.set(this.toChip(filteredAll, false));
        this.playerChips.set(this.toChip(data.playerClassByCampaignId.playerClass, true))
      }
    });
  }




  private diff(all: PlayerClassModel[], races: PlayerClassModel[]) : PlayerClassModel[] {
    const raceIdsSet = new Set(races.map(r => r.id));
    return all.filter(race => !raceIdsSet.has(race.id));
  }

  private toChip(raceList: PlayerClassModel[], direction: boolean) : AdydChipItem[] {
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
      this.playerChips.update((current) => [...current, $event] );
      this.allChips.update((current) => current.filter(race => race.id !== $event.id) );
    } else {
      this.allChips.update((current) => [...current, $event]);
      this.playerChips.update((current) => current.filter(race => race.id !== $event.id));
    }

  }
  protected updatePlayerClass() {
    const originalIds = new Set(
      this.playerItemsBck?.map(player => player.id) ?? []
    );
    const currentIds = new Set(
      this.playerChips().map(chip => chip.id)
    );
    // Razas añadidas desde que se cargaron los datos
    const added = this.playerChips().filter(
      chip => !originalIds.has(chip.id)
    );
    // Razas eliminadas desde que se cargaron los datos
    const removed = this.playerItemsBck?.filter(
      race => !currentIds.has(race.id)
    ) ?? [];
    if (added.length > 0) {
      added.forEach(playerClass => {
        this.addPlayerClass.executeAsSignal(this.campaignId(), playerClass.id);
      })
    }
    if (removed.length > 0) {
      removed.forEach(playerclass => {
        this.delPlayerClass.executeAsSignal(this.campaignId(), playerclass.id);
      })
    }
  }
}
