import SecondTip from './SecondTip';
import { State } from "types/types";

describe('Test SecondTip', () => {
  let slider: HTMLElement;
  let tip: SecondTip;
  let state: State;

  beforeEach(() => {
    slider = document.createElement('div');
    slider.style.width = '1000px'
    tip = new SecondTip(slider);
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
      vertical: false
    };
  });

  test('Should have correct value of innerHTNL', () => {
    tip.setState(state);
    expect(tip.subView.innerHTML).toBe('90');

    state = { ...state, to: 30 };
    tip.setState(state);
    expect(tip.subView.innerHTML).toBe('30');
  });

  test('SubView should be hidden when isDouble is true', () => {
    tip.changeIsDouble(true);
    tip.setState(state);
    expect(tip.subView.style.opacity).toBe('0');

    tip.changeIsDouble(false);
    tip.setState(state);
    expect(tip.subView.style.opacity).toBe('1');
  });
});