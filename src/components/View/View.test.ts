import View from './View';
import { State, ViewEvent } from "types/types";

describe('Test View', () => {
  let view: View;
  let nodeElem: HTMLElement;
  let state: State;

  beforeEach(() => {
    nodeElem = document.createElement('div');
    view = new View(nodeElem);
    state = {
      min: 0,
      max: 100,
      from: 0,
      to: 100,
      step: 5,
      tip: true,
      range: true,
      progress: true,
      scale: true,
      vertical: false
    };
  });

  test('Should create correct number of components with different params', () => {
    view.rebuildSlider(state);
    expect(view.components.length).toBe(6);

    state = {...state, range: false}
    view.rebuildSlider(state);
    expect(view.components.length).toBe(4);

    state = { ...state, tip: false };
    view.rebuildSlider(state);
    expect(view.components.length).toBe(3);

    state = { ...state, range: true };
    view.rebuildSlider(state);
    expect(view.components.length).toBe(4);

    state = { ...state, range: false, tip: false, scale: false };
    view.rebuildSlider(state);
    expect(view.components.length).toBe(2);
  });

  test('Should change inner slider when settings are updated', () => {
    view.setState(state);
    const oldInnerHTML = view.slider.innerHTML;

    state = { ...state, vertical: true };
    view.rebuildSlider(state);
    const newInnerHTML = view.slider.innerHTML;
    expect(oldInnerHTML === newInnerHTML).toBeFalsy();

    state = { ...state, vertical: false, tip: false };
    view.rebuildSlider(state);
    const newInnerHTML2 = view.slider.innerHTML;
    expect(oldInnerHTML === newInnerHTML2).toBeFalsy();
  });

  test('Should dispatch a ViewEvent when a SubViewEvent with role from occurs', () => {
    view.setState(state);
    const checkDispatch = (e: ViewEvent) => {
      expect(Object.keys(e)[0]).toBe('from');
    };

    view.addEventListener('ViewEvent', checkDispatch);

    view.components[0]?.dispatchEvent('SubViewEvent', {target: 'from', position: 10});

    state = { ...state, range: false };
    view.setState(state);
    view.components[1]?.dispatchEvent('SubViewEvent', {target: 'scale', position: 10});

    view.components[1]?.dispatchEvent('SubViewEvent', {target: 'track', position: 10});
  });

  test('Should dispatch a ViewEvent when a SubViewEvent with role to occurs', () => {
    view.setState(state);
    const checkDispatch = (e: ViewEvent) => {
      expect(Object.keys(e)[0]).toBe('to');
    };

    view.addEventListener('ViewEvent', checkDispatch);

    view.components[0]?.dispatchEvent('SubViewEvent', {target: 'to', position: 10});

    view.components[1]?.dispatchEvent('SubViewEvent', {target: 'track', position: 1000});
  });
});