import {Component, computed, inject, signal} from '@angular/core';
import {AdydCard, AdydGrid, AdydNavBarCustom, CardItem, NavBarButton} from '@gilmith/components';
import {Store} from '@ngrx/store';
import {selectAllRaces} from '../../../redux/races/races.selectors';
import {toSignal} from '@angular/core/rxjs-interop';
import {RaceModel} from '../../../service/races/races.model';
import {RacesFormly} from '../../../service/races/races-formly';
import {AdydCardContent} from '../../share/adyd-card-content/adyd-card-content';

@Component({
  imports: [
    AdydCard,
    AdydGrid,
    AdydNavBarCustom,
    AdydCardContent
  ],
  selector: 'app-adyd-races-grid',
  styleUrl: './adyd-races-grid.css',
  templateUrl: './adyd-races-grid.html',
})
export class AdydRacesGrid {

  public allRaces =toSignal(inject(Store).select(selectAllRaces),{initialValue: [] as RaceModel[]});

  protected readonly createRace = signal<NavBarButton[] | undefined | null>(null);
  private readonly racesFormly = inject(RacesFormly);

  constructor() {

  }

  protected readonly cardItems = computed(() =>
    this.allRaces().map(race => (
      {
        description: '', id: race.id, title: race.name, url: ''
      }
    )));

  protected readonly selectOptions = computed(() =>
    this.racesFormly.getSelectOptions(this.allRaces(),
    this.onCampaignSelection
    ));

  private readonly onCampaignSelection = (campaignId: number | null): void => {
    // DEBUG temporal: quita este log al confirmar la selección.
    console.log('[adyd-campaign-grid] onCampaignSelection', campaignId);

  };

  protected onItemOpen($event: CardItem) {

  }

  protected createNewRace($event: NavBarButton) {

  }
}
