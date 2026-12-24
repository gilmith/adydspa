import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdydRacesGrid } from './adyd-races-grid';

describe('AdydRacesGrid', () => {
  let component: AdydRacesGrid;
  let fixture: ComponentFixture<AdydRacesGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdydRacesGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(AdydRacesGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
