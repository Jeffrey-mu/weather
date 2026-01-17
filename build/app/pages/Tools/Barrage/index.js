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
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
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
    logicalScreenHeight: 1334,
    logicalScreenWidth: 750
  },
  onShow() {
    this.$element('page-container').getBoundingClientRect({
      success: data => {
        this.logicalScreenHeight = data.height;
        this.logicalScreenWidth = data.width;
      },
      fail: (errorData, errorCode) => {
        console.error(`获取尺寸失败: ${errorCode}`);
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
      return this.logicalScreenWidth / 2 - this.safeTextWidth / 2;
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
  ".header-title": {
    "fontSize": "36px",
    "fontWeight": "bold",
    "width": "100%",
    "textAlign": "center",
    "paddingTop": "40px",
    "paddingRight": "0px",
    "paddingBottom": "40px",
    "paddingLeft": "0px",
    "color": "#333333"
  },
  ".preview-section": {
    "paddingTop": "0px",
    "paddingRight": "30px",
    "paddingBottom": "0px",
    "paddingLeft": "30px"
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
    "textAlign": "center"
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
  "attr": {
    "id": "page-container"
  },
  "classList": [
    "page-container"
  ],
  "id": "page-container",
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
            "transformOrigin": function () {return '' + (this.safeTextWidth/2) + 'px ' + ((this.computedFontSize*1.5)/2) + 'px'},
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLGdCQUFnQjtBQUNoQiw0QkFBNEIsaUNBQWlDO0FBQzdEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxPQUFPO0FBQ1A7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CO0FBQ3BCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw0QkFBNEI7QUFDNUI7QUFDQSx3Q0FBd0MsdUJBQXVCO0FBQy9EO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0RBQW9EO0FBQ3BELG1CQUFtQjtBQUNuQjtBQUNBLDhDQUE4QztBQUM5QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7VUNyWUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7Ozs7OztBQ3JCQSxtQkFBbUIsbUJBQU8sQ0FBQyxrNUVBQTh0QztBQUN6dkM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxtQkFBTyxDQUFDLHV4QkFBMFk7QUFDdGIsaUNBQWlDLG1CQUFPLENBQUMsK3lCQUFzWjtBQUMvYixDQUFDO0FBQ0QseUNBQXlDLGlCQUFpQixjQUF3QixFQUFFLEUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JhcnJhZ2UvaW5kZXgudXg/OWM0ZCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JhcnJhZ2UvaW5kZXgudXg/NDZiYyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JhcnJhZ2UvaW5kZXgudXg/MTY3MiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvd2VicGFjay9ib290c3RyYXA/N2Y4MCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JhcnJhZ2UvaW5kZXgudXg/ZWZkMyJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJwYWdlLWNvbnRhaW5lclwiIGlkPVwicGFnZS1jb250YWluZXJcIj5cbiAgICA8ZGl2IGlmPVwie3shaXNTaG93aW5nQmFycmFnZX19XCIgY2xhc3M9XCJzZXR0aW5ncy12aWV3XCI+XG4gICAgICA8ZGl2IGNsYXNzPVwicHJldmlldy1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwcmV2aWV3LWJveFwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tiYWNrZ3JvdW5kQ29sb3J9fTtcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cInByZXZpZXctdGV4dFwiIHN0eWxlPVwiY29sb3I6IHt7dGV4dENvbG9yfX07IGZvbnQtc2l6ZToge3tjb21wdXRlZEZvbnRTaXplIC8gNH19cHg7IGxpbmVzOiAxO1wiPui9u+S+v+W8ueW5lTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmdzLXBhbmVsXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZXR0aW5nLWl0ZW1cIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImxhYmVsXCI+5by55bmV5paH5a2XPC90ZXh0PlxuICAgICAgICAgIDxpbnB1dCBjbGFzcz1cImlucHV0LWZpZWxkXCIgdHlwZT1cInRleHRcIiB2YWx1ZT1cInt7YmFycmFnZVRleHR9fVwiIHBsYWNlaG9sZGVyPVwi6L6T5YWl5YaF5a65XCIgb25jaGFuZ2U9XCJvblRleHRDaGFuZ2VcIj48L2lucHV0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctaXRlbS1zbGlkZXJcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImxhYmVsXCI+5paH5a2X5aSn5bCPPC90ZXh0PlxuICAgICAgICAgIDxzbGlkZXIgY2xhc3M9XCJzbGlkZXJcIiBtaW49XCIxMDBcIiBtYXg9XCI2MDBcIiB2YWx1ZT1cInt7Zm9udFNpemV9fVwiIG9uY2hhbmdlPVwib25Gb250U2l6ZUNoYW5nZVwiPjwvc2xpZGVyPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctaXRlbS1zbGlkZXJcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImxhYmVsXCI+5pKt5pS+6YCf5bqmPC90ZXh0PlxuICAgICAgICAgIDxzbGlkZXIgY2xhc3M9XCJzbGlkZXJcIiBtaW49XCIxXCIgbWF4PVwiMTBcIiB2YWx1ZT1cInt7c3BlZWR9fVwiIG9uY2hhbmdlPVwib25TcGVlZENoYW5nZVwiPjwvc2xpZGVyPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNldHRpbmctaXRlbVwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWxcIj7mloflrZfpopzoibI8L3RleHQ+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvbG9yLWluZGljYXRvclwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3t0ZXh0Q29sb3J9fTtcIiBvbmNsaWNrPVwib3BlbkNvbG9yUGlja2VyKCd0ZXh0JylcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZXR0aW5nLWl0ZW1cIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImxhYmVsXCI+6IOM5pmv6aKc6ImyPC90ZXh0PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2xvci1pbmRpY2F0b3JcIiBzdHlsZT1cImJhY2tncm91bmQtY29sb3I6IHt7YmFja2dyb3VuZENvbG9yfX07XCIgb25jbGljaz1cIm9wZW5Db2xvclBpY2tlcignYmFja2dyb3VuZCcpXCI+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2V0dGluZy1pdGVtXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJsYWJlbFwiPuaYvuekuuagt+W8jzwvdGV4dD5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3R5bGUtc2VsZWN0b3JcIj5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwic3R5bGUtYnV0dG9uXCIgc3R5bGU9XCJiYWNrZ3JvdW5kLWNvbG9yOiB7e2Rpc3BsYXlTdHlsZSA9PT0gJ2xhbmRzY2FwZScgPyAnIzMzN2VmZicgOiAnI2YwZjJmNSd9fTsgY29sb3I6IHt7ZGlzcGxheVN0eWxlID09PSAnbGFuZHNjYXBlJyA/ICcjZmZmZmZmJyA6ICcjMzMzJ319O1wiIG9uY2xpY2s9XCJzZXRTdHlsZSgnbGFuZHNjYXBlJylcIj7mqKrlsY88L3RleHQ+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cInN0eWxlLWJ1dHRvblwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tkaXNwbGF5U3R5bGUgPT09ICdwb3J0cmFpdCcgPyAnIzMzN2VmZicgOiAnI2YwZjJmNSd9fTsgY29sb3I6IHt7ZGlzcGxheVN0eWxlID09PSAncG9ydHJhaXQnID8gJyNmZmZmZmYnIDogJyMzMzMnfX07XCIgb25jbGljaz1cInNldFN0eWxlKCdwb3J0cmFpdCcpXCI+56uW5bGPPC90ZXh0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWJ1dHRvbi1jb250YWluZXJcIj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJhY3Rpb24tYnV0dG9uXCIgb25jbGljaz1cInNob3dCYXJyYWdlXCI+5byA5aeL5bGV56S6PC90ZXh0PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5cbiAgICA8ZGl2IGVsc2UgY2xhc3M9XCJzaG93LXZpZXdcIiBzdHlsZT1cImJhY2tncm91bmQtY29sb3I6IHt7YmFja2dyb3VuZENvbG9yfX07XCIgb25jbGljaz1cImhpZGVCYXJyYWdlXCI+XG4gICAgICA8dGV4dCBcbiAgICAgICAgY2xhc3M9XCJiYXJyYWdlLXRleHRcIiBcbiAgICAgICAgc3R5bGU9XCJcbiAgICAgICAgICBjb2xvcjoge3t0ZXh0Q29sb3J9fTsgXG4gICAgICAgICAgZm9udC1zaXplOiB7e2NvbXB1dGVkRm9udFNpemV9fXB4OyBcbiAgICAgICAgICB3aWR0aDoge3tzYWZlVGV4dFdpZHRofX1weDtcbiAgICAgICAgICBoZWlnaHQ6IHt7Y29tcHV0ZWRGb250U2l6ZSAqIDEuNX19cHg7XG4gICAgICAgICAgdG9wOiB7e2JhcnJhZ2VUb3B9fXB4O1xuICAgICAgICAgIGxlZnQ6IHt7YmFycmFnZUxlZnR9fXB4O1xuICAgICAgICAgIHRyYW5zZm9ybS1vcmlnaW46IHt7c2FmZVRleHRXaWR0aCAvIDJ9fXB4IHt7IChjb21wdXRlZEZvbnRTaXplICogMS41KSAvIDIgfX1weDtcbiAgICAgICAgICBhbmltYXRpb24tbmFtZToge3tkaXNwbGF5U3R5bGUgPT09ICdsYW5kc2NhcGUnID8gJ3Njcm9sbC12ZXJ0aWNhbC1maXhlZCcgOiAnc2Nyb2xsLWhvcml6b250YWwtZml4ZWQnfX07IFxuICAgICAgICAgIGFuaW1hdGlvbi1kdXJhdGlvbjoge3tjb21wdXRlZFNwZWVkfX1zOyBcbiAgICAgICAgICBhbmltYXRpb24tdGltaW5nLWZ1bmN0aW9uOiBsaW5lYXI7IFxuICAgICAgICAgIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IGluZmluaXRlO1wiPlxuICAgICAgICAgIHt7YmFycmFnZVRleHR9fVxuICAgICAgPC90ZXh0PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBpZj1cInt7aXNDb2xvclBpY2tlclZpc2libGV9fVwiIGNsYXNzPVwiY29sb3ItcGlja2VyLW92ZXJsYXlcIiBvbmNsaWNrPVwiY2xvc2VDb2xvclBpY2tlclwiPlxuICAgICAgPGRpdiBjbGFzcz1cImNvbG9yLXBpY2tlci1wYW5lbFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29sb3ItZ3JpZFwiPlxuICAgICAgICAgIDxkaXYgZm9yPVwie3tjb2xvciBpbiBtYWluQ29sb3JzfX1cIiBjbGFzcz1cImNvbG9yLXN3YXRjaFwiIHN0eWxlPVwiYmFja2dyb3VuZC1jb2xvcjoge3tjb2xvcn19O1wiIG9uY2xpY2s9XCJzZWxlY3RDb2xvcihjb2xvcilcIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuaW1wb3J0IGRldmljZSBmcm9tICdAc3lzdGVtLmRldmljZSc7XG5pbXBvcnQgcHJvbXB0IGZyb20gJ0BzeXN0ZW0ucHJvbXB0JztcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhOiB7XG4gICAgaXNTaG93aW5nQmFycmFnZTogZmFsc2UsXG4gICAgYmFycmFnZVRleHQ6ICfmrKLov47kvb/nlKjovbvkvr/lvLnluZUnLFxuICAgIGZvbnRTaXplOiAyMDAsXG4gICAgc3BlZWQ6IDUsXG4gICAgdGV4dENvbG9yOiAnI0ZGRkZGRicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzAwMDAwMCcsXG4gICAgZGlzcGxheVN0eWxlOiAnbGFuZHNjYXBlJyxcbiAgICBpc0NvbG9yUGlja2VyVmlzaWJsZTogZmFsc2UsXG4gICAgY29sb3JQaWNrZXJUYXJnZXQ6ICcnLFxuICAgIG1haW5Db2xvcnM6IFsnI0ZGRkZGRicsICcjMDAwMDAwJywgJyNGNDQzMzYnLCAnI0U5MUU2MycsICcjOUMyN0IwJywgJyMzRjUxQjUnLCAnIzAzQTlGNCcsICcjMDA5Njg4JywgJyM4QkMzNEEnLCAnI0ZGRUIzQicsICcjRkY5ODAwJywgJyNGRjU3MjInLCAnIzc5NTU0OCcsICcjNjA3RDhCJywgJyM5RTlFOUUnLCAnIzRDQUY1MCcsICcjQ0REQzM5JywgJyNGRkMxMDcnLCAnI0ZGNDA4MScsICcjMDBCQ0Q0J10sXG4gICAgbG9naWNhbFNjcmVlbkhlaWdodDogMTMzNCxcbiAgICBsb2dpY2FsU2NyZWVuV2lkdGg6IDc1MFxuICB9LFxuICBvblNob3coKSB7XG4gICAgLy8g6I635Y+W57uE5Lu25bC65a+45Lul6YCC6YWN5LiN5ZCM5bGP5bmVXG4gICAgdGhpcy4kZWxlbWVudCgncGFnZS1jb250YWluZXInKS5nZXRCb3VuZGluZ0NsaWVudFJlY3Qoe1xuICAgICAgc3VjY2VzczogKGRhdGEpID0+IHtcbiAgICAgICAgdGhpcy5sb2dpY2FsU2NyZWVuSGVpZ2h0ID0gZGF0YS5oZWlnaHQ7XG4gICAgICAgIHRoaXMubG9naWNhbFNjcmVlbldpZHRoID0gZGF0YS53aWR0aDtcbiAgICAgIH0sXG4gICAgICBmYWlsOiAoZXJyb3JEYXRhLCBlcnJvckNvZGUpID0+IHtcbiAgICAgICAgY29uc29sZS5lcnJvcihg6I635Y+W5bC65a+45aSx6LSlOiAke2Vycm9yQ29kZX1gKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSxcbiAgY29tcHV0ZWQ6IHtcbiAgICBjb21wdXRlZEZvbnRTaXplKCkgeyByZXR1cm4gcGFyc2VJbnQodGhpcy5mb250U2l6ZSkgfHwgMjAwOyB9LFxuICAgIGNvbXB1dGVkU3BlZWQoKSB7XG4gICAgICBjb25zdCBzID0gcGFyc2VJbnQodGhpcy5zcGVlZCkgfHwgNTtcbiAgICAgIGNvbnN0IGJhc2VEdXJhdGlvbiA9ICgxMSAtIHMpICogMS41O1xuICAgICAgY29uc3QgbGVuZ3RoRmFjdG9yID0gKHRoaXMuYmFycmFnZVRleHQubGVuZ3RoICogdGhpcy5jb21wdXRlZEZvbnRTaXplKSAvIDUwMDtcbiAgICAgIHJldHVybiBiYXNlRHVyYXRpb24gKyBsZW5ndGhGYWN0b3I7XG4gICAgfSxcbiAgICBzYWZlVGV4dFdpZHRoKCkge1xuICAgICAgY29uc3QgbGVuID0gKHRoaXMuYmFycmFnZVRleHQgfHwgJycpLmxlbmd0aCB8fCAxO1xuICAgICAgcmV0dXJuIHRoaXMuY29tcHV0ZWRGb250U2l6ZSAqIGxlbiAqIDEuMjtcbiAgICB9LFxuICAgIGJhcnJhZ2VUb3AoKSB7XG4gICAgICBjb25zdCBjb21wb25lbnRIZWlnaHQgPSB0aGlzLmNvbXB1dGVkRm9udFNpemUgKiAxLjU7XG4gICAgICByZXR1cm4gKHRoaXMubG9naWNhbFNjcmVlbkhlaWdodCAvIDIpIC0gKGNvbXBvbmVudEhlaWdodCAvIDIpO1xuICAgIH0sXG4gICAgYmFycmFnZUxlZnQoKSB7XG4gICAgICByZXR1cm4gKHRoaXMubG9naWNhbFNjcmVlbldpZHRoIC8gMikgLSAodGhpcy5zYWZlVGV4dFdpZHRoIC8gMik7XG4gICAgfVxuICB9LFxuICBvblRleHRDaGFuZ2UoZSkgeyB0aGlzLmJhcnJhZ2VUZXh0ID0gZS52YWx1ZTsgfSxcbiAgb25Gb250U2l6ZUNoYW5nZShlKSB7IHRoaXMuZm9udFNpemUgPSBlLnByb2dyZXNzOyB9LFxuICBvblNwZWVkQ2hhbmdlKGUpIHsgdGhpcy5zcGVlZCA9IGUucHJvZ3Jlc3M7IH0sXG4gIHNldFN0eWxlKHN0eWxlKSB7IHRoaXMuZGlzcGxheVN0eWxlID0gc3R5bGU7IH0sXG4gIG9wZW5Db2xvclBpY2tlcih0YXJnZXQpIHtcbiAgICB0aGlzLmNvbG9yUGlja2VyVGFyZ2V0ID0gdGFyZ2V0O1xuICAgIHRoaXMuaXNDb2xvclBpY2tlclZpc2libGUgPSB0cnVlO1xuICB9LFxuICBjbG9zZUNvbG9yUGlja2VyKCkgeyB0aGlzLmlzQ29sb3JQaWNrZXJWaXNpYmxlID0gZmFsc2U7IH0sXG4gIHNlbGVjdENvbG9yKGNvbG9yKSB7XG4gICAgaWYgKHRoaXMuY29sb3JQaWNrZXJUYXJnZXQgPT09ICd0ZXh0JykgdGhpcy50ZXh0Q29sb3IgPSBjb2xvcjtcbiAgICBlbHNlIHRoaXMuYmFja2dyb3VuZENvbG9yID0gY29sb3I7XG4gICAgdGhpcy5jbG9zZUNvbG9yUGlja2VyKCk7XG4gIH0sXG4gIHNob3dCYXJyYWdlKCkgeyB0aGlzLmlzU2hvd2luZ0JhcnJhZ2UgPSB0cnVlOyB9LFxuICBoaWRlQmFycmFnZSgpIHsgdGhpcy5pc1Nob3dpbmdCYXJyYWdlID0gZmFsc2U7IH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGU+XG4ucGFnZS1jb250YWluZXIge1xuICBmbGV4OiAxO1xufVxuLnNldHRpbmdzLXZpZXcge1xuICBmbGV4OiAxO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjBmMmY1O1xufVxuLmhlYWRlci10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMzZweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIHdpZHRoOiAxMDAlO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDQwcHggMDtcbiAgY29sb3I6ICMzMzM7XG59XG4ucHJldmlldy1zZWN0aW9uIHtcbiAgcGFkZGluZzogMCAzMHB4O1xufVxuLnByZXZpZXctYm94IHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTgwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuLnNldHRpbmdzLXBhbmVsIHtcbiAgbWFyZ2luOiAyMHB4O1xuICBwYWRkaW5nOiAwIDMwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDI0cHg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG4uc2V0dGluZy1pdGVtLCAuc2V0dGluZy1pdGVtLXNsaWRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogMzBweCAwO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2YwZjBmMDtcbn1cbi5sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgY29sb3I6ICMzMzM7XG4gIHdpZHRoOiAxNTBweDtcbn1cbi5pbnB1dC1maWVsZCB7XG4gIGZsZXg6IDE7XG4gIHRleHQtYWxpZ246IHJpZ2h0O1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjNjY2O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xuICBwYWRkaW5nOiA4cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xufVxuLnNsaWRlciB7XG4gIGZsZXg6IDE7XG4gIG1hcmdpbjogMCAyMHB4O1xufVxuLmNvbG9yLWluZGljYXRvciB7XG4gIHdpZHRoOiA1MHB4O1xuICBoZWlnaHQ6IDUwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDI1cHg7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNlZWU7XG59XG4uc3R5bGUtc2VsZWN0b3Ige1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xufVxuLnN0eWxlLWJ1dHRvbiB7XG4gIHBhZGRpbmc6IDEycHggMjRweDtcbiAgZm9udC1zaXplOiAyNHB4O1xuICBib3JkZXItcmFkaXVzOiAzMHB4O1xuICBtYXJnaW4tbGVmdDogMTVweDtcbn1cbi5hY3Rpb24tYnV0dG9uLWNvbnRhaW5lciB7XG4gIHBhZGRpbmc6IDQwcHg7XG59XG4uYWN0aW9uLWJ1dHRvbiB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDkwcHg7XG4gIGxpbmUtaGVpZ2h0OiA5MHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiAjZmZmZmZmO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzM3ZWZmO1xuICBib3JkZXItcmFkaXVzOiA0NXB4O1xufVxuLnNob3ctdmlldyB7XG4gIGZsZXg6IDE7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cbi5iYXJyYWdlLXRleHQge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gIGxpbmVzOiAxO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5Aa2V5ZnJhbWVzIHNjcm9sbC1ob3Jpem9udGFsLWZpeGVkIHtcbiAgMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoODAwcHgpOyB9XG4gIDEwMCUgeyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoLTEwMCUpOyB9XG59XG5Aa2V5ZnJhbWVzIHNjcm9sbC12ZXJ0aWNhbC1maXhlZCB7XG4gIDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDIwMDBweCkgcm90YXRlKDkwZGVnKTsgfVxuICAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0xMDAlKSByb3RhdGUoOTBkZWcpOyB9XG59XG4uY29sb3ItcGlja2VyLW92ZXJsYXkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIGJvdHRvbTogMDtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLCAwLCAwLCAwLjYpO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbi5jb2xvci1waWNrZXItcGFuZWwge1xuICB3aWR0aDogNjAwcHg7XG4gIHBhZGRpbmc6IDQwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDMycHg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG4uY29sb3ItZ3JpZCB7XG4gIGZsZXgtZGlyZWN0aW9uOiByb3c7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG4uY29sb3Itc3dhdGNoIHtcbiAgd2lkdGg6IDgwcHg7XG4gIGhlaWdodDogODBweDtcbiAgYm9yZGVyLXJhZGl1czogNDBweDtcbiAgbWFyZ2luOiAxNXB4O1xuICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xufVxuPC9zdHlsZT4iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIucGFnZS1jb250YWluZXJcIjoge1xuICAgIFwiZmxleFwiOiAxXG4gIH0sXG4gIFwiLnNldHRpbmdzLXZpZXdcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2YwZjJmNVwiXG4gIH0sXG4gIFwiLmhlYWRlci10aXRsZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjM2cHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcInRleHRBbGlnblwiOiBcImNlbnRlclwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIlxuICB9LFxuICBcIi5wcmV2aWV3LXNlY3Rpb25cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIucHJldmlldy1ib3hcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxODBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcIm92ZXJmbG93XCI6IFwiaGlkZGVuXCJcbiAgfSxcbiAgXCIuc2V0dGluZ3MtcGFuZWxcIjoge1xuICAgIFwibWFyZ2luVG9wXCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5MZWZ0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyNHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIuc2V0dGluZy1pdGVtXCI6IHtcbiAgICBcImRpc3BsYXlcIjogXCJmbGV4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwicm93XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjBweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2YwZjBmMFwiXG4gIH0sXG4gIFwiLnNldHRpbmctaXRlbS1zbGlkZXJcIjoge1xuICAgIFwiZGlzcGxheVwiOiBcImZsZXhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJyb3dcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZjBmMGYwXCJcbiAgfSxcbiAgXCIubGFiZWxcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcIndpZHRoXCI6IFwiMTUwcHhcIlxuICB9LFxuICBcIi5pbnB1dC1maWVsZFwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJyaWdodFwiLFxuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmNWY1ZjVcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI4cHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjEycHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI4cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMTJweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiOHB4XCJcbiAgfSxcbiAgXCIuc2xpZGVyXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcIm1hcmdpblRvcFwiOiBcIjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuY29sb3ItaW5kaWNhdG9yXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNTBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNTBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjVweFwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclJpZ2h0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJMZWZ0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiYm9yZGVyUmlnaHRDb2xvclwiOiBcIiNlZWVlZWVcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiYm9yZGVyTGVmdENvbG9yXCI6IFwiI2VlZWVlZVwiXG4gIH0sXG4gIFwiLnN0eWxlLXNlbGVjdG9yXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJyb3dcIlxuICB9LFxuICBcIi5zdHlsZS1idXR0b25cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjEycHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjI0cHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMnB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjI0cHhcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzBweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjE1cHhcIlxuICB9LFxuICBcIi5hY3Rpb24tYnV0dG9uLWNvbnRhaW5lclwiOiB7XG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiXG4gIH0sXG4gIFwiLmFjdGlvbi1idXR0b25cIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCI5MHB4XCIsXG4gICAgXCJsaW5lSGVpZ2h0XCI6IFwiOTBweFwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMzMzdlZmZcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjQ1cHhcIlxuICB9LFxuICBcIi5zaG93LXZpZXdcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwib3ZlcmZsb3dcIjogXCJoaWRkZW5cIixcbiAgICBcInBvc2l0aW9uXCI6IFwicmVsYXRpdmVcIlxuICB9LFxuICBcIi5iYXJyYWdlLXRleHRcIjoge1xuICAgIFwicG9zaXRpb25cIjogXCJhYnNvbHV0ZVwiLFxuICAgIFwid2hpdGVTcGFjZVwiOiBcIm5vd3JhcFwiLFxuICAgIFwibGluZXNcIjogMSxcbiAgICBcInRleHRBbGlnblwiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiQEtFWUZSQU1FU1wiOiB7XG4gICAgXCJzY3JvbGwtaG9yaXpvbnRhbC1maXhlZFwiOiBbXG4gICAgICB7XG4gICAgICAgIFwidHJhbnNmb3JtXCI6IFwie1xcXCJ0cmFuc2xhdGVYXFxcIjpcXFwiODAwcHhcXFwifVwiLFxuICAgICAgICBcInRpbWVcIjogMFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJ0cmFuc2Zvcm1cIjogXCJ7XFxcInRyYW5zbGF0ZVhcXFwiOlxcXCItMTAwJVxcXCJ9XCIsXG4gICAgICAgIFwidGltZVwiOiAxMDBcbiAgICAgIH1cbiAgICBdLFxuICAgIFwic2Nyb2xsLXZlcnRpY2FsLWZpeGVkXCI6IFtcbiAgICAgIHtcbiAgICAgICAgXCJ0cmFuc2Zvcm1cIjogXCJ7XFxcInRyYW5zbGF0ZVlcXFwiOlxcXCIyMDAwcHhcXFwiLFxcXCJyb3RhdGVcXFwiOlxcXCI5MGRlZ1xcXCJ9XCIsXG4gICAgICAgIFwidGltZVwiOiAwXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcInRyYW5zZm9ybVwiOiBcIntcXFwidHJhbnNsYXRlWVxcXCI6XFxcIi0xMDAlXFxcIixcXFwicm90YXRlXFxcIjpcXFwiOTBkZWdcXFwifVwiLFxuICAgICAgICBcInRpbWVcIjogMTAwXG4gICAgICB9XG4gICAgXVxuICB9LFxuICBcIi5jb2xvci1waWNrZXItb3ZlcmxheVwiOiB7XG4gICAgXCJwb3NpdGlvblwiOiBcImFic29sdXRlXCIsXG4gICAgXCJ0b3BcIjogXCIwcHhcIixcbiAgICBcImxlZnRcIjogXCIwcHhcIixcbiAgICBcInJpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJib3R0b21cIjogXCIwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMCwwLDAsMC42KVwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5jb2xvci1waWNrZXItcGFuZWxcIjoge1xuICAgIFwid2lkdGhcIjogXCI2MDBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjQwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMycHhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIlxuICB9LFxuICBcIi5jb2xvci1ncmlkXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJyb3dcIixcbiAgICBcImZsZXhXcmFwXCI6IFwid3JhcFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5jb2xvci1zd2F0Y2hcIjoge1xuICAgIFwid2lkdGhcIjogXCI4MHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI4MHB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxNXB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjE1cHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjE1cHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIxNXB4XCIsXG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyUmlnaHRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckxlZnRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJSaWdodENvbG9yXCI6IFwiI2RkZGRkZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJMZWZ0Q29sb3JcIjogXCIjZGRkZGRkXCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcInR5cGVcIjogXCJkaXZcIixcbiAgXCJhdHRyXCI6IHtcbiAgICBcImlkXCI6IFwicGFnZS1jb250YWluZXJcIlxuICB9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJwYWdlLWNvbnRhaW5lclwiXG4gIF0sXG4gIFwiaWRcIjogXCJwYWdlLWNvbnRhaW5lclwiLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAhdGhpcy5pc1Nob3dpbmdCYXJyYWdlfSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJzZXR0aW5ncy12aWV3XCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInByZXZpZXctc2VjdGlvblwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicHJldmlldy1ib3hcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuYmFja2dyb3VuZENvbG9yfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6L275L6/5by55bmVXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwicHJldmlldy10ZXh0XCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudGV4dENvbG9yfSxcbiAgICAgICAgICAgICAgICAgICAgXCJmb250U2l6ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuY29tcHV0ZWRGb250U2l6ZS80KSArICdweCd9LFxuICAgICAgICAgICAgICAgICAgICBcImxpbmVzXCI6IDFcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJzZXR0aW5ncy1wYW5lbFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic2V0dGluZy1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuW8ueW5leaWh+Wtl1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImlucHV0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmJhcnJhZ2VUZXh0fSxcbiAgICAgICAgICAgICAgICAgICAgXCJwbGFjZWhvbGRlclwiOiBcIui+k+WFpeWGheWuuVwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImlucHV0LWZpZWxkXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiY2hhbmdlXCI6IFwib25UZXh0Q2hhbmdlXCJcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInNldHRpbmctaXRlbS1zbGlkZXJcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5paH5a2X5aSn5bCPXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibGFiZWxcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwic2xpZGVyXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcIm1pblwiOiBcIjEwMFwiLFxuICAgICAgICAgICAgICAgICAgICBcIm1heFwiOiBcIjYwMFwiLFxuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5mb250U2l6ZX1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwic2xpZGVyXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiY2hhbmdlXCI6IFwib25Gb250U2l6ZUNoYW5nZVwiXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzZXR0aW5nLWl0ZW0tc2xpZGVyXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaSreaUvumAn+W6plwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInNsaWRlclwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJtaW5cIjogXCIxXCIsXG4gICAgICAgICAgICAgICAgICAgIFwibWF4XCI6IFwiMTBcIixcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuc3BlZWR9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInNsaWRlclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNoYW5nZVwiOiBcIm9uU3BlZWRDaGFuZ2VcIlxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic2V0dGluZy1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaWh+Wtl+minOiJslwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImNvbG9yLWluZGljYXRvclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy50ZXh0Q29sb3J9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMub3BlbkNvbG9yUGlja2VyKCd0ZXh0JyxldnQpfVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic2V0dGluZy1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuiDjOaZr+minOiJslwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImNvbG9yLWluZGljYXRvclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5iYWNrZ3JvdW5kQ29sb3J9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMub3BlbkNvbG9yUGlja2VyKCdiYWNrZ3JvdW5kJyxldnQpfVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic2V0dGluZy1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaYvuekuuagt+W8j1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInN0eWxlLXNlbGVjdG9yXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaoquWxj1wiXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcInN0eWxlLWJ1dHRvblwiXG4gICAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kaXNwbGF5U3R5bGU9PT0nbGFuZHNjYXBlJz8nIzMzN2VmZic6JyNmMGYyZjUnfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiY29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmRpc3BsYXlTdHlsZT09PSdsYW5kc2NhcGUnPycjZmZmZmZmJzonIzMzMyd9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMuc2V0U3R5bGUoJ2xhbmRzY2FwZScsZXZ0KX1cbiAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLnq5blsY9cIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzdHlsZS1idXR0b25cIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJzdHlsZVwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGlzcGxheVN0eWxlPT09J3BvcnRyYWl0Jz8nIzMzN2VmZic6JyNmMGYyZjUnfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiY29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmRpc3BsYXlTdHlsZT09PSdwb3J0cmFpdCc/JyNmZmZmZmYnOicjMzMzJ31cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5zZXRTdHlsZSgncG9ydHJhaXQnLGV2dCl9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiYWN0aW9uLWJ1dHRvbi1jb250YWluZXJcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5byA5aeL5bGV56S6XCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiYWN0aW9uLWJ1dHRvblwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IFwic2hvd0JhcnJhZ2VcIlxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAhKCF0aGlzLmlzU2hvd2luZ0JhcnJhZ2UpfSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJzaG93LXZpZXdcIlxuICAgICAgXSxcbiAgICAgIFwic3R5bGVcIjoge1xuICAgICAgICBcImJhY2tncm91bmRDb2xvclwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuYmFja2dyb3VuZENvbG9yfVxuICAgICAgfSxcbiAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgXCJjbGlja1wiOiBcImhpZGVCYXJyYWdlXCJcbiAgICAgIH0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuYmFycmFnZVRleHR9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImJhcnJhZ2UtdGV4dFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgICAgIFwiY29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRleHRDb2xvcn0sXG4gICAgICAgICAgICBcImZvbnRTaXplXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5jb21wdXRlZEZvbnRTaXplKSArICdweCd9LFxuICAgICAgICAgICAgXCJ3aWR0aFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuc2FmZVRleHRXaWR0aCkgKyAncHgnfSxcbiAgICAgICAgICAgIFwiaGVpZ2h0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5jb21wdXRlZEZvbnRTaXplKjEuNSkgKyAncHgnfSxcbiAgICAgICAgICAgIFwidG9wXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5iYXJyYWdlVG9wKSArICdweCd9LFxuICAgICAgICAgICAgXCJsZWZ0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5iYXJyYWdlTGVmdCkgKyAncHgnfSxcbiAgICAgICAgICAgIFwidHJhbnNmb3JtT3JpZ2luXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5zYWZlVGV4dFdpZHRoLzIpICsgJ3B4ICcgKyAoKHRoaXMuY29tcHV0ZWRGb250U2l6ZSoxLjUpLzIpICsgJ3B4J30sXG4gICAgICAgICAgICBcImFuaW1hdGlvbk5hbWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmRpc3BsYXlTdHlsZT09PSdsYW5kc2NhcGUnPydzY3JvbGwtdmVydGljYWwtZml4ZWQnOidzY3JvbGwtaG9yaXpvbnRhbC1maXhlZCd9LFxuICAgICAgICAgICAgXCJhbmltYXRpb25EdXJhdGlvblwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuY29tcHV0ZWRTcGVlZCkgKyAncyd9LFxuICAgICAgICAgICAgXCJhbmltYXRpb25UaW1pbmdGdW5jdGlvblwiOiBcImxpbmVhclwiLFxuICAgICAgICAgICAgXCJhbmltYXRpb25JdGVyYXRpb25Db3VudFwiOiAtMVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5pc0NvbG9yUGlja2VyVmlzaWJsZX0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiY29sb3ItcGlja2VyLW92ZXJsYXlcIlxuICAgICAgXSxcbiAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgXCJjbGlja1wiOiBcImNsb3NlQ29sb3JQaWNrZXJcIlxuICAgICAgfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiY29sb3ItcGlja2VyLXBhbmVsXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJjb2xvci1ncmlkXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcInJlcGVhdFwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiZXhwXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5tYWluQ29sb3JzfSxcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcImNvbG9yXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiY29sb3Itc3dhdGNoXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcInN0eWxlXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmNvbG9yfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLnNlbGVjdENvbG9yKHRoaXMuY29sb3IsZXZ0KX1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfc3lzdGVtMiIsImUiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsImRhdGEiLCJpc1Nob3dpbmdCYXJyYWdlIiwiYmFycmFnZVRleHQiLCJmb250U2l6ZSIsInNwZWVkIiwidGV4dENvbG9yIiwiYmFja2dyb3VuZENvbG9yIiwiZGlzcGxheVN0eWxlIiwiaXNDb2xvclBpY2tlclZpc2libGUiLCJjb2xvclBpY2tlclRhcmdldCIsIm1haW5Db2xvcnMiLCJsb2dpY2FsU2NyZWVuSGVpZ2h0IiwibG9naWNhbFNjcmVlbldpZHRoIiwib25TaG93IiwiJGVsZW1lbnQiLCJnZXRCb3VuZGluZ0NsaWVudFJlY3QiLCJzdWNjZXNzIiwiaGVpZ2h0Iiwid2lkdGgiLCJmYWlsIiwiZXJyb3JEYXRhIiwiZXJyb3JDb2RlIiwiY29uc29sZSIsImVycm9yIiwiY29tcHV0ZWQiLCJjb21wdXRlZEZvbnRTaXplIiwicGFyc2VJbnQiLCJjb21wdXRlZFNwZWVkIiwicyIsImJhc2VEdXJhdGlvbiIsImxlbmd0aEZhY3RvciIsImxlbmd0aCIsInNhZmVUZXh0V2lkdGgiLCJsZW4iLCJiYXJyYWdlVG9wIiwiY29tcG9uZW50SGVpZ2h0IiwiYmFycmFnZUxlZnQiLCJvblRleHRDaGFuZ2UiLCJ2YWx1ZSIsIm9uRm9udFNpemVDaGFuZ2UiLCJwcm9ncmVzcyIsIm9uU3BlZWRDaGFuZ2UiLCJzZXRTdHlsZSIsInN0eWxlIiwib3BlbkNvbG9yUGlja2VyIiwidGFyZ2V0IiwiY2xvc2VDb2xvclBpY2tlciIsInNlbGVjdENvbG9yIiwiY29sb3IiLCJzaG93QmFycmFnZSIsImhpZGVCYXJyYWdlIl0sInNvdXJjZVJvb3QiOiIifQ==