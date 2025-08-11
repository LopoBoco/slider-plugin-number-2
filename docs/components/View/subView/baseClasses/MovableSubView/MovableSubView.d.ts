import { RoleSubView } from 'types/types';
import SubView from '../abstractSubView/abstractSubView';
declare class MovableSubView extends SubView {
    role: RoleSubView;
    constructor(slider: HTMLElement);
    protected init(): void;
    protected handleSubViewPointermove(e: PointerEvent | TouchEvent): void;
    protected createSubView(): void;
    update(): void;
    private bindEventListener;
    private handleSubViewPointerdown;
    private handleSubViewPointerup;
}
export default MovableSubView;
//# sourceMappingURL=MovableSubView.d.ts.map