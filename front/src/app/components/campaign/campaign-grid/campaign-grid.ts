import {Component, computed, ElementRef, inject, input, signal, viewChild} from '@angular/core';
import {Router} from '@angular/router';

import {AdydCard, AdydNavBarCustom, CardItem, NavBarButton} from '@gilmith/components';

import {ModalService} from '../../../service/modal-service';
import {CampaignPage} from '../../../service/campaign/campaign.model';
import {CampaignFormlyService} from '../campaign-formly.service';
import {AdydNewCampaign} from '../adyd-new-campaign/adyd-new-campaign';
import {AdydCardContentCampaign2} from '../adyd-card-content-campaign-2/adyd-card-content-campaign-2';

@Component({
  selector: 'adyd-campaign-grid',
  templateUrl: './campaign-grid.html',
  styleUrl: './campaign-grid.css',
  imports: [
    AdydCard,
    AdydCardContentCampaign2,
    AdydNavBarCustom
  ],
  providers: [ModalService]
})
export class CampaignGrid {

  // ── Dependencias ───────────────────────────────────
  private readonly campaignFormly = inject(CampaignFormlyService);
  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);

  // ── Estado del componente ──────────────────────────
  protected readonly campaigns = input<CampaignPage | undefined>(undefined);

  /** Campaña seleccionada en la grid; su contenido se abre en el diálogo. */
  protected readonly selected = signal<CardItem | null>(null);

  /** Id de la campaña elegida desde el select de la barra (`null` = sin selección). */
  protected readonly selectedCampaignId = signal<number | null>(null);

  // ── Referencia de template ─────────────────────────
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  // ── Estado derivado ────────────────────────────────
  /** Cards agrupadas en filas de 3. */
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

  /** Opciones del select de campañas mostrado en la barra. */
  private readonly selectOptions = computed(() =>
    this.campaignFormly.campaignToSelectFormlyFieldConfig(
      (this.campaigns()?.content ?? []),
      this.onCampaignSelection
    )
  );

  // ── Barra de navegación ────────────────────────────
  /** Botones renderizados por `AdydNavBarCustom`. */
  protected readonly createCampaign = signal<NavBarButton[]>(this.createNavButtonNewCampaign());

  private onCampaignSelection(campaignId: number | null): void {
    // DEBUG temporal: quita este log al confirmar la selección.
    console.log('[campaign-grid] onCampaignSelection', campaignId, this.selectedCampaignId());
    this.selectedCampaignId.set(campaignId);
    void this.router.navigate(['/campaign', campaignId]);
  }

  /** Botón de "new Campaign" para abrir el modal de creación. */
  private createNavButtonNewCampaign(): NavBarButton[] {
    const newCampaignButton: NavBarButton = {
      action: 'createNewCampaign',
      disabled: false,
      icon: undefined,
      label: 'new Campaign',
      variant: undefined
    };
    return [newCampaignButton];
  }

  // ── Diálogo de campaña seleccionada ────────────────
  protected open(card: CardItem): void {
    this.selected.set(card);
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Cierra el diálogo solo si el clic cae en la zona exterior del `<dialog>`. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }

  protected captureEvent($event: NavBarButton): void {
    if ($event?.action === 'createNewCampaign') {
      const {dialogRef, contentRef} = this.modalService.open(AdydNewCampaign, {'title': 'New Campaign'});
      contentRef?.instance.close.subscribe(() => dialogRef.instance.close());
    }
  }
}
