import {Data, State} from 'types/types';
import './demo-page.scss';

const arrOfStates = [
  {
    min: -100,
    max: 100,
    from: 0,
    to: 90,
    step: 1,
    tip: true,
    range: true,
    progress: true,
    scale: true,
    vertical: false
  },
  {
    min: 0,
    max: 100,
    from: 30,
    to: 90,
    step: 2,
    tip: true,
    range: false,
    progress: true,
    scale: true,
    vertical: false
  },
  {
    min: 0,
    max: 1000,
    from: 0,
    to: 900,
    step: 50,
    tip: true,
    range: true,
    progress: true,
    scale: true,
    vertical: false
  },
  {
    min: 500,
    max: 10000,
    from: 2500,
    to: 90,
    step: 1,
    tip: true,
    range: false,
    progress: true,
    scale: true,
    vertical: true
  }
];

class ControlPanel {
  $nodeElem: JQuery<HTMLElement>;

  $slider: JQuery<HTMLElement>;

  $inputs: JQuery<HTMLElement>;

  constructor(nodeElem: HTMLElement, data: Data) {
    this.$nodeElem = $(nodeElem);
    this.$slider = this.$nodeElem.find('.ts-demo-slider');
    this.$inputs = this.$nodeElem.find('.ts-control-panel__input');
    this.init(data);
  }

  init(data: Data) {
    this.$slider.jqSlider();
    this.bindEventListeners();
    this.$slider.jqSlider('update', data);
  }

  bindEventListeners() {
    this.inputHandler = this.inputHandler.bind(this);
    this.sliderHandler = this.sliderHandler.bind(this);

    this.$inputs.on('change', this.inputHandler);
    this.$slider.jqSlider('onChange', this.sliderHandler);
  }

  inputHandler(e: Event) {
    if (!(e.target instanceof HTMLInputElement)) {
      return;
    }

    if (e.target.type === 'number') {
      const value = Number(e.target.value);
      this.$slider.jqSlider('update', {
        [e.target.name]: value < 0 ? -Math.abs(value) : value,
      });
    }

    if (e.target.type === 'checkbox') {
      this.$slider.jqSlider('update', {[e.target.name]: e.target.checked});
    }
  }

  sliderHandler(e: State) {
    this.$inputs.each((i: number, el: HTMLElement) => {
      if (!(el instanceof HTMLInputElement)) {
        return;
      }

      if (el.type === 'number') {
        $(el).val(Number(e[el.name as keyof State]));
      }

      if (el.type === 'checkbox') {
        $(el).prop('checked', e[el.name as keyof State]);
      }
    });
  }
}

$('.ts-demo').each((i: number, el: HTMLElement) => {
  if (arrOfStates[i] !== undefined) new ControlPanel(el, arrOfStates[i]);
});
