import { State } from 'types/types';
import SubView from '../baseClasses/abstractSubView/abstractSubView';
declare class Scale extends SubView {
    constructor(slider: HTMLElement);
    setState(state: State): void;
    init(): void;
    visibilitySwitcher(positionInScale: 'first' | 'last', visible: boolean): void;
    protected createSubView(): void;
    protected update(): void;
    private createPipFragment;
    protected bindEventListener(): void;
    protected handleScaleLabelCLick(e: MouseEvent): void;
}
export default Scale;
//# sourceMappingURL=Scale.d.ts.map