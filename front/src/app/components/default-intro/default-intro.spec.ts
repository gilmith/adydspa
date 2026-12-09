import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DefaultIntro } from './default-intro';

describe('DefaultIntro', () => {
  let component: DefaultIntro;
  let fixture: ComponentFixture<DefaultIntro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultIntro],
    }).compileComponents();

    fixture = TestBed.createComponent(DefaultIntro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
