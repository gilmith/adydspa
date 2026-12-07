import {inject, input, Service} from '@angular/core';
import {map, Observable, of} from 'rxjs';
import {
  CampaignControllerService,
  CampaignDto, CampaignRaceDto, RaceDto,
  PaginatedDto
} from 'adydspa-api-client';
import {CampaignGateway} from './campaign.gateway';
import {
  Campaign,
  CampaignPage, CampaignRaceModel,
  CreateCampaignInput,
  UpdateCampaignInput
} from './campaign.model';
import {RaceModel} from '../races/races.model';

const API_VERSION = '2.0';

/**
 * Adaptador que aísla al resto de la aplicación del cliente OpenAPI generado.
 */
@Service()
export class CampaignApiGateway extends CampaignGateway {

  private readonly api = inject(CampaignControllerService);

  getAll(page: number, size: number, sort?: string): Observable<CampaignPage> {
    return this.api
      .getAllCampaign(API_VERSION, page, size, sort)
      .pipe(map(dto => this.toPage(dto)));
  }

  getById(id: number): Observable<Campaign> {
    return this.api
      .getCampaignById(id, API_VERSION)
      .pipe(map(dto => this.toCampaign(dto)));
  }

  create(input: CreateCampaignInput): Observable<Campaign> {
    return this.api
      .createCampaign(API_VERSION, {name: input.name, fileStoreUrl: input.imageUrl})
      .pipe(map(dto => this.toCampaign(dto)));
  }

  update(input: UpdateCampaignInput): Observable<Campaign> {
    return this.api
      .updateCampaign(input.id, API_VERSION, input.name, input.description, input.image)
      .pipe(map(dto => this.toCampaign(dto)));
  }

  delete(id: number): Observable<void> {
    return this.api
      .deleteCampaignId(id, API_VERSION)
      .pipe(map(() => undefined));
  }

  getRaceByCampaignId(id: number): Observable<CampaignRaceModel> {
    return this.api.getRaceByCampaignId(id, API_VERSION)
      .pipe(map(dto => this.toCampaignRaceModel(dto)));
  }

  addRaceToCampaign(idCampaign: number, idRace: number): Observable<void> {
    return this.api.addRaceInCampaign(idCampaign, idRace, API_VERSION);
  }

  delRaceToCampaign(idCampaign: number, idRace: number): Observable<void> {
    return this.api.deleteRaceInCampaign(idCampaign, idRace, API_VERSION);
  }

  private toPage(dto: PaginatedDto): CampaignPage {
    return {
      page: dto.page,
      totalPages: dto.totalPages,
      totalElements: dto.totalElements,
      content: (dto.content as CampaignDto[]).map(row => this.toCampaign(row))
    };
  }

  private toCampaign(dto: CampaignDto): Campaign {
    return {
      id: dto.id,
      name: dto.name,
      description: dto.description,
      imageUrl: dto.fileStoreUrl,
      lastUpdate: this.getLastUpdate(dto.lastUpdate),
      lastUpdater: dto.lastUpdater?? ''
    };
  }

  private getLastUpdate(lastUpdate: string | undefined) : Date {
    if (lastUpdate) {
      return new Date(lastUpdate);
    }
    return new Date();
  }

  private toCampaignRaceModel(dto: CampaignRaceDto): CampaignRaceModel {
    return {
      campaignName: dto.campaign,
      races: dto.races.map((race: RaceDto) => ({
        id: race.id,
        name: race.name,
        lastUpdate: this.getLastUpdate(race.lastUpdate),
        lastUpdater: race.lastUpdater ?? ''
      }))
    };
  }


}
