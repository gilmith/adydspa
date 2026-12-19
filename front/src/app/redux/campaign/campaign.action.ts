import { createAction, props } from "@ngrx/store";
import { Campaign } from "../../service/campaign/campaign.model";

export const getAllCampaign = createAction('Get all campaigns');
export const createCampaign = createAction('Create campaign', props<{campaign: Campaign}>());
export const deleteCampaign = createAction('[Campaign] Delete Campaign', props<{id: number}>());
export const setCampaigns = createAction('[Campaign] Set Campaigns', props<{campaigns: Campaign[]}>());
