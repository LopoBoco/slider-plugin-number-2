import { SubViewEventCallBack, SubViewEvent, State } from 'types/types';
import EventCreator from 'components/EventCreator/EventCreator';
import defaultState from 'defaultState/defaultState';

abstract class SubView extends EventCreator<SubViewEvent, SubViewEventCallBack> {
  slider: HTMLElement;

  subView!: HTMLElement;

  state: State;

  constructor(slider: HTMLElement) {
    super();
    this.slider = slider;
    this.state = { ...defaultState };
  }

  getPosition(): number {
    if (this.state.vertical) {
      return this.subView.getBoundingClientRect().top;
    }
    return this.subView.getBoundingClientRect().left;
  }

  getSize(): number {
    if (this.state.vertical) {
      return this.subView.getBoundingClientRect().height;
    }
    return this.subView.getBoundingClientRect().width;
  }

  setState(state: State): void {
    this.state = { ...this.state, ...state };
    this.update();
  }

  protected abstract init(): void;

  protected abstract createSubView(): void;

  protected abstract update(): void;
}

export default SubView;
