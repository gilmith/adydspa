import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydCampaignMonsters } from './adyd-campaign-monsters';

describe('AdydCampaignMonsters', () => {
  let component: AdydCampaignMonsters;
  let fixture: ComponentFixture<AdydCampaignMonsters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydCampaignMonsters],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydCampaignMonsters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
