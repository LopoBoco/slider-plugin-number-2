/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./app.ts":
/*!****************!*\
  !*** ./app.ts ***!
  \****************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const Presenter_1 = __importDefault(__webpack_require__(/*! components/Presenter/Presenter */ "./components/Presenter/Presenter.ts"));
__webpack_require__(/*! ./slider.scss */ "./slider.scss");
const methods = {
    init(state) {
        return this.each(function () {
            const isInit = typeof state === 'object' && !$(this).data('jqSlider');
            if (isInit) {
                $(this).data().jqSlider = new Presenter_1.default(this, state);
            }
        });
    },
    update(state) {
        this.each(function () {
            const jqSlider = $(this).data('jqSlider');
            jqSlider.model.setState(state);
        });
    },
    getState() {
        const jqSlider = $(this).data('jqSlider');
        const state = jqSlider.model.getState();
        return state;
    },
    onChange(callback) {
        this.each(function () {
            const jqSlider = $(this).data('jqSlider');
            jqSlider.addEventListener('onChange', (e) => callback(e));
        });
    },
};
$.fn.jqSlider = function (...args) {
    if (args.length <= 0) {
        const state = {};
        return methods.init.call(this, state);
    }
    if (typeof args[0] === 'object') {
        const state = args[0] ? args[0] : {};
        return methods.init.call(this, state);
    }
    const isGetState = args.length === 1 && args[0] === 'getState';
    if (isGetState) {
        return methods.getState.call(this);
    }
    const isBindEventListener = args.length >= 2 && args[0] === 'onChange';
    if (isBindEventListener && typeof args[1] === 'function') {
        const callback = args[1];
        return methods.onChange.call(this, callback);
    }
    const isUpdate = args.length >= 2 && args[0] === 'update' && typeof args[1] === 'object';
    if (isUpdate) {
        const state = args[1];
        return methods.update.call(this, state);
    }
    return $.error('This method does not exist');
};


/***/ }),

/***/ "./components/EventCreator/EventCreator.ts":
/*!*************************************************!*\
  !*** ./components/EventCreator/EventCreator.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const MyEvent_1 = __importDefault(__webpack_require__(/*! ./MyEvent */ "./components/EventCreator/MyEvent.ts"));
class EventCreator {
    constructor() {
        this.events = {};
    }
    registerEvent(eventName) {
        const event = new MyEvent_1.default(eventName);
        this.events[eventName] = event;
    }
    dispatchEvent(eventName, eventArgs) {
        const event = this.events[eventName];
        if (event) {
            event.callbacks.forEach((callback) => {
                callback(eventArgs);
            });
        }
    }
    addEventListener(eventName, callback) {
        const event = this.events[eventName];
        if (event) {
            event.registerCallback(callback);
        }
    }
}
exports["default"] = EventCreator;


/***/ }),

/***/ "./components/EventCreator/MyEvent.ts":
/*!********************************************!*\
  !*** ./components/EventCreator/MyEvent.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
class MyEvent {
    constructor(name) {
        this.name = name;
        this.callbacks = [];
    }
    registerCallback(callback) {
        this.callbacks.push(callback);
    }
}
exports["default"] = MyEvent;


/***/ }),

/***/ "./components/Model/Model.ts":
/*!***********************************!*\
  !*** ./components/Model/Model.ts ***!
  \***********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const defaultState_1 = __importDefault(__webpack_require__(/*! defaultState/defaultState */ "./defaultState/defaultState.ts"));
const calcUtils_1 = __webpack_require__(/*! utils/calcUtils */ "./utils/calcUtils.ts");
const EventCreator_1 = __importDefault(__webpack_require__(/*! ../EventCreator/EventCreator */ "./components/EventCreator/EventCreator.ts"));
class Model extends EventCreator_1.default {
    constructor(state) {
        super();
        this.state = {
            ...defaultState_1.default,
        };
        this.init(state);
    }
    setState(state) {
        const [values, settings] = this.splitParams(state);
        if (settings !== undefined && Object.keys(settings).length > 0) {
            this.state = {
                ...this.state,
                ...this.minMaxValidator(settings),
            };
            this.dispatchEvent('updateSettings', this.state);
        }
        this.state = {
            ...this.state,
            ...this.rangeFromToValidator(this.stepValidator(values)),
        };
        this.dispatchEvent('updateValues', this.state);
    }
    getState() {
        return this.state;
    }
    init(state) {
        this.registerEvent('updateValues');
        this.registerEvent('updateSettings');
        this.setState(state);
    }
    splitParams(data) {
        const values = {};
        const settings = {};
        if ('from' in data) {
            values.from = data.from;
        }
        else {
            values.from = this.state.from;
        }
        if ('to' in data) {
            values.to = data.to;
        }
        else {
            values.to = this.state.to;
        }
        if (data.step !== undefined && data.step > 0)
            settings.step = data.step;
        if (data.min !== undefined)
            settings.min = data.min;
        if (data.max !== undefined)
            settings.max = data.max;
        if (data.scale !== undefined)
            settings.scale = data.scale;
        if (data.range !== undefined)
            settings.range = data.range;
        if (data.tip !== undefined)
            settings.tip = data.tip;
        if (data.progress !== undefined)
            settings.progress = data.progress;
        if (data.vertical !== undefined)
            settings.vertical = data.vertical;
        return [values, settings];
    }
    minMaxValidator(data) {
        if (!data) {
            return { ...this.state };
        }
        let { min = this.state.min } = data;
        const { max = this.state.max } = data;
        if (min > max)
            min = max;
        return { ...data, min, max };
    }
    stepValidator(data) {
        if (!data) {
            return { ...this.state };
        }
        const copyOfData = { ...data };
        if (copyOfData.from !== undefined) {
            copyOfData.from = this.checkStep(copyOfData.from);
            if (copyOfData.from <= this.state.min) {
                copyOfData.from = this.state.min;
            }
            else if (copyOfData.from >= this.state.max) {
                copyOfData.from = this.state.max;
            }
        }
        if (copyOfData.to !== undefined) {
            copyOfData.to = this.checkStep(copyOfData.to);
            if (copyOfData.to <= this.state.min) {
                copyOfData.to = this.state.min;
            }
            else if (copyOfData.to >= this.state.max) {
                copyOfData.to = this.state.max;
            }
        }
        return copyOfData;
    }
    checkStep(value) {
        const { min, max, step } = this.state;
        if (max - min <= 0) {
            return 0;
        }
        const interval = max - min;
        const stepInPercent = 100 / (interval / step);
        const valueInPercent = (0, calcUtils_1.convertValueInPercent)(min, max, value);
        return +(0, calcUtils_1.convertPercentInValue)(min, max, Math.round(valueInPercent / stepInPercent) * stepInPercent).toFixed(2);
    }
    rangeFromToValidator(data) {
        if (!this.state.range) {
            return data;
        }
        const copyOfSData = { ...data };
        if (copyOfSData.from !== undefined && copyOfSData.to !== undefined) {
            const isFromNotValidly = this.state.to - copyOfSData.from <= 0;
            const isToNotValidly = copyOfSData.to - this.state.from <= 0;
            if (isFromNotValidly)
                copyOfSData.from = this.state.to;
            if (isToNotValidly)
                copyOfSData.to = this.state.from;
            if (copyOfSData.to > this.state.max)
                copyOfSData.to = this.state.max;
            if (copyOfSData.from < this.state.min)
                copyOfSData.from = this.state.min;
        }
        return copyOfSData;
    }
}
exports["default"] = Model;


/***/ }),

/***/ "./components/Presenter/Presenter.ts":
/*!*******************************************!*\
  !*** ./components/Presenter/Presenter.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const Model_1 = __importDefault(__webpack_require__(/*! ../Model/Model */ "./components/Model/Model.ts"));
const View_1 = __importDefault(__webpack_require__(/*! ../View/View */ "./components/View/View.ts"));
const EventCreator_1 = __importDefault(__webpack_require__(/*! ../EventCreator/EventCreator */ "./components/EventCreator/EventCreator.ts"));
class Presenter extends EventCreator_1.default {
    constructor(nodeElem, state) {
        super();
        this.view = new View_1.default(nodeElem);
        this.model = new Model_1.default(state);
        this.registerEvent('onChange');
        this.init();
    }
    init() {
        this.view.setState(this.model.getState());
        this.bindEventListeners();
    }
    bindEventListeners() {
        this.handleViewEvent = this.handleViewEvent.bind(this);
        this.handleModelUpdateValues = this.handleModelUpdateValues.bind(this);
        this.handleModelUpdateSettings = this.handleModelUpdateSettings.bind(this);
        this.view.addEventListener('updateView', this.handleViewEvent);
        this.model.addEventListener('updateValues', this.handleModelUpdateValues);
        this.model.addEventListener('updateSettings', this.handleModelUpdateSettings);
    }
    handleViewEvent(e) {
        this.model.setState(e);
    }
    handleModelUpdateValues(e) {
        this.dispatchEvent('onChange', e);
        this.view.setState(e);
    }
    handleModelUpdateSettings(e) {
        this.dispatchEvent('onChange', e);
        this.view.rebuildSlider(e);
    }
}
exports["default"] = Presenter;


/***/ }),

/***/ "./components/View/View.ts":
/*!*********************************!*\
  !*** ./components/View/View.ts ***!
  \*********************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const calcUtils_1 = __webpack_require__(/*! utils/calcUtils */ "./utils/calcUtils.ts");
const defaultState_1 = __importDefault(__webpack_require__(/*! defaultState/defaultState */ "./defaultState/defaultState.ts"));
const Handle_1 = __importDefault(__webpack_require__(/*! ./subView/Handle/Handle */ "./components/View/subView/Handle/Handle.ts"));
const SecondHandle_1 = __importDefault(__webpack_require__(/*! ./subView/Handle/SecondHandle */ "./components/View/subView/Handle/SecondHandle.ts"));
const Scale_1 = __importDefault(__webpack_require__(/*! ./subView/Scale/Scale */ "./components/View/subView/Scale/Scale.ts"));
const Tip_1 = __importDefault(__webpack_require__(/*! ./subView/Tip/Tip */ "./components/View/subView/Tip/Tip.ts"));
const SecondTip_1 = __importDefault(__webpack_require__(/*! ./subView/Tip/SecondTip */ "./components/View/subView/Tip/SecondTip.ts"));
const Track_1 = __importDefault(__webpack_require__(/*! ./subView/Track/Track */ "./components/View/subView/Track/Track.ts"));
const EventCreator_1 = __importDefault(__webpack_require__(/*! ../EventCreator/EventCreator */ "./components/EventCreator/EventCreator.ts"));
class View extends EventCreator_1.default {
    constructor(nodeElem) {
        super();
        this.state = { ...defaultState_1.default };
        this.nodeElem = nodeElem;
        this.components = [];
        this.init();
    }
    setState(state) {
        this.state = { ...this.state, ...state };
        this.update(this.state);
        this.checkTips();
        this.checkScale();
    }
    rebuildSlider(state) {
        this.components = [];
        this.slider.innerHTML = '';
        this.createComponents(state);
        this.bindEventListener();
    }
    init() {
        this.createSlider();
        this.registerEvent('updateView');
    }
    createSlider() {
        this.slider = document.createElement('div');
        this.slider.classList.add('jq-slider');
        this.nodeElem.appendChild(this.slider);
    }
    createComponents(state) {
        const { range, tip, scale, vertical } = state;
        this.components.push(new Handle_1.default(this.slider));
        this.components.push(new Track_1.default(this.slider));
        if (tip) {
            this.components.push(new Tip_1.default(this.slider));
        }
        if (range) {
            this.components.push(new SecondHandle_1.default(this.slider));
        }
        if (range && tip) {
            this.components.push(new SecondTip_1.default(this.slider));
        }
        if (scale) {
            this.components.push(new Scale_1.default(this.slider));
        }
        if (vertical) {
            this.slider.classList.add('jq-slider_vertical');
        }
        else {
            this.slider.classList.remove('jq-slider_vertical');
        }
    }
    bindEventListener() {
        this.handleSubViewEvent = this.handleSubViewEvent.bind(this);
        this.components.forEach((component) => {
            if (component.events.updateSubView) {
                component.addEventListener('updateSubView', this.handleSubViewEvent);
            }
        });
    }
    handleSubViewEvent(e) {
        const size = this.state.vertical
            ? this.slider.getBoundingClientRect().height
            : this.slider.getBoundingClientRect().width;
        const { min, max } = this.state;
        if (e.target === 'from') {
            this.dispatchEvent('updateView', {
                from: (0, calcUtils_1.convertPixelInValue)(min, max, size, e.position),
            });
        }
        if (e.target === 'to') {
            this.dispatchEvent('updateView', {
                to: (0, calcUtils_1.convertPixelInValue)(min, max, size, e.position),
            });
        }
        if (e.target === 'track' || e.target === 'scale') {
            const handles = this.getArrOfConcreteSubView(Handle_1.default);
            if (handles.length === 0 || !handles[0])
                return;
            const from = handles[0].getPosition();
            if (!this.state.range) {
                this.dispatchEvent('updateView', {
                    from: (0, calcUtils_1.convertPixelInValue)(min, max, size, e.position),
                });
                return;
            }
            if (handles.length < 2 || !handles[1])
                return;
            const to = handles[1].getPosition();
            if (Math.abs(from - e.position) <= to - e.position) {
                this.dispatchEvent('updateView', {
                    from: (0, calcUtils_1.convertPixelInValue)(min, max, size, e.position),
                });
                return;
            }
            this.dispatchEvent('updateView', {
                to: (0, calcUtils_1.convertPixelInValue)(min, max, size, e.position),
            });
        }
    }
    checkTips() {
        const { tip, range, vertical } = this.state;
        if (!(tip && range)) {
            return;
        }
        const tips = this.getArrOfConcreteSubView(Tip_1.default);
        if (tips.length < 2 || !tips[0] || !tips[1])
            return;
        const sizeOfFirstTip = vertical
            ? tips[0].subView.getBoundingClientRect().height
            : tips[0].subView.getBoundingClientRect().width;
        const sizeOfSecondTip = vertical
            ? tips[1].subView.getBoundingClientRect().height
            : tips[1].subView.getBoundingClientRect().width;
        const firstPosition = tips[0].getPosition() + sizeOfFirstTip;
        const secondPosition = tips[1].getPosition();
        const isTouched = secondPosition - firstPosition < sizeOfSecondTip;
        tips.forEach((t) => {
            t.changeIsDouble(isTouched);
            t.setState(this.state);
        });
    }
    checkScale() {
        const { scale: s, tip, range } = this.state;
        if (!(s && tip))
            return;
        const scales = this.getArrOfConcreteSubView(Scale_1.default);
        if (scales.length === 0 || !scales[0])
            return;
        const scale = scales[0];
        const tips = this.getArrOfConcreteSubView(Tip_1.default);
        if (tips.length < 2 || !tips[0] || !tips[1])
            return;
        const scaleStart = scale.getPosition();
        const scaleEnd = scaleStart + scale.getSize();
        const isFromNearbyStart = scaleStart - tips[0].getPosition() + tips[0].getSize() > 0;
        const isFromNearbyEnd = scaleEnd - tips[0].getPosition() - tips[0].getSize() * 2 < 0;
        scale.visibilitySwitcher('first', isFromNearbyStart);
        scale.visibilitySwitcher('last', isFromNearbyEnd);
        if (range) {
            const isToNearbyEnd = scaleEnd - tips[1].getPosition() - tips[1].getSize() * 2 < 0;
            scale.visibilitySwitcher('last', isToNearbyEnd);
        }
    }
    update(state) {
        this.components.forEach((component) => component.setState(state));
    }
    getArrOfConcreteSubView(instance) {
        return this.components.filter((component) => component instanceof instance);
    }
}
exports["default"] = View;


