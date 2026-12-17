import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydCampaignNpc } from './adyd-campaign-npc';

describe('AdydCampaignNpc', () => {
  let component: AdydCampaignNpc;
  let fixture: ComponentFixture<AdydCampaignNpc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydCampaignNpc],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydCampaignNpc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
