declare class MyEvent<T> {
    name: string;
    callbacks: Array<T>;
    constructor(name: string);
    registerCallback(callback: T): void;
}
export default MyEvent;
//# sourceMappingURL=MyEvent.d.ts.map