/***/ }),

/***/ "./components/View/subView/Handle/Handle.ts":
/*!**************************************************!*\
  !*** ./components/View/subView/Handle/Handle.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const MovableSubView_1 = __importDefault(__webpack_require__(/*! ../baseClasses/MovableSubView/MovableSubView */ "./components/View/subView/baseClasses/MovableSubView/MovableSubView.ts"));
class Handle extends MovableSubView_1.default {
    getPosition() {
        if (this.state.vertical) {
            const subViewTop = this.subView.getBoundingClientRect().top;
            const sliderTop = this.slider.getBoundingClientRect().top;
            return subViewTop - sliderTop + this.subView.offsetHeight / 2;
        }
        const subViewLeft = this.subView.getBoundingClientRect().left;
        const sliderLeft = this.slider.getBoundingClientRect().left;
        return subViewLeft - sliderLeft + this.subView.offsetWidth / 2;
    }
    createSubView() {
        super.createSubView();
        this.subView.classList.add('jq-slider__handle');
        this.subView.style.zIndex = '5';
    }
}
exports["default"] = Handle;


/***/ }),

/***/ "./components/View/subView/Handle/SecondHandle.ts":
/*!********************************************************!*\
  !*** ./components/View/subView/Handle/SecondHandle.ts ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const Handle_1 = __importDefault(__webpack_require__(/*! ./Handle */ "./components/View/subView/Handle/Handle.ts"));
class SecondHandle extends Handle_1.default {
    constructor(slider) {
        super(slider);
        this.role = 'to';
    }
    update() {
        const size = this.state.vertical
            ? this.slider.clientHeight
            : this.slider.clientWidth;
        if (this.getPosition() > size / 2) {
            this.subView.style.zIndex = '4';
        }
        else {
            this.subView.style.zIndex = '6';
        }
        super.update();
    }
}
exports["default"] = SecondHandle;


/***/ }),

/***/ "./components/View/subView/Scale/Scale.ts":
/*!************************************************!*\
  !*** ./components/View/subView/Scale/Scale.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const calcUtils_1 = __webpack_require__(/*! utils/calcUtils */ "./utils/calcUtils.ts");
const abstractSubView_1 = __importDefault(__webpack_require__(/*! ../baseClasses/abstractSubView/abstractSubView */ "./components/View/subView/baseClasses/abstractSubView/abstractSubView.ts"));
class Scale extends abstractSubView_1.default {
    constructor(slider) {
        super(slider);
        this.init();
    }
    setState(state) {
        const scaleStetting = [
            'min',
            'max',
            'vertical',
            'step',
        ];
        const isChangedScaleSettings = scaleStetting.reduce((flag, key) => {
            if (state[key] !== this.state[key]) {
                return true;
            }
            return flag;
        }, false);
        if (isChangedScaleSettings) {
            super.setState(state);
        }
    }
    init() {
        this.createSubView();
        this.registerEvent('updateSubView');
    }
    visibilitySwitcher(positionInScale, visible) {
        const pips = this.subView.querySelectorAll('.jq-slider__scale-label');
        if (positionInScale === 'first' && pips[0] instanceof HTMLElement) {
            visible
                ? pips[0].classList.add('js-slider__scale-label_hidden')
                : pips[0].classList.remove('js-slider__scale-label_hidden');
        }
        const numberOfLastPip = pips.length - 1;
        if (positionInScale === 'last' &&
            pips[numberOfLastPip] instanceof HTMLElement) {
            visible
                ? pips[numberOfLastPip].classList.add('js-slider__scale-label_hidden')
                : pips[numberOfLastPip].classList.remove('js-slider__scale-label_hidden');
        }
    }
    createSubView() {
        this.subView = document.createElement('div');
        this.subView.classList.add('jq-slider__scale');
        this.slider.appendChild(this.subView);
    }
    update() {
        const { min, max, step, vertical } = this.state;
        let pips = [];
        for (let pip = min; pip < max; pip += step < 1 ? 1 : step) {
            pips.push(this.createPipFragment(min, max, pip));
        }
        const maxSymbolsInPip = Math.abs(min) > Math.abs(max)
            ? min.toString().length
            : max.toString().length;
        const sizeOfPip = vertical
            ? this.slider.getBoundingClientRect().height / 20
            : this.slider.getBoundingClientRect().width / (maxSymbolsInPip * 10);
        if (pips.length > sizeOfPip) {
            pips = pips.filter((_pip, i) => i % Math.round(pips.length / sizeOfPip) === 0);
        }
        pips.push(this.createPipFragment(min, max, max));
        this.subView.innerHTML = pips.join(' ');
        this.bindEventListener();
    }
    createPipFragment(min, max, value) {
        if (this.state.vertical) {
            return `
      <div class="jq-slider__scale-pip" style="top:${(0, calcUtils_1.convertPercentInValue)(0, this.slider.clientHeight, (0, calcUtils_1.convertValueInPercent)(min, max, value))}px">
        <div class="jq-slider__scale-label">${value.toFixed(0)}</div>
      </div>`;
        }
        return `
      <div class="jq-slider__scale-pip" style="left:${(0, calcUtils_1.convertValueInPercent)(min, max, value)}%">
        <div class="jq-slider__scale-label">${value.toFixed(0)}</div>
      </div>`;
    }
    bindEventListener() {
        this.handleScaleLabelCLick = this.handleScaleLabelCLick.bind(this);
        this.subView.querySelectorAll('.jq-slider__scale-label').forEach((pip) => {
            if (pip instanceof HTMLElement) {
                pip.addEventListener('click', this.handleScaleLabelCLick);
            }
        });
    }
    handleScaleLabelCLick(e) {
        const { min, max, vertical } = this.state;
        if (!(e.target instanceof HTMLElement)) {
            return;
        }
        const onePercent = vertical
            ? this.slider.getBoundingClientRect().height / 100
            : this.slider.getBoundingClientRect().width / 100;
        const percents = vertical
            ? (0, calcUtils_1.convertValueInPercent)(min, max, +e.target.innerHTML)
            : (0, calcUtils_1.convertValueInPercent)(min, max, +e.target.innerHTML);
        let position = onePercent * percents;
        if (position === 0) {
            const sliderSize = vertical
                ? this.slider.getBoundingClientRect().height
                : this.slider.getBoundingClientRect().width;
            position = this.getPosition() - sliderSize;
        }
        this.dispatchEvent('updateSubView', { target: 'scale', position });
    }
}
exports["default"] = Scale;


/***/ }),

/***/ "./components/View/subView/Tip/SecondTip.ts":
/*!**************************************************!*\
  !*** ./components/View/subView/Tip/SecondTip.ts ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const Tip_1 = __importDefault(__webpack_require__(/*! ./Tip */ "./components/View/subView/Tip/Tip.ts"));
class SecondTip extends Tip_1.default {
    constructor(slider) {
        super(slider);
        this.role = 'to';
    }
    update() {
        super.update();
        const { to } = this.state;
        if (this.isDouble) {
            this.subView.style.opacity = '0';
        }
        else {
            this.subView.style.opacity = '1';
        }
        this.subView.textContent = to.toString();
    }
}
exports["default"] = SecondTip;


/***/ }),

/***/ "./components/View/subView/Tip/Tip.ts":
/*!********************************************!*\
  !*** ./components/View/subView/Tip/Tip.ts ***!
  \********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const MovableSubView_1 = __importDefault(__webpack_require__(/*! ../baseClasses/MovableSubView/MovableSubView */ "./components/View/subView/baseClasses/MovableSubView/MovableSubView.ts"));
class Tip extends MovableSubView_1.default {
    constructor(slider) {
        super(slider);
        this.isDouble = false;
    }
    changeIsDouble(value) {
        this.isDouble = value;
    }
    createSubView() {
        super.createSubView();
        this.subView.classList.add('jq-slider__tip');
        this.subView.style.zIndex = '5';
    }
    update() {
        super.update();
        const { from, to } = this.state;
        this.subView.textContent = this.isDouble
            ? `${from} - ${to}`
            : from.toString();
    }
}
exports["default"] = Tip;


/***/ }),

/***/ "./components/View/subView/Track/Track.ts":
/*!************************************************!*\
  !*** ./components/View/subView/Track/Track.ts ***!
  \************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const calcUtils_1 = __webpack_require__(/*! utils/calcUtils */ "./utils/calcUtils.ts");
const abstractSubView_1 = __importDefault(__webpack_require__(/*! ../baseClasses/abstractSubView/abstractSubView */ "./components/View/subView/baseClasses/abstractSubView/abstractSubView.ts"));
class Track extends abstractSubView_1.default {
    constructor(slider) {
        super(slider);
        this.init();
    }
    createSubView() {
        this.subView = document.createElement('div');
        this.subView.classList.add('jq-slider__track');
        this.progress = document.createElement('div');
        this.progress.classList.add('jq-slider__progress');
        this.subView.appendChild(this.progress);
        this.slider.appendChild(this.subView);
    }
    init() {
        this.createSubView();
        this.registerEvent('updateSubView');
        this.bindEventListener();
    }
    update() {
        const { min, max, from, to, vertical, range, progress } = this.state;
        if (!progress) {
            this.progress.remove();
            return;
        }
        const start = (0, calcUtils_1.convertValueInPercent)(min, max, from);
        const end = (0, calcUtils_1.convertValueInPercent)(min, max, to);
        if (vertical && range) {
            const height = end - start;
            const onePercent = this.slider.clientHeight / 100;
            this.progress.style.height = `${height}%`;
            this.progress.style.marginTop = `${onePercent * start}px`;
            return;
        }
        if (vertical && !range) {
            this.progress.style.height = `${start}%`;
            return;
        }
        if (range) {
            const width = end - start;
            this.progress.style.width = `${width}%`;
            this.progress.style.marginLeft = `${start}%`;
        }
        else {
            this.progress.style.width = `${start}%`;
        }
    }
    bindEventListener() {
        this.handleTrackClick = this.handleTrackClick.bind(this);
        this.subView.addEventListener('click', this.handleTrackClick);
    }
    handleTrackClick(e) {
        this.dispatchEvent('updateSubView', {
            target: 'track',
            position: this.state.vertical
                ? e.clientY - this.slider.getBoundingClientRect().top
                : e.clientX - this.slider.getBoundingClientRect().left,
        });
    }
}
exports["default"] = Track;


/***/ }),

/***/ "./components/View/subView/baseClasses/MovableSubView/MovableSubView.ts":
/*!******************************************************************************!*\
  !*** ./components/View/subView/baseClasses/MovableSubView/MovableSubView.ts ***!
  \******************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const calcUtils_1 = __webpack_require__(/*! utils/calcUtils */ "./utils/calcUtils.ts");
const abstractSubView_1 = __importDefault(__webpack_require__(/*! ../abstractSubView/abstractSubView */ "./components/View/subView/baseClasses/abstractSubView/abstractSubView.ts"));
class MovableSubView extends abstractSubView_1.default {
    constructor(slider) {
        super(slider);
        this.role = 'from';
        this.init();
    }
    init() {
        this.createSubView();
        this.registerEvent('updateSubView');
        this.bindEventListener();
    }
    handleSubViewPointermove(e) {
        let clientX;
        let clientY;
        if ('touches' in e && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }
        else if ('clientX' in e && 'clientY' in e) {
            clientX = e.clientX;
            clientY = e.clientY;
        }
        else {
            return;
        }
        this.dispatchEvent('updateSubView', {
            target: this.role,
            position: this.state.vertical
                ? clientY - this.slider.getBoundingClientRect().top
                : clientX - this.slider.getBoundingClientRect().left,
        });
    }
    createSubView() {
        this.subView = document.createElement('div');
        this.slider.appendChild(this.subView);
    }
    update() {
        const { min, max, from, to, vertical } = this.state;
        const value = this.role === 'from' ? from : to;
        if (vertical) {
            this.subView.style.top = `${(0, calcUtils_1.convertValueInPercent)(min, max, value)}%`;
        }
        else {
            this.subView.style.left = `${(0, calcUtils_1.convertValueInPercent)(min, max, value)}%`;
        }
    }
    bindEventListener() {
        this.handleSubViewPointerdown = this.handleSubViewPointerdown.bind(this);
        this.subView.addEventListener('pointerdown', this.handleSubViewPointerdown);
        this.subView.addEventListener('touchstart', this.handleSubViewPointerdown, { passive: false });
    }
    handleSubViewPointerdown(e) {
        e.preventDefault();
        this.handleSubViewPointermove = this.handleSubViewPointermove.bind(this);
        this.handleSubViewPointerup = this.handleSubViewPointerup.bind(this);
        window.addEventListener('pointermove', this.handleSubViewPointermove);
        window.addEventListener('pointerup', this.handleSubViewPointerup);
        window.addEventListener('touchmove', this.handleSubViewPointermove, { passive: false });
        window.addEventListener('touchend', this.handleSubViewPointerup);
    }
    handleSubViewPointerup() {
        window.removeEventListener('pointermove', this.handleSubViewPointermove);
        window.removeEventListener('pointerup', this.handleSubViewPointerup);
        window.removeEventListener('touchmove', this.handleSubViewPointermove);
        window.removeEventListener('touchend', this.handleSubViewPointerup);
    }
}
exports["default"] = MovableSubView;


/***/ }),

/***/ "./components/View/subView/baseClasses/abstractSubView/abstractSubView.ts":
/*!********************************************************************************!*\
  !*** ./components/View/subView/baseClasses/abstractSubView/abstractSubView.ts ***!
  \********************************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
const EventCreator_1 = __importDefault(__webpack_require__(/*! components/EventCreator/EventCreator */ "./components/EventCreator/EventCreator.ts"));
const defaultState_1 = __importDefault(__webpack_require__(/*! defaultState/defaultState */ "./defaultState/defaultState.ts"));
class SubView extends EventCreator_1.default {
    constructor(slider) {
        super();
        this.slider = slider;
        this.state = { ...defaultState_1.default };
    }
    getPosition() {
        if (this.state.vertical) {
            return this.subView.getBoundingClientRect().top;
        }
        return this.subView.getBoundingClientRect().left;
    }
    getSize() {
        if (this.state.vertical) {
            return this.subView.getBoundingClientRect().height;
        }
        return this.subView.getBoundingClientRect().width;
    }
    setState(state) {
        this.state = { ...this.state, ...state };
        this.update();
    }
}
exports["default"] = SubView;


/***/ }),

