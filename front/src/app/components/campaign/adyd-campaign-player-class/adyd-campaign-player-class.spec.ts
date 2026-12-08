import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydCampaignPlayerClass } from './adyd-campaign-player-class';

describe('AdydCampaignPlayerClass', () => {
  let component: AdydCampaignPlayerClass;
  let fixture: ComponentFixture<AdydCampaignPlayerClass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydCampaignPlayerClass],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydCampaignPlayerClass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
