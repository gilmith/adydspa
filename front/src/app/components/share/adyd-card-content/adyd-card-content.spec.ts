import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydCardContent } from './adyd-card-content';

describe('AdydCardContent', () => {
  let component: AdydCardContent;
  let fixture: ComponentFixture<AdydCardContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydCardContent],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydCardContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
