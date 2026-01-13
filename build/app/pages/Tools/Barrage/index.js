(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Barrage/index.ux?uxType=page":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Barrage/index.ux?uxType=page ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.device"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data: {
    isShowingBarrage: false,
    barrageText: '欢迎使用轻便弹幕',
    fontSize: 200,
    speed: 5,
    textColor: '#FFFFFF',
    backgroundColor: '#000000',
    displayStyle: 'landscape',
    isColorPickerVisible: false,
    colorPickerTarget: '',
    mainColors: ['#FFFFFF', '#000000', '#F44336', '#E91E63', '#9C27B0', '#3F51B5', '#03A9F4', '#009688', '#8BC34A', '#FFEB3B', '#FF9800', '#FF5722', '#795548', '#607D8B', '#9E9E9E', '#4CAF50', '#CDDC39', '#FFC107', '#FF4081', '#00BCD4'],
    logicalScreenHeight: 1334
  },
  onInit() {
    _system.default.getInfo({
      success: data => {
        if (data.screenWidth && data.screenHeight) {
          this.logicalScreenHeight = data.screenHeight / data.screenWidth * 750;
        }
      }
    });
  },
  computed: {
    computedFontSize() {
      return parseInt(this.fontSize) || 200;
    },
    computedSpeed() {
      const s = parseInt(this.speed) || 5;
      const baseDuration = (11 - s) * 1.5;
      const lengthFactor = this.barrageText.length * this.computedFontSize / 500;
      return baseDuration + lengthFactor;
    },
    safeTextWidth() {
      const len = (this.barrageText || '').length || 1;
      return this.computedFontSize * len * 1.2;
    },
    barrageTop() {
      const componentHeight = this.computedFontSize * 1.5;
      return this.logicalScreenHeight / 2 - componentHeight / 2;
    },
    barrageLeft() {
      return 750 / 2 - this.safeTextWidth / 2;
    }
  },
  onTextChange(e) {
    this.barrageText = e.value;
  },
  onFontSizeChange(e) {
    this.fontSize = e.progress;
  },
  onSpeedChange(e) {
    this.speed = e.progress;
  },
  setStyle(style) {
    this.displayStyle = style;
  },
  openColorPicker(target) {
    this.colorPickerTarget = target;
    this.isColorPickerVisible = true;
  },
  closeColorPicker() {
    this.isColorPickerVisible = false;
  },
  selectColor(color) {
    if (this.colorPickerTarget === 'text') this.textColor = color;else this.backgroundColor = color;
    this.closeColorPicker();
  },
  showBarrage() {
    this.isShowingBarrage = true;
  },
  hideBarrage() {
    this.isShowingBarrage = false;
  }
};
const moduleOwn = exports.default || module.exports;
const accessors = ['public', 'protected', 'private'];
if (moduleOwn.data && accessors.some(function (acc) {
  return moduleOwn[acc];
})) {
  throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
} else if (!moduleOwn.data) {
  moduleOwn.data = {};
  moduleOwn._descriptor = {};
  accessors.forEach(function (acc) {
    const accType = typeof moduleOwn[acc];
    if (accType === 'object') {
      moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
      for (const name in moduleOwn[acc]) {
        moduleOwn._descriptor[name] = {
          access: acc
        };
      }
    } else if (accType === 'function') {
      console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
    }
  });
}}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Barrage/index.ux?uxType=page":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Barrage/index.ux?uxType=page ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".page-container": {
    "flex": 1
  },
  ".settings-view": {
    "flex": 1,
    "flexDirection": "column",
    "backgroundColor": "#f0f2f5"
  },
  ".header": {
    "paddingTop": "40px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px"
  },
  ".header-title": {
    "fontSize": "36px",
    "fontWeight": "bold",
    "width": "100%",
    "textAlign": "center",
    "color": "#333333"
  },
  ".preview-section": {
    "paddingTop": "0px",
    "paddingRight": "30px",
    "paddingBottom": "0px",
    "paddingLeft": "30px",
    "marginTop": "10px"
  },
  ".preview-box": {
    "width": "100%",
    "height": "180px",
    "borderRadius": "20px",
    "justifyContent": "center",
    "alignItems": "center",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#dddddd",
    "borderRightColor": "#dddddd",
    "borderBottomColor": "#dddddd",
    "borderLeftColor": "#dddddd",
    "overflow": "hidden"
  },
  ".settings-panel": {
    "marginTop": "20px",
    "marginRight": "20px",
    "marginBottom": "20px",
    "marginLeft": "20px",
    "paddingTop": "0px",
    "paddingRight": "30px",
    "paddingBottom": "0px",
    "paddingLeft": "30px",
    "backgroundColor": "#ffffff",
    "borderRadius": "24px",
    "flexDirection": "column"
  },
  ".setting-item": {
    "display": "flex",
    "flexDirection": "row",
    "justifyContent": "space-between",
    "alignItems": "center",
    "paddingTop": "30px",
    "paddingRight": "0px",
    "paddingBottom": "30px",
    "paddingLeft": "0px",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f0f0f0"
  },
  ".setting-item-slider": {
    "display": "flex",
    "flexDirection": "row",
    "justifyContent": "space-between",
    "alignItems": "center",
    "paddingTop": "30px",
    "paddingRight": "0px",
    "paddingBottom": "30px",
    "paddingLeft": "0px",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f0f0f0"
  },
  ".label": {
    "fontSize": "28px",
    "color": "#333333",
    "width": "150px"
  },
  ".input-field": {
    "flex": 1,
    "textAlign": "right",
    "fontSize": "28px",
    "color": "#666666",
    "backgroundColor": "#f5f5f5",
    "paddingTop": "8px",
    "paddingRight": "12px",
    "paddingBottom": "8px",
    "paddingLeft": "12px",
    "borderRadius": "8px"
  },
  ".slider": {
    "flex": 1,
    "marginTop": "0px",
    "marginRight": "20px",
    "marginBottom": "0px",
    "marginLeft": "20px"
  },
  ".color-indicator": {
    "width": "50px",
    "height": "50px",
    "borderRadius": "25px",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#eeeeee",
    "borderRightColor": "#eeeeee",
    "borderBottomColor": "#eeeeee",
    "borderLeftColor": "#eeeeee"
  },
  ".style-selector": {
    "flexDirection": "row"
  },
  ".style-button": {
    "paddingTop": "12px",
    "paddingRight": "24px",
    "paddingBottom": "12px",
    "paddingLeft": "24px",
    "fontSize": "24px",
    "borderRadius": "30px",
    "marginLeft": "15px"
  },
  ".action-button-container": {
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px"
  },
  ".action-button": {
    "width": "100%",
    "height": "90px",
    "lineHeight": "90px",
    "textAlign": "center",
    "fontSize": "32px",
    "fontWeight": "bold",
    "color": "#ffffff",
    "backgroundColor": "#337eff",
    "borderRadius": "45px"
  },
  ".show-view": {
    "flex": 1,
    "overflow": "hidden",
    "position": "relative"
  },
  ".barrage-text": {
    "position": "absolute",
    "whiteSpace": "nowrap",
    "lines": 1,
    "textAlign": "center",
    "lineHeight": "1.5px"
  },
  "@KEYFRAMES": {
    "scroll-horizontal-fixed": [
      {
        "transform": "{\"translateX\":\"800px\"}",
        "time": 0
      },
      {
        "transform": "{\"translateX\":\"-100%\"}",
        "time": 100
      }
    ],
    "scroll-vertical-fixed": [
      {
        "transform": "{\"translateY\":\"2000px\",\"rotate\":\"90deg\"}",
        "time": 0
      },
      {
        "transform": "{\"translateY\":\"-100%\",\"rotate\":\"90deg\"}",
        "time": 100
      }
    ]
  },
  ".color-picker-overlay": {
    "position": "absolute",
    "top": "0px",
    "left": "0px",
    "right": "0px",
    "bottom": "0px",
    "backgroundColor": "rgba(0,0,0,0.6)",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".color-picker-panel": {
    "width": "600px",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "backgroundColor": "#ffffff",
    "borderRadius": "32px",
    "flexDirection": "column"
  },
  ".color-grid": {
    "flexDirection": "row",
    "flexWrap": "wrap",
    "justifyContent": "center"
  },
  ".color-swatch": {
    "width": "80px",
    "height": "80px",
    "borderRadius": "40px",
    "marginTop": "15px",
    "marginRight": "15px",
    "marginBottom": "15px",
    "marginLeft": "15px",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#dddddd",
    "borderRightColor": "#dddddd",
    "borderBottomColor": "#dddddd",
    "borderLeftColor": "#dddddd"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Barrage/index.ux?uxType=page&":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Barrage/index.ux?uxType=page& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "page-container"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "shown": function () {return !this.isShowingBarrage},
      "classList": [
        "settings-view"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "preview-section"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "preview-box"
              ],
              "style": {
                "backgroundColor": function () {return this.backgroundColor}
              },
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "轻便弹幕"
                  },
                  "classList": [
                    "preview-text"
                  ],
                  "style": {
                    "color": function () {return this.textColor},
                    "fontSize": function () {return '' + (this.computedFontSize/4) + 'px'},
                    "lines": 1
                  }
                }
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "settings-panel"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "弹幕文字"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "input",
                  "attr": {
                    "type": "text",
                    "value": function () {return this.barrageText},
                    "placeholder": "输入内容"
                  },
                  "classList": [
                    "input-field"
                  ],
                  "events": {
                    "change": "onTextChange"
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item-slider"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "文字大小"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "slider",
                  "attr": {
                    "min": "100",
                    "max": "600",
                    "value": function () {return this.fontSize}
                  },
                  "classList": [
                    "slider"
                  ],
                  "events": {
                    "change": "onFontSizeChange"
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item-slider"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "播放速度"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "slider",
                  "attr": {
                    "min": "1",
                    "max": "10",
                    "value": function () {return this.speed}
                  },
                  "classList": [
                    "slider"
                  ],
                  "events": {
                    "change": "onSpeedChange"
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "文字颜色"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "color-indicator"
                  ],
                  "style": {
                    "backgroundColor": function () {return this.textColor}
                  },
                  "events": {
                    "click": function (evt) { return this.openColorPicker('text',evt)}
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "背景颜色"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "color-indicator"
                  ],
                  "style": {
                    "backgroundColor": function () {return this.backgroundColor}
                  },
                  "events": {
                    "click": function (evt) { return this.openColorPicker('background',evt)}
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "setting-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "显示样式"
                  },
                  "classList": [
                    "label"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "style-selector"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "横屏"
                      },
                      "classList": [
                        "style-button"
                      ],
                      "style": {
                        "backgroundColor": function () {return this.displayStyle==='landscape'?'#337eff':'#f0f2f5'},
                        "color": function () {return this.displayStyle==='landscape'?'#ffffff':'#333'}
                      },
                      "events": {
                        "click": function (evt) { return this.setStyle('landscape',evt)}
                      }
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": "竖屏"
                      },
                      "classList": [
                        "style-button"
                      ],
                      "style": {
                        "backgroundColor": function () {return this.displayStyle==='portrait'?'#337eff':'#f0f2f5'},
                        "color": function () {return this.displayStyle==='portrait'?'#ffffff':'#333'}
                      },
                      "events": {
                        "click": function (evt) { return this.setStyle('portrait',evt)}
                      }
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "action-button-container"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "开始展示"
              },
              "classList": [
                "action-button"
              ],
              "events": {
                "click": "showBarrage"
              }
            }
          ]
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "shown": function () {return !(!this.isShowingBarrage)},
      "classList": [
        "show-view"
      ],
      "style": {
        "backgroundColor": function () {return this.backgroundColor}
      },
      "events": {
        "click": "hideBarrage"
      },
      "children": [
        {
          "type": "text",
          "attr": {
            "value": function () {return this.barrageText}
          },
          "classList": [
            "barrage-text"
          ],
          "style": {
            "color": function () {return this.textColor},
            "fontSize": function () {return '' + (this.computedFontSize) + 'px'},
            "width": function () {return '' + (this.safeTextWidth) + 'px'},
            "height": function () {return '' + (this.computedFontSize*1.5) + 'px'},
            "top": function () {return '' + (this.barrageTop) + 'px'},
            "left": function () {return '' + (this.barrageLeft) + 'px'},
            "/* 旋转中心点设为组件中心，确保横屏旋转不偏位 */\n            transformOrigin": function () {return '' + (this.safeTextWidth/2) + 'px ' + ((this.computedFontSize*1.5)/2) + 'px'},
            "animationName": function () {return this.displayStyle==='landscape'?'scroll-vertical-fixed':'scroll-horizontal-fixed'},
            "animationDuration": function () {return '' + (this.computedSpeed) + 's'},
            "animationTimingFunction": "linear",
            "animationIterationCount": -1
          }
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "shown": function () {return this.isColorPickerVisible},
      "classList": [
        "color-picker-overlay"
      ],
      "events": {
        "click": "closeColorPicker"
      },
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "color-picker-panel"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "color-grid"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "repeat": {
                    "exp": function () {return this.mainColors},
                    "value": "color"
                  },
                  "classList": [
                    "color-swatch"
                  ],
                  "style": {
                    "backgroundColor": function () {return this.color}
                  },
                  "events": {
                    "click": function (evt) { return this.selectColor(this.color,evt)}
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  ]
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
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!**********************************************************!*\
  !*** ./src/app/pages/Tools/Barrage/index.ux?uxType=page ***!
  \**********************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Barrage/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Barrage/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Barrage/index.ux?uxType=page")
});
$app_bootstrap$('@app-component/index',{ packagerVersion: "2.0.6-beta.1" });
})();

