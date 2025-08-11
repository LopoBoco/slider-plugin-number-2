import Tip from './Tip';
import { State } from "types/types";

describe('Test Tip', () => {
  let slider: HTMLElement;
  let tip: Tip;
  let state: State;

  beforeEach(() => {
    slider = document.createElement('div');
    slider.style.width = '1000px';
    tip = new Tip(slider);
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

  test('Should have the correct className in tip', () => {
    tip.setState(state);
    expect(tip.subView.classList.contains('jq-slider__tip')).toBeTruthy();
  });

  test('Should allow changing isDouble', () => {
    tip.changeIsDouble(true);
    expect(tip.isDouble).toBeTruthy();
  });

  test('Should display double value inside subView', () => {
    tip.changeIsDouble(true);
    tip.setState(state);
    expect(tip.subView.textContent).toBe('10 - 90');
  });
});