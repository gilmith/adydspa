import {Component, ComponentRef, computed, effect, inject, signal} from '@angular/core';
import {Router} from '@angular/router';
import {Store} from '@ngrx/store';
import {toSignal} from '@angular/core/rxjs-interop';
import {AdydCard, AdydGrid, AdydModal, AdydNavBarCustom, CardItem, NavBarButton} from '@gilmith/components';
import {ModalService} from '../../../service/modal-service';
import {Campaign} from '../../../service/campaign/campaign.model';
import {CampaignFormlyService} from '../../../service/campaign/campaign-formly.service';
import {AdydNewCampaign} from '../adyd-new-campaign/adyd-new-campaign';
import {AdydCardContent} from '../../share/adyd-card-content/adyd-card-content';
import {ADYD_CARD_CONTENT_CONTEXT, CardContentInterface} from '../../share/adyd-card-content/card.content.interface';
import {DeleteCampaignInteractor} from '../../../service/campaign/interactors/campaign/delete-campaign.interactor';
import {deleteCampaign} from '../../../redux/campaign/campaign.action';
import {selectCampaigns} from '../../../redux/campaign/campaign.selectors';

@Component({
  selector: 'adyd-adyd-campaign-grid',
  templateUrl: './campaign-grid.html',
  styleUrl: './campaign-grid.css',
  imports: [
    AdydCard,
    AdydCardContent,
    AdydNavBarCustom,
    AdydGrid
  ],
  providers: [
    ModalService,
    {
      provide: ADYD_CARD_CONTENT_CONTEXT,
      useFactory: (router: Router, deleteCampaignInteractor: DeleteCampaignInteractor): CardContentInterface => ({
        onEdit: id => void router.navigate(['/campaign', id]),
        onDelete: id => deleteCampaignInteractor.executeAsSignal(id),
        onSelected: () => {},
      }),
      deps: [Router, DeleteCampaignInteractor],
    },
  ],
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
  private readonly campaignContent = signal<ComponentRef<AdydCardContent> | null>(null);

  /** Id de la campaña cuyo contenido está abierto en el modal; se despacha su borrado al confirmar. */
  private readonly pendingDeleteId = signal<number | null>(null);

  /** Diálogo del modal de campaña abierto, para cerrarlo tras un borrado correcto. */
  private readonly campaignDialog = signal<ComponentRef<AdydModal> | null>(null);

  constructor() {
    // Señal-nativo: se LEE deleteResult() de forma reactiva, sin suscripción.
    effect(() => {
      if (this.campaignContent()?.instance.deleteResult() === true) {
        const id = this.pendingDeleteId();
        if (id !== null) {
          this.store.dispatch(deleteCampaign({id}));
        }
        this.campaignDialog()?.instance.close();
        this.campaignContent.set(null);
        this.campaignDialog.set(null);
        this.pendingDeleteId.set(null);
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
    const {dialogRef, contentRef} = this.modalService.open(AdydCardContent, {
      title: $event.title,
      inputs: {
        id: $event.id,
        showButtons: true,
        cardItemInput: $event
      }
    });
    this.pendingDeleteId.set($event.id);
    this.campaignContent.set(contentRef ?? null);
    this.campaignDialog.set(dialogRef);
  }

}
