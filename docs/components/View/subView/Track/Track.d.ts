import SubView from '../baseClasses/abstractSubView/abstractSubView';
declare class Track extends SubView {
    progress: HTMLElement;
    constructor(slider: HTMLElement);
    protected createSubView(): void;
    protected init(): void;
    protected update(): void;
    private bindEventListener;
    private handleTrackClick;
}
export default Track;
//# sourceMappingURL=Track.d.ts.map