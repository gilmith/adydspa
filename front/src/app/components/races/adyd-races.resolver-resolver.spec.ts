import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { adydRacesResolverResolver } from './adyd-races.resolver';

describe('adydRacesResolverResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => adydRacesResolverResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
