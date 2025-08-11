import { State } from 'types/types';
import { convertPercentInValue, convertValueInPercent } from 'utils/calcUtils';

import SubView from '../baseClasses/abstractSubView/abstractSubView';

class Scale extends SubView {
  constructor(slider: HTMLElement) {
    super(slider);
    this.init();
  }

  setState(state: State): void {
    const scaleStetting: Array<keyof State> = [
      'min',
      'max',
      'vertical',
      'step',
    ];

    const isChangedScaleSettings = scaleStetting.reduce((flag, key) => {
      if (state[key] !== this.state[key]) {
        return true;
      }
      return flag;
    }, false);

    if (isChangedScaleSettings) {
      super.setState(state);
    }
  }

  init(): void {
    this.createSubView();
    this.registerEvent('updateSubView');
  }

  visibilitySwitcher(positionInScale: 'first' | 'last', visible: boolean) {
    const pips = this.subView.querySelectorAll('.jq-slider__scale-label');
    if (positionInScale === 'first' && pips[0] instanceof HTMLElement) {
      visible
        ? pips[0].classList.add('js-slider__scale-label_hidden')
        : pips[0].classList.remove('js-slider__scale-label_hidden');
    }

    const numberOfLastPip = pips.length - 1;
    if (
      positionInScale === 'last' &&
      pips[numberOfLastPip] instanceof HTMLElement
    ) {
      visible
        ? pips[numberOfLastPip].classList.add('js-slider__scale-label_hidden')
        : pips[numberOfLastPip].classList.remove(
          'js-slider__scale-label_hidden',
        );
    }
  }

  protected createSubView(): void {
    this.subView = document.createElement('div');
    this.subView.classList.add('jq-slider__scale');
    this.slider.appendChild(this.subView);
  }

  protected update(): void {
    const { min, max, step, vertical} = this.state;

    let pips = [];

    for (let pip = min; pip < max; pip += step < 1 ? 1 : step) {
      pips.push(this.createPipFragment(min, max, pip));
    }

    const maxSymbolsInPip =
      Math.abs(min) > Math.abs(max)
        ? min.toString().length
        : max.toString().length;

    const sizeOfPip = vertical
      ? this.slider.getBoundingClientRect().height / 20
      : this.slider.getBoundingClientRect().width / (maxSymbolsInPip * 10);

    if (pips.length > sizeOfPip) {
      pips = pips.filter(
        (_pip, i) => i % Math.round(pips.length / sizeOfPip) === 0,
      );
    }

    pips.push(this.createPipFragment(min, max, max));

    this.subView.innerHTML = pips.join(' ');

    this.bindEventListener();
  }

  private createPipFragment(min: number, max: number, value: number) {
    if (this.state.vertical) {
      return `
      <div class="jq-slider__scale-pip" style="top:${convertPercentInValue(
        0,
        this.slider.clientHeight,
        convertValueInPercent(min, max, value),
      )}px">
        <div class="jq-slider__scale-label">${value.toFixed(0)}</div>
      </div>`;
    }
    return `
      <div class="jq-slider__scale-pip" style="left:${convertValueInPercent(
      min,
      max,
      value,
    )}%">
        <div class="jq-slider__scale-label">${value.toFixed(0)}</div>
      </div>`;
  }

  protected bindEventListener() {
    this.handleScaleLabelCLick = this.handleScaleLabelCLick.bind(this);
    this.subView.querySelectorAll('.jq-slider__scale-label').forEach((pip) => {
      if (pip instanceof HTMLElement) {
        pip.addEventListener('click', this.handleScaleLabelCLick);
      }
    });
  }

  protected handleScaleLabelCLick(e: MouseEvent) {
    const { min, max, vertical } = this.state;

    if (!(e.target instanceof HTMLElement)) {
      return;
    }

    const onePercent = vertical
      ? this.slider.getBoundingClientRect().height / 100
      : this.slider.getBoundingClientRect().width / 100;

    const percents = vertical
      ? convertValueInPercent(min, max, +e.target.innerHTML)
      : convertValueInPercent(min, max, +e.target.innerHTML);

    let position = onePercent * percents;
    if (position === 0) {
      const sliderSize = vertical
        ? this.slider.getBoundingClientRect().height
        : this.slider.getBoundingClientRect().width;
      position = this.getPosition() - sliderSize;
    }
    this.dispatchEvent('updateSubView', { target: 'scale', position });
  }
}

export default Scale;
