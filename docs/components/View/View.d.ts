import { ViewEvent, ViewEventCallBack, State } from 'types/types';
import Handle from './subView/Handle/Handle';
import SecondHandle from './subView/Handle/SecondHandle';
import Scale from './subView/Scale/Scale';
import Tip from './subView/Tip/Tip';
import SecondTip from './subView/Tip/SecondTip';
import Track from './subView/Track/Track';
import SubView from './subView/baseClasses/abstractSubView/abstractSubView';
import EventCreator from '../EventCreator/EventCreator';
type SubViewComponents = Handle | SecondHandle | Tip | SecondTip | Scale | Track | SubView;
declare class View extends EventCreator<ViewEvent, ViewEventCallBack> {
    nodeElem: HTMLElement;
    slider: HTMLElement;
    components: Array<SubViewComponents>;
    private state;
    constructor(nodeElem: HTMLElement);
    setState(state: State): void;
    rebuildSlider(state: State): void;
    private init;
    private createSlider;
    private createComponents;
    private bindEventListener;
    private handleSubViewEvent;
    private checkTips;
    private checkScale;
    private update;
    private getArrOfConcreteSubView;
}
export default View;
//# sourceMappingURL=View.d.ts.map