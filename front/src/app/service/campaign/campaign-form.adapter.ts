import {inject, Service} from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {CreateCampaignInteractor} from './interactors/campaign/create-campaign.interactor';
import {DeleteCampaignInteractor} from './interactors/campaign/delete-campaign.interactor';
import {GetCampaignInteractor} from './interactors/campaign/get-campaign.interactor';
import {GetCampaignsInteractor} from './interactors/campaigns/get-campaigns.interactor';
import {UpdateCampaignInteractor} from './interactors/campaign/update-campaign.interactor';
import {ApiApplications, ApiApplicationsEnum} from '@gilmith/components';

/**
 * Adaptador de frontera para `<adyd-form>`.
 *
 * El componente de la librería no puede inyectar interactors: solo conoce el
 * contrato `API_APPLICATIONS.executeService(api, data, operationId)`. Esta clase
 * traduce ese payload sin tipar a la entrada de cada interactor. No contiene
 * lógica de negocio y desaparecerá cuando el form acepte un handler propio.
 */
@Service()
export class CampaignFormAdapter implements ApiApplications {
  executeService(api: ApiApplicationsEnum, data: Record<string, string | number | File>, operationId: string): Observable<any> {
      throw new Error("Method not implemented.");
  }

  private requireId(data: Record<string, string | number | File>): number {
    const id = this.optionalNumber(data, 'campaignId') ?? this.optionalNumber(data, 'id');
    if (id === undefined || id <= 0) {
      throw new Error('El identificador de la campaña es obligatorio');
    }
    return id;
  }

  private requireString(data: Record<string, string | number | File>, key: string): string {
    const value = this.optionalString(data, key);
    if (!value) {
      throw new Error(`El campo "${key}" es obligatorio`);
    }
    return value;
  }

  private optionalString(data: Record<string, string | number | File>, key: string): string | undefined {
    const value = data[key];
    return typeof value === 'string' && value.trim() !== '' ? value : undefined;
  }

  private optionalNumber(data: Record<string, string | number | File>, key: string): number | undefined {
    const value = data[key];
    return typeof value === 'number' ? value : undefined;
  }

  private optionalFile(data: Record<string, string | number | File>, key: string): File | undefined {
    const value = data[key];
    return value instanceof File ? value : undefined;
  }
}
