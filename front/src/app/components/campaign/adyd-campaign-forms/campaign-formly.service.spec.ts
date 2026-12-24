import { TestBed } from '@angular/core/testing';
import { CampaignFormlyService } from './campaign-formly.service';

describe('CampaignFormlyService', () => {
  let service: CampaignFormlyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CampaignFormlyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
