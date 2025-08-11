import MovableSubView from '../baseClasses/MovableSubView/MovableSubView';
declare class Tip extends MovableSubView {
    isDouble: boolean;
    constructor(slider: HTMLElement);
    changeIsDouble(value: boolean): void;
    protected createSubView(): void;
    update(): void;
}
export default Tip;
//# sourceMappingURL=Tip.d.ts.map