import MovableSubView from './MovableSubView';

import { State } from 'types/types';
import {convertValueInPercent} from "utils/calcUtils";

describe('Test MovableSubView', () => {
  let slider: HTMLElement;
  let subView: MovableSubView;
  let state: State;

  beforeEach(() => {
    slider = document.createElement('div');
    slider.style.width = '1000px';
    subView = new MovableSubView(slider);
    state = {
      min: 0,
      max: 100,
      from: 10,
      to: 90,
      step: 1,
      tip: true,
      range: true,
      progress: true,
      scale: true,
      vertical: false,
    };
  });

  test('Should have correct position on slider aria', () => {
    subView.setState(state);
    expect(subView.subView).toBeInstanceOf(HTMLElement);
    expect(subView.subView.style.left).toBe('10%');

    state = {...state, min: 0, max: 200, from: 10};
    subView.setState(state);
    expect(subView.subView.style.left).toBe('5%');

    state = {...state, min: -100, max: 100, from: -90};
    subView.setState(state);
    expect(subView.subView.style.left).toBe('5%');

    state = {...state, min: -100, max: 100, from: 0};
    subView.setState(state);
    expect(subView.subView.style.left).toBe('50%');
  });

  test('Should have correct role', () => {
    expect(subView.role).toBe('from');
  });

  test('Creates subView and positions it by default', () => {
    subView.state = {min: 0, max: 100, from: 10, to: 90, step: 1, tip: true, range: true,
      progress: true,
      scale: true,
      vertical: false
    };

    subView.update();
    expect(subView.subView).toBeInstanceOf(HTMLElement);
    expect(subView.subView.parentElement).toBe(slider);
    expect(subView.subView.style.left).toBe('10%');
  });

  test('The update method correctly positions the element horizontally', () => {
    const newState = { ...state, from: 50, min: 0, max: 100, vertical: false };
    subView.setState(newState);
    subView.update();
    expect(subView.subView.style.left).toBe('50%');

    const altState = { ...newState, min: -50, max: 50, from: -25 };
    subView.setState(altState);
    subView.update();
    expect(subView.subView.style.left).toBe('25%');
  });

  test('The update method correctly positions it vertically', () => {
    const vertState = { ...state, from: 30, min: 0, max: 60, vertical: true };
    subView.setState(vertState);
    subView.update();

    expect(subView.subView.style.top).toBe(`${convertValueInPercent(vertState.min, vertState.max, vertState.from)}%`);
  });

});
