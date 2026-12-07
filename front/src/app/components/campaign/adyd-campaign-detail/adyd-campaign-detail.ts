import {Component, computed, effect, inject, input, Signal, signal} from '@angular/core';
import {AdydNavTab} from '../../../../../.yalc/components/projects/components/src/lib/adyd-nav-tab/adyd-nav-tab';
import {AdydTab} from '../../../../../.yalc/components/projects/components/src/lib/adyd-nav-tab/adyd-tab';
import {RouterModule} from '@angular/router';
import {FormlyModule} from "@ngx-formly/core";
import {Campaign} from '../../../service/campaign/campaign.model';
import {ReactiveFormsModule} from '@angular/forms';
import {GetRaceByCampaignInteractor} from '../../../service/campaign/interactors/get-race-by-campaign.interactor';
import {RaceGetAllInteractor} from '../../../service/races/interactors/race-get-all.interactor';
import {AdydCampaignSummary} from '../adyd-campaign-summary/adyd-campaign-summary';
import {AdydCampaignRaces} from '../adyd-campaign-races/adyd-campaign-races';
import {RaceAndRaceCampaign} from '../../../service/races/races.model';

@Component({
  imports: [
    AdydNavTab,
    AdydTab,
    RouterModule,
    FormlyModule,
    ReactiveFormsModule,
    AdydCampaignSummary,
    AdydCampaignRaces
  ],
  selector: 'adyd-campaign-detail',
  styleUrl: './adyd-campaign-detail.css',
  templateUrl: './adyd-campaign-detail.html',
})
export class AdydCampaignDetail {
  /** Injeccion de interactors */
  private getRaceByCampaignId = inject(GetRaceByCampaignInteractor);
  private getAllRaces = inject(RaceGetAllInteractor);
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
  private readonly raceDataSource =
    signal<Signal<RaceAndRaceCampaign | null> | null>(null);
  public readonly raceDataSignal = computed(() =>
    this.raceDataSource()?.() ?? null
  );
  protected getData($event: number) {
    switch ($event) {
      case 1:
        this.raceDataSource.set(
          this.getRaceData(this.campaign().id)
        );
        break;
      case 2:
        console.log('tab', $event);
        break;
      default:
        return $event;
    }
    return $event;
  }

  private getRaceData(id: number): Signal<RaceAndRaceCampaign|null> {
    const allRaces = this.getAllRaces.executeAsSignal();
    const raceByCampaignId =
      this.getRaceByCampaignId.executeAsSignal(id);
    return computed(() => {
      const all = allRaces();
      const byCampaignId = raceByCampaignId();
      if (all === null || byCampaignId === null) {
        return null;
      }
      const result : RaceAndRaceCampaign = {
        all: all, raceByCampaignId: byCampaignId
      }
      return result;
    });
  }
}
