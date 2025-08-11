import { RoleSubView } from 'types/types';
import { convertValueInPercent } from 'utils/calcUtils';

import SubView from '../abstractSubView/abstractSubView';

class MovableSubView extends SubView {
  role: RoleSubView;

  constructor(slider: HTMLElement) {
    super(slider);
    this.role = 'from';
    this.init();
  }

  protected init(): void {
    this.createSubView();
    this.registerEvent('updateSubView');
    this.bindEventListener();
  }

  protected handleSubViewPointermove(e: PointerEvent | TouchEvent): void {
    let clientX: number;
    let clientY: number;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0]!.clientX;
      clientY = e.touches[0]!.clientY;
    } else if ('clientX' in e && 'clientY' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      return;
    }

    this.dispatchEvent('updateSubView', {
      target: this.role,
      position: this.state.vertical
        ? clientY - this.slider.getBoundingClientRect().top
        : clientX - this.slider.getBoundingClientRect().left,
    });
  }

  protected createSubView(): void {
    this.subView = document.createElement('div');
    this.slider.appendChild(this.subView);
  }

  update(): void {
    const { min, max, from, to, vertical } = this.state;

    const value = this.role === 'from' ? from : to;

    if (vertical) {
      this.subView.style.top = `${convertValueInPercent(min, max, value)}%`;
    } else {
      this.subView.style.left = `${convertValueInPercent(min, max, value)}%`;
    }
  }

  private bindEventListener(): void {
    this.handleSubViewPointerdown = this.handleSubViewPointerdown.bind(this);
    this.subView.addEventListener('pointerdown', this.handleSubViewPointerdown);
    this.subView.addEventListener('touchstart', this.handleSubViewPointerdown, { passive: false });
  }

  private handleSubViewPointerdown(e: PointerEvent | TouchEvent): void {
    e.preventDefault();

    this.handleSubViewPointermove = this.handleSubViewPointermove.bind(this);
    this.handleSubViewPointerup = this.handleSubViewPointerup.bind(this);

    window.addEventListener('pointermove', this.handleSubViewPointermove);
    window.addEventListener('pointerup', this.handleSubViewPointerup);

    window.addEventListener('touchmove', this.handleSubViewPointermove, { passive: false });
    window.addEventListener('touchend', this.handleSubViewPointerup);
  }

  private handleSubViewPointerup() {
    window.removeEventListener('pointermove', this.handleSubViewPointermove);
    window.removeEventListener('pointerup', this.handleSubViewPointerup);

    window.removeEventListener('touchmove', this.handleSubViewPointermove);
    window.removeEventListener('touchend', this.handleSubViewPointerup);
  }
}

export default MovableSubView;
