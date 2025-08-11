import Scale from "./Scale";
import { State } from "types/types";

describe('Test Scale', () => {
  let slider: HTMLElement;
  let scale: Scale;
  let state: State;

  beforeEach(() => {
    slider = document.createElement('div');
    slider.style.width = '720px';
    slider.style.height = '720px';
    scale = new Scale(slider);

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
      vertical: false,
    };

    Element.prototype.getBoundingClientRect = jest.fn(() => {
      const rect: DOMRect = {
        x: 0,
        y: 0,
        width: 720,
        height: 720,
        top: 0,
        left: 0,
        bottom: 720,
        right: 720,
        toJSON() { return this; }
      };
      return rect;
    });
  });

  test('Should be created scale HTML', () => {
    scale.setState(state);
    expect(scale.subView).toBeInstanceOf(HTMLElement);
  });

  test('Should have the correct className in Tip', () => {
    scale.setState(state);
    expect(scale.subView.classList.contains('jq-slider__scale')).toBeTruthy();
  });

  test('Should have correct added percent in style', () => {
    scale.setState(state);
    const pips = scale.subView.querySelectorAll('.jq-slider__scale-pip');

    if (pips[0] instanceof HTMLElement) {
      expect(pips[0].style.left).toBe('0%');
    }

    if (pips[2] instanceof HTMLElement) {
      expect(pips[2].style.left).toBe('8%');
    }

    if (pips[5] instanceof HTMLElement) {
      expect(pips[5].style.left).toBe('20%');
    }

    if (pips[25] instanceof HTMLElement) {
      expect(pips[25].style.left).toBe('100%');
    }
  });

  test('Should generate correct pip positions with style.left (horizontal)', () => {
    scale.setState({ ...state, min: 0, max: 100, step: 20 });
    const pips = scale.subView.querySelectorAll('.jq-slider__scale-pip');

    pips.forEach((pip, index) => {
      if (pip instanceof HTMLElement) {
        const styleLeft = pip.style.left;
        expect(styleLeft).toMatch(/^\d+%$/);
        const percentValue = parseInt(styleLeft);
        expect(percentValue).toBeGreaterThanOrEqual(0);
        expect(percentValue).toBeLessThanOrEqual(100);
      }
    });
  });

  test('Should generate correct pip positions with style.top (vertical)', () => {
    scale.setState({ ...state, vertical: true, min: -50, max: 50, step: 25 });

    const pips = scale.subView.querySelectorAll('.jq-slider__scale-pip');

    pips.forEach((pip) => {
      if (pip instanceof HTMLElement) {
        const styleTop = pip.style.top;
        expect(styleTop).toMatch(/^\d+px$/);
        const pxValue = parseInt(styleTop);
        expect(pxValue).toBeGreaterThanOrEqual(0);
        expect(pxValue).toBeLessThanOrEqual(720);
      }
    });
  });

  test('visibilitySwitcher should hide and show first and last labels', () => {
    scale.setState(state);

    const label1 = document.createElement('div');
    label1.className = 'jq-slider__scale-label';

    const label2 = document.createElement('div');
    label2.className = 'jq-slider__scale-label';

    scale.subView.innerHTML = '';
    scale.subView.appendChild(label1);
    scale.subView.appendChild(label2);

    scale.subView.querySelectorAll('.jq-slider__scale-label');

    scale.visibilitySwitcher('first', false);
    expect(label1.classList.contains('js-slider__scale-label_hidden')).toBe(false);

    scale.visibilitySwitcher('last', false);
    expect(label2.classList.contains('js-slider__scale-label_hidden')).toBe(false);

    scale.visibilitySwitcher('first', true);
    expect(label1.classList.contains('js-slider__scale-label_hidden')).toBe(true);

    scale.visibilitySwitcher('last', true);
    expect(label2.classList.contains('js-slider__scale-label_hidden')).toBe(true);
  });

});