import {CampaignRaceModel} from '../campaign/campaign.model';

export interface RaceModel {
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
  lastUpdate: Date;
  lastUpdater: string

}



export interface RacePage {
  page: number;
  totalPages: number;
  totalElements: number;
  content: RaceModel[];
}


export interface RaceAndRaceCampaign {
  all: RaceModel[];
  raceByCampaignId: CampaignRaceModel;
}
