import {Component, ComponentRef, computed, inject, signal} from '@angular/core';
import {AdydCard, AdydGrid, AdydModal, AdydNavBarCustom, CardItem, NavBarButton} from '@gilmith/components';
import {Store} from '@ngrx/store';
import {selectAllRaces} from '../../../redux/races/races.selectors';
import {toSignal} from '@angular/core/rxjs-interop';
import {RaceModel} from '../../../service/races/races.model';
import {RacesFormly} from '../../../service/races/races-formly';
import {AdydCardContent} from '../../share/adyd-card-content/adyd-card-content';
import {ModalService} from '../../../service/modal-service';
import {ADYD_CARD_CONTENT_CONTEXT, CardContentInterface} from '../../share/adyd-card-content/card.content.interface';
import {Router} from '@angular/router';
import {DeleteRaceInteractor} from '../../../service/races/interactors/delete.race.interactor';
import {AdydNewCampaign} from '../../campaign/adyd-new-campaign/adyd-new-campaign';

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
  providers:[
    ModalService,
    {
      provide: ADYD_CARD_CONTENT_CONTEXT,
      useFactory:(router: Router, deleteRaceInteractor: DeleteRaceInteractor): CardContentInterface => ({
        onEdit: (id : number) => void router.navigate(['/races', id]),
        onDelete: (id: number) => deleteRaceInteractor.executeAsSignal(id),
        onSelected: () => {}
      }),
      deps: [Router, DeleteRaceInteractor]
    },
  ],
})
export class AdydRacesGrid {

  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);
  private readonly store = inject(Store);
  private readonly racesFormly = inject(RacesFormly);

  // carga inicial de todas las razas definidas
  public allRaces =toSignal(inject(Store).select(selectAllRaces)
    ,{initialValue: [] as RaceModel[]});

  // seleccion de una raza en el grid
  protected  readonly  selected = signal<CardItem|null>(null);

  // seleccion de una raza de la barra de busqueda
  protected readonly selectedRaceId = signal<number|null>(null);

  /** Este es el modal en si mismo. */
  private readonly raceDialog = signal<ComponentRef<AdydModal> | null>(null);

  /** Contenido del modal su señal `deleteResult` se lee de forma reactiva. */
  private readonly raceContent = signal<ComponentRef<AdydCardContent> | null>(null);

  /** Id de la raza cuyo contenido está abierto en el modal; se despacha su borrado al confirmar. */
  private readonly pendingDeleteId = signal<number | null>(null);

  // señal con el contenido de los botones que va a tener
  protected readonly createCampaign = signal<NavBarButton[]>(this.createNavButtonNewRace());



  constructor() {

  }

  protected readonly cardItems = computed(() =>
    this.allRaces().map(race => (
      {
        description: race.description ?? '',
        id: race.id,
        title: race.name,
        url: race.imageUrl ?? ''
      }
    )));

  protected readonly selectOptions = computed(() =>
    this.racesFormly.getSelectOptions(this.allRaces(),
    this.onRaceSelection
    ));

  private readonly onRaceSelection = (raceId: number | null): void => {
    this.selectedRaceId.set(raceId);
    void this.router.navigate(['/races', raceId]);
  };

  protected readonly createRace = signal<NavBarButton[] | undefined | null>(null);


  /** Botón de "new Campaign" para abrir el modal de creación. */
  private createNavButtonNewRace(): NavBarButton[] {
    const newRaceButton: NavBarButton = {
      action: 'createNewRace',
      disabled: false,
      icon: undefined,
      label: 'new Race',
      variant: undefined
    };
    return [newRaceButton];
  }

  protected createNewRace($event: NavBarButton) {
    if ($event?.action === 'createNewRace') {
      //esto es provisional, pero tiene pinta que puedo usar lo mismo que para los card con contenido
      const {dialogRef, contentRef} = this.modalService.open(AdydNewCampaign, {'title': 'New Race'});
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
    this.raceContent.set(contentRef ?? null);
    this.raceDialog.set(dialogRef);
  }
}
