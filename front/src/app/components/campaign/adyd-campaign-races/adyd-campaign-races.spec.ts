import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydCampaignRaces } from './adyd-campaign-races';

describe('AdydCampaignRaces', () => {
  let component: AdydCampaignRaces;
  let fixture: ComponentFixture<AdydCampaignRaces>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydCampaignRaces],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydCampaignRaces);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
