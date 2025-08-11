import Model from './Model';
import {State} from 'types/types';

describe('Test Model', () => {
  let model: Model;
  let state: State;

  beforeEach(() => {
    state = {
      min: 0,
      max: 100,
      from: 0,
      to: 100,
      step: 1,
      tip: true,
      range: true,
      progress: true,
      scale: true,
      vertical: false
    };

    model = new Model(state);
  });

  test('Should have correct state after init', () => {
    expect(model.getState()).toEqual(state);
  });

  test('Should have correct values after update from or to', () => {
    model.setState({ from: 10 });
    expect(model.getState().from).toBe(10);

    model.setState({ from: -10 });
    expect(model.getState().from).toBe(0);

    model.setState({ from: 55 });
    expect(model.getState().from).toBe(55);

    model.setState({ to: 80 });
    expect(model.getState().to).toBe(80);

    model.setState({ to: 8 });
    expect(model.getState().to).toBe(55);

    model.setState({ to: 62 });
    expect(model.getState().to).toBe(62);
  });

  test('Should have correct params min & max', () => {
    model.setState({ min: 80, max: 20});
    expect(model.getState().min).toBe(20);
  });
});