/***/ "./defaultState/defaultState.ts":
/*!**************************************!*\
  !*** ./defaultState/defaultState.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
const defaultState = {
    min: 0,
    max: 100,
    from: 0,
    to: 100,
    step: 1,
    tip: false,
    range: false,
    progress: false,
    scale: false,
    vertical: false
};
exports["default"] = defaultState;


/***/ }),

/***/ "./slider.scss":
/*!*********************!*\
  !*** ./slider.scss ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./utils/calcUtils.ts":
/*!****************************!*\
  !*** ./utils/calcUtils.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.convertValueInPercent = convertValueInPercent;
exports.convertPixelInPercent = convertPixelInPercent;
exports.convertPercentInValue = convertPercentInValue;
exports.convertPixelInValue = convertPixelInValue;
function convertValueInPercent(min, max, value) {
    return (100 / (max - min)) * (value - min);
}
function convertPixelInPercent(width, value) {
    return (100 / width) * value;
}
function convertPercentInValue(min, max, percent) {
    return ((max - min) / 100) * percent + min;
}
function convertPixelInValue(min, max, width, value) {
    return convertPercentInValue(min, max, convertPixelInPercent(width, value));
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__("./app.ts");
/******/ 	
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFFRCxTQUFTLHFCQUFxQixDQUFDLEdBQVcsRUFBRSxHQUFXLEVBQUUsT0FBZTtJQUN0RSxPQUFPLENBQUMsQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDLEdBQUcsR0FBRyxDQUFDLEdBQUcsT0FBTyxHQUFHLEdBQUcsQ0FBQztBQUM3QyxDQUFDO0FBRUQsU0FBUyxtQkFBbUIsQ0FBQyxHQUFXLEVBQUUsR0FBVyxFQUFFLEtBQWEsRUFBRSxLQUFhO0lBQ2pGLE9BQU8scUJBQXFCLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxxQkFBcUIsQ0FBQyxLQUFLLEVBQUUsS0FBSyxDQUFDLENBQUMsQ0FBQztBQUM5RSxDQUFDOzs7Ozs7O1VDZEQ7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7V0N0QkE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7O1VFTkE7VUFDQTtVQUNBO1VBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8vLi9hcHAudHMiLCJ3ZWJwYWNrOi8vLy4vY29tcG9uZW50cy9FdmVudENyZWF0b3IvRXZlbnRDcmVhdG9yLnRzIiwid2VicGFjazovLy8uL2NvbXBvbmVudHMvRXZlbnRDcmVhdG9yL015RXZlbnQudHMiLCJ3ZWJwYWNrOi8vLy4vY29tcG9uZW50cy9Nb2RlbC9Nb2RlbC50cyIsIndlYnBhY2s6Ly8vLi9jb21wb25lbnRzL1ByZXNlbnRlci9QcmVzZW50ZXIudHMiLCJ3ZWJwYWNrOi8vLy4vY29tcG9uZW50cy9WaWV3L1ZpZXcudHMiLCJ3ZWJwYWNrOi8vLy4vY29tcG9uZW50cy9WaWV3L3N1YlZpZXcvSGFuZGxlL0hhbmRsZS50cyIsIndlYnBhY2s6Ly8vLi9jb21wb25lbnRzL1ZpZXcvc3ViVmlldy9IYW5kbGUvU2Vjb25kSGFuZGxlLnRzIiwid2VicGFjazovLy8uL2NvbXBvbmVudHMvVmlldy9zdWJWaWV3L1NjYWxlL1NjYWxlLnRzIiwid2VicGFjazovLy8uL2NvbXBvbmVudHMvVmlldy9zdWJWaWV3L1RpcC9TZWNvbmRUaXAudHMiLCJ3ZWJwYWNrOi8vLy4vY29tcG9uZW50cy9WaWV3L3N1YlZpZXcvVGlwL1RpcC50cyIsIndlYnBhY2s6Ly8vLi9jb21wb25lbnRzL1ZpZXcvc3ViVmlldy9UcmFjay9UcmFjay50cyIsIndlYnBhY2s6Ly8vLi9jb21wb25lbnRzL1ZpZXcvc3ViVmlldy9iYXNlQ2xhc3Nlcy9Nb3ZhYmxlU3ViVmlldy9Nb3ZhYmxlU3ViVmlldy50cyIsIndlYnBhY2s6Ly8vLi9jb21wb25lbnRzL1ZpZXcvc3ViVmlldy9iYXNlQ2xhc3Nlcy9hYnN0cmFjdFN1YlZpZXcvYWJzdHJhY3RTdWJWaWV3LnRzIiwid2VicGFjazovLy8uL2RlZmF1bHRTdGF0ZS9kZWZhdWx0U3RhdGUudHMiLCJ3ZWJwYWNrOi8vLy4vc2xpZGVyLnNjc3M/MjMwOSIsIndlYnBhY2s6Ly8vLi91dGlscy9jYWxjVXRpbHMudHMiLCJ3ZWJwYWNrOi8vL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovLy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovLy93ZWJwYWNrL2JlZm9yZS1zdGFydHVwIiwid2VicGFjazovLy93ZWJwYWNrL3N0YXJ0dXAiLCJ3ZWJwYWNrOi8vL3dlYnBhY2svYWZ0ZXItc3RhcnR1cCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUHJlc2VudGVyIGZyb20gJ2NvbXBvbmVudHMvUHJlc2VudGVyL1ByZXNlbnRlcic7XHJcbmltcG9ydCB7RGF0YSwgU3RhdGV9IGZyb20gJ3R5cGVzL3R5cGVzJztcclxuaW1wb3J0ICcuL3NsaWRlci5zY3NzJztcclxuXHJcbmNvbnN0IG1ldGhvZHMgPSB7XHJcbiAgaW5pdCh0aGlzOiBKUXVlcnksIHN0YXRlPzogRGF0YSkge1xyXG4gICAgcmV0dXJuIHRoaXMuZWFjaChmdW5jdGlvbiAoKSB7XHJcbiAgICAgIGNvbnN0IGlzSW5pdCA9IHR5cGVvZiBzdGF0ZSA9PT0gJ29iamVjdCcgJiYgISQodGhpcykuZGF0YSgnanFTbGlkZXInKTtcclxuXHJcbiAgICAgIGlmIChpc0luaXQpIHtcclxuICAgICAgICAkKHRoaXMpLmRhdGEoKS5qcVNsaWRlciA9IG5ldyBQcmVzZW50ZXIodGhpcywgc3RhdGUpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9LFxyXG5cclxuICB1cGRhdGUodGhpczogSlF1ZXJ5LCBzdGF0ZTogRGF0YSkge1xyXG4gICAgdGhpcy5lYWNoKGZ1bmN0aW9uICgpIHtcclxuICAgICAgY29uc3QganFTbGlkZXIgPSAkKHRoaXMpLmRhdGEoJ2pxU2xpZGVyJyk7XHJcbiAgICAgIGpxU2xpZGVyLm1vZGVsLnNldFN0YXRlKHN0YXRlKTtcclxuICAgIH0pO1xyXG4gIH0sXHJcblxyXG4gIGdldFN0YXRlKCk6IFN0YXRlIHtcclxuICAgIGNvbnN0IGpxU2xpZGVyID0gJCh0aGlzKS5kYXRhKCdqcVNsaWRlcicpO1xyXG4gICAgY29uc3Qgc3RhdGU6IFN0YXRlID0ganFTbGlkZXIubW9kZWwuZ2V0U3RhdGUoKTtcclxuICAgIHJldHVybiBzdGF0ZTtcclxuICB9LFxyXG5cclxuICBvbkNoYW5nZSh0aGlzOiBKUXVlcnksIGNhbGxiYWNrOiAoZTogU3RhdGUpID0+IHZvaWQpIHtcclxuICAgIHRoaXMuZWFjaChmdW5jdGlvbiAoKSB7XHJcbiAgICAgIGNvbnN0IGpxU2xpZGVyID0gJCh0aGlzKS5kYXRhKCdqcVNsaWRlcicpO1xyXG4gICAgICBqcVNsaWRlci5hZGRFdmVudExpc3RlbmVyKCdvbkNoYW5nZScsIChlOiBTdGF0ZSkgPT4gY2FsbGJhY2soZSkpO1xyXG4gICAgfSk7XHJcbiAgfSxcclxufTtcclxuXHJcbiQuZm4uanFTbGlkZXIgPSBmdW5jdGlvbiAoXHJcbiAgLi4uYXJnczpcclxuICAgIHwgRGF0YVtdXHJcbiAgICB8IFsnZ2V0U3RhdGUnXVxyXG4gICAgfCBbbWV0aG9kOiAndXBkYXRlJywgZGF0YTogRGF0YV1cclxuICAgIHwgW21ldGhvZDogJ29uQ2hhbmdlJywgZnVuYzogKGV2ZW50OiBTdGF0ZSkgPT4gdm9pZF1cclxuKSB7XHJcbiAgaWYgKGFyZ3MubGVuZ3RoIDw9IDApIHtcclxuICAgIGNvbnN0IHN0YXRlOiBEYXRhID0ge307XHJcbiAgICByZXR1cm4gbWV0aG9kcy5pbml0LmNhbGwodGhpcywgc3RhdGUpO1xyXG4gIH1cclxuXHJcbiAgaWYgKHR5cGVvZiBhcmdzWzBdID09PSAnb2JqZWN0Jykge1xyXG4gICAgY29uc3Qgc3RhdGU6IERhdGEgPSBhcmdzWzBdID8gYXJnc1swXSA6IHt9O1xyXG4gICAgcmV0dXJuIG1ldGhvZHMuaW5pdC5jYWxsKHRoaXMsIHN0YXRlKTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGlzR2V0U3RhdGUgPSBhcmdzLmxlbmd0aCA9PT0gMSAmJiBhcmdzWzBdID09PSAnZ2V0U3RhdGUnO1xyXG4gIGlmIChpc0dldFN0YXRlKSB7XHJcbiAgICByZXR1cm4gbWV0aG9kcy5nZXRTdGF0ZS5jYWxsKHRoaXMpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgaXNCaW5kRXZlbnRMaXN0ZW5lciA9IGFyZ3MubGVuZ3RoID49IDIgJiYgYXJnc1swXSA9PT0gJ29uQ2hhbmdlJztcclxuICBpZiAoaXNCaW5kRXZlbnRMaXN0ZW5lciAmJiB0eXBlb2YgYXJnc1sxXSA9PT0gJ2Z1bmN0aW9uJykge1xyXG4gICAgY29uc3QgY2FsbGJhY2s6IChlOiBTdGF0ZSkgPT4gdm9pZCA9IGFyZ3NbMV07XHJcbiAgICByZXR1cm4gbWV0aG9kcy5vbkNoYW5nZS5jYWxsKHRoaXMsIGNhbGxiYWNrKTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGlzVXBkYXRlID1cclxuICAgIGFyZ3MubGVuZ3RoID49IDIgJiYgYXJnc1swXSA9PT0gJ3VwZGF0ZScgJiYgdHlwZW9mIGFyZ3NbMV0gPT09ICdvYmplY3QnO1xyXG5cclxuICBpZiAoaXNVcGRhdGUpIHtcclxuICAgIGNvbnN0IHN0YXRlOiBEYXRhID0gYXJnc1sxXTtcclxuICAgIHJldHVybiBtZXRob2RzLnVwZGF0ZS5jYWxsKHRoaXMsIHN0YXRlKTtcclxuICB9XHJcblxyXG4gIHJldHVybiAkLmVycm9yKCdUaGlzIG1ldGhvZCBkb2VzIG5vdCBleGlzdCcpO1xyXG59O1xyXG5cclxuZGVjbGFyZSBnbG9iYWwge1xyXG4gIGludGVyZmFjZSBKUXVlcnkge1xyXG4gICAganFTbGlkZXIoKTogdm9pZDtcclxuXHJcbiAgICBqcVNsaWRlcihtZXRob2Q6ICdnZXRTdGF0ZScpOiB2b2lkO1xyXG5cclxuICAgIGpxU2xpZGVyKG1ldGhvZDogJ3VwZGF0ZScsIGRhdGE6IERhdGEpOiB2b2lkO1xyXG5cclxuICAgIGpxU2xpZGVyKG1ldGhvZDogJ29uQ2hhbmdlJywgZnVuYzogKGV2ZW50OiBTdGF0ZSkgPT4gdm9pZCk6IHZvaWQ7XHJcbiAgfVxyXG59XHJcbiIsImltcG9ydCBNeUV2ZW50IGZyb20gJy4vTXlFdmVudCc7XHJcblxyXG5jbGFzcyBFdmVudENyZWF0b3I8VCwgUiBleHRlbmRzIChldmVudEFyZ3M6IFQpID0+IHZvaWQ+IHtcclxuICBldmVudHM6IHtcclxuICAgIFtrZXk6IHN0cmluZ106IE15RXZlbnQ8Uj47XHJcbiAgfTtcclxuXHJcbiAgY29uc3RydWN0b3IoKSB7XHJcbiAgICB0aGlzLmV2ZW50cyA9IHt9O1xyXG4gIH1cclxuXHJcbiAgcmVnaXN0ZXJFdmVudChldmVudE5hbWU6IHN0cmluZykge1xyXG4gICAgY29uc3QgZXZlbnQgPSBuZXcgTXlFdmVudDxSPihldmVudE5hbWUpO1xyXG4gICAgdGhpcy5ldmVudHNbZXZlbnROYW1lXSA9IGV2ZW50O1xyXG4gIH1cclxuXHJcbiAgZGlzcGF0Y2hFdmVudChldmVudE5hbWU6IHN0cmluZywgZXZlbnRBcmdzOiBUKSB7XHJcbiAgICBjb25zdCBldmVudCA9IHRoaXMuZXZlbnRzW2V2ZW50TmFtZV07XHJcbiAgICBpZiAoZXZlbnQpIHtcclxuICAgICAgZXZlbnQuY2FsbGJhY2tzLmZvckVhY2goKGNhbGxiYWNrKSA9PiB7XHJcbiAgICAgICAgY2FsbGJhY2soZXZlbnRBcmdzKTtcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBhZGRFdmVudExpc3RlbmVyKGV2ZW50TmFtZTogc3RyaW5nLCBjYWxsYmFjazogUikge1xyXG4gICAgY29uc3QgZXZlbnQgPSB0aGlzLmV2ZW50c1tldmVudE5hbWVdO1xyXG4gICAgaWYgKGV2ZW50KSB7XHJcbiAgICAgIGV2ZW50LnJlZ2lzdGVyQ2FsbGJhY2soY2FsbGJhY2spO1xyXG4gICAgfVxyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgRXZlbnRDcmVhdG9yOyIsImNsYXNzIE15RXZlbnQ8VD4ge1xyXG4gIG5hbWU6IHN0cmluZztcclxuXHJcbiAgY2FsbGJhY2tzOiBBcnJheTxUPjtcclxuXHJcbiAgY29uc3RydWN0b3IobmFtZTogc3RyaW5nKSB7XHJcbiAgICB0aGlzLm5hbWUgPSBuYW1lO1xyXG4gICAgdGhpcy5jYWxsYmFja3MgPSBbXTtcclxuICB9XHJcblxyXG4gIHJlZ2lzdGVyQ2FsbGJhY2soY2FsbGJhY2s6IFQpIHtcclxuICAgIHRoaXMuY2FsbGJhY2tzLnB1c2goY2FsbGJhY2spO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgTXlFdmVudDsiLCJpbXBvcnQgZGVmYXVsdFN0YXRlIGZyb20gJ2RlZmF1bHRTdGF0ZS9kZWZhdWx0U3RhdGUnO1xyXG5pbXBvcnQge1xyXG4gIE1vZGVsRXZlbnQsXHJcbiAgTW9kZWxFdmVudENhbGxCYWNrLFxyXG4gIFN0YXRlLFxyXG4gIERhdGEsXHJcbiAgVmFsdWVzLFxyXG4gIFNldHRpbmdzLFxyXG59IGZyb20gJ3R5cGVzL3R5cGVzJztcclxuaW1wb3J0IHtjb252ZXJ0UGVyY2VudEluVmFsdWUsIGNvbnZlcnRWYWx1ZUluUGVyY2VudH0gZnJvbSAndXRpbHMvY2FsY1V0aWxzJztcclxuXHJcbmltcG9ydCBFdmVudENyZWF0b3IgZnJvbSAnLi4vRXZlbnRDcmVhdG9yL0V2ZW50Q3JlYXRvcic7XHJcblxyXG5jbGFzcyBNb2RlbCBleHRlbmRzIEV2ZW50Q3JlYXRvcjxNb2RlbEV2ZW50LCBNb2RlbEV2ZW50Q2FsbEJhY2s+IHtcclxuICBwcml2YXRlIHN0YXRlOiBTdGF0ZTtcclxuXHJcbiAgY29uc3RydWN0b3Ioc3RhdGU6IERhdGEpIHtcclxuICAgIHN1cGVyKCk7XHJcbiAgICB0aGlzLnN0YXRlID0ge1xyXG4gICAgICAuLi5kZWZhdWx0U3RhdGUsXHJcbiAgICB9O1xyXG4gICAgdGhpcy5pbml0KHN0YXRlKTtcclxuICB9XHJcblxyXG4gIHNldFN0YXRlKHN0YXRlOiBEYXRhKSB7XHJcbiAgICBjb25zdCBbdmFsdWVzLCBzZXR0aW5nc10gPSB0aGlzLnNwbGl0UGFyYW1zKHN0YXRlKTtcclxuXHJcbiAgICBpZiAoc2V0dGluZ3MgIT09IHVuZGVmaW5lZCAmJiBPYmplY3Qua2V5cyhzZXR0aW5ncykubGVuZ3RoID4gMCkge1xyXG4gICAgICB0aGlzLnN0YXRlID0ge1xyXG4gICAgICAgIC4uLnRoaXMuc3RhdGUsXHJcbiAgICAgICAgLi4udGhpcy5taW5NYXhWYWxpZGF0b3Ioc2V0dGluZ3MpLFxyXG4gICAgICB9O1xyXG4gICAgICB0aGlzLmRpc3BhdGNoRXZlbnQoJ3VwZGF0ZVNldHRpbmdzJywgdGhpcy5zdGF0ZSk7XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5zdGF0ZSA9IHtcclxuICAgICAgLi4udGhpcy5zdGF0ZSxcclxuICAgICAgLi4udGhpcy5yYW5nZUZyb21Ub1ZhbGlkYXRvcih0aGlzLnN0ZXBWYWxpZGF0b3IodmFsdWVzKSksXHJcbiAgICB9O1xyXG4gICAgdGhpcy5kaXNwYXRjaEV2ZW50KCd1cGRhdGVWYWx1ZXMnLCB0aGlzLnN0YXRlKTtcclxuICB9XHJcblxyXG4gIHB1YmxpYyBnZXRTdGF0ZSgpOiBTdGF0ZSB7XHJcbiAgICByZXR1cm4gdGhpcy5zdGF0ZTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgaW5pdChzdGF0ZTogRGF0YSkge1xyXG4gICAgdGhpcy5yZWdpc3RlckV2ZW50KCd1cGRhdGVWYWx1ZXMnKTtcclxuICAgIHRoaXMucmVnaXN0ZXJFdmVudCgndXBkYXRlU2V0dGluZ3MnKTtcclxuICAgIHRoaXMuc2V0U3RhdGUoc3RhdGUpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBzcGxpdFBhcmFtcyhkYXRhOiBEYXRhKTogQXJyYXk8RGF0YT4ge1xyXG4gICAgY29uc3QgdmFsdWVzOiBWYWx1ZXMgPSB7fTtcclxuICAgIGNvbnN0IHNldHRpbmdzOiBTZXR0aW5ncyA9IHt9O1xyXG5cclxuICAgIGlmICgnZnJvbScgaW4gZGF0YSkge1xyXG4gICAgICB2YWx1ZXMuZnJvbSA9IGRhdGEuZnJvbTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHZhbHVlcy5mcm9tID0gdGhpcy5zdGF0ZS5mcm9tO1xyXG4gICAgfVxyXG5cclxuICAgIGlmICgndG8nIGluIGRhdGEpIHtcclxuICAgICAgdmFsdWVzLnRvID0gZGF0YS50bztcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHZhbHVlcy50byA9IHRoaXMuc3RhdGUudG87XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGRhdGEuc3RlcCAhPT0gdW5kZWZpbmVkICYmIGRhdGEuc3RlcCA+IDApIHNldHRpbmdzLnN0ZXAgPSBkYXRhLnN0ZXA7XHJcbiAgICBpZiAoZGF0YS5taW4gIT09IHVuZGVmaW5lZCkgc2V0dGluZ3MubWluID0gZGF0YS5taW47XHJcbiAgICBpZiAoZGF0YS5tYXggIT09IHVuZGVmaW5lZCkgc2V0dGluZ3MubWF4ID0gZGF0YS5tYXg7XHJcbiAgICBpZiAoZGF0YS5zY2FsZSAhPT0gdW5kZWZpbmVkKSBzZXR0aW5ncy5zY2FsZSA9IGRhdGEuc2NhbGU7XHJcbiAgICBpZiAoZGF0YS5yYW5nZSAhPT0gdW5kZWZpbmVkKSBzZXR0aW5ncy5yYW5nZSA9IGRhdGEucmFuZ2U7XHJcbiAgICBpZiAoZGF0YS50aXAgIT09IHVuZGVmaW5lZCkgc2V0dGluZ3MudGlwID0gZGF0YS50aXA7XHJcbiAgICBpZiAoZGF0YS5wcm9ncmVzcyAhPT0gdW5kZWZpbmVkKSBzZXR0aW5ncy5wcm9ncmVzcyA9IGRhdGEucHJvZ3Jlc3M7XHJcbiAgICBpZiAoZGF0YS52ZXJ0aWNhbCAhPT0gdW5kZWZpbmVkKSBzZXR0aW5ncy52ZXJ0aWNhbCA9IGRhdGEudmVydGljYWw7XHJcblxyXG4gICAgcmV0dXJuIFt2YWx1ZXMsIHNldHRpbmdzXTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgbWluTWF4VmFsaWRhdG9yKGRhdGE/OiBEYXRhKTogRGF0YSB7XHJcbiAgICBpZiAoIWRhdGEpIHtcclxuICAgICAgcmV0dXJuIHsuLi50aGlzLnN0YXRlfTtcclxuICAgIH1cclxuICAgIGxldCB7bWluID0gdGhpcy5zdGF0ZS5taW59ID0gZGF0YTtcclxuICAgIGNvbnN0IHttYXggPSB0aGlzLnN0YXRlLm1heH0gPSBkYXRhO1xyXG5cclxuICAgIGlmIChtaW4gPiBtYXgpIG1pbiA9IG1heDtcclxuXHJcbiAgICByZXR1cm4gey4uLmRhdGEsIG1pbiwgbWF4fTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgc3RlcFZhbGlkYXRvcihkYXRhPzogRGF0YSk6IERhdGEge1xyXG4gICAgaWYgKCFkYXRhKSB7XHJcbiAgICAgIHJldHVybiB7Li4udGhpcy5zdGF0ZX07XHJcbiAgICB9XHJcbiAgICBjb25zdCBjb3B5T2ZEYXRhID0gey4uLmRhdGF9O1xyXG5cclxuICAgIGlmIChjb3B5T2ZEYXRhLmZyb20gIT09IHVuZGVmaW5lZCkge1xyXG4gICAgICBjb3B5T2ZEYXRhLmZyb20gPSB0aGlzLmNoZWNrU3RlcChjb3B5T2ZEYXRhLmZyb20pO1xyXG4gICAgICBpZiAoY29weU9mRGF0YS5mcm9tIDw9IHRoaXMuc3RhdGUubWluKSB7XHJcbiAgICAgICAgY29weU9mRGF0YS5mcm9tID0gdGhpcy5zdGF0ZS5taW47XHJcbiAgICAgIH0gZWxzZSBpZiAoY29weU9mRGF0YS5mcm9tID49IHRoaXMuc3RhdGUubWF4KSB7XHJcbiAgICAgICAgY29weU9mRGF0YS5mcm9tID0gdGhpcy5zdGF0ZS5tYXg7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBpZiAoY29weU9mRGF0YS50byAhPT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIGNvcHlPZkRhdGEudG8gPSB0aGlzLmNoZWNrU3RlcChjb3B5T2ZEYXRhLnRvKTtcclxuICAgICAgaWYgKGNvcHlPZkRhdGEudG8gPD0gdGhpcy5zdGF0ZS5taW4pIHtcclxuICAgICAgICBjb3B5T2ZEYXRhLnRvID0gdGhpcy5zdGF0ZS5taW47XHJcbiAgICAgIH0gZWxzZSBpZiAoY29weU9mRGF0YS50byA+PSB0aGlzLnN0YXRlLm1heCkge1xyXG4gICAgICAgIGNvcHlPZkRhdGEudG8gPSB0aGlzLnN0YXRlLm1heDtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBjb3B5T2ZEYXRhO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBjaGVja1N0ZXAodmFsdWU6IG51bWJlcik6IG51bWJlciB7XHJcbiAgICBjb25zdCB7bWluLCBtYXgsIHN0ZXB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICBpZiAobWF4IC0gbWluIDw9IDApIHtcclxuICAgICAgcmV0dXJuIDA7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgaW50ZXJ2YWwgPSBtYXggLSBtaW47XHJcbiAgICBjb25zdCBzdGVwSW5QZXJjZW50ID0gMTAwIC8gKGludGVydmFsIC8gc3RlcCk7XHJcbiAgICBjb25zdCB2YWx1ZUluUGVyY2VudCA9IGNvbnZlcnRWYWx1ZUluUGVyY2VudChtaW4sIG1heCwgdmFsdWUpO1xyXG5cclxuICAgIHJldHVybiArY29udmVydFBlcmNlbnRJblZhbHVlKFxyXG4gICAgICBtaW4sXHJcbiAgICAgIG1heCxcclxuICAgICAgTWF0aC5yb3VuZCh2YWx1ZUluUGVyY2VudCAvIHN0ZXBJblBlcmNlbnQpICogc3RlcEluUGVyY2VudCxcclxuICAgICkudG9GaXhlZCgyKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgcmFuZ2VGcm9tVG9WYWxpZGF0b3IoZGF0YTogRGF0YSk6IERhdGEge1xyXG4gICAgaWYgKCF0aGlzLnN0YXRlLnJhbmdlKSB7XHJcbiAgICAgIHJldHVybiBkYXRhO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGNvcHlPZlNEYXRhID0gey4uLmRhdGF9O1xyXG5cclxuICAgIGlmIChjb3B5T2ZTRGF0YS5mcm9tICE9PSB1bmRlZmluZWQgJiYgY29weU9mU0RhdGEudG8gIT09IHVuZGVmaW5lZCkge1xyXG4gICAgICBjb25zdCBpc0Zyb21Ob3RWYWxpZGx5ID0gdGhpcy5zdGF0ZS50byAtIGNvcHlPZlNEYXRhLmZyb20gPD0gMDtcclxuICAgICAgY29uc3QgaXNUb05vdFZhbGlkbHkgPSBjb3B5T2ZTRGF0YS50byAtIHRoaXMuc3RhdGUuZnJvbSA8PSAwO1xyXG5cclxuICAgICAgaWYgKGlzRnJvbU5vdFZhbGlkbHkpIGNvcHlPZlNEYXRhLmZyb20gPSB0aGlzLnN0YXRlLnRvO1xyXG4gICAgICBpZiAoaXNUb05vdFZhbGlkbHkpIGNvcHlPZlNEYXRhLnRvID0gdGhpcy5zdGF0ZS5mcm9tO1xyXG4gICAgICBpZiAoY29weU9mU0RhdGEudG8gPiB0aGlzLnN0YXRlLm1heCkgY29weU9mU0RhdGEudG8gPSB0aGlzLnN0YXRlLm1heDtcclxuICAgICAgaWYgKGNvcHlPZlNEYXRhLmZyb20gPCB0aGlzLnN0YXRlLm1pbikgY29weU9mU0RhdGEuZnJvbSA9IHRoaXMuc3RhdGUubWluO1xyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBjb3B5T2ZTRGF0YTtcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IE1vZGVsO1xyXG4iLCJpbXBvcnQge0RhdGEsIFN0YXRlLCBWaWV3RXZlbnR9IGZyb20gJ3R5cGVzL3R5cGVzJztcclxuXHJcbmltcG9ydCBNb2RlbCBmcm9tICcuLi9Nb2RlbC9Nb2RlbCc7XHJcbmltcG9ydCBWaWV3IGZyb20gJy4uL1ZpZXcvVmlldyc7XHJcbmltcG9ydCBFdmVudENyZWF0b3IgZnJvbSAnLi4vRXZlbnRDcmVhdG9yL0V2ZW50Q3JlYXRvcic7XHJcblxyXG5jbGFzcyBQcmVzZW50ZXIgZXh0ZW5kcyBFdmVudENyZWF0b3I8U3RhdGUsIChzdGF0ZTogU3RhdGUpID0+IHZvaWQ+IHtcclxuICBwdWJsaWMgbW9kZWw6IE1vZGVsO1xyXG5cclxuICBwcml2YXRlIHZpZXc6IFZpZXc7XHJcblxyXG4gIGNvbnN0cnVjdG9yKG5vZGVFbGVtOiBIVE1MRWxlbWVudCwgc3RhdGU6IERhdGEpIHtcclxuICAgIHN1cGVyKCk7XHJcbiAgICB0aGlzLnZpZXcgPSBuZXcgVmlldyhub2RlRWxlbSk7XHJcbiAgICB0aGlzLm1vZGVsID0gbmV3IE1vZGVsKHN0YXRlKTtcclxuICAgIHRoaXMucmVnaXN0ZXJFdmVudCgnb25DaGFuZ2UnKTtcclxuICAgIHRoaXMuaW5pdCgpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBpbml0KCkge1xyXG4gICAgdGhpcy52aWV3LnNldFN0YXRlKHRoaXMubW9kZWwuZ2V0U3RhdGUoKSk7XHJcbiAgICB0aGlzLmJpbmRFdmVudExpc3RlbmVycygpO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBiaW5kRXZlbnRMaXN0ZW5lcnMoKSB7XHJcbiAgICB0aGlzLmhhbmRsZVZpZXdFdmVudCA9IHRoaXMuaGFuZGxlVmlld0V2ZW50LmJpbmQodGhpcyk7XHJcbiAgICB0aGlzLmhhbmRsZU1vZGVsVXBkYXRlVmFsdWVzID0gdGhpcy5oYW5kbGVNb2RlbFVwZGF0ZVZhbHVlcy5iaW5kKHRoaXMpO1xyXG4gICAgdGhpcy5oYW5kbGVNb2RlbFVwZGF0ZVNldHRpbmdzID0gdGhpcy5oYW5kbGVNb2RlbFVwZGF0ZVNldHRpbmdzLmJpbmQodGhpcyk7XHJcblxyXG4gICAgdGhpcy52aWV3LmFkZEV2ZW50TGlzdGVuZXIoJ3VwZGF0ZVZpZXcnLCB0aGlzLmhhbmRsZVZpZXdFdmVudCk7XHJcbiAgICB0aGlzLm1vZGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3VwZGF0ZVZhbHVlcycsIHRoaXMuaGFuZGxlTW9kZWxVcGRhdGVWYWx1ZXMpO1xyXG4gICAgdGhpcy5tb2RlbC5hZGRFdmVudExpc3RlbmVyKCd1cGRhdGVTZXR0aW5ncycsIHRoaXMuaGFuZGxlTW9kZWxVcGRhdGVTZXR0aW5ncyk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGhhbmRsZVZpZXdFdmVudChlOiBWaWV3RXZlbnQpIHtcclxuICAgIHRoaXMubW9kZWwuc2V0U3RhdGUoZSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGhhbmRsZU1vZGVsVXBkYXRlVmFsdWVzKGU6IFN0YXRlKSB7XHJcbiAgICB0aGlzLmRpc3BhdGNoRXZlbnQoJ29uQ2hhbmdlJywgZSk7XHJcbiAgICB0aGlzLnZpZXcuc2V0U3RhdGUoZSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGhhbmRsZU1vZGVsVXBkYXRlU2V0dGluZ3MoZTogU3RhdGUpIHtcclxuICAgIHRoaXMuZGlzcGF0Y2hFdmVudCgnb25DaGFuZ2UnLCBlKTtcclxuICAgIHRoaXMudmlldy5yZWJ1aWxkU2xpZGVyKGUpO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgUHJlc2VudGVyO1xyXG4iLCJpbXBvcnQge1xyXG4gIFN1YlZpZXdFdmVudCxcclxuICBEYXRhLFxyXG4gIFZpZXdFdmVudCxcclxuICBWaWV3RXZlbnRDYWxsQmFjayxcclxuICBTdGF0ZSxcclxufSBmcm9tICd0eXBlcy90eXBlcyc7XHJcbmltcG9ydCB7IGNvbnZlcnRQaXhlbEluVmFsdWUgfSBmcm9tICd1dGlscy9jYWxjVXRpbHMnO1xyXG5cclxuaW1wb3J0IGRlZmF1bHRTdGF0ZSBmcm9tICdkZWZhdWx0U3RhdGUvZGVmYXVsdFN0YXRlJztcclxuaW1wb3J0IEhhbmRsZSBmcm9tICcuL3N1YlZpZXcvSGFuZGxlL0hhbmRsZSc7XHJcbmltcG9ydCBTZWNvbmRIYW5kbGUgZnJvbSAnLi9zdWJWaWV3L0hhbmRsZS9TZWNvbmRIYW5kbGUnO1xyXG5pbXBvcnQgU2NhbGUgZnJvbSAnLi9zdWJWaWV3L1NjYWxlL1NjYWxlJztcclxuaW1wb3J0IFRpcCBmcm9tICcuL3N1YlZpZXcvVGlwL1RpcCc7XHJcbmltcG9ydCBTZWNvbmRUaXAgZnJvbSAnLi9zdWJWaWV3L1RpcC9TZWNvbmRUaXAnO1xyXG5pbXBvcnQgVHJhY2sgZnJvbSAnLi9zdWJWaWV3L1RyYWNrL1RyYWNrJztcclxuaW1wb3J0IFN1YlZpZXcgZnJvbSAnLi9zdWJWaWV3L2Jhc2VDbGFzc2VzL2Fic3RyYWN0U3ViVmlldy9hYnN0cmFjdFN1YlZpZXcnO1xyXG5cclxuaW1wb3J0IEV2ZW50Q3JlYXRvciBmcm9tICcuLi9FdmVudENyZWF0b3IvRXZlbnRDcmVhdG9yJztcclxuXHJcbnR5cGUgU3ViVmlld0NvbXBvbmVudHMgPVxyXG4gIHwgSGFuZGxlXHJcbiAgfCBTZWNvbmRIYW5kbGVcclxuICB8IFRpcFxyXG4gIHwgU2Vjb25kVGlwXHJcbiAgfCBTY2FsZVxyXG4gIHwgVHJhY2tcclxuICB8IFN1YlZpZXc7XHJcblxyXG5jbGFzcyBWaWV3IGV4dGVuZHMgRXZlbnRDcmVhdG9yPFZpZXdFdmVudCwgVmlld0V2ZW50Q2FsbEJhY2s+IHtcclxuICBub2RlRWxlbTogSFRNTEVsZW1lbnQ7XHJcblxyXG4gIHNsaWRlciE6IEhUTUxFbGVtZW50O1xyXG5cclxuICBjb21wb25lbnRzOiBBcnJheTxTdWJWaWV3Q29tcG9uZW50cz47XHJcblxyXG4gIHByaXZhdGUgc3RhdGU6IFN0YXRlO1xyXG5cclxuICBjb25zdHJ1Y3Rvcihub2RlRWxlbTogSFRNTEVsZW1lbnQpIHtcclxuICAgIHN1cGVyKCk7XHJcbiAgICB0aGlzLnN0YXRlID0geyAuLi5kZWZhdWx0U3RhdGUgfTtcclxuICAgIHRoaXMubm9kZUVsZW0gPSBub2RlRWxlbTtcclxuICAgIHRoaXMuY29tcG9uZW50cyA9IFtdO1xyXG4gICAgdGhpcy5pbml0KCk7XHJcbiAgfVxyXG5cclxuICBzZXRTdGF0ZShzdGF0ZTogU3RhdGUpIHtcclxuICAgIHRoaXMuc3RhdGUgPSB7IC4uLnRoaXMuc3RhdGUsIC4uLnN0YXRlIH07XHJcbiAgICB0aGlzLnVwZGF0ZSh0aGlzLnN0YXRlKTtcclxuICAgIHRoaXMuY2hlY2tUaXBzKCk7XHJcbiAgICB0aGlzLmNoZWNrU2NhbGUoKTtcclxuICB9XHJcblxyXG4gIHJlYnVpbGRTbGlkZXIoc3RhdGU6IFN0YXRlKSB7XHJcbiAgICB0aGlzLmNvbXBvbmVudHMgPSBbXTtcclxuICAgIHRoaXMuc2xpZGVyLmlubmVySFRNTCA9ICcnO1xyXG4gICAgdGhpcy5jcmVhdGVDb21wb25lbnRzKHN0YXRlKTtcclxuICAgIHRoaXMuYmluZEV2ZW50TGlzdGVuZXIoKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgaW5pdCgpIHtcclxuICAgIHRoaXMuY3JlYXRlU2xpZGVyKCk7XHJcbiAgICB0aGlzLnJlZ2lzdGVyRXZlbnQoJ3VwZGF0ZVZpZXcnKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgY3JlYXRlU2xpZGVyKCkge1xyXG4gICAgdGhpcy5zbGlkZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgIHRoaXMuc2xpZGVyLmNsYXNzTGlzdC5hZGQoJ2pxLXNsaWRlcicpO1xyXG4gICAgdGhpcy5ub2RlRWxlbS5hcHBlbmRDaGlsZCh0aGlzLnNsaWRlcik7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGNyZWF0ZUNvbXBvbmVudHMoc3RhdGU6IERhdGEpIHtcclxuICAgIGNvbnN0IHsgcmFuZ2UsIHRpcCwgc2NhbGUsIHZlcnRpY2FsIH0gPSBzdGF0ZTtcclxuXHJcbiAgICB0aGlzLmNvbXBvbmVudHMucHVzaChuZXcgSGFuZGxlKHRoaXMuc2xpZGVyKSk7XHJcbiAgICB0aGlzLmNvbXBvbmVudHMucHVzaChuZXcgVHJhY2sodGhpcy5zbGlkZXIpKTtcclxuXHJcbiAgICBpZiAodGlwKSB7XHJcbiAgICAgIHRoaXMuY29tcG9uZW50cy5wdXNoKG5ldyBUaXAodGhpcy5zbGlkZXIpKTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAocmFuZ2UpIHtcclxuICAgICAgdGhpcy5jb21wb25lbnRzLnB1c2gobmV3IFNlY29uZEhhbmRsZSh0aGlzLnNsaWRlcikpO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChyYW5nZSAmJiB0aXApIHtcclxuICAgICAgdGhpcy5jb21wb25lbnRzLnB1c2gobmV3IFNlY29uZFRpcCh0aGlzLnNsaWRlcikpO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChzY2FsZSkge1xyXG4gICAgICB0aGlzLmNvbXBvbmVudHMucHVzaChuZXcgU2NhbGUodGhpcy5zbGlkZXIpKTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAodmVydGljYWwpIHtcclxuICAgICAgdGhpcy5zbGlkZXIuY2xhc3NMaXN0LmFkZCgnanEtc2xpZGVyX3ZlcnRpY2FsJyk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnNsaWRlci5jbGFzc0xpc3QucmVtb3ZlKCdqcS1zbGlkZXJfdmVydGljYWwnKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHByaXZhdGUgYmluZEV2ZW50TGlzdGVuZXIoKSB7XHJcbiAgICB0aGlzLmhhbmRsZVN1YlZpZXdFdmVudCA9IHRoaXMuaGFuZGxlU3ViVmlld0V2ZW50LmJpbmQodGhpcyk7XHJcblxyXG4gICAgdGhpcy5jb21wb25lbnRzLmZvckVhY2goKGNvbXBvbmVudCkgPT4ge1xyXG4gICAgICBpZiAoY29tcG9uZW50LmV2ZW50cy51cGRhdGVTdWJWaWV3KSB7XHJcbiAgICAgICAgY29tcG9uZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3VwZGF0ZVN1YlZpZXcnLCB0aGlzLmhhbmRsZVN1YlZpZXdFdmVudCk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBoYW5kbGVTdWJWaWV3RXZlbnQoZTogU3ViVmlld0V2ZW50KSB7XHJcbiAgICBjb25zdCBzaXplID0gdGhpcy5zdGF0ZS52ZXJ0aWNhbFxyXG4gICAgICA/IHRoaXMuc2xpZGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodFxyXG4gICAgICA6IHRoaXMuc2xpZGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoO1xyXG5cclxuICAgIGNvbnN0IHsgbWluLCBtYXggfSA9IHRoaXMuc3RhdGU7XHJcblxyXG4gICAgaWYgKGUudGFyZ2V0ID09PSAnZnJvbScpIHtcclxuICAgICAgdGhpcy5kaXNwYXRjaEV2ZW50KCd1cGRhdGVWaWV3Jywge1xyXG4gICAgICAgIGZyb206IGNvbnZlcnRQaXhlbEluVmFsdWUobWluLCBtYXgsIHNpemUsIGUucG9zaXRpb24pLFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoZS50YXJnZXQgPT09ICd0bycpIHtcclxuICAgICAgdGhpcy5kaXNwYXRjaEV2ZW50KCd1cGRhdGVWaWV3Jywge1xyXG4gICAgICAgIHRvOiBjb252ZXJ0UGl4ZWxJblZhbHVlKG1pbiwgbWF4LCBzaXplLCBlLnBvc2l0aW9uKSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGUudGFyZ2V0ID09PSAndHJhY2snIHx8IGUudGFyZ2V0ID09PSAnc2NhbGUnKSB7XHJcbiAgICAgIGNvbnN0IGhhbmRsZXMgPSB0aGlzLmdldEFyck9mQ29uY3JldGVTdWJWaWV3KEhhbmRsZSk7XHJcbiAgICAgIGlmIChoYW5kbGVzLmxlbmd0aCA9PT0gMCB8fCAhaGFuZGxlc1swXSkgcmV0dXJuO1xyXG5cclxuICAgICAgY29uc3QgZnJvbSA9IGhhbmRsZXNbMF0uZ2V0UG9zaXRpb24oKTtcclxuXHJcbiAgICAgIGlmICghdGhpcy5zdGF0ZS5yYW5nZSkge1xyXG4gICAgICAgIHRoaXMuZGlzcGF0Y2hFdmVudCgndXBkYXRlVmlldycsIHtcclxuICAgICAgICAgIGZyb206IGNvbnZlcnRQaXhlbEluVmFsdWUobWluLCBtYXgsIHNpemUsIGUucG9zaXRpb24pLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKGhhbmRsZXMubGVuZ3RoIDwgMiB8fCAhaGFuZGxlc1sxXSkgcmV0dXJuO1xyXG5cclxuICAgICAgY29uc3QgdG8gPSBoYW5kbGVzWzFdLmdldFBvc2l0aW9uKCk7XHJcblxyXG4gICAgICBpZiAoTWF0aC5hYnMoZnJvbSAtIGUucG9zaXRpb24pIDw9IHRvIC0gZS5wb3NpdGlvbikge1xyXG4gICAgICAgIHRoaXMuZGlzcGF0Y2hFdmVudCgndXBkYXRlVmlldycsIHtcclxuICAgICAgICAgIGZyb206IGNvbnZlcnRQaXhlbEluVmFsdWUobWluLCBtYXgsIHNpemUsIGUucG9zaXRpb24pLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgdGhpcy5kaXNwYXRjaEV2ZW50KCd1cGRhdGVWaWV3Jywge1xyXG4gICAgICAgIHRvOiBjb252ZXJ0UGl4ZWxJblZhbHVlKG1pbiwgbWF4LCBzaXplLCBlLnBvc2l0aW9uKSxcclxuICAgICAgfSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuXHJcbiAgcHJpdmF0ZSBjaGVja1RpcHMoKSB7XHJcbiAgICBjb25zdCB7IHRpcCwgcmFuZ2UsIHZlcnRpY2FsIH0gPSB0aGlzLnN0YXRlO1xyXG4gICAgaWYgKCEodGlwICYmIHJhbmdlKSkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgdGlwcyA9IHRoaXMuZ2V0QXJyT2ZDb25jcmV0ZVN1YlZpZXc8VGlwPihUaXApO1xyXG4gICAgaWYgKHRpcHMubGVuZ3RoIDwgMiB8fCAhdGlwc1swXSB8fCAhdGlwc1sxXSkgcmV0dXJuO1xyXG5cclxuICAgIGNvbnN0IHNpemVPZkZpcnN0VGlwID0gdmVydGljYWxcclxuICAgICAgPyB0aXBzWzBdLnN1YlZpZXcuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0XHJcbiAgICAgIDogdGlwc1swXS5zdWJWaWV3LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLndpZHRoO1xyXG5cclxuICAgIGNvbnN0IHNpemVPZlNlY29uZFRpcCA9IHZlcnRpY2FsXHJcbiAgICAgID8gdGlwc1sxXS5zdWJWaWV3LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodFxyXG4gICAgICA6IHRpcHNbMV0uc3ViVmlldy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS53aWR0aDtcclxuXHJcbiAgICBjb25zdCBmaXJzdFBvc2l0aW9uID0gdGlwc1swXS5nZXRQb3NpdGlvbigpICsgc2l6ZU9mRmlyc3RUaXA7XHJcbiAgICBjb25zdCBzZWNvbmRQb3NpdGlvbiA9IHRpcHNbMV0uZ2V0UG9zaXRpb24oKTtcclxuICAgIGNvbnN0IGlzVG91Y2hlZCA9IHNlY29uZFBvc2l0aW9uIC0gZmlyc3RQb3NpdGlvbiA8IHNpemVPZlNlY29uZFRpcDtcclxuXHJcbiAgICB0aXBzLmZvckVhY2goKHQpID0+IHtcclxuICAgICAgdC5jaGFuZ2VJc0RvdWJsZShpc1RvdWNoZWQpO1xyXG4gICAgICB0LnNldFN0YXRlKHRoaXMuc3RhdGUpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuXHJcbiAgcHJpdmF0ZSBjaGVja1NjYWxlKCkge1xyXG4gICAgY29uc3QgeyBzY2FsZTogcywgdGlwLCByYW5nZSB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICBpZiAoIShzICYmIHRpcCkpIHJldHVybjtcclxuXHJcbiAgICBjb25zdCBzY2FsZXMgPSB0aGlzLmdldEFyck9mQ29uY3JldGVTdWJWaWV3PFNjYWxlPihTY2FsZSk7XHJcbiAgICBpZiAoc2NhbGVzLmxlbmd0aCA9PT0gMCB8fCAhc2NhbGVzWzBdKSByZXR1cm47XHJcbiAgICBjb25zdCBzY2FsZSA9IHNjYWxlc1swXTtcclxuXHJcbiAgICBjb25zdCB0aXBzID0gdGhpcy5nZXRBcnJPZkNvbmNyZXRlU3ViVmlldzxUaXA+KFRpcCk7XHJcbiAgICBpZiAodGlwcy5sZW5ndGggPCAyIHx8ICF0aXBzWzBdIHx8ICF0aXBzWzFdKSByZXR1cm47XHJcblxyXG4gICAgY29uc3Qgc2NhbGVTdGFydCA9IHNjYWxlLmdldFBvc2l0aW9uKCk7XHJcbiAgICBjb25zdCBzY2FsZUVuZCA9IHNjYWxlU3RhcnQgKyBzY2FsZS5nZXRTaXplKCk7XHJcblxyXG4gICAgY29uc3QgaXNGcm9tTmVhcmJ5U3RhcnQgPVxyXG4gICAgICBzY2FsZVN0YXJ0IC0gdGlwc1swXS5nZXRQb3NpdGlvbigpICsgdGlwc1swXS5nZXRTaXplKCkgPiAwO1xyXG4gICAgY29uc3QgaXNGcm9tTmVhcmJ5RW5kID1cclxuICAgICAgc2NhbGVFbmQgLSB0aXBzWzBdLmdldFBvc2l0aW9uKCkgLSB0aXBzWzBdLmdldFNpemUoKSAqIDIgPCAwO1xyXG5cclxuICAgIHNjYWxlLnZpc2liaWxpdHlTd2l0Y2hlcignZmlyc3QnLCBpc0Zyb21OZWFyYnlTdGFydCk7XHJcbiAgICBzY2FsZS52aXNpYmlsaXR5U3dpdGNoZXIoJ2xhc3QnLCBpc0Zyb21OZWFyYnlFbmQpO1xyXG5cclxuICAgIGlmIChyYW5nZSkge1xyXG4gICAgICBjb25zdCBpc1RvTmVhcmJ5RW5kID1cclxuICAgICAgICBzY2FsZUVuZCAtIHRpcHNbMV0uZ2V0UG9zaXRpb24oKSAtIHRpcHNbMV0uZ2V0U2l6ZSgpICogMiA8IDA7XHJcbiAgICAgIHNjYWxlLnZpc2liaWxpdHlTd2l0Y2hlcignbGFzdCcsIGlzVG9OZWFyYnlFbmQpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcblxyXG4gIHByaXZhdGUgdXBkYXRlKHN0YXRlOiBTdGF0ZSkge1xyXG4gICAgdGhpcy5jb21wb25lbnRzLmZvckVhY2goKGNvbXBvbmVudCkgPT4gY29tcG9uZW50LnNldFN0YXRlKHN0YXRlKSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGdldEFyck9mQ29uY3JldGVTdWJWaWV3PFQgZXh0ZW5kcyBTdWJWaWV3Q29tcG9uZW50cyA9IFN1YlZpZXc+KFxyXG4gICAgaW5zdGFuY2U6IEZ1bmN0aW9uLFxyXG4gICk6IEFycmF5PFQ+IHtcclxuICAgIHJldHVybiB0aGlzLmNvbXBvbmVudHMuZmlsdGVyKFxyXG4gICAgICAoY29tcG9uZW50KSA9PiBjb21wb25lbnQgaW5zdGFuY2VvZiBpbnN0YW5jZSxcclxuICAgICkgYXMgVFtdO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgVmlldztcclxuIiwiaW1wb3J0IE1vdmFibGVTdWJWaWV3IGZyb20gJy4uL2Jhc2VDbGFzc2VzL01vdmFibGVTdWJWaWV3L01vdmFibGVTdWJWaWV3JztcclxuXHJcbmNsYXNzIEhhbmRsZSBleHRlbmRzIE1vdmFibGVTdWJWaWV3IHtcclxuICBwdWJsaWMgZ2V0UG9zaXRpb24oKTogbnVtYmVyIHtcclxuICAgIGlmICh0aGlzLnN0YXRlLnZlcnRpY2FsKSB7XHJcbiAgICAgIGNvbnN0IHN1YlZpZXdUb3AgPSB0aGlzLnN1YlZpZXcuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkudG9wO1xyXG4gICAgICBjb25zdCBzbGlkZXJUb3AgPSB0aGlzLnNsaWRlci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3A7XHJcbiAgICAgIHJldHVybiBzdWJWaWV3VG9wIC0gc2xpZGVyVG9wICsgdGhpcy5zdWJWaWV3Lm9mZnNldEhlaWdodCAvIDI7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgc3ViVmlld0xlZnQgPSB0aGlzLnN1YlZpZXcuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkubGVmdDtcclxuICAgIGNvbnN0IHNsaWRlckxlZnQgPSB0aGlzLnNsaWRlci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS5sZWZ0O1xyXG4gICAgcmV0dXJuIHN1YlZpZXdMZWZ0IC0gc2xpZGVyTGVmdCArIHRoaXMuc3ViVmlldy5vZmZzZXRXaWR0aCAvIDI7XHJcbiAgfVxyXG5cclxuICBwcm90ZWN0ZWQgY3JlYXRlU3ViVmlldygpOiB2b2lkIHtcclxuICAgIHN1cGVyLmNyZWF0ZVN1YlZpZXcoKTtcclxuICAgIHRoaXMuc3ViVmlldy5jbGFzc0xpc3QuYWRkKCdqcS1zbGlkZXJfX2hhbmRsZScpO1xyXG4gICAgdGhpcy5zdWJWaWV3LnN0eWxlLnpJbmRleCA9ICc1JztcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IEhhbmRsZTtcclxuIiwiaW1wb3J0IEhhbmRsZSBmcm9tICcuL0hhbmRsZSc7XHJcblxyXG5jbGFzcyBTZWNvbmRIYW5kbGUgZXh0ZW5kcyBIYW5kbGUge1xyXG4gIGNvbnN0cnVjdG9yKHNsaWRlcjogSFRNTEVsZW1lbnQpIHtcclxuICAgIHN1cGVyKHNsaWRlcik7XHJcbiAgICB0aGlzLnJvbGUgPSAndG8nO1xyXG4gIH1cclxuXHJcbiAgdXBkYXRlKCk6IHZvaWQge1xyXG4gICAgY29uc3Qgc2l6ZSA9IHRoaXMuc3RhdGUudmVydGljYWxcclxuICAgICAgPyB0aGlzLnNsaWRlci5jbGllbnRIZWlnaHRcclxuICAgICAgOiB0aGlzLnNsaWRlci5jbGllbnRXaWR0aDtcclxuXHJcbiAgICBpZiAodGhpcy5nZXRQb3NpdGlvbigpID4gc2l6ZSAvIDIpIHtcclxuICAgICAgdGhpcy5zdWJWaWV3LnN0eWxlLnpJbmRleCA9ICc0JztcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgIHRoaXMuc3ViVmlldy5zdHlsZS56SW5kZXggPSAnNic7XHJcbiAgICB9XHJcblxyXG4gICAgc3VwZXIudXBkYXRlKCk7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBTZWNvbmRIYW5kbGU7XHJcbiIsImltcG9ydCB7IFN0YXRlIH0gZnJvbSAndHlwZXMvdHlwZXMnO1xyXG5pbXBvcnQgeyBjb252ZXJ0UGVyY2VudEluVmFsdWUsIGNvbnZlcnRWYWx1ZUluUGVyY2VudCB9IGZyb20gJ3V0aWxzL2NhbGNVdGlscyc7XHJcblxyXG5pbXBvcnQgU3ViVmlldyBmcm9tICcuLi9iYXNlQ2xhc3Nlcy9hYnN0cmFjdFN1YlZpZXcvYWJzdHJhY3RTdWJWaWV3JztcclxuXHJcbmNsYXNzIFNjYWxlIGV4dGVuZHMgU3ViVmlldyB7XHJcbiAgY29uc3RydWN0b3Ioc2xpZGVyOiBIVE1MRWxlbWVudCkge1xyXG4gICAgc3VwZXIoc2xpZGVyKTtcclxuICAgIHRoaXMuaW5pdCgpO1xyXG4gIH1cclxuXHJcbiAgc2V0U3RhdGUoc3RhdGU6IFN0YXRlKTogdm9pZCB7XHJcbiAgICBjb25zdCBzY2FsZVN0ZXR0aW5nOiBBcnJheTxrZXlvZiBTdGF0ZT4gPSBbXHJcbiAgICAgICdtaW4nLFxyXG4gICAgICAnbWF4JyxcclxuICAgICAgJ3ZlcnRpY2FsJyxcclxuICAgICAgJ3N0ZXAnLFxyXG4gICAgXTtcclxuXHJcbiAgICBjb25zdCBpc0NoYW5nZWRTY2FsZVNldHRpbmdzID0gc2NhbGVTdGV0dGluZy5yZWR1Y2UoKGZsYWcsIGtleSkgPT4ge1xyXG4gICAgICBpZiAoc3RhdGVba2V5XSAhPT0gdGhpcy5zdGF0ZVtrZXldKSB7XHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIGZsYWc7XHJcbiAgICB9LCBmYWxzZSk7XHJcblxyXG4gICAgaWYgKGlzQ2hhbmdlZFNjYWxlU2V0dGluZ3MpIHtcclxuICAgICAgc3VwZXIuc2V0U3RhdGUoc3RhdGUpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgaW5pdCgpOiB2b2lkIHtcclxuICAgIHRoaXMuY3JlYXRlU3ViVmlldygpO1xyXG4gICAgdGhpcy5yZWdpc3RlckV2ZW50KCd1cGRhdGVTdWJWaWV3Jyk7XHJcbiAgfVxyXG5cclxuICB2aXNpYmlsaXR5U3dpdGNoZXIocG9zaXRpb25JblNjYWxlOiAnZmlyc3QnIHwgJ2xhc3QnLCB2aXNpYmxlOiBib29sZWFuKSB7XHJcbiAgICBjb25zdCBwaXBzID0gdGhpcy5zdWJWaWV3LnF1ZXJ5U2VsZWN0b3JBbGwoJy5qcS1zbGlkZXJfX3NjYWxlLWxhYmVsJyk7XHJcbiAgICBpZiAocG9zaXRpb25JblNjYWxlID09PSAnZmlyc3QnICYmIHBpcHNbMF0gaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkge1xyXG4gICAgICB2aXNpYmxlXHJcbiAgICAgICAgPyBwaXBzWzBdLmNsYXNzTGlzdC5hZGQoJ2pzLXNsaWRlcl9fc2NhbGUtbGFiZWxfaGlkZGVuJylcclxuICAgICAgICA6IHBpcHNbMF0uY2xhc3NMaXN0LnJlbW92ZSgnanMtc2xpZGVyX19zY2FsZS1sYWJlbF9oaWRkZW4nKTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBudW1iZXJPZkxhc3RQaXAgPSBwaXBzLmxlbmd0aCAtIDE7XHJcbiAgICBpZiAoXHJcbiAgICAgIHBvc2l0aW9uSW5TY2FsZSA9PT0gJ2xhc3QnICYmXHJcbiAgICAgIHBpcHNbbnVtYmVyT2ZMYXN0UGlwXSBpbnN0YW5jZW9mIEhUTUxFbGVtZW50XHJcbiAgICApIHtcclxuICAgICAgdmlzaWJsZVxyXG4gICAgICAgID8gcGlwc1tudW1iZXJPZkxhc3RQaXBdLmNsYXNzTGlzdC5hZGQoJ2pzLXNsaWRlcl9fc2NhbGUtbGFiZWxfaGlkZGVuJylcclxuICAgICAgICA6IHBpcHNbbnVtYmVyT2ZMYXN0UGlwXS5jbGFzc0xpc3QucmVtb3ZlKFxyXG4gICAgICAgICAgJ2pzLXNsaWRlcl9fc2NhbGUtbGFiZWxfaGlkZGVuJyxcclxuICAgICAgICApO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcHJvdGVjdGVkIGNyZWF0ZVN1YlZpZXcoKTogdm9pZCB7XHJcbiAgICB0aGlzLnN1YlZpZXcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgIHRoaXMuc3ViVmlldy5jbGFzc0xpc3QuYWRkKCdqcS1zbGlkZXJfX3NjYWxlJyk7XHJcbiAgICB0aGlzLnNsaWRlci5hcHBlbmRDaGlsZCh0aGlzLnN1YlZpZXcpO1xyXG4gIH1cclxuXHJcbiAgcHJvdGVjdGVkIHVwZGF0ZSgpOiB2b2lkIHtcclxuICAgIGNvbnN0IHsgbWluLCBtYXgsIHN0ZXAsIHZlcnRpY2FsfSA9IHRoaXMuc3RhdGU7XHJcblxyXG4gICAgbGV0IHBpcHMgPSBbXTtcclxuXHJcbiAgICBmb3IgKGxldCBwaXAgPSBtaW47IHBpcCA8IG1heDsgcGlwICs9IHN0ZXAgPCAxID8gMSA6IHN0ZXApIHtcclxuICAgICAgcGlwcy5wdXNoKHRoaXMuY3JlYXRlUGlwRnJhZ21lbnQobWluLCBtYXgsIHBpcCkpO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IG1heFN5bWJvbHNJblBpcCA9XHJcbiAgICAgIE1hdGguYWJzKG1pbikgPiBNYXRoLmFicyhtYXgpXHJcbiAgICAgICAgPyBtaW4udG9TdHJpbmcoKS5sZW5ndGhcclxuICAgICAgICA6IG1heC50b1N0cmluZygpLmxlbmd0aDtcclxuXHJcbiAgICBjb25zdCBzaXplT2ZQaXAgPSB2ZXJ0aWNhbFxyXG4gICAgICA/IHRoaXMuc2xpZGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodCAvIDIwXHJcbiAgICAgIDogdGhpcy5zbGlkZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggLyAobWF4U3ltYm9sc0luUGlwICogMTApO1xyXG5cclxuICAgIGlmIChwaXBzLmxlbmd0aCA+IHNpemVPZlBpcCkge1xyXG4gICAgICBwaXBzID0gcGlwcy5maWx0ZXIoXHJcbiAgICAgICAgKF9waXAsIGkpID0+IGkgJSBNYXRoLnJvdW5kKHBpcHMubGVuZ3RoIC8gc2l6ZU9mUGlwKSA9PT0gMCxcclxuICAgICAgKTtcclxuICAgIH1cclxuXHJcbiAgICBwaXBzLnB1c2godGhpcy5jcmVhdGVQaXBGcmFnbWVudChtaW4sIG1heCwgbWF4KSk7XHJcblxyXG4gICAgdGhpcy5zdWJWaWV3LmlubmVySFRNTCA9IHBpcHMuam9pbignICcpO1xyXG5cclxuICAgIHRoaXMuYmluZEV2ZW50TGlzdGVuZXIoKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgY3JlYXRlUGlwRnJhZ21lbnQobWluOiBudW1iZXIsIG1heDogbnVtYmVyLCB2YWx1ZTogbnVtYmVyKSB7XHJcbiAgICBpZiAodGhpcy5zdGF0ZS52ZXJ0aWNhbCkge1xyXG4gICAgICByZXR1cm4gYFxyXG4gICAgICA8ZGl2IGNsYXNzPVwianEtc2xpZGVyX19zY2FsZS1waXBcIiBzdHlsZT1cInRvcDoke2NvbnZlcnRQZXJjZW50SW5WYWx1ZShcclxuICAgICAgICAwLFxyXG4gICAgICAgIHRoaXMuc2xpZGVyLmNsaWVudEhlaWdodCxcclxuICAgICAgICBjb252ZXJ0VmFsdWVJblBlcmNlbnQobWluLCBtYXgsIHZhbHVlKSxcclxuICAgICAgKX1weFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJqcS1zbGlkZXJfX3NjYWxlLWxhYmVsXCI+JHt2YWx1ZS50b0ZpeGVkKDApfTwvZGl2PlxyXG4gICAgICA8L2Rpdj5gO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIGBcclxuICAgICAgPGRpdiBjbGFzcz1cImpxLXNsaWRlcl9fc2NhbGUtcGlwXCIgc3R5bGU9XCJsZWZ0OiR7Y29udmVydFZhbHVlSW5QZXJjZW50KFxyXG4gICAgICBtaW4sXHJcbiAgICAgIG1heCxcclxuICAgICAgdmFsdWUsXHJcbiAgICApfSVcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwianEtc2xpZGVyX19zY2FsZS1sYWJlbFwiPiR7dmFsdWUudG9GaXhlZCgwKX08L2Rpdj5cclxuICAgICAgPC9kaXY+YDtcclxuICB9XHJcblxyXG4gIHByb3RlY3RlZCBiaW5kRXZlbnRMaXN0ZW5lcigpIHtcclxuICAgIHRoaXMuaGFuZGxlU2NhbGVMYWJlbENMaWNrID0gdGhpcy5oYW5kbGVTY2FsZUxhYmVsQ0xpY2suYmluZCh0aGlzKTtcclxuICAgIHRoaXMuc3ViVmlldy5xdWVyeVNlbGVjdG9yQWxsKCcuanEtc2xpZGVyX19zY2FsZS1sYWJlbCcpLmZvckVhY2goKHBpcCkgPT4ge1xyXG4gICAgICBpZiAocGlwIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpIHtcclxuICAgICAgICBwaXAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLmhhbmRsZVNjYWxlTGFiZWxDTGljayk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgcHJvdGVjdGVkIGhhbmRsZVNjYWxlTGFiZWxDTGljayhlOiBNb3VzZUV2ZW50KSB7XHJcbiAgICBjb25zdCB7IG1pbiwgbWF4LCB2ZXJ0aWNhbCB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICBpZiAoIShlLnRhcmdldCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgb25lUGVyY2VudCA9IHZlcnRpY2FsXHJcbiAgICAgID8gdGhpcy5zbGlkZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkuaGVpZ2h0IC8gMTAwXHJcbiAgICAgIDogdGhpcy5zbGlkZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGggLyAxMDA7XHJcblxyXG4gICAgY29uc3QgcGVyY2VudHMgPSB2ZXJ0aWNhbFxyXG4gICAgICA/IGNvbnZlcnRWYWx1ZUluUGVyY2VudChtaW4sIG1heCwgK2UudGFyZ2V0LmlubmVySFRNTClcclxuICAgICAgOiBjb252ZXJ0VmFsdWVJblBlcmNlbnQobWluLCBtYXgsICtlLnRhcmdldC5pbm5lckhUTUwpO1xyXG5cclxuICAgIGxldCBwb3NpdGlvbiA9IG9uZVBlcmNlbnQgKiBwZXJjZW50cztcclxuICAgIGlmIChwb3NpdGlvbiA9PT0gMCkge1xyXG4gICAgICBjb25zdCBzbGlkZXJTaXplID0gdmVydGljYWxcclxuICAgICAgICA/IHRoaXMuc2xpZGVyLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodFxyXG4gICAgICAgIDogdGhpcy5zbGlkZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGg7XHJcbiAgICAgIHBvc2l0aW9uID0gdGhpcy5nZXRQb3NpdGlvbigpIC0gc2xpZGVyU2l6ZTtcclxuICAgIH1cclxuICAgIHRoaXMuZGlzcGF0Y2hFdmVudCgndXBkYXRlU3ViVmlldycsIHsgdGFyZ2V0OiAnc2NhbGUnLCBwb3NpdGlvbiB9KTtcclxuICB9XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IFNjYWxlO1xyXG4iLCJpbXBvcnQgVGlwIGZyb20gJy4vVGlwJztcclxuXHJcbmNsYXNzIFNlY29uZFRpcCBleHRlbmRzIFRpcCB7XHJcbiAgY29uc3RydWN0b3Ioc2xpZGVyOiBIVE1MRWxlbWVudCkge1xyXG4gICAgc3VwZXIoc2xpZGVyKTtcclxuICAgIHRoaXMucm9sZSA9ICd0byc7XHJcbiAgfVxyXG5cclxuICB1cGRhdGUoKTogdm9pZCB7XHJcbiAgICBzdXBlci51cGRhdGUoKTtcclxuXHJcbiAgICBjb25zdCB7IHRvIH0gPSB0aGlzLnN0YXRlO1xyXG5cclxuICAgIGlmICh0aGlzLmlzRG91YmxlKSB7XHJcbiAgICAgIHRoaXMuc3ViVmlldy5zdHlsZS5vcGFjaXR5ID0gJzAnO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgdGhpcy5zdWJWaWV3LnN0eWxlLm9wYWNpdHkgPSAnMSc7XHJcbiAgICB9XHJcbiAgICB0aGlzLnN1YlZpZXcudGV4dENvbnRlbnQgPSB0by50b1N0cmluZygpO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgU2Vjb25kVGlwO1xyXG4iLCJpbXBvcnQgTW92YWJsZVN1YlZpZXcgZnJvbSAnLi4vYmFzZUNsYXNzZXMvTW92YWJsZVN1YlZpZXcvTW92YWJsZVN1YlZpZXcnO1xyXG5cclxuY2xhc3MgVGlwIGV4dGVuZHMgTW92YWJsZVN1YlZpZXcge1xyXG4gIGlzRG91YmxlOiBib29sZWFuO1xyXG5cclxuICBjb25zdHJ1Y3RvcihzbGlkZXI6IEhUTUxFbGVtZW50KSB7XHJcbiAgICBzdXBlcihzbGlkZXIpO1xyXG4gICAgdGhpcy5pc0RvdWJsZSA9IGZhbHNlO1xyXG4gIH1cclxuXHJcbiAgY2hhbmdlSXNEb3VibGUodmFsdWU6IGJvb2xlYW4pOiB2b2lkIHtcclxuICAgIHRoaXMuaXNEb3VibGUgPSB2YWx1ZTtcclxuICB9XHJcblxyXG4gIHByb3RlY3RlZCBjcmVhdGVTdWJWaWV3KCk6IHZvaWQge1xyXG4gICAgc3VwZXIuY3JlYXRlU3ViVmlldygpO1xyXG4gICAgdGhpcy5zdWJWaWV3LmNsYXNzTGlzdC5hZGQoJ2pxLXNsaWRlcl9fdGlwJyk7XHJcbiAgICB0aGlzLnN1YlZpZXcuc3R5bGUuekluZGV4ID0gJzUnO1xyXG4gIH1cclxuXHJcbiAgdXBkYXRlKCk6IHZvaWQge1xyXG4gICAgc3VwZXIudXBkYXRlKCk7XHJcblxyXG4gICAgY29uc3QgeyBmcm9tLCB0byB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICB0aGlzLnN1YlZpZXcudGV4dENvbnRlbnQgPSB0aGlzLmlzRG91YmxlXHJcbiAgICAgID8gYCR7ZnJvbX0gLSAke3RvfWBcclxuICAgICAgOiBmcm9tLnRvU3RyaW5nKCk7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBUaXA7XHJcbiIsImltcG9ydCB7IGNvbnZlcnRWYWx1ZUluUGVyY2VudCB9IGZyb20gJ3V0aWxzL2NhbGNVdGlscyc7XHJcblxyXG5pbXBvcnQgU3ViVmlldyBmcm9tICcuLi9iYXNlQ2xhc3Nlcy9hYnN0cmFjdFN1YlZpZXcvYWJzdHJhY3RTdWJWaWV3JztcclxuXHJcbmNsYXNzIFRyYWNrIGV4dGVuZHMgU3ViVmlldyB7XHJcbiAgcHJvZ3Jlc3MhOiBIVE1MRWxlbWVudDtcclxuXHJcbiAgY29uc3RydWN0b3Ioc2xpZGVyOiBIVE1MRWxlbWVudCkge1xyXG4gICAgc3VwZXIoc2xpZGVyKTtcclxuICAgIHRoaXMuaW5pdCgpO1xyXG4gIH1cclxuXHJcbiAgcHJvdGVjdGVkIGNyZWF0ZVN1YlZpZXcoKTogdm9pZCB7XHJcbiAgICB0aGlzLnN1YlZpZXcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcclxuICAgIHRoaXMuc3ViVmlldy5jbGFzc0xpc3QuYWRkKCdqcS1zbGlkZXJfX3RyYWNrJyk7XHJcbiAgICB0aGlzLnByb2dyZXNzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XHJcbiAgICB0aGlzLnByb2dyZXNzLmNsYXNzTGlzdC5hZGQoJ2pxLXNsaWRlcl9fcHJvZ3Jlc3MnKTtcclxuICAgIHRoaXMuc3ViVmlldy5hcHBlbmRDaGlsZCh0aGlzLnByb2dyZXNzKTtcclxuICAgIHRoaXMuc2xpZGVyLmFwcGVuZENoaWxkKHRoaXMuc3ViVmlldyk7XHJcbiAgfVxyXG5cclxuICBwcm90ZWN0ZWQgaW5pdCgpOiB2b2lkIHtcclxuICAgIHRoaXMuY3JlYXRlU3ViVmlldygpO1xyXG4gICAgdGhpcy5yZWdpc3RlckV2ZW50KCd1cGRhdGVTdWJWaWV3Jyk7XHJcbiAgICB0aGlzLmJpbmRFdmVudExpc3RlbmVyKCk7XHJcbiAgfVxyXG5cclxuICBwcm90ZWN0ZWQgdXBkYXRlKCk6IHZvaWQge1xyXG4gICAgY29uc3QgeyBtaW4sIG1heCwgZnJvbSwgdG8sIHZlcnRpY2FsLCByYW5nZSwgcHJvZ3Jlc3MgfSA9IHRoaXMuc3RhdGU7XHJcblxyXG4gICAgaWYgKCFwcm9ncmVzcykge1xyXG4gICAgICB0aGlzLnByb2dyZXNzLnJlbW92ZSgpO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3Qgc3RhcnQgPSBjb252ZXJ0VmFsdWVJblBlcmNlbnQobWluLCBtYXgsIGZyb20pO1xyXG4gICAgY29uc3QgZW5kID0gY29udmVydFZhbHVlSW5QZXJjZW50KG1pbiwgbWF4LCB0byk7XHJcblxyXG4gICAgaWYgKHZlcnRpY2FsICYmIHJhbmdlKSB7XHJcbiAgICAgIGNvbnN0IGhlaWdodCA9IGVuZCAtIHN0YXJ0O1xyXG4gICAgICBjb25zdCBvbmVQZXJjZW50ID0gdGhpcy5zbGlkZXIuY2xpZW50SGVpZ2h0IC8gMTAwO1xyXG4gICAgICB0aGlzLnByb2dyZXNzLnN0eWxlLmhlaWdodCA9IGAke2hlaWdodH0lYDtcclxuICAgICAgdGhpcy5wcm9ncmVzcy5zdHlsZS5tYXJnaW5Ub3AgPSBgJHtvbmVQZXJjZW50ICogc3RhcnR9cHhgO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKHZlcnRpY2FsICYmICFyYW5nZSkge1xyXG4gICAgICB0aGlzLnByb2dyZXNzLnN0eWxlLmhlaWdodCA9IGAke3N0YXJ0fSVgO1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKHJhbmdlKSB7XHJcbiAgICAgIGNvbnN0IHdpZHRoID0gZW5kIC0gc3RhcnQ7XHJcbiAgICAgIHRoaXMucHJvZ3Jlc3Muc3R5bGUud2lkdGggPSBgJHt3aWR0aH0lYDtcclxuICAgICAgdGhpcy5wcm9ncmVzcy5zdHlsZS5tYXJnaW5MZWZ0ID0gYCR7c3RhcnR9JWA7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnByb2dyZXNzLnN0eWxlLndpZHRoID0gYCR7c3RhcnR9JWA7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGJpbmRFdmVudExpc3RlbmVyKCkge1xyXG4gICAgdGhpcy5oYW5kbGVUcmFja0NsaWNrID0gdGhpcy5oYW5kbGVUcmFja0NsaWNrLmJpbmQodGhpcyk7XHJcbiAgICB0aGlzLnN1YlZpZXcuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCB0aGlzLmhhbmRsZVRyYWNrQ2xpY2spO1xyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBoYW5kbGVUcmFja0NsaWNrKGU6IE1vdXNlRXZlbnQpIHtcclxuICAgIHRoaXMuZGlzcGF0Y2hFdmVudCgndXBkYXRlU3ViVmlldycsIHtcclxuICAgICAgdGFyZ2V0OiAndHJhY2snLFxyXG4gICAgICBwb3NpdGlvbjogdGhpcy5zdGF0ZS52ZXJ0aWNhbFxyXG4gICAgICAgID8gZS5jbGllbnRZIC0gdGhpcy5zbGlkZXIuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkudG9wXHJcbiAgICAgICAgOiBlLmNsaWVudFggLSB0aGlzLnNsaWRlci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS5sZWZ0LFxyXG4gICAgfSk7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBUcmFjaztcclxuIiwiaW1wb3J0IHsgUm9sZVN1YlZpZXcgfSBmcm9tICd0eXBlcy90eXBlcyc7XHJcbmltcG9ydCB7IGNvbnZlcnRWYWx1ZUluUGVyY2VudCB9IGZyb20gJ3V0aWxzL2NhbGNVdGlscyc7XHJcblxyXG5pbXBvcnQgU3ViVmlldyBmcm9tICcuLi9hYnN0cmFjdFN1YlZpZXcvYWJzdHJhY3RTdWJWaWV3JztcclxuXHJcbmNsYXNzIE1vdmFibGVTdWJWaWV3IGV4dGVuZHMgU3ViVmlldyB7XHJcbiAgcm9sZTogUm9sZVN1YlZpZXc7XHJcblxyXG4gIGNvbnN0cnVjdG9yKHNsaWRlcjogSFRNTEVsZW1lbnQpIHtcclxuICAgIHN1cGVyKHNsaWRlcik7XHJcbiAgICB0aGlzLnJvbGUgPSAnZnJvbSc7XHJcbiAgICB0aGlzLmluaXQoKTtcclxuICB9XHJcblxyXG4gIHByb3RlY3RlZCBpbml0KCk6IHZvaWQge1xyXG4gICAgdGhpcy5jcmVhdGVTdWJWaWV3KCk7XHJcbiAgICB0aGlzLnJlZ2lzdGVyRXZlbnQoJ3VwZGF0ZVN1YlZpZXcnKTtcclxuICAgIHRoaXMuYmluZEV2ZW50TGlzdGVuZXIoKTtcclxuICB9XHJcblxyXG4gIHByb3RlY3RlZCBoYW5kbGVTdWJWaWV3UG9pbnRlcm1vdmUoZTogUG9pbnRlckV2ZW50IHwgVG91Y2hFdmVudCk6IHZvaWQge1xyXG4gICAgbGV0IGNsaWVudFg6IG51bWJlcjtcclxuICAgIGxldCBjbGllbnRZOiBudW1iZXI7XHJcblxyXG4gICAgaWYgKCd0b3VjaGVzJyBpbiBlICYmIGUudG91Y2hlcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgIGNsaWVudFggPSBlLnRvdWNoZXNbMF0hLmNsaWVudFg7XHJcbiAgICAgIGNsaWVudFkgPSBlLnRvdWNoZXNbMF0hLmNsaWVudFk7XHJcbiAgICB9IGVsc2UgaWYgKCdjbGllbnRYJyBpbiBlICYmICdjbGllbnRZJyBpbiBlKSB7XHJcbiAgICAgIGNsaWVudFggPSBlLmNsaWVudFg7XHJcbiAgICAgIGNsaWVudFkgPSBlLmNsaWVudFk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5kaXNwYXRjaEV2ZW50KCd1cGRhdGVTdWJWaWV3Jywge1xyXG4gICAgICB0YXJnZXQ6IHRoaXMucm9sZSxcclxuICAgICAgcG9zaXRpb246IHRoaXMuc3RhdGUudmVydGljYWxcclxuICAgICAgICA/IGNsaWVudFkgLSB0aGlzLnNsaWRlci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3BcclxuICAgICAgICA6IGNsaWVudFggLSB0aGlzLnNsaWRlci5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS5sZWZ0LFxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBwcm90ZWN0ZWQgY3JlYXRlU3ViVmlldygpOiB2b2lkIHtcclxuICAgIHRoaXMuc3ViVmlldyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xyXG4gICAgdGhpcy5zbGlkZXIuYXBwZW5kQ2hpbGQodGhpcy5zdWJWaWV3KTtcclxuICB9XHJcblxyXG4gIHVwZGF0ZSgpOiB2b2lkIHtcclxuICAgIGNvbnN0IHsgbWluLCBtYXgsIGZyb20sIHRvLCB2ZXJ0aWNhbCB9ID0gdGhpcy5zdGF0ZTtcclxuXHJcbiAgICBjb25zdCB2YWx1ZSA9IHRoaXMucm9sZSA9PT0gJ2Zyb20nID8gZnJvbSA6IHRvO1xyXG5cclxuICAgIGlmICh2ZXJ0aWNhbCkge1xyXG4gICAgICB0aGlzLnN1YlZpZXcuc3R5bGUudG9wID0gYCR7Y29udmVydFZhbHVlSW5QZXJjZW50KG1pbiwgbWF4LCB2YWx1ZSl9JWA7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICB0aGlzLnN1YlZpZXcuc3R5bGUubGVmdCA9IGAke2NvbnZlcnRWYWx1ZUluUGVyY2VudChtaW4sIG1heCwgdmFsdWUpfSVgO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgcHJpdmF0ZSBiaW5kRXZlbnRMaXN0ZW5lcigpOiB2b2lkIHtcclxuICAgIHRoaXMuaGFuZGxlU3ViVmlld1BvaW50ZXJkb3duID0gdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcmRvd24uYmluZCh0aGlzKTtcclxuICAgIHRoaXMuc3ViVmlldy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHRoaXMuaGFuZGxlU3ViVmlld1BvaW50ZXJkb3duKTtcclxuICAgIHRoaXMuc3ViVmlldy5hZGRFdmVudExpc3RlbmVyKCd0b3VjaHN0YXJ0JywgdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcmRvd24sIHsgcGFzc2l2ZTogZmFsc2UgfSk7XHJcbiAgfVxyXG5cclxuICBwcml2YXRlIGhhbmRsZVN1YlZpZXdQb2ludGVyZG93bihlOiBQb2ludGVyRXZlbnQgfCBUb3VjaEV2ZW50KTogdm9pZCB7XHJcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcm1vdmUgPSB0aGlzLmhhbmRsZVN1YlZpZXdQb2ludGVybW92ZS5iaW5kKHRoaXMpO1xyXG4gICAgdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcnVwID0gdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcnVwLmJpbmQodGhpcyk7XHJcblxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcm1vdmUpO1xyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIHRoaXMuaGFuZGxlU3ViVmlld1BvaW50ZXJ1cCk7XHJcblxyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNobW92ZScsIHRoaXMuaGFuZGxlU3ViVmlld1BvaW50ZXJtb3ZlLCB7IHBhc3NpdmU6IGZhbHNlIH0pO1xyXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoZW5kJywgdGhpcy5oYW5kbGVTdWJWaWV3UG9pbnRlcnVwKTtcclxuICB9XHJcblxyXG4gIHByaXZhdGUgaGFuZGxlU3ViVmlld1BvaW50ZXJ1cCgpIHtcclxuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIHRoaXMuaGFuZGxlU3ViVmlld1BvaW50ZXJtb3ZlKTtcclxuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCB0aGlzLmhhbmRsZVN1YlZpZXdQb2ludGVydXApO1xyXG5cclxuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCd0b3VjaG1vdmUnLCB0aGlzLmhhbmRsZVN1YlZpZXdQb2ludGVybW92ZSk7XHJcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigndG91Y2hlbmQnLCB0aGlzLmhhbmRsZVN1YlZpZXdQb2ludGVydXApO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgTW92YWJsZVN1YlZpZXc7XHJcbiIsImltcG9ydCB7IFN1YlZpZXdFdmVudENhbGxCYWNrLCBTdWJWaWV3RXZlbnQsIFN0YXRlIH0gZnJvbSAndHlwZXMvdHlwZXMnO1xyXG5pbXBvcnQgRXZlbnRDcmVhdG9yIGZyb20gJ2NvbXBvbmVudHMvRXZlbnRDcmVhdG9yL0V2ZW50Q3JlYXRvcic7XHJcbmltcG9ydCBkZWZhdWx0U3RhdGUgZnJvbSAnZGVmYXVsdFN0YXRlL2RlZmF1bHRTdGF0ZSc7XHJcblxyXG5hYnN0cmFjdCBjbGFzcyBTdWJWaWV3IGV4dGVuZHMgRXZlbnRDcmVhdG9yPFN1YlZpZXdFdmVudCwgU3ViVmlld0V2ZW50Q2FsbEJhY2s+IHtcclxuICBzbGlkZXI6IEhUTUxFbGVtZW50O1xyXG5cclxuICBzdWJWaWV3ITogSFRNTEVsZW1lbnQ7XHJcblxyXG4gIHN0YXRlOiBTdGF0ZTtcclxuXHJcbiAgY29uc3RydWN0b3Ioc2xpZGVyOiBIVE1MRWxlbWVudCkge1xyXG4gICAgc3VwZXIoKTtcclxuICAgIHRoaXMuc2xpZGVyID0gc2xpZGVyO1xyXG4gICAgdGhpcy5zdGF0ZSA9IHsgLi4uZGVmYXVsdFN0YXRlIH07XHJcbiAgfVxyXG5cclxuICBnZXRQb3NpdGlvbigpOiBudW1iZXIge1xyXG4gICAgaWYgKHRoaXMuc3RhdGUudmVydGljYWwpIHtcclxuICAgICAgcmV0dXJuIHRoaXMuc3ViVmlldy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3A7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gdGhpcy5zdWJWaWV3LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmxlZnQ7XHJcbiAgfVxyXG5cclxuICBnZXRTaXplKCk6IG51bWJlciB7XHJcbiAgICBpZiAodGhpcy5zdGF0ZS52ZXJ0aWNhbCkge1xyXG4gICAgICByZXR1cm4gdGhpcy5zdWJWaWV3LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodDtcclxuICAgIH1cclxuICAgIHJldHVybiB0aGlzLnN1YlZpZXcuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkud2lkdGg7XHJcbiAgfVxyXG5cclxuICBzZXRTdGF0ZShzdGF0ZTogU3RhdGUpOiB2b2lkIHtcclxuICAgIHRoaXMuc3RhdGUgPSB7IC4uLnRoaXMuc3RhdGUsIC4uLnN0YXRlIH07XHJcbiAgICB0aGlzLnVwZGF0ZSgpO1xyXG4gIH1cclxuXHJcbiAgcHJvdGVjdGVkIGFic3RyYWN0IGluaXQoKTogdm9pZDtcclxuXHJcbiAgcHJvdGVjdGVkIGFic3RyYWN0IGNyZWF0ZVN1YlZpZXcoKTogdm9pZDtcclxuXHJcbiAgcHJvdGVjdGVkIGFic3RyYWN0IHVwZGF0ZSgpOiB2b2lkO1xyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBTdWJWaWV3O1xyXG4iLCJpbXBvcnQge1N0YXRlfSBmcm9tICd0eXBlcy90eXBlcyc7XHJcblxyXG5jb25zdCBkZWZhdWx0U3RhdGU6IFN0YXRlID0ge1xyXG4gIG1pbjogMCxcclxuICBtYXg6IDEwMCxcclxuICBmcm9tOiAwLFxyXG4gIHRvOiAxMDAsXHJcbiAgc3RlcDogMSxcclxuICB0aXA6IGZhbHNlLFxyXG4gIHJhbmdlOiBmYWxzZSxcclxuICBwcm9ncmVzczogZmFsc2UsXHJcbiAgc2NhbGU6IGZhbHNlLFxyXG4gIHZlcnRpY2FsOiBmYWxzZVxyXG59O1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGVmYXVsdFN0YXRlO1xyXG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCJmdW5jdGlvbiBjb252ZXJ0VmFsdWVJblBlcmNlbnQobWluOiBudW1iZXIsIG1heDogbnVtYmVyLCB2YWx1ZTogbnVtYmVyKTogbnVtYmVyIHtcclxuICByZXR1cm4gKDEwMCAvIChtYXggLSBtaW4pKSAqICh2YWx1ZSAtIG1pbik7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGNvbnZlcnRQaXhlbEluUGVyY2VudCh3aWR0aDogbnVtYmVyLCB2YWx1ZTogbnVtYmVyKTogbnVtYmVyIHtcclxuICByZXR1cm4gKDEwMCAvIHdpZHRoKSAqIHZhbHVlO1xyXG59XHJcblxyXG5mdW5jdGlvbiBjb252ZXJ0UGVyY2VudEluVmFsdWUobWluOiBudW1iZXIsIG1heDogbnVtYmVyLCBwZXJjZW50OiBudW1iZXIpOiBudW1iZXIge1xyXG4gIHJldHVybiAoKG1heCAtIG1pbikgLyAxMDApICogcGVyY2VudCArIG1pbjtcclxufVxyXG5cclxuZnVuY3Rpb24gY29udmVydFBpeGVsSW5WYWx1ZShtaW46IG51bWJlciwgbWF4OiBudW1iZXIsIHdpZHRoOiBudW1iZXIsIHZhbHVlOiBudW1iZXIpOiBudW1iZXIge1xyXG4gIHJldHVybiBjb252ZXJ0UGVyY2VudEluVmFsdWUobWluLCBtYXgsIGNvbnZlcnRQaXhlbEluUGVyY2VudCh3aWR0aCwgdmFsdWUpKTtcclxufVxyXG5cclxuZXhwb3J0IHtcclxuICBjb252ZXJ0VmFsdWVJblBlcmNlbnQsXHJcbiAgY29udmVydFBpeGVsSW5QZXJjZW50LFxyXG4gIGNvbnZlcnRQZXJjZW50SW5WYWx1ZSxcclxuICBjb252ZXJ0UGl4ZWxJblZhbHVlXHJcbn07XHJcbiIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0uY2FsbChtb2R1bGUuZXhwb3J0cywgbW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCIiLCIvLyBzdGFydHVwXG4vLyBMb2FkIGVudHJ5IG1vZHVsZSBhbmQgcmV0dXJuIGV4cG9ydHNcbi8vIFRoaXMgZW50cnkgbW9kdWxlIGlzIHJlZmVyZW5jZWQgYnkgb3RoZXIgbW9kdWxlcyBzbyBpdCBjYW4ndCBiZSBpbmxpbmVkXG52YXIgX193ZWJwYWNrX2V4cG9ydHNfXyA9IF9fd2VicGFja19yZXF1aXJlX18oXCIuL2FwcC50c1wiKTtcbiIsIiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==