import {Component, ComponentRef, computed, effect, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {Store} from '@ngrx/store';
import {toSignal} from '@angular/core/rxjs-interop';
import {AdydCard, AdydGrid, AdydModal, AdydNavBarCustom, CardItem, NavBarButton} from '@gilmith/components';
import {ModalService} from '../../../service/modal-service';
import {Campaign} from '../../../service/campaign/campaign.model';
import {CampaignFormlyService} from '../adyd-campaign-forms/campaign-formly.service';
import {AdydNewCampaign} from '../adyd-new-campaign/adyd-new-campaign';
import {AdydCardContentCampaign2} from '../adyd-card-content-campaign-2/adyd-card-content-campaign-2';
import {selectCampaigns} from '../../../redux/campaign/campaign.selector.selectors';

@Component({
  selector: 'adyd-adyd-campaign-grid',
  templateUrl: './campaign-grid.html',
  styleUrl: './campaign-grid.css',
  imports: [
    AdydCard,
    AdydCardContentCampaign2,
    AdydNavBarCustom,
    AdydGrid
  ],
  providers: [ModalService]
})
export class CampaignGrid {

  // ── Dependencias ───────────────────────────────────
  private readonly campaignFormly = inject(CampaignFormlyService);
  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);
  private readonly store = inject(Store);

  // ── Estado del componente ──────────────────────────
  /** Campañas desde el store: el borrado (y cualquier mutación) actualiza la grid al instante. */
  protected readonly campaigns = toSignal(
    this.store.select(selectCampaigns),
    {initialValue: [] as Campaign[]}
  );

  /** Campaña seleccionada en la grid; su contenido se abre en el diálogo. */
  protected readonly selected = signal<CardItem | null>(null);

  /** Id de la campaña elegida desde el select de la barra (`null` = sin selección). */
  protected readonly selectedCampaignId = signal<number | null>(null);

  /** Contenido del modal de campaña abierto; su señal `deleteResult` se lee de forma reactiva. */
  private readonly campaignContent = signal<ComponentRef<AdydCardContentCampaign2> | null>(null);

  /** Diálogo del modal de campaña abierto, para cerrarlo tras un borrado correcto. */
  private readonly campaignDialog = signal<ComponentRef<AdydModal> | null>(null);

  constructor() {
    // Señal-nativo: se LEE deleteResult() de forma reactiva, sin suscripción.
    effect(() => {
      if (this.campaignContent()?.instance.deleteResult() === true) {
        this.campaignDialog()?.instance.close();
        this.campaignContent.set(null);
        this.campaignDialog.set(null);
      }
    });
  }


  private readonly cardItems = computed(() =>
    this.campaigns().map(campaign => ({
      id: campaign.id,
      url: campaign.imageUrl ?? '',
      title: campaign.name,
      description: campaign.description ?? campaign.name
    }))
  );

  /** Opciones del select de campañas mostrado en la barra. */
  private readonly selectOptions = computed(() =>
    this.campaignFormly.campaignToSelectFormlyFieldConfig(
      this.campaigns(),
      this.onCampaignSelection
    )
  );

  protected readonly createCampaign = signal<NavBarButton[]>(this.createNavButtonNewCampaign());

  /** Arrow property: conserva `this` porque el service invoca el callback sin receptor. */
  private readonly onCampaignSelection = (campaignId: number | null): void => {
    // DEBUG temporal: quita este log al confirmar la selección.
    console.log('[adyd-campaign-grid] onCampaignSelection', campaignId);
    this.selectedCampaignId.set(campaignId);
    void this.router.navigate(['/campaign', campaignId]);
  };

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

  protected createNewCampaign($event: NavBarButton): void {
    if ($event?.action === 'createNewCampaign') {
      const {dialogRef, contentRef} = this.modalService.open(AdydNewCampaign, {'title': 'New Campaign'});
      contentRef?.instance.close.subscribe(() => dialogRef.instance.close());
    }
  }

  protected onItemOpen($event: CardItem) {
    const {dialogRef, contentRef} = this.modalService.open(AdydCardContentCampaign2, {
      title: $event.title,
      inputs: {
        id: $event.id,
        showButtons: true,
        cardItemInput: $event
      }
    });
    this.campaignContent.set(contentRef ?? null);
    this.campaignDialog.set(dialogRef);
  }

}
