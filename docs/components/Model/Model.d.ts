import { ModelEvent, ModelEventCallBack, State, Data } from 'types/types';
import EventCreator from '../EventCreator/EventCreator';
declare class Model extends EventCreator<ModelEvent, ModelEventCallBack> {
    private state;
    constructor(state: Data);
    setState(state: Data): void;
    getState(): State;
    private init;
    private splitParams;
    private minMaxValidator;
    private stepValidator;
    private checkStep;
    private rangeFromToValidator;
}
export default Model;
//# sourceMappingURL=Model.d.ts.map