import {Observable} from 'rxjs';
import {Campaign, CampaignPage, CampaignRaceModel, CreateCampaignInput, UpdateCampaignInput} from './campaign.model';
import {CampaignPlayerClassModel} from '../player-class/player-class.model';

/**
 * Puerto de acceso a campañas. Los interactors dependen de esta abstracción,
 * no del cliente HTTP generado.
 */
export abstract class CampaignGateway {
  abstract getAll(page: number, size: number, sort?: string): Observable<CampaignPage>;

  abstract getById(id: number): Observable<Campaign>;

  abstract create(input: CreateCampaignInput): Observable<Campaign>;

  abstract update(input: UpdateCampaignInput): Observable<Campaign>;

  abstract delete(id: number): Observable<void>;

  abstract getRaceByCampaignId(id: number): Observable<CampaignRaceModel>;

  abstract addRaceToCampaign(idCampaign: number, idRace: number): Observable<void>;

  abstract delRaceToCampaign(idCampaign: number, idRace: number): Observable<void>;

  abstract getPlayerClassByCampaignId(id: number): Observable<CampaignPlayerClassModel>;

  abstract addPlayerToCampaign(idCampaign: number, idRace: number): Observable<void>;

  abstract deletePlayerFromCampaign(idCampaign: number, idRace: number): Observable<void>;
}
