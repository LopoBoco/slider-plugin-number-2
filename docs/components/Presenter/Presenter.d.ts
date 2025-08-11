import { Data, State } from 'types/types';
import Model from '../Model/Model';
import EventCreator from '../EventCreator/EventCreator';
declare class Presenter extends EventCreator<State, (state: State) => void> {
    model: Model;
    private view;
    constructor(nodeElem: HTMLElement, state: Data);
    private init;
    private bindEventListeners;
    private handleViewEvent;
    private handleModelUpdateValues;
    private handleModelUpdateSettings;
}
export default Presenter;
//# sourceMappingURL=Presenter.d.ts.map