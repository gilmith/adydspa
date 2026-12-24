import { createAction, props } from "@ngrx/store";
import {Campaign, CampaignRaceModel} from "../../service/campaign/campaign.model";
import {RaceModel} from '../../service/races/races.model';
import {CampaignPlayerClassModel, PlayerClassModel} from '../../service/player-class/player-class.model';

/* solo campaña */
export const createCampaign = createAction('Create campaign', props<{campaign: Campaign}>());
export const deleteCampaign = createAction('[Campaign] Delete Campaign', props<{id: number}>());
export const setCampaigns = createAction('[Campaign] Set Campaigns', props<{campaigns: Campaign[]}>());
export const updateCampaign = createAction('[Campaign] Update Campaign', props<{campaign: Campaign}>());

/* derivados */
export const updateRaces = createAction('[Races and campaigns]', props<{allRaces: RaceModel[], campaignRace: CampaignRaceModel}>());
export const updatePlayerClass = createAction('[Player class and campaigns]', props<{allPlayerClass: PlayerClassModel[], playerClassByCampaign: CampaignPlayerClassModel}>());

