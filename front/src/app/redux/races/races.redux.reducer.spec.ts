import { raceReducer, initialState } from './races.reducer';

describe('Races.Redux Reducer', () => {
  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = raceReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });
});
