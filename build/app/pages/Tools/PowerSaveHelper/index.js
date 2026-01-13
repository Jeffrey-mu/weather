(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.device"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
var _system3 = _interopRequireDefault($app_require$("@app-module/system.brightness"));
var _system4 = _interopRequireDefault($app_require$("@app-module/system.bluetooth"));
var _system5 = _interopRequireDefault($app_require$("@app-module/system.volume"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      deviceInfo: {
        brand: 'vivo',
        versionName: '11',
        screenWidth: '1080',
        screenHeight: '2340',
        language: 'zh'
      },
      powerStates: {
        bluetooth: false,
        brightness: true,
        volume: true
      }
    };
  },
  onInit() {
    this.getDeviceInfo();
    this.checkInitialBrightness();
    this.checkInitialBluetoothState();
  },
  getDeviceInfo() {
    const that = this;
    _system.default.getInfo({
      success: function (data) {
        that.deviceInfo = {
          brand: data.brand,
          versionName: data.osVersionName,
          screenWidth: data.screenWidth,
          screenHeight: data.screenHeight,
          language: data.language
        };
      },
      fail: function (data, code) {
        console.log(`handling fail, code = ${code}`);
      }
    });
  },
  checkInitialBrightness() {
    const that = this;
    _system3.default.getValue({
      success: function (data) {
        that.powerStates.brightness = data.value > 128;
      }
    });
  },
  checkInitialBluetoothState() {
    const that = this;
    _system4.default.getAdapterState({
      success: function (data) {
        this.powerStates.bluetooth = data.available;
        console.log(`蓝牙状态: 可用=${data.available}, 搜索中=${data.discovering}`);
        if (!data.available) {
          _system2.default.showToast({
            message: '请先开启手机蓝牙'
          });
        }
      },
      fail: function (data, code) {
        console.log(`获取失败, 错误码 = ${code}`);
      }
    });
  },
  onActionClick(action) {
    switch (action) {
      case '亮度':
        const targetValue = this.powerStates.brightness ? 51 : 204;
        const message = this.powerStates.brightness ? '屏幕亮度已调暗' : '屏幕亮度已调亮';
        _system3.default.setValue({
          value: targetValue,
          success: () => {
            this.powerStates.brightness = !this.powerStates.brightness;
          },
          fail: (data, code) => {}
        });
        break;
      case '蓝牙':
        if (this.powerStates.bluetooth) {
          _system4.default.closeAdapter({
            operateAdapter: true,
            success: () => {
              this.powerStates.bluetooth = false;
            },
            fail: (data, code) => {}
          });
        } else {
          _system4.default.openAdapter({
            operateAdapter: true,
            success: () => {
              this.powerStates.bluetooth = true;
            },
            fail: (data, code) => {}
          });
        }
        break;
      case '音量':
        const targetVolume = this.powerStates.volume ? 0.0 : 0.7;
        const volumeMessage = this.powerStates.volume ? '已静音' : '已取消静音';
        _system5.default.setMediaValue({
          value: targetVolume,
          success: () => {
            this.powerStates.volume = !this.powerStates.volume;
            _system2.default.showToast({
              message: volumeMessage
            });
          },
          fail: (data, code) => {
            console.log(`setMediaValue fail, code = ${code}`);
            _system2.default.showToast({
              message: '音量设置失败'
            });
          }
        });
        break;
    }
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".powersave-page": {
    "flex": 1,
    "flexDirection": "column",
    "backgroundColor": "#f7f8fa",
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px"
  },
  ".info-card": {
    "width": "100%",
    "backgroundColor": "#ffffff",
    "borderRadius": "20px",
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "30px",
    "paddingLeft": "30px",
    "marginBottom": "20px",
    "flexDirection": "column"
  },
  ".actions-card": {
    "width": "100%",
    "backgroundColor": "#ffffff",
    "borderRadius": "20px",
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "30px",
    "paddingLeft": "30px",
    "marginBottom": "20px",
    "flexDirection": "column"
  },
  ".card-title": {
    "fontSize": "32px",
    "fontWeight": "bold",
    "color": "#333333",
    "marginBottom": "30px"
  },
  ".device-main-info": {
    "alignItems": "center",
    "justifyContent": "center",
    "marginBottom": "40px"
  },
  ".device-icon": {
    "width": "100px",
    "height": "100px",
    "marginRight": "30px"
  },
  ".device-text": {
    "flexDirection": "column"
  },
  ".device-brand": {
    "fontSize": "36px",
    "color": "#333333"
  },
  ".device-os": {
    "fontSize": "28px",
    "color": "#888888"
  },
  ".device-stats": {
    "justifyContent": "space-around"
  },
  ".stat-item": {
    "flexDirection": "column",
    "alignItems": "center"
  },
  ".stat-value": {
    "fontSize": "32px",
    "color": "#007bff",
    "fontWeight": "bold"
  },
  ".stat-label": {
    "fontSize": "24px",
    "color": "#888888",
    "marginTop": "10px"
  },
  ".action-icons": {
    "justifyContent": "space-around",
    "marginBottom": "30px"
  },
  ".action-item": {
    "flexDirection": "column",
    "alignItems": "center"
  },
  ".icon-background": {
    "width": "120px",
    "height": "120px",
    "borderRadius": "60px",
    "marginBottom": "15px",
    "backgroundColor": "#f0f0f0",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".powersave-page .active": {
    "backgroundColor": "#007bff",
    "_meta": {
      "ruleDef": [
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "powersave-page"
        },
        {
          "t": "d"
        },
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "active"
        }
      ]
    }
  },
  ".action-icon": {
    "width": "60px",
    "height": "60px"
  },
  ".action-label": {
    "fontSize": "28px",
    "color": "#666666"
  },
  ".action-links": {
    "justifyContent": "space-between"
  },
  ".link-item": {
    "width": "48%",
    "position": "relative"
  },
  ".link-image": {
    "width": "100%",
    "height": "150px",
    "borderRadius": "15px"
  },
  ".link-text": {
    "position": "absolute",
    "left": "20px",
    "bottom": "20px",
    "fontSize": "28px",
    "color": "#ffffff",
    "fontWeight": "bold"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page&":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "powersave-page"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "info-card"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "手机信息"
          },
          "classList": [
            "card-title"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "device-main-info"
          ],
          "children": [
            {
              "type": "image",
              "attr": {
                "src": "/app/assets/images/icon/powersave-device.png"
              },
              "classList": [
                "device-icon"
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "device-text"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.deviceInfo.brand}
                  },
                  "classList": [
                    "device-brand"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return '' + 'android ' + (this.deviceInfo.versionName)}
                  },
                  "classList": [
                    "device-os"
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
            "device-stats"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "stat-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.deviceInfo.screenWidth}
                  },
                  "classList": [
                    "stat-value"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "屏幕宽度"
                  },
                  "classList": [
                    "stat-label"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "stat-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.deviceInfo.screenHeight}
                  },
                  "classList": [
                    "stat-value"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "屏幕高度"
                  },
                  "classList": [
                    "stat-label"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "stat-item"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.deviceInfo.language}
                  },
                  "classList": [
                    "stat-value"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "系统语言"
                  },
                  "classList": [
                    "stat-label"
                  ]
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
        "actions-card"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "开启省电"
          },
          "classList": [
            "card-title"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "action-icons"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "action-item"
              ],
              "events": {
                "click": function (evt) { return this.onActionClick('蓝牙',evt)}
              },
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['icon-background', this.powerStates.bluetooth?' active':'']},
                  "children": [
                    {
                      "type": "image",
                      "attr": {
                        "src": "/app/assets/images/icon/tools/bluetooh.png"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    }
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "蓝牙"
                  },
                  "classList": [
                    "action-label"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "action-item"
              ],
              "events": {
                "click": function (evt) { return this.onActionClick('亮度',evt)}
              },
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['icon-background', this.powerStates.brightness?' active':'']},
                  "children": [
                    {
                      "type": "image",
                      "attr": {
                        "src": "/app/assets/images/icon/tools/brightness.png"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    }
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "亮度"
                  },
                  "classList": [
                    "action-label"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "action-item"
              ],
              "events": {
                "click": function (evt) { return this.onActionClick('音量',evt)}
              },
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['icon-background', this.powerStates.volume?' active':'']},
                  "children": [
                    {
                      "type": "image",
                      "attr": {
                        "src": "/app/assets/images/icon/tools/volume.png"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    }
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "音量"
                  },
                  "classList": [
                    "action-label"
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
            "action-links"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "link-item"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": "/app/assets/images/powersave-tips.jpg"
                  },
                  "classList": [
                    "link-image"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "省电技巧"
                  },
                  "classList": [
                    "link-text"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "link-item"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": "/app/assets/images/powersave-maintenance.jpg"
                  },
                  "classList": [
                    "link-image"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "电池保养"
                  },
                  "classList": [
                    "link-text"
                  ]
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
/*!******************************************************************!*\
  !*** ./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page ***!
  \******************************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSaveHelper/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7Ozs7O0FDakpBO0FBQ0E7QUFDQSxZQUFZO0FBQ1o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsZ0JBQWdCO0FBQ2hCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxXQUFXO0FBQ1g7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxvQkFBb0I7QUFDcEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGVBQWU7QUFDZjtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxtQkFBbUI7QUFDbkI7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxtQkFBbUI7QUFDbkI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLG9CQUFvQjtBQUNwQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwwQ0FBMEM7QUFDMUMsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwwQ0FBMEM7QUFDMUMsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwwQ0FBMEM7QUFDMUMsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLGdCQUFnQjtBQUNoQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsV0FBVztBQUNYO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0Esb0JBQW9CO0FBQ3BCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCO0FBQzVCLDRDQUE0QyxvRUFBb0U7QUFDaEg7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHVCQUF1QjtBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCO0FBQzVCLDRDQUE0QyxxRUFBcUU7QUFDakg7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHVCQUF1QjtBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLDBDQUEwQztBQUMxQyxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsNEJBQTRCO0FBQzVCLDRDQUE0QyxpRUFBaUU7QUFDN0c7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHVCQUF1QjtBQUN2QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxvQkFBb0I7QUFDcEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCO0FBQ3hCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUI7QUFDbkI7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7O1VDMVdBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7Ozs7Ozs7QUNyQkEsbUJBQW1CLG1CQUFPLENBQUMsMDVFQUE4dEM7QUFDenZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQywreEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLDBrQ0FBdWlCO0FBQ2hsQixDQUFDO0FBQ0QseUNBQXlDLGlCQUFpQixjQUF3QixFQUFFLEUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL1Bvd2VyU2F2ZUhlbHBlci9pbmRleC51eD9kMzIwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvUG93ZXJTYXZlSGVscGVyL2luZGV4LnV4P2NkYmMiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9Qb3dlclNhdmVIZWxwZXIvaW5kZXgudXg/ZmQ2NiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvd2VicGFjay9ib290c3RyYXA/N2Y4MCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL1Bvd2VyU2F2ZUhlbHBlci9pbmRleC51eD9jZjUyIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cInBvd2Vyc2F2ZS1wYWdlXCI+XG4gICAgPCEtLSDmiYvmnLrkv6Hmga/ljaHniYcgLS0+XG4gICAgPGRpdiBjbGFzcz1cImluZm8tY2FyZFwiPlxuICAgICAgPHRleHQgY2xhc3M9XCJjYXJkLXRpdGxlXCI+5omL5py65L+h5oGvPC90ZXh0PlxuICAgICAgPGRpdiBjbGFzcz1cImRldmljZS1tYWluLWluZm9cIj5cbiAgICAgICAgPGltYWdlIGNsYXNzPVwiZGV2aWNlLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9wb3dlcnNhdmUtZGV2aWNlLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZXZpY2UtdGV4dFwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiZGV2aWNlLWJyYW5kXCI+e3tkZXZpY2VJbmZvLmJyYW5kfX08L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJkZXZpY2Utb3NcIj5hbmRyb2lkIHt7ZGV2aWNlSW5mby52ZXJzaW9uTmFtZX19PC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImRldmljZS1zdGF0c1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1pdGVtXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJzdGF0LXZhbHVlXCI+e3tkZXZpY2VJbmZvLnNjcmVlbldpZHRofX08L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJzdGF0LWxhYmVsXCI+5bGP5bmV5a695bqmPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtaXRlbVwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwic3RhdC12YWx1ZVwiPnt7ZGV2aWNlSW5mby5zY3JlZW5IZWlnaHR9fTwvdGV4dD5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cInN0YXQtbGFiZWxcIj7lsY/luZXpq5jluqY8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1pdGVtXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJzdGF0LXZhbHVlXCI+e3tkZXZpY2VJbmZvLmxhbmd1YWdlfX08L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJzdGF0LWxhYmVsXCI+57O757uf6K+t6KiAPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSDnnIHnlLXlip/og73ljaHniYcgLS0+XG4gICAgPGRpdiBjbGFzcz1cImFjdGlvbnMtY2FyZFwiPlxuICAgICAgPHRleHQgY2xhc3M9XCJjYXJkLXRpdGxlXCI+5byA5ZCv55yB55S1PC90ZXh0PlxuICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1pY29uc1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWl0ZW1cIiBvbmNsaWNrPVwib25BY3Rpb25DbGljaygn6JOd54mZJylcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaWNvbi1iYWNrZ3JvdW5kIHt7IHBvd2VyU3RhdGVzLmJsdWV0b290aCA/ICcgYWN0aXZlJyA6ICcnIH19XCI+XG4gICAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJhY3Rpb24taWNvblwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2xzL2JsdWV0b29oLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJhY3Rpb24tbGFiZWxcIj7ok53niZk8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWl0ZW1cIiBvbmNsaWNrPVwib25BY3Rpb25DbGljaygn5Lqu5bqmJylcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaWNvbi1iYWNrZ3JvdW5kIHt7IHBvd2VyU3RhdGVzLmJyaWdodG5lc3MgPyAnIGFjdGl2ZScgOiAnJyB9fVwiPlxuICAgICAgICAgICAgPGltYWdlIGNsYXNzPVwiYWN0aW9uLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29scy9icmlnaHRuZXNzLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJhY3Rpb24tbGFiZWxcIj7kuq7luqY8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWl0ZW1cIiBvbmNsaWNrPVwib25BY3Rpb25DbGljaygn6Z+z6YePJylcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaWNvbi1iYWNrZ3JvdW5kIHt7IHBvd2VyU3RhdGVzLnZvbHVtZSA/ICcgYWN0aXZlJyA6ICcnIH19XCI+XG4gICAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJhY3Rpb24taWNvblwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2xzL3ZvbHVtZS5wbmdcIj48L2ltYWdlPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiYWN0aW9uLWxhYmVsXCI+6Z+z6YePPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImFjdGlvbi1saW5rc1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibGluay1pdGVtXCI+XG4gICAgICAgICAgPGltYWdlIGNsYXNzPVwibGluay1pbWFnZVwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9wb3dlcnNhdmUtdGlwcy5qcGdcIj48L2ltYWdlPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibGluay10ZXh0XCI+55yB55S15oqA5benPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxpbmstaXRlbVwiPlxuICAgICAgICAgIDxpbWFnZSBjbGFzcz1cImxpbmstaW1hZ2VcIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvcG93ZXJzYXZlLW1haW50ZW5hbmNlLmpwZ1wiPjwvaW1hZ2U+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJsaW5rLXRleHRcIj7nlLXmsaDkv53lhbs8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbmltcG9ydCBkZXZpY2UgZnJvbSAnQHN5c3RlbS5kZXZpY2UnO1xuaW1wb3J0IHByb21wdCBmcm9tICdAc3lzdGVtLnByb21wdCc7XG5pbXBvcnQgYnJpZ2h0bmVzcyBmcm9tICdAc3lzdGVtLmJyaWdodG5lc3MnO1xuaW1wb3J0IGJsdWV0b290aCBmcm9tICdAc3lzdGVtLmJsdWV0b290aCc7XG5pbXBvcnQgdm9sdW1lIGZyb20gJ0BzeXN0ZW0udm9sdW1lJztcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICBkZXZpY2VJbmZvOiB7XG4gICAgICAgIGJyYW5kOiAndml2bycsXG4gICAgICAgIHZlcnNpb25OYW1lOiAnMTEnLFxuICAgICAgICBzY3JlZW5XaWR0aDogJzEwODAnLFxuICAgICAgICBzY3JlZW5IZWlnaHQ6ICcyMzQwJyxcbiAgICAgICAgbGFuZ3VhZ2U6ICd6aCdcbiAgICAgIH0sXG4gICAgICBwb3dlclN0YXRlczoge1xuICAgICAgICBibHVldG9vdGg6IGZhbHNlLCAvLyDpu5jorqTlhbPpl61cbiAgICAgICAgYnJpZ2h0bmVzczogdHJ1ZSwgLy8g6buY6K6k5q2j5bi45Lqu5bqmXG4gICAgICAgIHZvbHVtZTogdHJ1ZSAvLyDpu5jorqTmnInpn7Pph49cbiAgICAgIH1cbiAgICB9O1xuICB9LFxuICBvbkluaXQoKSB7XG4gICAgdGhpcy5nZXREZXZpY2VJbmZvKCk7XG4gICAgdGhpcy5jaGVja0luaXRpYWxCcmlnaHRuZXNzKCk7XG4gICAgdGhpcy5jaGVja0luaXRpYWxCbHVldG9vdGhTdGF0ZSgpO1xuICB9LFxuICBnZXREZXZpY2VJbmZvKCkge1xuICAgIGNvbnN0IHRoYXQgPSB0aGlzO1xuICAgIGRldmljZS5nZXRJbmZvKHtcbiAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uKGRhdGEpIHtcbiAgICAgICAgdGhhdC5kZXZpY2VJbmZvID0ge1xuICAgICAgICAgIGJyYW5kOiBkYXRhLmJyYW5kLFxuICAgICAgICAgIHZlcnNpb25OYW1lOiBkYXRhLm9zVmVyc2lvbk5hbWUsXG4gICAgICAgICAgc2NyZWVuV2lkdGg6IGRhdGEuc2NyZWVuV2lkdGgsXG4gICAgICAgICAgc2NyZWVuSGVpZ2h0OiBkYXRhLnNjcmVlbkhlaWdodCxcbiAgICAgICAgICBsYW5ndWFnZTogZGF0YS5sYW5ndWFnZVxuICAgICAgICB9O1xuICAgICAgfSxcbiAgICAgIGZhaWw6IGZ1bmN0aW9uKGRhdGEsIGNvZGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coYGhhbmRsaW5nIGZhaWwsIGNvZGUgPSAke2NvZGV9YCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH0sXG4gIGNoZWNrSW5pdGlhbEJyaWdodG5lc3MoKSB7XG4gICAgY29uc3QgdGhhdCA9IHRoaXM7XG4gICAgYnJpZ2h0bmVzcy5nZXRWYWx1ZSh7XG4gICAgICBzdWNjZXNzOiBmdW5jdGlvbihkYXRhKSB7XG4gICAgICAgIC8vIOS6ruW6puWAvOiMg+WbtOS4uiAwLTI1Ne+8jOWmguaenOS6ruW6puWkp+S6jjEyOO+8jOWImeiupOS4uuaYr+mdnuecgeeUteaooeW8j1xuICAgICAgICB0aGF0LnBvd2VyU3RhdGVzLmJyaWdodG5lc3MgPSBkYXRhLnZhbHVlID4gMTI4O1xuICAgICAgfVxuICAgIH0pO1xuICB9LFxuICBjaGVja0luaXRpYWxCbHVldG9vdGhTdGF0ZSgpIHtcbiAgICBjb25zdCB0aGF0ID0gdGhpcztcbiAgICBibHVldG9vdGguZ2V0QWRhcHRlclN0YXRlKHtcbiAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uKGRhdGEpIHtcbiAgICAgICAgdGhpcy5wb3dlclN0YXRlcy5ibHVldG9vdGggPSBkYXRhLmF2YWlsYWJsZVxuICAgICAgICAvLyBkYXRhLmF2YWlsYWJsZTog6JOd54mZ6YCC6YWN5Zmo5piv5ZCm5Y+v55So77yI5Y2z5omL5py66JOd54mZ5piv5ZCm5omT5byA77yJXG4gICAgICAgIC8vIGRhdGEuZGlzY292ZXJpbmc6IOaYr+WQpuato+WcqOaQnOe0ouiuvuWkh1xuICAgICAgICBjb25zb2xlLmxvZyhg6JOd54mZ54q25oCBOiDlj6/nlKg9JHtkYXRhLmF2YWlsYWJsZX0sIOaQnOe0ouS4rT0ke2RhdGEuZGlzY292ZXJpbmd9YCk7XG4gICAgICAgIGlmICghZGF0YS5hdmFpbGFibGUpIHtcbiAgICAgICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+ivt+WFiOW8gOWQr+aJi+acuuiTneeJmScgfSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBmYWlsOiBmdW5jdGlvbihkYXRhLCBjb2RlKSB7XG4gICAgICAgIGNvbnNvbGUubG9nKGDojrflj5blpLHotKUsIOmUmeivr+eggSA9ICR7Y29kZX1gKTtcbiAgICAgIH1cbiAgICB9KVxuICB9LFxuICBvbkFjdGlvbkNsaWNrKGFjdGlvbikge1xuICAgIHN3aXRjaCAoYWN0aW9uKSB7XG4gICAgICBjYXNlICfkuq7luqYnOlxuICAgICAgICAvLyDkuq7luqblgLzojIPlm7TkuLogMC0yNTVcbiAgICAgICAgY29uc3QgdGFyZ2V0VmFsdWUgPSB0aGlzLnBvd2VyU3RhdGVzLmJyaWdodG5lc3MgPyA1MSA6IDIwNDsgLy8gMjAlIG9yIDgwJVxuICAgICAgICBjb25zdCBtZXNzYWdlID0gdGhpcy5wb3dlclN0YXRlcy5icmlnaHRuZXNzID8gJ+Wxj+W5leS6ruW6puW3suiwg+aalycgOiAn5bGP5bmV5Lqu5bqm5bey6LCD5LquJztcbiAgICAgICAgYnJpZ2h0bmVzcy5zZXRWYWx1ZSh7XG4gICAgICAgICAgdmFsdWU6IHRhcmdldFZhbHVlLFxuICAgICAgICAgIHN1Y2Nlc3M6ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMucG93ZXJTdGF0ZXMuYnJpZ2h0bmVzcyA9ICF0aGlzLnBvd2VyU3RhdGVzLmJyaWdodG5lc3M7XG4gICAgICAgICAgfSxcbiAgICAgICAgICBmYWlsOiAoZGF0YSwgY29kZSkgPT4ge1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAn6JOd54mZJzpcbiAgICAgICAgaWYgKHRoaXMucG93ZXJTdGF0ZXMuYmx1ZXRvb3RoKSB7XG4gICAgICAgICAgYmx1ZXRvb3RoLmNsb3NlQWRhcHRlcih7XG4gICAgICAgICAgICBvcGVyYXRlQWRhcHRlcjogdHJ1ZSxcbiAgICAgICAgICAgIHN1Y2Nlc3M6ICgpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5wb3dlclN0YXRlcy5ibHVldG9vdGggPSBmYWxzZTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBmYWlsOiAoZGF0YSwgY29kZSkgPT4ge1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGJsdWV0b290aC5vcGVuQWRhcHRlcih7XG4gICAgICAgICAgICBvcGVyYXRlQWRhcHRlcjogdHJ1ZSxcbiAgICAgICAgICAgIHN1Y2Nlc3M6ICgpID0+IHtcbiAgICAgICAgICAgICAgdGhpcy5wb3dlclN0YXRlcy5ibHVldG9vdGggPSB0cnVlO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGZhaWw6IChkYXRhLCBjb2RlKSA9PiB7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICfpn7Pph48nOlxuICAgICAgICBjb25zdCB0YXJnZXRWb2x1bWUgPSB0aGlzLnBvd2VyU3RhdGVzLnZvbHVtZSA/IDAuMCA6IDAuNzsgLy8g6Z+z6YeP6IyD5Zu0IDAuMCAtIDEuMFxuICAgICAgICBjb25zdCB2b2x1bWVNZXNzYWdlID0gdGhpcy5wb3dlclN0YXRlcy52b2x1bWUgPyAn5bey6Z2Z6Z+zJyA6ICflt7Llj5bmtojpnZnpn7MnO1xuICAgICAgICB2b2x1bWUuc2V0TWVkaWFWYWx1ZSh7XG4gICAgICAgICAgdmFsdWU6IHRhcmdldFZvbHVtZSxcbiAgICAgICAgICBzdWNjZXNzOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnBvd2VyU3RhdGVzLnZvbHVtZSA9ICF0aGlzLnBvd2VyU3RhdGVzLnZvbHVtZTtcbiAgICAgICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiB2b2x1bWVNZXNzYWdlIH0pO1xuICAgICAgICAgIH0sXG4gICAgICAgICAgZmFpbDogKGRhdGEsIGNvZGUpID0+IHtcbiAgICAgICAgICAgIGNvbnNvbGUubG9nKGBzZXRNZWRpYVZhbHVlIGZhaWwsIGNvZGUgPSAke2NvZGV9YCk7XG4gICAgICAgICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+mfs+mHj+iuvue9ruWksei0pScgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59O1xuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuLnBvd2Vyc2F2ZS1wYWdlIHtcbiAgZmxleDogMTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y3ZjhmYTtcbiAgcGFkZGluZzogMjBweDtcbn1cblxuLmluZm8tY2FyZCwgLmFjdGlvbnMtY2FyZCB7XG4gIHdpZHRoOiAxMDAlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICBwYWRkaW5nOiAzMHB4O1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4uY2FyZC10aXRsZSB7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiAjMzMzMzMzO1xuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xufVxuXG4vKiDmiYvmnLrkv6Hmga/ljaHniYcgKi9cbi5kZXZpY2UtbWFpbi1pbmZvIHtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IC8qIOawtOW5s+WxheS4rSAqL1xuICBtYXJnaW4tYm90dG9tOiA0MHB4O1xufVxuXG4uZGV2aWNlLWljb24ge1xuICB3aWR0aDogMTAwcHg7XG4gIGhlaWdodDogMTAwcHg7XG4gIG1hcmdpbi1yaWdodDogMzBweDtcbn1cblxuLmRldmljZS10ZXh0IHtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cblxuLmRldmljZS1icmFuZCB7XG4gIGZvbnQtc2l6ZTogMzZweDtcbiAgY29sb3I6ICMzMzM7XG59XG5cbi5kZXZpY2Utb3Mge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjODg4O1xufVxuXG4uZGV2aWNlLXN0YXRzIHtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1hcm91bmQ7XG59XG5cbi5zdGF0LWl0ZW0ge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uc3RhdC12YWx1ZSB7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgY29sb3I6ICMwMDdiZmY7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uc3RhdC1sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICM4ODg7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG59XG5cbi8qIOecgeeUteWKn+iDveWNoeeJhyAqL1xuLmFjdGlvbi1pY29ucyB7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYXJvdW5kO1xuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xufVxuXG4uYWN0aW9uLWl0ZW0ge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uaWNvbi1iYWNrZ3JvdW5kIHtcbiAgd2lkdGg6IDEyMHB4O1xuICBoZWlnaHQ6IDEyMHB4O1xuICBib3JkZXItcmFkaXVzOiA2MHB4O1xuICBtYXJnaW4tYm90dG9tOiAxNXB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjBmMGYwOyAvKiDngbDoibLog4zmma8gKi9cbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5wb3dlcnNhdmUtcGFnZSAuYWN0aXZlIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAwN2JmZjsgLyog6JOd6Imy6IOM5pmvICovXG59XG5cbi5hY3Rpb24taWNvbiB7XG4gIHdpZHRoOiA2MHB4O1xuICBoZWlnaHQ6IDYwcHg7XG59XG5cbi5hY3Rpb24tbGFiZWwge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG4uYWN0aW9uLWxpbmtzIHtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG4ubGluay1pdGVtIHtcbiAgd2lkdGg6IDQ4JTtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufVxuXG4ubGluay1pbWFnZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDE1MHB4O1xuICBib3JkZXItcmFkaXVzOiAxNXB4O1xufVxuXG4ubGluay10ZXh0IHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBsZWZ0OiAyMHB4O1xuICBib3R0b206IDIwcHg7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgY29sb3I6ICNmZmZmZmY7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuPC9zdHlsZT5cbiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5wb3dlcnNhdmUtcGFnZVwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjdmOGZhXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLmluZm8tY2FyZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIuYWN0aW9ucy1jYXJkXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIlxuICB9LFxuICBcIi5jYXJkLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzJweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLmRldmljZS1tYWluLWluZm9cIjoge1xuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5kZXZpY2UtaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIuZGV2aWNlLXRleHRcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLmRldmljZS1icmFuZFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjM2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiXG4gIH0sXG4gIFwiLmRldmljZS1vc1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzg4ODg4OFwiXG4gIH0sXG4gIFwiLmRldmljZS1zdGF0c1wiOiB7XG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWFyb3VuZFwiXG4gIH0sXG4gIFwiLnN0YXQtaXRlbVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuc3RhdC12YWx1ZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzAwN2JmZlwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIlxuICB9LFxuICBcIi5zdGF0LWxhYmVsXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiLFxuICAgIFwiY29sb3JcIjogXCIjODg4ODg4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIuYWN0aW9uLWljb25zXCI6IHtcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYXJvdW5kXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIuYWN0aW9uLWl0ZW1cIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmljb24tYmFja2dyb3VuZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEyMHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMjBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNjBweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMTVweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2YwZjBmMFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5wb3dlcnNhdmUtcGFnZSAuYWN0aXZlXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMwMDdiZmZcIixcbiAgICBcIl9tZXRhXCI6IHtcbiAgICAgIFwicnVsZURlZlwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJhXCIsXG4gICAgICAgICAgXCJuXCI6IFwiY2xhc3NcIixcbiAgICAgICAgICBcImlcIjogZmFsc2UsXG4gICAgICAgICAgXCJhXCI6IFwiZWxlbWVudFwiLFxuICAgICAgICAgIFwidlwiOiBcInBvd2Vyc2F2ZS1wYWdlXCJcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImRcIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiYVwiLFxuICAgICAgICAgIFwiblwiOiBcImNsYXNzXCIsXG4gICAgICAgICAgXCJpXCI6IGZhbHNlLFxuICAgICAgICAgIFwiYVwiOiBcImVsZW1lbnRcIixcbiAgICAgICAgICBcInZcIjogXCJhY3RpdmVcIlxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICB9LFxuICBcIi5hY3Rpb24taWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjYwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjYwcHhcIlxuICB9LFxuICBcIi5hY3Rpb24tbGFiZWxcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIlxuICB9LFxuICBcIi5hY3Rpb24tbGlua3NcIjoge1xuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1iZXR3ZWVuXCJcbiAgfSxcbiAgXCIubGluay1pdGVtXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNDglXCIsXG4gICAgXCJwb3NpdGlvblwiOiBcInJlbGF0aXZlXCJcbiAgfSxcbiAgXCIubGluay1pbWFnZVwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjE1MHB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIxNXB4XCJcbiAgfSxcbiAgXCIubGluay10ZXh0XCI6IHtcbiAgICBcInBvc2l0aW9uXCI6IFwiYWJzb2x1dGVcIixcbiAgICBcImxlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJib3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcInBvd2Vyc2F2ZS1wYWdlXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaW5mby1jYXJkXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaJi+acuuS/oeaBr1wiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImNhcmQtdGl0bGVcIlxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldmljZS1tYWluLWluZm9cIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9wb3dlcnNhdmUtZGV2aWNlLnBuZ1wiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldmljZS1pY29uXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV2aWNlLXRleHRcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kZXZpY2VJbmZvLmJyYW5kfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJkZXZpY2UtYnJhbmRcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgJ2FuZHJvaWQgJyArICh0aGlzLmRldmljZUluZm8udmVyc2lvbk5hbWUpfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJkZXZpY2Utb3NcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldmljZS1zdGF0c1wiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic3RhdC1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGV2aWNlSW5mby5zY3JlZW5XaWR0aH1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwic3RhdC12YWx1ZVwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5bGP5bmV5a695bqmXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwic3RhdC1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzdGF0LWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kZXZpY2VJbmZvLnNjcmVlbkhlaWdodH1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwic3RhdC12YWx1ZVwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5bGP5bmV6auY5bqmXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwic3RhdC1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzdGF0LWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kZXZpY2VJbmZvLmxhbmd1YWdlfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJzdGF0LXZhbHVlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLns7vnu5/or63oqIBcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJzdGF0LWxhYmVsXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImFjdGlvbnMtY2FyZFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogXCLlvIDlkK/nnIHnlLVcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJjYXJkLXRpdGxlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJhY3Rpb24taWNvbnNcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImFjdGlvbi1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vbkFjdGlvbkNsaWNrKCfok53niZknLGV2dCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogZnVuY3Rpb24gKCkge3JldHVybiBbJ2ljb24tYmFja2dyb3VuZCcsIHRoaXMucG93ZXJTdGF0ZXMuYmx1ZXRvb3RoPycgYWN0aXZlJzonJ119LFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2xzL2JsdWV0b29oLnBuZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImFjdGlvbi1pY29uXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLok53niZlcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJhY3Rpb24tbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiYWN0aW9uLWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uQWN0aW9uQ2xpY2soJ+S6ruW6picsZXZ0KX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIFsnaWNvbi1iYWNrZ3JvdW5kJywgdGhpcy5wb3dlclN0YXRlcy5icmlnaHRuZXNzPycgYWN0aXZlJzonJ119LFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2xzL2JyaWdodG5lc3MucG5nXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYWN0aW9uLWljb25cIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuS6ruW6plwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImFjdGlvbi1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJhY3Rpb24taXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMub25BY3Rpb25DbGljaygn6Z+z6YePJyxldnQpfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWydpY29uLWJhY2tncm91bmQnLCB0aGlzLnBvd2VyU3RhdGVzLnZvbHVtZT8nIGFjdGl2ZSc6JyddfSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29scy92b2x1bWUucG5nXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYWN0aW9uLWljb25cIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIumfs+mHj1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImFjdGlvbi1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiYWN0aW9uLWxpbmtzXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJsaW5rLWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvcG93ZXJzYXZlLXRpcHMuanBnXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibGluay1pbWFnZVwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi55yB55S15oqA5benXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibGluay10ZXh0XCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImxpbmstaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9wb3dlcnNhdmUtbWFpbnRlbmFuY2UuanBnXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibGluay1pbWFnZVwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi55S15rGg5L+d5YW7XCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibGluay10ZXh0XCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfc3lzdGVtMiIsIl9zeXN0ZW0zIiwiX3N5c3RlbTQiLCJfc3lzdGVtNSIsImUiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsImRhdGEiLCJkZXZpY2VJbmZvIiwiYnJhbmQiLCJ2ZXJzaW9uTmFtZSIsInNjcmVlbldpZHRoIiwic2NyZWVuSGVpZ2h0IiwibGFuZ3VhZ2UiLCJwb3dlclN0YXRlcyIsImJsdWV0b290aCIsImJyaWdodG5lc3MiLCJ2b2x1bWUiLCJvbkluaXQiLCJnZXREZXZpY2VJbmZvIiwiY2hlY2tJbml0aWFsQnJpZ2h0bmVzcyIsImNoZWNrSW5pdGlhbEJsdWV0b290aFN0YXRlIiwidGhhdCIsImRldmljZSIsImdldEluZm8iLCJzdWNjZXNzIiwib3NWZXJzaW9uTmFtZSIsImZhaWwiLCJjb2RlIiwiY29uc29sZSIsImxvZyIsImdldFZhbHVlIiwidmFsdWUiLCJnZXRBZGFwdGVyU3RhdGUiLCJhdmFpbGFibGUiLCJkaXNjb3ZlcmluZyIsInByb21wdCIsInNob3dUb2FzdCIsIm1lc3NhZ2UiLCJvbkFjdGlvbkNsaWNrIiwiYWN0aW9uIiwidGFyZ2V0VmFsdWUiLCJzZXRWYWx1ZSIsImNsb3NlQWRhcHRlciIsIm9wZXJhdGVBZGFwdGVyIiwib3BlbkFkYXB0ZXIiLCJ0YXJnZXRWb2x1bWUiLCJ2b2x1bWVNZXNzYWdlIiwic2V0TWVkaWFWYWx1ZSJdLCJzb3VyY2VSb290IjoiIn0=