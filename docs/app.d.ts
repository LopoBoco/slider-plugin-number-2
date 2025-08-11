import { Data, State } from 'types/types';
import './slider.scss';
declare global {
    interface JQuery {
        jqSlider(): void;
        jqSlider(method: 'getState'): void;
        jqSlider(method: 'update', data: Data): void;
        jqSlider(method: 'onChange', func: (event: State) => void): void;
    }
}
//# sourceMappingURL=app.d.ts.map