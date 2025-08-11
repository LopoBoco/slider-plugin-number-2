import MyEvent from './MyEvent';
declare class EventCreator<T, R extends (eventArgs: T) => void> {
    events: {
        [key: string]: MyEvent<R>;
    };
    constructor();
    registerEvent(eventName: string): void;
    dispatchEvent(eventName: string, eventArgs: T): void;
    addEventListener(eventName: string, callback: R): void;
}
export default EventCreator;
//# sourceMappingURL=EventCreator.d.ts.map