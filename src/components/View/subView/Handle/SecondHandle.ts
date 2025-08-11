import Handle from './Handle';

class SecondHandle extends Handle {
  constructor(slider: HTMLElement) {
    super(slider);
    this.role = 'to';
  }

  update(): void {
    const size = this.state.vertical
      ? this.slider.clientHeight
      : this.slider.clientWidth;

    if (this.getPosition() > size / 2) {
      this.subView.style.zIndex = '4';
    } else {
      this.subView.style.zIndex = '6';
    }

    super.update();
  }
}

export default SecondHandle;
