import Track from './Track';
import { State } from "types/types";

describe('Test Track', () => {
  let track: Track;
  let slider: HTMLElement;
  let state: State;

  beforeEach(() => {
    slider = document.createElement('div');
    track = new Track(slider);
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

  test('Should create track progress element', () => {
    track.setState(state);
    expect(track.subView).toBeInstanceOf(HTMLElement);
    expect(track.subView.querySelector('.jq-slider__progress')).toBeInstanceOf(HTMLElement);
  });

  test('Should have correct size pf progress', () => {
    track.setState(state);
    let progress: HTMLElement = track.subView.querySelector('.jq-slider__progress')!;
    expect(progress.style.width).toBe('100%');

    state = { ...state, from: 20, to: 80 };
    track.setState(state);
    progress = track.subView.querySelector('.jq-slider__progress')!;
    expect(progress.style.width).toBe('60%');

    state = { ...state, from: 35, to: 60};
    track.setState(state);
    progress = track.subView.querySelector('.jq-slider__progress')!;
    expect(progress.style.width).toBe('25%');
  });

  test('Should not be in TrackHTML progressHTML when progress is false', () => {
    track.setState(state);
    state = { ...state, progress: false};
    track.setState(state);
    expect(track.subView.querySelector('.jq-slider__progress')).toBeNull();
  });

  test('Should not update if set with incorrect params', () => {
    track.setState({
      ...state,
      min: 'not a number' as any,
      max: '100' as any,
    });

    const progress = track.subView.querySelector('.jq-slider__progress');
    expect(progress).not.toBeNull();
    if (progress) {
      expect(progress.innerHTML).toBe('');
    }
  });
});