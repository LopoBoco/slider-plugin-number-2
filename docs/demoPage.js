/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./demo-page/demo-page.scss":
/*!**********************************!*\
  !*** ./demo-page/demo-page.scss ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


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
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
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
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!********************************!*\
  !*** ./demo-page/demo-page.ts ***!
  \********************************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
__webpack_require__(/*! ./demo-page.scss */ "./demo-page/demo-page.scss");
const arrOfStates = [
    {
        min: -100,
        max: 100,
        from: 0,
        to: 90,
        step: 1,
        tip: true,
        range: true,
        progress: true,
        scale: true,
        vertical: false
    },
    {
        min: 0,
        max: 100,
        from: 30,
        to: 90,
        step: 2,
        tip: true,
        range: false,
        progress: true,
        scale: true,
        vertical: false
    },
    {
        min: 0,
        max: 1000,
        from: 0,
        to: 900,
        step: 50,
        tip: true,
        range: true,
        progress: true,
        scale: true,
        vertical: false
    },
    {
        min: 500,
        max: 10000,
        from: 2500,
        to: 90,
        step: 1,
        tip: true,
        range: false,
        progress: true,
        scale: true,
        vertical: true
    }
];
class ControlPanel {
    constructor(nodeElem, data) {
        this.$nodeElem = $(nodeElem);
        this.$slider = this.$nodeElem.find('.ts-demo-slider');
        this.$inputs = this.$nodeElem.find('.ts-control-panel__input');
        this.init(data);
    }
    init(data) {
        this.$slider.jqSlider();
        this.bindEventListeners();
        this.$slider.jqSlider('update', data);
    }
    bindEventListeners() {
        this.inputHandler = this.inputHandler.bind(this);
        this.sliderHandler = this.sliderHandler.bind(this);
        this.$inputs.on('change', this.inputHandler);
        this.$slider.jqSlider('onChange', this.sliderHandler);
    }
    inputHandler(e) {
        if (!(e.target instanceof HTMLInputElement)) {
            return;
        }
        if (e.target.type === 'number') {
            const value = Number(e.target.value);
            this.$slider.jqSlider('update', {
                [e.target.name]: value < 0 ? -Math.abs(value) : value,
            });
        }
        if (e.target.type === 'checkbox') {
            this.$slider.jqSlider('update', { [e.target.name]: e.target.checked });
        }
    }
    sliderHandler(e) {
        this.$inputs.each((i, el) => {
            if (!(el instanceof HTMLInputElement)) {
                return;
            }
            if (el.type === 'number') {
                $(el).val(Number(e[el.name]));
            }
            if (el.type === 'checkbox') {
                $(el).prop('checked', e[el.name]);
            }
        });
    }
}
$('.ts-demo').each((i, el) => {
    if (arrOfStates[i] !== undefined)
        new ControlPanel(el, arrOfStates[i]);
});

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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Q0FBQztZQUVELElBQUksRUFBRSxDQUFDLElBQUksS0FBSyxRQUFRLEVBQUUsQ0FBQztnQkFDekIsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxJQUFtQixDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQy9DLENBQUM7WUFFRCxJQUFJLEVBQUUsQ0FBQyxJQUFJLEtBQUssVUFBVSxFQUFFLENBQUM7Z0JBQzNCLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsSUFBbUIsQ0FBQyxDQUFDLENBQUM7WUFDbkQsQ0FBQztRQUNILENBQUMsQ0FBQyxDQUFDO0lBQ0wsQ0FBQztDQUNGO0FBRUQsQ0FBQyxDQUFDLFVBQVUsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQVMsRUFBRSxFQUFlLEVBQUUsRUFBRTtJQUNoRCxJQUFJLFdBQVcsQ0FBQyxDQUFDLENBQUMsS0FBSyxTQUFTO1FBQUUsSUFBSSxZQUFZLENBQUMsRUFBRSxFQUFFLFdBQVcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQ3pFLENBQUMsQ0FBQyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vLy4vZGVtby1wYWdlL2RlbW8tcGFnZS5zY3NzP2Y1NTMiLCJ3ZWJwYWNrOi8vL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovLy93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovLy8uL2RlbW8tcGFnZS9kZW1vLXBhZ2UudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdGlmKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZykge1xuXHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBTeW1ib2wudG9TdHJpbmdUYWcsIHsgdmFsdWU6ICdNb2R1bGUnIH0pO1xuXHR9XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCAnX19lc01vZHVsZScsIHsgdmFsdWU6IHRydWUgfSk7XG59OyIsImltcG9ydCB7RGF0YSwgU3RhdGV9IGZyb20gJ3R5cGVzL3R5cGVzJztcclxuaW1wb3J0ICcuL2RlbW8tcGFnZS5zY3NzJztcclxuXHJcbmNvbnN0IGFyck9mU3RhdGVzID0gW1xyXG4gIHtcclxuICAgIG1pbjogLTEwMCxcclxuICAgIG1heDogMTAwLFxyXG4gICAgZnJvbTogMCxcclxuICAgIHRvOiA5MCxcclxuICAgIHN0ZXA6IDEsXHJcbiAgICB0aXA6IHRydWUsXHJcbiAgICByYW5nZTogdHJ1ZSxcclxuICAgIHByb2dyZXNzOiB0cnVlLFxyXG4gICAgc2NhbGU6IHRydWUsXHJcbiAgICB2ZXJ0aWNhbDogZmFsc2VcclxuICB9LFxyXG4gIHtcclxuICAgIG1pbjogMCxcclxuICAgIG1heDogMTAwLFxyXG4gICAgZnJvbTogMzAsXHJcbiAgICB0bzogOTAsXHJcbiAgICBzdGVwOiAyLFxyXG4gICAgdGlwOiB0cnVlLFxyXG4gICAgcmFuZ2U6IGZhbHNlLFxyXG4gICAgcHJvZ3Jlc3M6IHRydWUsXHJcbiAgICBzY2FsZTogdHJ1ZSxcclxuICAgIHZlcnRpY2FsOiBmYWxzZVxyXG4gIH0sXHJcbiAge1xyXG4gICAgbWluOiAwLFxyXG4gICAgbWF4OiAxMDAwLFxyXG4gICAgZnJvbTogMCxcclxuICAgIHRvOiA5MDAsXHJcbiAgICBzdGVwOiA1MCxcclxuICAgIHRpcDogdHJ1ZSxcclxuICAgIHJhbmdlOiB0cnVlLFxyXG4gICAgcHJvZ3Jlc3M6IHRydWUsXHJcbiAgICBzY2FsZTogdHJ1ZSxcclxuICAgIHZlcnRpY2FsOiBmYWxzZVxyXG4gIH0sXHJcbiAge1xyXG4gICAgbWluOiA1MDAsXHJcbiAgICBtYXg6IDEwMDAwLFxyXG4gICAgZnJvbTogMjUwMCxcclxuICAgIHRvOiA5MCxcclxuICAgIHN0ZXA6IDEsXHJcbiAgICB0aXA6IHRydWUsXHJcbiAgICByYW5nZTogZmFsc2UsXHJcbiAgICBwcm9ncmVzczogdHJ1ZSxcclxuICAgIHNjYWxlOiB0cnVlLFxyXG4gICAgdmVydGljYWw6IHRydWVcclxuICB9XHJcbl07XHJcblxyXG5jbGFzcyBDb250cm9sUGFuZWwge1xyXG4gICRub2RlRWxlbTogSlF1ZXJ5PEhUTUxFbGVtZW50PjtcclxuXHJcbiAgJHNsaWRlcjogSlF1ZXJ5PEhUTUxFbGVtZW50PjtcclxuXHJcbiAgJGlucHV0czogSlF1ZXJ5PEhUTUxFbGVtZW50PjtcclxuXHJcbiAgY29uc3RydWN0b3Iobm9kZUVsZW06IEhUTUxFbGVtZW50LCBkYXRhOiBEYXRhKSB7XHJcbiAgICB0aGlzLiRub2RlRWxlbSA9ICQobm9kZUVsZW0pO1xyXG4gICAgdGhpcy4kc2xpZGVyID0gdGhpcy4kbm9kZUVsZW0uZmluZCgnLnRzLWRlbW8tc2xpZGVyJyk7XHJcbiAgICB0aGlzLiRpbnB1dHMgPSB0aGlzLiRub2RlRWxlbS5maW5kKCcudHMtY29udHJvbC1wYW5lbF9faW5wdXQnKTtcclxuICAgIHRoaXMuaW5pdChkYXRhKTtcclxuICB9XHJcblxyXG4gIGluaXQoZGF0YTogRGF0YSkge1xyXG4gICAgdGhpcy4kc2xpZGVyLmpxU2xpZGVyKCk7XHJcbiAgICB0aGlzLmJpbmRFdmVudExpc3RlbmVycygpO1xyXG4gICAgdGhpcy4kc2xpZGVyLmpxU2xpZGVyKCd1cGRhdGUnLCBkYXRhKTtcclxuICB9XHJcblxyXG4gIGJpbmRFdmVudExpc3RlbmVycygpIHtcclxuICAgIHRoaXMuaW5wdXRIYW5kbGVyID0gdGhpcy5pbnB1dEhhbmRsZXIuYmluZCh0aGlzKTtcclxuICAgIHRoaXMuc2xpZGVySGFuZGxlciA9IHRoaXMuc2xpZGVySGFuZGxlci5iaW5kKHRoaXMpO1xyXG5cclxuICAgIHRoaXMuJGlucHV0cy5vbignY2hhbmdlJywgdGhpcy5pbnB1dEhhbmRsZXIpO1xyXG4gICAgdGhpcy4kc2xpZGVyLmpxU2xpZGVyKCdvbkNoYW5nZScsIHRoaXMuc2xpZGVySGFuZGxlcik7XHJcbiAgfVxyXG5cclxuICBpbnB1dEhhbmRsZXIoZTogRXZlbnQpIHtcclxuICAgIGlmICghKGUudGFyZ2V0IGluc3RhbmNlb2YgSFRNTElucHV0RWxlbWVudCkpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChlLnRhcmdldC50eXBlID09PSAnbnVtYmVyJykge1xyXG4gICAgICBjb25zdCB2YWx1ZSA9IE51bWJlcihlLnRhcmdldC52YWx1ZSk7XHJcbiAgICAgIHRoaXMuJHNsaWRlci5qcVNsaWRlcigndXBkYXRlJywge1xyXG4gICAgICAgIFtlLnRhcmdldC5uYW1lXTogdmFsdWUgPCAwID8gLU1hdGguYWJzKHZhbHVlKSA6IHZhbHVlLFxyXG4gICAgICB9KTtcclxuICAgIH1cclxuXHJcbiAgICBpZiAoZS50YXJnZXQudHlwZSA9PT0gJ2NoZWNrYm94Jykge1xyXG4gICAgICB0aGlzLiRzbGlkZXIuanFTbGlkZXIoJ3VwZGF0ZScsIHtbZS50YXJnZXQubmFtZV06IGUudGFyZ2V0LmNoZWNrZWR9KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHNsaWRlckhhbmRsZXIoZTogU3RhdGUpIHtcclxuICAgIHRoaXMuJGlucHV0cy5lYWNoKChpOiBudW1iZXIsIGVsOiBIVE1MRWxlbWVudCkgPT4ge1xyXG4gICAgICBpZiAoIShlbCBpbnN0YW5jZW9mIEhUTUxJbnB1dEVsZW1lbnQpKSB7XHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoZWwudHlwZSA9PT0gJ251bWJlcicpIHtcclxuICAgICAgICAkKGVsKS52YWwoTnVtYmVyKGVbZWwubmFtZSBhcyBrZXlvZiBTdGF0ZV0pKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKGVsLnR5cGUgPT09ICdjaGVja2JveCcpIHtcclxuICAgICAgICAkKGVsKS5wcm9wKCdjaGVja2VkJywgZVtlbC5uYW1lIGFzIGtleW9mIFN0YXRlXSk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxufVxyXG5cclxuJCgnLnRzLWRlbW8nKS5lYWNoKChpOiBudW1iZXIsIGVsOiBIVE1MRWxlbWVudCkgPT4ge1xyXG4gIGlmIChhcnJPZlN0YXRlc1tpXSAhPT0gdW5kZWZpbmVkKSBuZXcgQ29udHJvbFBhbmVsKGVsLCBhcnJPZlN0YXRlc1tpXSk7XHJcbn0pO1xyXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=