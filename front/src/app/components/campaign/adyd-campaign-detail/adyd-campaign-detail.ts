import {Component, computed, inject, input, Signal, signal} from '@angular/core';
import {RouterModule} from '@angular/router';
import {FormlyModule} from "@ngx-formly/core";
import {Campaign} from '../../../service/campaign/campaign.model';
import {ReactiveFormsModule} from '@angular/forms';
import {GetRaceByCampaignInteractor} from '../../../service/campaign/interactors/races/get-race-by-campaign.interactor';
import {RaceGetAllInteractor} from '../../../service/races/interactors/race-get-all.interactor';
import {AdydCampaignSummary} from '../adyd-campaign-summary/adyd-campaign-summary';
import {AdydCampaignRaces} from '../adyd-campaign-races/adyd-campaign-races';
import {RaceAndRaceCampaign} from '../../../service/races/races.model';
import {PlayerClassAndCampaign} from '../../../service/player-class/player-class.model';
import {GetPlayerClassByCampaign} from '../../../service/campaign/interactors/player-class/get-player-class-by-campaign';
import {GetallPlayerClassInteractor} from '../../../service/player-class/interactors/getall-player-class.interactor';
import {AdydCampaignPlayerClass} from '../adyd-campaign-player-class/adyd-campaign-player-class';
import {AdydNavTab, AdydTab} from '@gilmith/components';
import {AdydCampaignMonsters} from '../adyd-campaign-monsters/adyd-campaign-monsters';
import {AdydCampaignNpc} from '../adyd-campaign-npc/adyd-campaign-npc';

@Component({
  imports: [
    AdydNavTab,
    AdydTab,
    RouterModule,
    FormlyModule,
    ReactiveFormsModule,
    AdydCampaignSummary,
    AdydCampaignRaces,
    AdydCampaignPlayerClass,
    AdydCampaignMonsters,
    AdydCampaignNpc
  ],
  selector: 'adyd-campaign-detail',
  styleUrl: './adyd-campaign-detail.css',
  templateUrl: './adyd-campaign-detail.html',
})
export class AdydCampaignDetail {
  /** Injeccion de interactors */
  private getRaceByCampaignId = inject(GetRaceByCampaignInteractor);
  private getPlayerClassByCampaignId = inject(GetPlayerClassByCampaign);
  private getAllRaces = inject(RaceGetAllInteractor);
  private getAllPlayerClass = inject(GetallPlayerClassInteractor);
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
  private readonly playerClassDataSource =
    signal<Signal<PlayerClassAndCampaign | null> | null>(null);
  public readonly raceDataSignal = computed(() =>
    this.raceDataSource()?.() ?? null
  );
  public readonly playerClassDataSignal = computed(() =>
    this.playerClassDataSource()?.() ?? null
  );

  protected getData($event: number) {
    switch ($event) {
      case 1:
        this.raceDataSource.set(
          this.getRaceData(this.campaign().id)
        );
        break;
      case 2:
        this.playerClassDataSource.set(
          this.getPlayerClassData(this.campaign().id)
        );
        break;
      default:
        return $event;
    }
    return $event;
  }

  private getPlayerClassData(id: number): Signal<PlayerClassAndCampaign|null> {
    const allPlayerClass = this.getAllPlayerClass.executeAsSignal();
    const playerClassByCampaign = this.getPlayerClassByCampaignId.executeAsSignal(id);
    return computed(() => {
      const all = allPlayerClass();
      const byCampaignId = playerClassByCampaign();
      if(all === null || byCampaignId === null) {
        return null;
      }
      const result : PlayerClassAndCampaign = {
        all: all, playerClassByCampaignId: byCampaignId
      };
      return result;
    });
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
