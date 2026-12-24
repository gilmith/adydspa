import { TestBed } from '@angular/core/testing';
import { RacesFormly } from './races-formly';

describe('RacesFormly', () => {
  let service: RacesFormly;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RacesFormly);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