/******/ })()
;
    };
    if (typeof window === "undefined") {
      return createPageHandler();
    }
    else {
      window.createPageHandler = createPageHandler
    }
  })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUNQO0FBQ0E7QUFDQTtBQUNBLG9CQUFvQjtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCO0FBQzVCO0FBQ0Esd0NBQXdDLHVCQUF1QjtBQUMvRDtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9EQUFvRDtBQUNwRCxtQkFBbUI7QUFDbkI7QUFDQSw4Q0FBOEM7QUFDOUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7O1VDbFlBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7Ozs7Ozs7QUNyQkEsbUJBQW1CLG1CQUFPLENBQUMsazVFQUE4dEM7QUFDenZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyx1eEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLCt5QkFBc1o7QUFDL2IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CYXJyYWdlL2luZGV4LnV4PzljNGQiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CYXJyYWdlL2luZGV4LnV4PzQ2YmMiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CYXJyYWdlL2luZGV4LnV4PzE2NzIiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CYXJyYWdlL2luZGV4LnV4P2VmZDMiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwicGFnZS1jb250YWluZXJcIj5cbiAgICA8ZGl2IGlmPVwie3shaXNTaG93aW5nQmFycmFnZX19XCIgY2xhc3M9XCJzZXR0aW5ncy12aWV3XCI+XG4gICAgICBcbiAgICAgIDxkaXYgY2xhc3M9XCJwcmV2aWV3LXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInByZXZpZXctYm94XCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWNvbG9yOiB7e2JhY2tncm91bmRDb2xvcn19O1wiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicHJldmlldy10ZXh0XCIgc3R5bGU9XCJjb2xvcjoge3t0ZXh0Q29sb3J9fTsgZm9udC1zaXplOiB7e2NvbXB1dGVkRm9udFNpemUgLyA0fX1weDsgbGluZXM6IDE7XCI+6L275L6/5by55bmVPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZ3MtcGFuZWxcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctaXRlbVwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWxcIj7lvLnluZXmloflrZc8L3RleHQ+XG4gICAgICAgICAgPGlucHV0IGNsYXNzPVwiaW5wdXQtZmllbGRcIiB0eXBlPVwidGV4dFwiIHZhbHVlPVwie3tiYXJyYWdlVGV4dH19XCIgcGxhY2Vob2xkZXI9XCLovpPlhaXlhoXlrrlcIiBvbmNoYW5nZT1cIm9uVGV4dENoYW5nZVwiPjwvaW5wdXQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1pdGVtLXNsaWRlclwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWxcIj7mloflrZflpKflsI88L3RleHQ+XG4gICAgICAgICAgPHNsaWRlciBjbGFzcz1cInNsaWRlclwiIG1pbj1cIjEwMFwiIG1heD1cIjYwMFwiIHZhbHVlPVwie3tmb250U2l6ZX19XCIgb25jaGFuZ2U9XCJvbkZvbnRTaXplQ2hhbmdlXCI+PC9zbGlkZXI+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1pdGVtLXNsaWRlclwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWxcIj7mkq3mlL7pgJ/luqY8L3RleHQ+XG4gICAgICAgICAgPHNsaWRlciBjbGFzcz1cInNsaWRlclwiIG1pbj1cIjFcIiBtYXg9XCIxMFwiIHZhbHVlPVwie3tzcGVlZH19XCIgb25jaGFuZ2U9XCJvblNwZWVkQ2hhbmdlXCI+PC9zbGlkZXI+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1pdGVtXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJsYWJlbFwiPuaWh+Wtl+minOiJsjwvdGV4dD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29sb3ItaW5kaWNhdG9yXCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWNvbG9yOiB7e3RleHRDb2xvcn19O1wiIG9uY2xpY2s9XCJvcGVuQ29sb3JQaWNrZXIoJ3RleHQnKVwiPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctaXRlbVwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWxcIj7og4zmma/popzoibI8L3RleHQ+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbG9yLWluZGljYXRvclwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tiYWNrZ3JvdW5kQ29sb3J9fTtcIiBvbmNsaWNrPVwib3BlbkNvbG9yUGlja2VyKCdiYWNrZ3JvdW5kJylcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZXR0aW5nLWl0ZW1cIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImxhYmVsXCI+5pi+56S65qC35byPPC90ZXh0PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdHlsZS1zZWxlY3RvclwiPlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJzdHlsZS1idXR0b25cIiBzdHlsZT1cImJhY2tncm91bmQtY29sb3I6IHt7ZGlzcGxheVN0eWxlID09PSAnbGFuZHNjYXBlJyA/ICcjMzM3ZWZmJyA6ICcjZjBmMmY1J319OyBjb2xvcjoge3tkaXNwbGF5U3R5bGUgPT09ICdsYW5kc2NhcGUnID8gJyNmZmZmZmYnIDogJyMzMzMnfX07XCIgb25jbGljaz1cInNldFN0eWxlKCdsYW5kc2NhcGUnKVwiPuaoquWxjzwvdGV4dD5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwic3R5bGUtYnV0dG9uXCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWNvbG9yOiB7e2Rpc3BsYXlTdHlsZSA9PT0gJ3BvcnRyYWl0JyA/ICcjMzM3ZWZmJyA6ICcjZjBmMmY1J319OyBjb2xvcjoge3tkaXNwbGF5U3R5bGUgPT09ICdwb3J0cmFpdCcgPyAnI2ZmZmZmZicgOiAnIzMzMyd9fTtcIiBvbmNsaWNrPVwic2V0U3R5bGUoJ3BvcnRyYWl0JylcIj7nq5blsY88L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tYnV0dG9uLWNvbnRhaW5lclwiPlxuICAgICAgICA8dGV4dCBjbGFzcz1cImFjdGlvbi1idXR0b25cIiBvbmNsaWNrPVwic2hvd0JhcnJhZ2VcIj7lvIDlp4vlsZXnpLo8L3RleHQ+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgZWxzZSBjbGFzcz1cInNob3ctdmlld1wiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tiYWNrZ3JvdW5kQ29sb3J9fTtcIiBvbmNsaWNrPVwiaGlkZUJhcnJhZ2VcIj5cbiAgICAgICAgPHRleHQgXG4gICAgICAgICAgY2xhc3M9XCJiYXJyYWdlLXRleHRcIiBcbiAgICAgICAgICBzdHlsZT1cIlxuICAgICAgICAgICAgY29sb3I6IHt7dGV4dENvbG9yfX07IFxuICAgICAgICAgICAgZm9udC1zaXplOiB7e2NvbXB1dGVkRm9udFNpemV9fXB4OyBcbiAgICAgICAgICAgIHdpZHRoOiB7e3NhZmVUZXh0V2lkdGh9fXB4O1xuICAgICAgICAgICAgaGVpZ2h0OiB7e2NvbXB1dGVkRm9udFNpemUgKiAxLjV9fXB4O1xuICAgICAgICAgICAgdG9wOiB7e2JhcnJhZ2VUb3B9fXB4O1xuICAgICAgICAgICAgbGVmdDoge3tiYXJyYWdlTGVmdH19cHg7XG4gICAgICAgICAgICAvKiDml4vovazkuK3lv4Pngrnorr7kuLrnu4Tku7bkuK3lv4PvvIznoa7kv53mqKrlsY/ml4vovazkuI3lgY/kvY0gKi9cbiAgICAgICAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHt7c2FmZVRleHRXaWR0aCAvIDJ9fXB4IHt7IChjb21wdXRlZEZvbnRTaXplICogMS41KSAvIDIgfX1weDtcbiAgICAgICAgICAgIGFuaW1hdGlvbi1uYW1lOiB7e2Rpc3BsYXlTdHlsZSA9PT0gJ2xhbmRzY2FwZScgPyAnc2Nyb2xsLXZlcnRpY2FsLWZpeGVkJyA6ICdzY3JvbGwtaG9yaXpvbnRhbC1maXhlZCd9fTsgXG4gICAgICAgICAgICBhbmltYXRpb24tZHVyYXRpb246IHt7Y29tcHV0ZWRTcGVlZH19czsgXG4gICAgICAgICAgICBhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uOiBsaW5lYXI7IFxuICAgICAgICAgICAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogaW5maW5pdGU7XCI+XG4gICAgICAgICAgICB7e2JhcnJhZ2VUZXh0fX1cbiAgICAgICAgPC90ZXh0PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBpZj1cInt7aXNDb2xvclBpY2tlclZpc2libGV9fVwiIGNsYXNzPVwiY29sb3ItcGlja2VyLW92ZXJsYXlcIiBvbmNsaWNrPVwiY2xvc2VDb2xvclBpY2tlclwiPlxuICAgICAgPGRpdiBjbGFzcz1cImNvbG9yLXBpY2tlci1wYW5lbFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29sb3ItZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgZm9yPVwie3tjb2xvciBpbiBtYWluQ29sb3JzfX1cIiBjbGFzcz1cImNvbG9yLXN3YXRjaFwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tjb2xvcn19O1wiIG9uY2xpY2s9XCJzZWxlY3RDb2xvcihjb2xvcilcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuICBpbXBvcnQgZGV2aWNlIGZyb20gJ0BzeXN0ZW0uZGV2aWNlJztcblxuICBleHBvcnQgZGVmYXVsdCB7XG4gICAgZGF0YToge1xuICAgICAgaXNTaG93aW5nQmFycmFnZTogZmFsc2UsXG4gICAgICBiYXJyYWdlVGV4dDogJ+asoui/juS9v+eUqOi9u+S+v+W8ueW5lScsXG4gICAgICBmb250U2l6ZTogMjAwLFxuICAgICAgc3BlZWQ6IDUsXG4gICAgICB0ZXh0Q29sb3I6ICcjRkZGRkZGJyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwMDAwMDAnLFxuICAgICAgZGlzcGxheVN0eWxlOiAnbGFuZHNjYXBlJyxcbiAgICAgIGlzQ29sb3JQaWNrZXJWaXNpYmxlOiBmYWxzZSxcbiAgICAgIGNvbG9yUGlja2VyVGFyZ2V0OiAnJyxcbiAgICAgIG1haW5Db2xvcnM6IFsnI0ZGRkZGRicsICcjMDAwMDAwJywgJyNGNDQzMzYnLCAnI0U5MUU2MycsICcjOUMyN0IwJywgJyMzRjUxQjUnLCAnIzAzQTlGNCcsICcjMDA5Njg4JywgJyM4QkMzNEEnLCAnI0ZGRUIzQicsICcjRkY5ODAwJywgJyNGRjU3MjInLCAnIzc5NTU0OCcsICcjNjA3RDhCJywgJyM5RTlFOUUnLCAnIzRDQUY1MCcsICcjQ0REQzM5JywgJyNGRkMxMDcnLCAnI0ZGNDA4MScsICcjMDBCQ0Q0J10sXG4gICAgICBsb2dpY2FsU2NyZWVuSGVpZ2h0OiAxMzM0XG4gICAgfSxcbiAgICBvbkluaXQoKSB7XG4gICAgICBkZXZpY2UuZ2V0SW5mbyh7XG4gICAgICAgIHN1Y2Nlc3M6IChkYXRhKSA9PiB7XG4gICAgICAgICAgLy8g6L2s5o2i54mp55CG5YOP57Sg5Li6IDc1MCDln7rlh4bnmoTpgLvovpHlg4/ntKAgcHhcbiAgICAgICAgICBpZiAoZGF0YS5zY3JlZW5XaWR0aCAmJiBkYXRhLnNjcmVlbkhlaWdodCkge1xuICAgICAgICAgICAgdGhpcy5sb2dpY2FsU2NyZWVuSGVpZ2h0ID0gKGRhdGEuc2NyZWVuSGVpZ2h0IC8gZGF0YS5zY3JlZW5XaWR0aCkgKiA3NTA7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9LFxuICAgIGNvbXB1dGVkOiB7XG4gICAgICBjb21wdXRlZEZvbnRTaXplKCkgeyByZXR1cm4gcGFyc2VJbnQodGhpcy5mb250U2l6ZSkgfHwgMjAwOyB9LFxuICAgICAgY29tcHV0ZWRTcGVlZCgpIHsgXG4gICAgICAgIGNvbnN0IHMgPSBwYXJzZUludCh0aGlzLnNwZWVkKSB8fCA1O1xuICAgICAgICAvLyDln7rnoYDml7bpl7TvvJrpgJ/luqbmu5HlnZfotorlvoDlj7Mo5aSnKe+8jHPotorlpKfvvIzml7bpl7Totornn63vvIzmu5rliqjotorlv6tcbiAgICAgICAgY29uc3QgYmFzZUR1cmF0aW9uID0gKDExIC0gcykgKiAxLjU7XG4gICAgICAgIC8vIOmVv+W6puihpeWBv++8muavj+WinuWKoOS4gOS4quWtl+espu+8jOWKqOeUu+aXtumXtOW7tumVv+S4gOeCue+8jOehruS/nemVv+efreWPpeeahOenu+WKqOWDj+e0oOmAn+W6puS4gOiHtFxuICAgICAgICBjb25zdCBsZW5ndGhGYWN0b3IgPSAodGhpcy5iYXJyYWdlVGV4dC5sZW5ndGggKiB0aGlzLmNvbXB1dGVkRm9udFNpemUpIC8gNTAwO1xuICAgICAgICByZXR1cm4gYmFzZUR1cmF0aW9uICsgbGVuZ3RoRmFjdG9yO1xuICAgICAgfSxcbiAgICAgIHNhZmVUZXh0V2lkdGgoKSB7XG4gICAgICAgIC8vIOWuveW6puW/hemhu+i2s+Wkn+Wkp+S7peWuuee6s+aJgOacieaWh+Wtl++8jOmYsuatouaKmOihjFxuICAgICAgICBjb25zdCBsZW4gPSAodGhpcy5iYXJyYWdlVGV4dCB8fCAnJykubGVuZ3RoIHx8IDE7XG4gICAgICAgIHJldHVybiB0aGlzLmNvbXB1dGVkRm9udFNpemUgKiBsZW4gKiAxLjI7XG4gICAgICB9LFxuICAgICAgYmFycmFnZVRvcCgpIHtcbiAgICAgICAgY29uc3QgY29tcG9uZW50SGVpZ2h0ID0gdGhpcy5jb21wdXRlZEZvbnRTaXplICogMS41O1xuICAgICAgICByZXR1cm4gKHRoaXMubG9naWNhbFNjcmVlbkhlaWdodCAvIDIpIC0gKGNvbXBvbmVudEhlaWdodCAvIDIpO1xuICAgICAgfSxcbiAgICAgIGJhcnJhZ2VMZWZ0KCkge1xuICAgICAgICAvLyDlsYXkuK3mlL7nva7nu4Tku7bvvIznlLHliqjnlLvotJ/otKPlgY/np7tcbiAgICAgICAgcmV0dXJuICg3NTAgLyAyKSAtICh0aGlzLnNhZmVUZXh0V2lkdGggLyAyKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIG9uVGV4dENoYW5nZShlKSB7IHRoaXMuYmFycmFnZVRleHQgPSBlLnZhbHVlOyB9LFxuICAgIG9uRm9udFNpemVDaGFuZ2UoZSkgeyB0aGlzLmZvbnRTaXplID0gZS5wcm9ncmVzczsgfSxcbiAgICBvblNwZWVkQ2hhbmdlKGUpIHsgdGhpcy5zcGVlZCA9IGUucHJvZ3Jlc3M7IH0sXG4gICAgc2V0U3R5bGUoc3R5bGUpIHsgdGhpcy5kaXNwbGF5U3R5bGUgPSBzdHlsZTsgfSxcbiAgICBvcGVuQ29sb3JQaWNrZXIodGFyZ2V0KSB7XG4gICAgICB0aGlzLmNvbG9yUGlja2VyVGFyZ2V0ID0gdGFyZ2V0O1xuICAgICAgdGhpcy5pc0NvbG9yUGlja2VyVmlzaWJsZSA9IHRydWU7XG4gICAgfSxcbiAgICBjbG9zZUNvbG9yUGlja2VyKCkgeyB0aGlzLmlzQ29sb3JQaWNrZXJWaXNpYmxlID0gZmFsc2U7IH0sXG4gICAgc2VsZWN0Q29sb3IoY29sb3IpIHtcbiAgICAgIGlmICh0aGlzLmNvbG9yUGlja2VyVGFyZ2V0ID09PSAndGV4dCcpIHRoaXMudGV4dENvbG9yID0gY29sb3I7XG4gICAgICBlbHNlIHRoaXMuYmFja2dyb3VuZENvbG9yID0gY29sb3I7XG4gICAgICB0aGlzLmNsb3NlQ29sb3JQaWNrZXIoKTtcbiAgICB9LFxuICAgIHNob3dCYXJyYWdlKCkgeyB0aGlzLmlzU2hvd2luZ0JhcnJhZ2UgPSB0cnVlOyB9LFxuICAgIGhpZGVCYXJyYWdlKCkgeyB0aGlzLmlzU2hvd2luZ0JhcnJhZ2UgPSBmYWxzZTsgfVxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlPlxuICAucGFnZS1jb250YWluZXIgeyBmbGV4OiAxOyB9XG4gIC5zZXR0aW5ncy12aWV3IHsgZmxleDogMTsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgYmFja2dyb3VuZC1jb2xvcjogI2YwZjJmNTsgfVxuICAuaGVhZGVyIHsgcGFkZGluZzogNDBweCAyMHB4IDIwcHggMjBweDsgfVxuICAuaGVhZGVyLXRpdGxlIHsgZm9udC1zaXplOiAzNnB4OyBmb250LXdlaWdodDogYm9sZDsgd2lkdGg6IDEwMCU7IHRleHQtYWxpZ246IGNlbnRlcjsgY29sb3I6ICMzMzM7IH1cbiAgLnByZXZpZXctc2VjdGlvbiB7IHBhZGRpbmc6IDAgMzBweDsgbWFyZ2luLXRvcDogMTBweDsgfVxuICAucHJldmlldy1ib3ggeyB3aWR0aDogMTAwJTsgaGVpZ2h0OiAxODBweDsgYm9yZGVyLXJhZGl1czogMjBweDsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGJvcmRlcjogMXB4IHNvbGlkICNkZGQ7IG92ZXJmbG93OiBoaWRkZW47IH1cbiAgLnNldHRpbmdzLXBhbmVsIHsgbWFyZ2luOiAyMHB4OyBwYWRkaW5nOiAwIDMwcHg7IGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7IGJvcmRlci1yYWRpdXM6IDI0cHg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IH1cbiAgLnNldHRpbmctaXRlbSwgLnNldHRpbmctaXRlbS1zbGlkZXIgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogcm93OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IGFsaWduLWl0ZW1zOiBjZW50ZXI7IHBhZGRpbmc6IDMwcHggMDsgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNmMGYwZjA7IH1cbiAgLmxhYmVsIHsgZm9udC1zaXplOiAyOHB4OyBjb2xvcjogIzMzMzsgd2lkdGg6IDE1MHB4OyB9XG4gIC5pbnB1dC1maWVsZCB7IGZsZXg6IDE7IHRleHQtYWxpZ246IHJpZ2h0OyBmb250LXNpemU6IDI4cHg7IGNvbG9yOiAjNjY2OyBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1OyBwYWRkaW5nOiA4cHggMTJweDsgYm9yZGVyLXJhZGl1czogOHB4OyB9XG4gIC5zbGlkZXIgeyBmbGV4OiAxOyBtYXJnaW46IDAgMjBweDsgfVxuICAuY29sb3ItaW5kaWNhdG9yIHsgd2lkdGg6IDUwcHg7IGhlaWdodDogNTBweDsgYm9yZGVyLXJhZGl1czogMjVweDsgYm9yZGVyOiAxcHggc29saWQgI2VlZTsgfVxuICAuc3R5bGUtc2VsZWN0b3IgeyBmbGV4LWRpcmVjdGlvbjogcm93OyB9XG4gIC5zdHlsZS1idXR0b24geyBwYWRkaW5nOiAxMnB4IDI0cHg7IGZvbnQtc2l6ZTogMjRweDsgYm9yZGVyLXJhZGl1czogMzBweDsgbWFyZ2luLWxlZnQ6IDE1cHg7IH1cbiAgLmFjdGlvbi1idXR0b24tY29udGFpbmVyIHsgcGFkZGluZzogNDBweDsgfVxuICAuYWN0aW9uLWJ1dHRvbiB7IHdpZHRoOiAxMDAlOyBoZWlnaHQ6IDkwcHg7IGxpbmUtaGVpZ2h0OiA5MHB4OyB0ZXh0LWFsaWduOiBjZW50ZXI7IGZvbnQtc2l6ZTogMzJweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjZmZmZmZmOyBiYWNrZ3JvdW5kLWNvbG9yOiAjMzM3ZWZmOyBib3JkZXItcmFkaXVzOiA0NXB4OyB9XG5cbiAgLnNob3ctdmlldyB7IGZsZXg6IDE7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsgfVxuICAuYmFycmFnZS10ZXh0IHsgXG4gICAgcG9zaXRpb246IGFic29sdXRlOyBcbiAgICB3aGl0ZS1zcGFjZTogbm93cmFwOyBcbiAgICBsaW5lczogMTsgXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgIGxpbmUtaGVpZ2h0OiAxLjU7XG4gIH1cblxuICAvKiDnq5blsY/liqjnlLvvvJrkvb/nlKggLTEwMCUg56Gu5L+d5paH5pys5a6M5YWo56e75Ye65bGP5bmVICovXG4gIEBrZXlmcmFtZXMgc2Nyb2xsLWhvcml6b250YWwtZml4ZWQge1xuICAgIDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDgwMHB4KTsgfVxuICAgIDEwMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwMCUpOyB9XG4gIH1cblxuICAvKiDmqKrlsY/liqjnlLvvvJrml4vovaw5MOW6pu+8jOS7juWxj+W5leW6lemDqCAyMDAwcHjvvIjlhpfkvZnlgLzvvInmu5HlkJHmnIDkuIrmlrkgLTEwMCUg5aSEICovXG4gIEBrZXlmcmFtZXMgc2Nyb2xsLXZlcnRpY2FsLWZpeGVkIHtcbiAgICAwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgyMDAwcHgpIHJvdGF0ZSg5MGRlZyk7IH1cbiAgICAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMDAlKSByb3RhdGUoOTBkZWcpOyB9XG4gIH1cblxuICAuY29sb3ItcGlja2VyLW92ZXJsYXkgeyBwb3NpdGlvbjogYWJzb2x1dGU7IHRvcDogMDsgbGVmdDogMDsgcmlnaHQ6IDA7IGJvdHRvbTogMDsgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLDAsMCwwLjYpOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgYWxpZ24taXRlbXM6IGNlbnRlcjsgfVxuICAuY29sb3ItcGlja2VyLXBhbmVsIHsgd2lkdGg6IDYwMHB4OyBwYWRkaW5nOiA0MHB4OyBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmOyBib3JkZXItcmFkaXVzOiAzMnB4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyB9XG4gIC5jb2xvci1ncmlkIHsgZmxleC1kaXJlY3Rpb246IHJvdzsgZmxleC13cmFwOiB3cmFwOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgfVxuICAuY29sb3Itc3dhdGNoIHsgd2lkdGg6IDgwcHg7IGhlaWdodDogODBweDsgYm9yZGVyLXJhZGl1czogNDBweDsgbWFyZ2luOiAxNXB4OyBib3JkZXI6IDFweCBzb2xpZCAjZGRkOyB9XG48L3N0eWxlPiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5wYWdlLWNvbnRhaW5lclwiOiB7XG4gICAgXCJmbGV4XCI6IDFcbiAgfSxcbiAgXCIuc2V0dGluZ3Mtdmlld1wiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjBmMmY1XCJcbiAgfSxcbiAgXCIuaGVhZGVyXCI6IHtcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuaGVhZGVyLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzZweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIlxuICB9LFxuICBcIi5wcmV2aWV3LXNlY3Rpb25cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIucHJldmlldy1ib3hcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxODBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcIm92ZXJmbG93XCI6IFwiaGlkZGVuXCJcbiAgfSxcbiAgXCIuc2V0dGluZ3MtcGFuZWxcIjoge1xuICAgIFwibWFyZ2luVG9wXCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5MZWZ0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyNHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIuc2V0dGluZy1pdGVtXCI6IHtcbiAgICBcImRpc3BsYXlcIjogXCJmbGV4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwicm93XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjBweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2YwZjBmMFwiXG4gIH0sXG4gIFwiLnNldHRpbmctaXRlbS1zbGlkZXJcIjoge1xuICAgIFwiZGlzcGxheVwiOiBcImZsZXhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJyb3dcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZjBmMGYwXCJcbiAgfSxcbiAgXCIubGFiZWxcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcIndpZHRoXCI6IFwiMTUwcHhcIlxuICB9LFxuICBcIi5pbnB1dC1maWVsZFwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJyaWdodFwiLFxuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmNWY1ZjVcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI4cHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjEycHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI4cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMTJweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiOHB4XCJcbiAgfSxcbiAgXCIuc2xpZGVyXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcIm1hcmdpblRvcFwiOiBcIjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuY29sb3ItaW5kaWNhdG9yXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNTBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNTBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjVweFwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclJpZ2h0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJMZWZ0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiYm9yZGVyUmlnaHRDb2xvclwiOiBcIiNlZWVlZWVcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiYm9yZGVyTGVmdENvbG9yXCI6IFwiI2VlZWVlZVwiXG4gIH0sXG4gIFwiLnN0eWxlLXNlbGVjdG9yXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJyb3dcIlxuICB9LFxuICBcIi5zdHlsZS1idXR0b25cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjEycHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjI0cHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMnB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjI0cHhcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzBweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjE1cHhcIlxuICB9LFxuICBcIi5hY3Rpb24tYnV0dG9uLWNvbnRhaW5lclwiOiB7XG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiXG4gIH0sXG4gIFwiLmFjdGlvbi1idXR0b25cIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCI5MHB4XCIsXG4gICAgXCJsaW5lSGVpZ2h0XCI6IFwiOTBweFwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMzMzdlZmZcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjQ1cHhcIlxuICB9LFxuICBcIi5zaG93LXZpZXdcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwib3ZlcmZsb3dcIjogXCJoaWRkZW5cIixcbiAgICBcInBvc2l0aW9uXCI6IFwicmVsYXRpdmVcIlxuICB9LFxuICBcIi5iYXJyYWdlLXRleHRcIjoge1xuICAgIFwicG9zaXRpb25cIjogXCJhYnNvbHV0ZVwiLFxuICAgIFwid2hpdGVTcGFjZVwiOiBcIm5vd3JhcFwiLFxuICAgIFwibGluZXNcIjogMSxcbiAgICBcInRleHRBbGlnblwiOiBcImNlbnRlclwiLFxuICAgIFwibGluZUhlaWdodFwiOiBcIjEuNXB4XCJcbiAgfSxcbiAgXCJAS0VZRlJBTUVTXCI6IHtcbiAgICBcInNjcm9sbC1ob3Jpem9udGFsLWZpeGVkXCI6IFtcbiAgICAgIHtcbiAgICAgICAgXCJ0cmFuc2Zvcm1cIjogXCJ7XFxcInRyYW5zbGF0ZVhcXFwiOlxcXCI4MDBweFxcXCJ9XCIsXG4gICAgICAgIFwidGltZVwiOiAwXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcInRyYW5zZm9ybVwiOiBcIntcXFwidHJhbnNsYXRlWFxcXCI6XFxcIi0xMDAlXFxcIn1cIixcbiAgICAgICAgXCJ0aW1lXCI6IDEwMFxuICAgICAgfVxuICAgIF0sXG4gICAgXCJzY3JvbGwtdmVydGljYWwtZml4ZWRcIjogW1xuICAgICAge1xuICAgICAgICBcInRyYW5zZm9ybVwiOiBcIntcXFwidHJhbnNsYXRlWVxcXCI6XFxcIjIwMDBweFxcXCIsXFxcInJvdGF0ZVxcXCI6XFxcIjkwZGVnXFxcIn1cIixcbiAgICAgICAgXCJ0aW1lXCI6IDBcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwidHJhbnNmb3JtXCI6IFwie1xcXCJ0cmFuc2xhdGVZXFxcIjpcXFwiLTEwMCVcXFwiLFxcXCJyb3RhdGVcXFwiOlxcXCI5MGRlZ1xcXCJ9XCIsXG4gICAgICAgIFwidGltZVwiOiAxMDBcbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIFwiLmNvbG9yLXBpY2tlci1vdmVybGF5XCI6IHtcbiAgICBcInBvc2l0aW9uXCI6IFwiYWJzb2x1dGVcIixcbiAgICBcInRvcFwiOiBcIjBweFwiLFxuICAgIFwibGVmdFwiOiBcIjBweFwiLFxuICAgIFwicmlnaHRcIjogXCIwcHhcIixcbiAgICBcImJvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwicmdiYSgwLDAsMCwwLjYpXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmNvbG9yLXBpY2tlci1wYW5lbFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjYwMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzJweFwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLmNvbG9yLWdyaWRcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcInJvd1wiLFxuICAgIFwiZmxleFdyYXBcIjogXCJ3cmFwXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmNvbG9yLXN3YXRjaFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjgwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjgwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjQwcHhcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjE1cHhcIixcbiAgICBcIm1hcmdpblJpZ2h0XCI6IFwiMTVweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMTVweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjE1cHhcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiNkZGRkZGRcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcInBhZ2UtY29udGFpbmVyXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gIXRoaXMuaXNTaG93aW5nQmFycmFnZX0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwic2V0dGluZ3Mtdmlld1wiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJwcmV2aWV3LXNlY3Rpb25cIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInByZXZpZXctYm94XCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmJhY2tncm91bmRDb2xvcn1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIui9u+S+v+W8ueW5lVwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInByZXZpZXctdGV4dFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiY29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRleHRDb2xvcn0sXG4gICAgICAgICAgICAgICAgICAgIFwiZm9udFNpemVcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLmNvbXB1dGVkRm9udFNpemUvNCkgKyAncHgnfSxcbiAgICAgICAgICAgICAgICAgICAgXCJsaW5lc1wiOiAxXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwic2V0dGluZ3MtcGFuZWxcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInNldHRpbmctaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLlvLnluZXmloflrZdcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJsYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbnB1dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5iYXJyYWdlVGV4dH0sXG4gICAgICAgICAgICAgICAgICAgIFwicGxhY2Vob2xkZXJcIjogXCLovpPlhaXlhoXlrrlcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpbnB1dC1maWVsZFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNoYW5nZVwiOiBcIm9uVGV4dENoYW5nZVwiXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzZXR0aW5nLWl0ZW0tc2xpZGVyXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaWh+Wtl+Wkp+Wwj1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInNsaWRlclwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJtaW5cIjogXCIxMDBcIixcbiAgICAgICAgICAgICAgICAgICAgXCJtYXhcIjogXCI2MDBcIixcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZm9udFNpemV9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInNsaWRlclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNoYW5nZVwiOiBcIm9uRm9udFNpemVDaGFuZ2VcIlxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic2V0dGluZy1pdGVtLXNsaWRlclwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmkq3mlL7pgJ/luqZcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJsYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJzbGlkZXJcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwibWluXCI6IFwiMVwiLFxuICAgICAgICAgICAgICAgICAgICBcIm1heFwiOiBcIjEwXCIsXG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnNwZWVkfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJzbGlkZXJcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjaGFuZ2VcIjogXCJvblNwZWVkQ2hhbmdlXCJcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInNldHRpbmctaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmloflrZfpopzoibJcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJsYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJjb2xvci1pbmRpY2F0b3JcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwic3R5bGVcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudGV4dENvbG9yfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9wZW5Db2xvclBpY2tlcigndGV4dCcsZXZ0KX1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInNldHRpbmctaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLog4zmma/popzoibJcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJsYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJjb2xvci1pbmRpY2F0b3JcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwic3R5bGVcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuYmFja2dyb3VuZENvbG9yfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9wZW5Db2xvclBpY2tlcignYmFja2dyb3VuZCcsZXZ0KX1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInNldHRpbmctaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmmL7npLrmoLflvI9cIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJsYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJzdHlsZS1zZWxlY3RvclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmqKrlsY9cIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzdHlsZS1idXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGlzcGxheVN0eWxlPT09J2xhbmRzY2FwZSc/JyMzMzdlZmYnOicjZjBmMmY1J30sXG4gICAgICAgICAgICAgICAgICAgICAgICBcImNvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kaXNwbGF5U3R5bGU9PT0nbGFuZHNjYXBlJz8nI2ZmZmZmZic6JyMzMzMnfVxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLnNldFN0eWxlKCdsYW5kc2NhcGUnLGV2dCl9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi56uW5bGPXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwic3R5bGUtYnV0dG9uXCJcbiAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgIFwic3R5bGVcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmRpc3BsYXlTdHlsZT09PSdwb3J0cmFpdCc/JyMzMzdlZmYnOicjZjBmMmY1J30sXG4gICAgICAgICAgICAgICAgICAgICAgICBcImNvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kaXNwbGF5U3R5bGU9PT0ncG9ydHJhaXQnPycjZmZmZmZmJzonIzMzMyd9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMuc2V0U3R5bGUoJ3BvcnRyYWl0JyxldnQpfVxuICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImFjdGlvbi1idXR0b24tY29udGFpbmVyXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuW8gOWni+WxleekulwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImFjdGlvbi1idXR0b25cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBcInNob3dCYXJyYWdlXCJcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gISghdGhpcy5pc1Nob3dpbmdCYXJyYWdlKX0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwic2hvdy12aWV3XCJcbiAgICAgIF0sXG4gICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmJhY2tncm91bmRDb2xvcn1cbiAgICAgIH0sXG4gICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgIFwiY2xpY2tcIjogXCJoaWRlQmFycmFnZVwiXG4gICAgICB9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmJhcnJhZ2VUZXh0fVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJiYXJyYWdlLXRleHRcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICBcImNvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy50ZXh0Q29sb3J9LFxuICAgICAgICAgICAgXCJmb250U2l6ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuY29tcHV0ZWRGb250U2l6ZSkgKyAncHgnfSxcbiAgICAgICAgICAgIFwid2lkdGhcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLnNhZmVUZXh0V2lkdGgpICsgJ3B4J30sXG4gICAgICAgICAgICBcImhlaWdodFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuY29tcHV0ZWRGb250U2l6ZSoxLjUpICsgJ3B4J30sXG4gICAgICAgICAgICBcInRvcFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuYmFycmFnZVRvcCkgKyAncHgnfSxcbiAgICAgICAgICAgIFwibGVmdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuYmFycmFnZUxlZnQpICsgJ3B4J30sXG4gICAgICAgICAgICBcIi8qIOaXi+i9rOS4reW/g+eCueiuvuS4uue7hOS7tuS4reW/g++8jOehruS/neaoquWxj+aXi+i9rOS4jeWBj+S9jSAqL1xcbiAgICAgICAgICAgIHRyYW5zZm9ybU9yaWdpblwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuc2FmZVRleHRXaWR0aC8yKSArICdweCAnICsgKCh0aGlzLmNvbXB1dGVkRm9udFNpemUqMS41KS8yKSArICdweCd9LFxuICAgICAgICAgICAgXCJhbmltYXRpb25OYW1lXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kaXNwbGF5U3R5bGU9PT0nbGFuZHNjYXBlJz8nc2Nyb2xsLXZlcnRpY2FsLWZpeGVkJzonc2Nyb2xsLWhvcml6b250YWwtZml4ZWQnfSxcbiAgICAgICAgICAgIFwiYW5pbWF0aW9uRHVyYXRpb25cIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLmNvbXB1dGVkU3BlZWQpICsgJ3MnfSxcbiAgICAgICAgICAgIFwiYW5pbWF0aW9uVGltaW5nRnVuY3Rpb25cIjogXCJsaW5lYXJcIixcbiAgICAgICAgICAgIFwiYW5pbWF0aW9uSXRlcmF0aW9uQ291bnRcIjogLTFcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaXNDb2xvclBpY2tlclZpc2libGV9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImNvbG9yLXBpY2tlci1vdmVybGF5XCJcbiAgICAgIF0sXG4gICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgIFwiY2xpY2tcIjogXCJjbG9zZUNvbG9yUGlja2VyXCJcbiAgICAgIH0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImNvbG9yLXBpY2tlci1wYW5lbFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiY29sb3ItZ3JpZFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJyZXBlYXRcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImV4cFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMubWFpbkNvbG9yc30sXG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCJjb2xvclwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImNvbG9yLXN3YXRjaFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jb2xvcn1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5zZWxlY3RDb2xvcih0aGlzLmNvbG9yLGV2dCl9XG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYWNjZXNzLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1wYWdlXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2luZGV4JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbn0pO1xuJGFwcF9ib290c3RyYXAkKCdAYXBwLWNvbXBvbmVudC9pbmRleCcseyBwYWNrYWdlclZlcnNpb246IFFVSUNLQVBQX1RPT0xLSVRfVkVSU0lPTiB9KTsiXSwibmFtZXMiOlsiX3N5c3RlbSIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiZSIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiX2RlZmF1bHQiLCJleHBvcnRzIiwiZGF0YSIsImlzU2hvd2luZ0JhcnJhZ2UiLCJiYXJyYWdlVGV4dCIsImZvbnRTaXplIiwic3BlZWQiLCJ0ZXh0Q29sb3IiLCJiYWNrZ3JvdW5kQ29sb3IiLCJkaXNwbGF5U3R5bGUiLCJpc0NvbG9yUGlja2VyVmlzaWJsZSIsImNvbG9yUGlja2VyVGFyZ2V0IiwibWFpbkNvbG9ycyIsImxvZ2ljYWxTY3JlZW5IZWlnaHQiLCJvbkluaXQiLCJkZXZpY2UiLCJnZXRJbmZvIiwic3VjY2VzcyIsInNjcmVlbldpZHRoIiwic2NyZWVuSGVpZ2h0IiwiY29tcHV0ZWQiLCJjb21wdXRlZEZvbnRTaXplIiwicGFyc2VJbnQiLCJjb21wdXRlZFNwZWVkIiwicyIsImJhc2VEdXJhdGlvbiIsImxlbmd0aEZhY3RvciIsImxlbmd0aCIsInNhZmVUZXh0V2lkdGgiLCJsZW4iLCJiYXJyYWdlVG9wIiwiY29tcG9uZW50SGVpZ2h0IiwiYmFycmFnZUxlZnQiLCJvblRleHRDaGFuZ2UiLCJ2YWx1ZSIsIm9uRm9udFNpemVDaGFuZ2UiLCJwcm9ncmVzcyIsIm9uU3BlZWRDaGFuZ2UiLCJzZXRTdHlsZSIsInN0eWxlIiwib3BlbkNvbG9yUGlja2VyIiwidGFyZ2V0IiwiY2xvc2VDb2xvclBpY2tlciIsInNlbGVjdENvbG9yIiwiY29sb3IiLCJzaG93QmFycmFnZSIsImhpZGVCYXJyYWdlIl0sInNvdXJjZVJvb3QiOiIifQ==