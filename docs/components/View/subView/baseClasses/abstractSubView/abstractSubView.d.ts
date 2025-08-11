import { SubViewEventCallBack, SubViewEvent, State } from 'types/types';
import EventCreator from 'components/EventCreator/EventCreator';
declare abstract class SubView extends EventCreator<SubViewEvent, SubViewEventCallBack> {
    slider: HTMLElement;
    subView: HTMLElement;
    state: State;
    constructor(slider: HTMLElement);
    getPosition(): number;
    getSize(): number;
    setState(state: State): void;
    protected abstract init(): void;
    protected abstract createSubView(): void;
    protected abstract update(): void;
}
export default SubView;
//# sourceMappingURL=abstractSubView.d.ts.map