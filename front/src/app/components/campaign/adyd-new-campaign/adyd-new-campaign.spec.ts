import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydNewCampaign } from './adyd-new-campaign';

describe('AdydNewCampaign', () => {
  let component: AdydNewCampaign;
  let fixture: ComponentFixture<AdydNewCampaign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydNewCampaign],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydNewCampaign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
