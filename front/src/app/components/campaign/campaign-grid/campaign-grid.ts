import {Component, computed, ElementRef, inject, input, signal, viewChild} from '@angular/core';
import {AdydCard, AdydNavBarCustom, CardItem} from '@gilmith/components';
import {AdydCardContentCampaign2} from '../adyd-card-content-campaign-2/adyd-card-content-campaign-2';
import {CampaignPage} from '../../../service/campaign/campaign.model';
import {CampaignFormlyService} from '../campaign-formly.service';
import {Route, Router} from '@angular/router';

@Component({
  imports: [
    AdydCard,
    AdydCardContentCampaign2,
    AdydNavBarCustom
  ],
  selector: 'adyd-campaign-grid',
  styleUrl: './campaign-grid.css',
  templateUrl: './campaign-grid.html',
})
export class CampaignGrid {
  private readonly campaignFormly = inject(CampaignFormlyService);
  protected readonly campaigns = input<CampaignPage | undefined>(undefined);
  protected readonly selected = signal<CardItem | null>(null);
  /** Id de la campaña elegida desde el select de la barra (`null` = sin selección). */
  protected readonly selectedCampaignId = signal<number | null>(null);
  private readonly onCampaignSelection = (campaignId: number | null): void => {
    // DEBUG temporal: quita este log al confirmar la selección.
    console.log('[campaign-grid] onCampaignSelection', campaignId, this.selectedCampaignId());
    this.selectedCampaignId.set(campaignId);
    void this.router.navigate(['/campaign', campaignId]);
  };
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly cardItems = computed(() => {
    const items: CardItem[] = (this.campaigns()?.content ?? []).map(campaign => ({
      id: campaign.id,
      url: campaign.imageUrl ?? '',
      title: campaign.name,
      description: campaign.description ?? campaign.name
    }));

    const rows: CardItem[][] = [];
    for (let i = 0; i < items.length; i += 3) {
      rows.push(items.slice(i, i + 3));
    }
    return rows;
  });
  private readonly selectOptions = computed(() => {
    const items = (this.campaigns()?.content ?? []);
    return this.campaignFormly.campaignToSelectFormlyFieldConfig(items, this.onCampaignSelection);
  })
  private router = inject(Router);
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }

  protected open(card: CardItem): void {
    this.selected.set(card);
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

}
