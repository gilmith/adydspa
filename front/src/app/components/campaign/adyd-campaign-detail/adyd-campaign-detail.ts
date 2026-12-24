import {Component, computed, inject, input, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {RouterModule} from '@angular/router';
import {FormlyModule} from "@ngx-formly/core";
import {Campaign} from '../../../service/campaign/campaign.model';
import {ReactiveFormsModule} from '@angular/forms';
import {AdydCampaignSummary} from '../adyd-campaign-summary/adyd-campaign-summary';
import {AdydCampaignRaces} from '../adyd-campaign-races/adyd-campaign-races';
import {AdydCampaignPlayerClass} from '../adyd-campaign-player-class/adyd-campaign-player-class';
import {AdydNavTab, AdydTab} from '@gilmith/components';
import {AdydCampaignMonsters} from '../adyd-campaign-monsters/adyd-campaign-monsters';
import {AdydCampaignNpc} from '../adyd-campaign-npc/adyd-campaign-npc';
import {Store} from '@ngrx/store';
import {selectPlayerClassData, selectRaceData} from '../../../redux/campaign/campaign.selector.selectors';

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

  private readonly store = inject(Store);

  /** Tab Races: compuesto en el store (resolvers despachan `updateRaces` antes del render). */
  protected readonly raceDataSignal = toSignal(this.store.select(selectRaceData), {initialValue: null});

  /** Tab Player Class: requiere el resolver `playerClassCampaign` activo en el router. */
  protected readonly playerClassDataSignal = toSignal(this.store.select(selectPlayerClassData), {initialValue: null});
}
