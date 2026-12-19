import {Component, computed, effect, inject, input, signal, Signal} from '@angular/core';
import {AdminDirective, CardItem, PlayerDirective} from '@gilmith/components';
import {Router} from '@angular/router';
import {DeleteCampaignInteractor} from '../../../service/campaign/interactors/campaign/delete-campaign.interactor';
import {Store} from '@ngrx/store';
import {deleteCampaign} from '../../../redux/campaign/campaign.action';

@Component({
  imports: [
    AdminDirective,
    PlayerDirective
  ],
  selector: 'adyd-card-content-campaign-2',
  styleUrl: './adyd-card-content-campaign-2.css',
  templateUrl: './adyd-card-content-campaign-2.html',
})
export class AdydCardContentCampaign2 {

  public id = input.required<number>();
  public showButtons = input.required<boolean>();
  public readonly cardItemInput = input.required<CardItem>();
  private readonly deleteCampaign = inject(DeleteCampaignInteractor);
  private readonly router = inject(Router);
  public readonly description = computed(() => this.cardItemInput().description);
  public readonly imageUrl = computed(() => this.cardItemInput().url);
  public readonly title = computed(() => this.cardItemInput().title);
  public readonly deleteResult = signal<boolean | null>(null);
  /** Señal del resultado de la última petición de borrado; `null` = sin petición en curso. */
  private readonly pendingDelete = signal<Signal<boolean | null> | null>(null);
  private readonly store = inject(Store);

  constructor() {
    effect(() => {
      const pending = this.pendingDelete();
      if (!pending) {
        return;
      }
      const value = pending();
      if (value !== null) {
        if (value) {
          this.store.dispatch(deleteCampaign({id: this.id()}));
        }
        this.deleteResult.set(value);
      }
    });
  }

  protected edit(id: number): void {
    void this.router.navigate(['/campaign', id]);
  }

  protected onDelete(id: number): void {
    this.pendingDelete.set(this.deleteCampaign.executeAsSignal(id));
  }

  protected onSelect() {
    console.log('onSelect');
  }
}
