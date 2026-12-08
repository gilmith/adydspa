export interface PlayerClassAndCampaign {
  all: PlayerClassModel[];
  playerClassByCampaignId: CampaignPlayerClassModel;

}


export interface PlayerClassModel {
  id: number;
  name: string;
  lastUpdate: Date;
  lastUpdater: string

}

export interface CampaignPlayerClassModel {
  campaignName: string;
  playerClass: PlayerClassModel[]
}
