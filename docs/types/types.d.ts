type State = {
    min: number;
    max: number;
    from: number;
    to: number;
    step: number;
    tip: boolean;
    range: boolean;
    progress: boolean;
    scale: boolean;
    vertical: boolean;
};
type Data = {
    min?: number;
    max?: number;
    from?: number;
    to?: number;
    step?: number;
    tip?: boolean;
    range?: boolean;
    progress?: boolean;
    scale?: boolean;
    vertical?: boolean;
};
type SubViewEvent = {
    target: 'track' | 'handle' | 'secondHandle' | 'scale' | 'tip' | 'secondTip' | 'from' | 'to';
    position: number;
};
type RoleSubView = 'from' | 'to';
type ModelEvent = State;
type ViewEvent = Data;
type SubViewEventCallBack = {
    (eventArgs: SubViewEvent): void;
};
type ViewEventCallBack = {
    (eventArgs: ViewEvent): void;
};
type ModelEventCallBack = {
    (eventArgs: State): void;
};
type Values = {
    from?: number;
    to?: number;
};
type Settings = {
    min?: number;
    max?: number;
    step?: number;
    tip?: boolean;
    range?: boolean;
    progress?: boolean;
    scale?: boolean;
    vertical?: boolean;
};
export type { State, ModelEvent, RoleSubView, SubViewEvent, ViewEvent, Data, SubViewEventCallBack, ViewEventCallBack, ModelEventCallBack, Values, Settings, };
//# sourceMappingURL=types.d.ts.map