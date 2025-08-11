import SecondHandle from './SecondHandle';
import {State} from "types/types";

describe('Test Handle', () => {
  let slider: HTMLElement;
  let handle: SecondHandle;
  let state: State;

  beforeEach(() => {
    state = {
      min: 0,
      max: 100,
      from: 10,
      to: 90,
      step: 1,
      tip: true,
      range: false,
      progress: true,
      scale: true,
      vertical: false
    };
    slider = document.createElement('div');
    slider.style.width = '1000px';
    handle = new SecondHandle(slider);
  });

  test('Should have the correct className in handle', () => {
    handle.setState(state);
    expect(handle.subView.classList.contains('jq-slider__handle')).toBeTruthy();
  });

  test('Should have correct zIndex after init', () => {
    handle.setState(state);
    expect(handle.subView.style.zIndex).toBe('6');
  });
});