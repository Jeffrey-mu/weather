(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSave/index.ux?uxType=page":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSave/index.ux?uxType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.battery"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
var _system3 = _interopRequireDefault($app_require$("@app-module/system.brightness"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  private: {
    batteryLevel: 0,
    usageList: [{
      label: '待机',
      hours: 0,
      minutes: 0
    }, {
      label: '上网',
      hours: 0,
      minutes: 0
    }, {
      label: '导航',
      hours: 0,
      minutes: 0
    }, {
      label: '音乐',
      hours: 0,
      minutes: 0
    }, {
      label: '打电话',
      hours: 0,
      minutes: 0
    }, {
      label: '影片',
      hours: 0,
      minutes: 0
    }, {
      label: '打游戏',
      hours: 0,
      minutes: 0
    }]
  },
  onInit() {
    this.$page.setTitleBar({
      text: '电池管理'
    });
    this.getRealBatteryData();
  },
  getRealBatteryData() {
    const self = this;
    if (_system.default && typeof _system.default.getStatus === 'function') {
      _system.default.getStatus({
        success: function (data) {
          self.batteryLevel = data.level;
          self.calculateUsageTime(data.level);
        },
        fail: function (erromsg, errocode) {
          console.log(`获取电量失败: ${errocode}`);
          self.calculateUsageTime(0.5);
          _system2.default.showToast({
            message: '电量获取失败，使用模拟数据'
          });
        }
      });
    } else {
      console.log('设备不支持电量获取 API');
      self.calculateUsageTime(0.5);
      _system2.default.showToast({
        message: '不支持电量获取，使用模拟数据'
      });
    }
  },
  calculateUsageTime(level) {
    const percentage = level * 100;
    const baseConfig = [{
      label: '待机',
      max: 200
    }, {
      label: '上网',
      max: 80
    }, {
      label: '导航',
      max: 15
    }, {
      label: '音乐',
      max: 40
    }, {
      label: '打电话',
      max: 50
    }, {
      label: '影片',
      max: 20
    }, {
      label: '打游戏',
      max: 10
    }];
    this.usageList = baseConfig.map(item => {
      const totalMinutes = Math.floor(item.max * level * 60);
      return {
        label: item.label,
        hours: Math.floor(totalMinutes / 60),
        minutes: totalMinutes % 60
      };
    });
  },
  handleOptimize() {
    const self = this;
    _system2.default.showLoading({
      message: '正在深度优化...'
    });
    _system3.default.setValue({
      value: 30
    });
    setTimeout(() => {
      _system2.default.hideLoading();
      const optimizedLevel = self.batteryLevel * 1.2;
      self.calculateUsageTime(optimizedLevel > 1 ? 1 : optimizedLevel);
      _system2.default.showDialog({
        title: '优化成功',
        message: '已清理后台高耗电应用，预计续航提升 20%',
        buttons: [{
          text: '我知道了',
          color: '#4a90e2'
        }]
      });
    }, 1500);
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSave/index.ux?uxType=page":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSave/index.ux?uxType=page ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".page": {
    "flexDirection": "column",
    "backgroundColor": "#4a90e2"
  },
  ".status-bar-placeholder": {
    "height": "60px"
  },
  ".header": {
    "flexDirection": "column",
    "alignItems": "center",
    "paddingBottom": "120px",
    "paddingTop": "40px"
  },
  ".battery-container": {
    "width": "200px",
    "height": "300px",
    "justifyContent": "center",
    "alignItems": "center",
    "marginBottom": "50px"
  },
  ".battery-img": {
    "width": "140px",
    "height": "240px",
    "objectFit": "contain"
  },
  ".btn-primary": {
    "backgroundColor": "#00c853",
    "height": "100px",
    "width": "480px",
    "borderRadius": "50px",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".btn-text": {
    "color": "#ffffff",
    "fontSize": "38px",
    "fontWeight": "500"
  },
  ".detail-card": {
    "backgroundColor": "#ffffff",
    "borderTopLeftRadius": "40px",
    "borderTopRightRadius": "40px",
    "marginTop": "-40px",
    "paddingTop": "60px",
    "paddingRight": "50px",
    "paddingBottom": "60px",
    "paddingLeft": "50px",
    "flexDirection": "column",
    "flex": 1
  },
  ".card-title": {
    "color": "#333333",
    "fontSize": "42px",
    "fontWeight": "bold",
    "marginBottom": "30px"
  },
  ".usage-container": {
    "flexDirection": "column"
  },
  ".usage-item": {
    "paddingTop": "25px",
    "paddingRight": "0px",
    "paddingBottom": "25px",
    "paddingLeft": "0px",
    "alignItems": "center"
  },
  ".item-label": {
    "color": "#666666",
    "fontSize": "34px",
    "width": "150px"
  },
  ".item-value": {
    "color": "#999999",
    "fontSize": "34px",
    "marginLeft": "10px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSave/index.ux?uxType=page&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSave/index.ux?uxType=page& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "page"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "status-bar-placeholder"
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "header"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "battery-container"
          ],
          "children": [
            {
              "type": "image",
              "attr": {
                "src": "/app/assets/images/icon/tool-powersave.png"
              },
              "classList": [
                "battery-img"
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "btn-primary"
          ],
          "events": {
            "click": "handleOptimize"
          },
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "一键省电"
              },
              "classList": [
                "btn-text"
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
        "detail-card"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "预计可用时间"
          },
          "classList": [
            "card-title"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "usage-container"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "usage-item"
              ],
              "repeat": function () {return this.usageList},
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.$item.label}
                  },
                  "classList": [
                    "item-label"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return '' + (this.$item.hours) + '小时' + (this.$item.minutes) + '分钟'}
                  },
                  "classList": [
                    "item-value"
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
/*!************************************************************!*\
  !*** ./src/app/pages/Tools/PowerSave/index.ux?uxType=page ***!
  \************************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/PowerSave/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/PowerSave/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/PowerSave/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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eUMsaUJBQWlCLGNBQXdCLEVBQUUsRSIsInNvdXJjZXMiOlsid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvUG93ZXJTYXZlL2luZGV4LnV4PzljMTgiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9Qb3dlclNhdmUvaW5kZXgudXg/Y2VmYSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL1Bvd2VyU2F2ZS9pbmRleC51eD9lNmM2Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi93ZWJwYWNrL2Jvb3RzdHJhcD83ZjgwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvUG93ZXJTYXZlL2luZGV4LnV4P2YyMzAiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwicGFnZVwiPlxuICAgIDxkaXYgY2xhc3M9XCJzdGF0dXMtYmFyLXBsYWNlaG9sZGVyXCI+PC9kaXY+XG5cbiAgICA8ZGl2IGNsYXNzPVwiaGVhZGVyXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiYmF0dGVyeS1jb250YWluZXJcIj5cbiAgICAgICAgPGltYWdlIGNsYXNzPVwiYmF0dGVyeS1pbWdcIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLXBvd2Vyc2F2ZS5wbmdcIj48L2ltYWdlPlxuICAgICAgPC9kaXY+XG4gICAgICBcbiAgICAgIDxkaXYgY2xhc3M9XCJidG4tcHJpbWFyeVwiIG9uY2xpY2s9XCJoYW5kbGVPcHRpbWl6ZVwiPlxuICAgICAgICA8dGV4dCBjbGFzcz1cImJ0bi10ZXh0XCI+5LiA6ZSu55yB55S1PC90ZXh0PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5cbiAgICA8ZGl2IGNsYXNzPVwiZGV0YWlsLWNhcmRcIj5cbiAgICAgIDx0ZXh0IGNsYXNzPVwiY2FyZC10aXRsZVwiPumihOiuoeWPr+eUqOaXtumXtDwvdGV4dD5cbiAgICAgIFxuICAgICAgPGRpdiBjbGFzcz1cInVzYWdlLWNvbnRhaW5lclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwidXNhZ2UtaXRlbVwiIGZvcj1cInt7dXNhZ2VMaXN0fX1cIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cIml0ZW0tbGFiZWxcIj57eyRpdGVtLmxhYmVsfX08L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJpdGVtLXZhbHVlXCI+e3skaXRlbS5ob3Vyc3195bCP5pe2e3skaXRlbS5taW51dGVzfX3liIbpkp88L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHN0eWxlPlxuICAvKiDln7rnoYDpobXpnaLluIPlsYAgKi9cbiAgLnBhZ2Uge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzRhOTBlMjsgXG4gIH1cblxuICAuc3RhdHVzLWJhci1wbGFjZWhvbGRlciB7XG4gICAgaGVpZ2h0OiA2MHB4O1xuICB9XG5cbiAgLyog5aS06YOo5Yy65Z+f5qC35byPICovXG4gIC5oZWFkZXIge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTIwcHg7XG4gICAgcGFkZGluZy10b3A6IDQwcHg7XG4gIH1cblxuICAuYmF0dGVyeS1jb250YWluZXIge1xuICAgIHdpZHRoOiAyMDBweDtcbiAgICBoZWlnaHQ6IDMwMHB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgbWFyZ2luLWJvdHRvbTogNTBweDtcbiAgfVxuXG4gIC5iYXR0ZXJ5LWltZyB7XG4gICAgd2lkdGg6IDE0MHB4O1xuICAgIGhlaWdodDogMjQwcHg7XG4gICAgb2JqZWN0LWZpdDogY29udGFpbjtcbiAgfVxuXG4gIC5idG4tcHJpbWFyeSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzAwYzg1MztcbiAgICBoZWlnaHQ6IDEwMHB4O1xuICAgIHdpZHRoOiA0ODBweDtcbiAgICBib3JkZXItcmFkaXVzOiA1MHB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cblxuICAuYnRuLXRleHQge1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgIGZvbnQtc2l6ZTogMzhweDtcbiAgICBmb250LXdlaWdodDogNTAwO1xuICB9XG5cbiAgLyog5Y2h54mH5Yy65Z+f5qC35byPICovXG4gIC5kZXRhaWwtY2FyZCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiA0MHB4O1xuICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiA0MHB4O1xuICAgIG1hcmdpbi10b3A6IC00MHB4OyBcbiAgICBwYWRkaW5nOiA2MHB4IDUwcHg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAvKiDlhYHorrjlhoXlrrnmkpHlvIDmiJboh6rpgILlupQgKi9cbiAgICBmbGV4OiAxOyBcbiAgfVxuXG4gIC5jYXJkLXRpdGxlIHtcbiAgICBjb2xvcjogIzMzMzMzMztcbiAgICBmb250LXNpemU6IDQycHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgbWFyZ2luLWJvdHRvbTogMzBweDtcbiAgfVxuXG4gIC51c2FnZS1jb250YWluZXIge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cblxuICAvKiDliJfooajpobnmoLflvI8gKi9cbiAgLnVzYWdlLWl0ZW0ge1xuICAgIHBhZGRpbmc6IDI1cHggMDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG5cbiAgLml0ZW0tbGFiZWwge1xuICAgIGNvbG9yOiAjNjY2NjY2O1xuICAgIGZvbnQtc2l6ZTogMzRweDtcbiAgICB3aWR0aDogMTUwcHg7IC8qIOS/neivgeaWh+Wtl+Wvuem9kCAqL1xuICB9XG5cbiAgLml0ZW0tdmFsdWUge1xuICAgIGNvbG9yOiAjOTk5OTk5O1xuICAgIGZvbnQtc2l6ZTogMzRweDtcbiAgICBtYXJnaW4tbGVmdDogMTBweDtcbiAgfVxuPC9zdHlsZT5cblxuPHNjcmlwdD5cbmltcG9ydCBiYXR0ZXJ5IGZyb20gJ0BzeXN0ZW0uYmF0dGVyeSdcbmltcG9ydCBwcm9tcHQgZnJvbSAnQHN5c3RlbS5wcm9tcHQnXG5pbXBvcnQgYnJpZ2h0bmVzcyBmcm9tICdAc3lzdGVtLmJyaWdodG5lc3MnXG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgcHJpdmF0ZToge1xuICAgIGJhdHRlcnlMZXZlbDogMCwgLy8g6K6w5b2V5b2T5YmN55S16YePIDAuMCAtIDEuMFxuICAgIHVzYWdlTGlzdDogW1xuICAgICAgeyBsYWJlbDogJ+W+heacuicsIGhvdXJzOiAwLCBtaW51dGVzOiAwIH0sXG4gICAgICB7IGxhYmVsOiAn5LiK572RJywgaG91cnM6IDAsIG1pbnV0ZXM6IDAgfSxcbiAgICAgIHsgbGFiZWw6ICflr7zoiKonLCBob3VyczogMCwgbWludXRlczogMCB9LFxuICAgICAgeyBsYWJlbDogJ+mfs+S5kCcsIGhvdXJzOiAwLCBtaW51dGVzOiAwIH0sXG4gICAgICB7IGxhYmVsOiAn5omT55S16K+dJywgaG91cnM6IDAsIG1pbnV0ZXM6IDAgfSxcbiAgICAgIHsgbGFiZWw6ICflvbHniYcnLCBob3VyczogMCwgbWludXRlczogMCB9LFxuICAgICAgeyBsYWJlbDogJ+aJk+a4uOaIjycsIGhvdXJzOiAwLCBtaW51dGVzOiAwIH1cbiAgICBdXG4gIH0sXG4gIFxuICBvbkluaXQoKSB7XG4gICAgdGhpcy4kcGFnZS5zZXRUaXRsZUJhcih7IHRleHQ6ICfnlLXmsaDnrqHnkIYnIH0pXG4gICAgdGhpcy5nZXRSZWFsQmF0dGVyeURhdGEoKVxuICB9LFxuXG4gIC8vIOiOt+WPluecn+WunueUtemHj+W5tuiuoeeul+aXtumXtFxuICBnZXRSZWFsQmF0dGVyeURhdGEoKSB7XG4gICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICBpZiAoYmF0dGVyeSAmJiB0eXBlb2YgYmF0dGVyeS5nZXRTdGF0dXMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGJhdHRlcnkuZ2V0U3RhdHVzKHtcbiAgICAgICAgc3VjY2VzczogZnVuY3Rpb24oZGF0YSkge1xuICAgICAgICAgIC8vIGRhdGEubGV2ZWwg5piv55S16YeP5q+U5L6L77yM5L6L5aaCIDAuNSDku6PooaggNTAlXG4gICAgICAgICAgc2VsZi5iYXR0ZXJ5TGV2ZWwgPSBkYXRhLmxldmVsXG4gICAgICAgICAgc2VsZi5jYWxjdWxhdGVVc2FnZVRpbWUoZGF0YS5sZXZlbClcbiAgICAgICAgfSxcbiAgICAgICAgZmFpbDogZnVuY3Rpb24oZXJyb21zZywgZXJyb2NvZGUpIHtcbiAgICAgICAgICBjb25zb2xlLmxvZyhg6I635Y+W55S16YeP5aSx6LSlOiAke2Vycm9jb2RlfWApXG4gICAgICAgICAgLy8g5aSx6LSl5pe257uZ5LiA5Liq6buY6K6k5YC8XG4gICAgICAgICAgc2VsZi5jYWxjdWxhdGVVc2FnZVRpbWUoMC41KVxuICAgICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn55S16YeP6I635Y+W5aSx6LSl77yM5L2/55So5qih5ouf5pWw5o2uJyB9KVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0gZWxzZSB7XG4gICAgICBjb25zb2xlLmxvZygn6K6+5aSH5LiN5pSv5oyB55S16YeP6I635Y+WIEFQSScpXG4gICAgICAvLyBBUEkg5LiN5a2Y5Zyo5pe257uZ5LiA5Liq6buY6K6k5YC8XG4gICAgICBzZWxmLmNhbGN1bGF0ZVVzYWdlVGltZSgwLjUpXG4gICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+S4jeaUr+aMgeeUtemHj+iOt+WPlu+8jOS9v+eUqOaooeaLn+aVsOaNricgfSlcbiAgICB9XG4gIH0sXG5cbiAgLy8g5qC55o2u55S16YeP55m+5YiG5q+U6K6h566X5ZCE6aG55pe26ZW/ICjpgLvovpHmvJTnpLopXG4gIGNhbGN1bGF0ZVVzYWdlVGltZShsZXZlbCkge1xuICAgIGNvbnN0IHBlcmNlbnRhZ2UgPSBsZXZlbCAqIDEwMFxuICAgIC8vIOWBh+iuviAxMDAlIOeUtemHj+S4i+WQhOmhueeahOa7oei9veaXtumVv++8iOWwj+aXtu+8iVxuICAgIGNvbnN0IGJhc2VDb25maWcgPSBbXG4gICAgICB7IGxhYmVsOiAn5b6F5py6JywgbWF4OiAyMDAgfSxcbiAgICAgIHsgbGFiZWw6ICfkuIrnvZEnLCBtYXg6IDgwIH0sXG4gICAgICB7IGxhYmVsOiAn5a+86IiqJywgbWF4OiAxNSB9LFxuICAgICAgeyBsYWJlbDogJ+mfs+S5kCcsIG1heDogNDAgfSxcbiAgICAgIHsgbGFiZWw6ICfmiZPnlLXor50nLCBtYXg6IDUwIH0sXG4gICAgICB7IGxhYmVsOiAn5b2x54mHJywgbWF4OiAyMCB9LFxuICAgICAgeyBsYWJlbDogJ+aJk+a4uOaIjycsIG1heDogMTAgfVxuICAgIF1cblxuICAgIHRoaXMudXNhZ2VMaXN0ID0gYmFzZUNvbmZpZy5tYXAoaXRlbSA9PiB7XG4gICAgICAvLyDmgLvliIbpkp/mlbAgPSDmu6Hovb3lsI/ml7YgKiDnlLXph4/mr5TkvosgKiA2MFxuICAgICAgY29uc3QgdG90YWxNaW51dGVzID0gTWF0aC5mbG9vcihpdGVtLm1heCAqIGxldmVsICogNjApXG4gICAgICByZXR1cm4ge1xuICAgICAgICBsYWJlbDogaXRlbS5sYWJlbCxcbiAgICAgICAgaG91cnM6IE1hdGguZmxvb3IodG90YWxNaW51dGVzIC8gNjApLFxuICAgICAgICBtaW51dGVzOiB0b3RhbE1pbnV0ZXMgJSA2MFxuICAgICAgfVxuICAgIH0pXG4gIH0sXG5cbiAgaGFuZGxlT3B0aW1pemUoKSB7XG4gICAgY29uc3Qgc2VsZiA9IHRoaXNcbiAgICBwcm9tcHQuc2hvd0xvYWRpbmcoeyBtZXNzYWdlOiAn5q2j5Zyo5rex5bqm5LyY5YyWLi4uJyB9KVxuXG4gICAgLy8g5omn6KGM55yB55S15o6l5Y+j77ya6ZmN5L2O5Lqu5bqmXG4gICAgYnJpZ2h0bmVzcy5zZXRWYWx1ZSh7IHZhbHVlOiAzMCB9KVxuXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBwcm9tcHQuaGlkZUxvYWRpbmcoKVxuICAgICAgXG4gICAgICAvLyDmqKHmi5/kvJjljJblkI7nmoTigJznu63oiKrmj5DljYfigJ3vvJrlsIborqHnrpfns7vmlbDkurrkuLrosIPpq5ggMS4yIOWAjVxuICAgICAgY29uc3Qgb3B0aW1pemVkTGV2ZWwgPSBzZWxmLmJhdHRlcnlMZXZlbCAqIDEuMlxuICAgICAgc2VsZi5jYWxjdWxhdGVVc2FnZVRpbWUob3B0aW1pemVkTGV2ZWwgPiAxID8gMSA6IG9wdGltaXplZExldmVsKVxuXG4gICAgICBwcm9tcHQuc2hvd0RpYWxvZyh7XG4gICAgICAgIHRpdGxlOiAn5LyY5YyW5oiQ5YqfJyxcbiAgICAgICAgbWVzc2FnZTogJ+W3sua4heeQhuWQjuWPsOmrmOiAl+eUteW6lOeUqO+8jOmihOiuoee7reiIquaPkOWNhyAyMCUnLFxuICAgICAgICBidXR0b25zOiBbeyB0ZXh0OiAn5oiR55+l6YGT5LqGJywgY29sb3I6ICcjNGE5MGUyJyB9XVxuICAgICAgfSlcbiAgICB9LCAxNTAwKVxuICB9XG59XG48L3NjcmlwdD4iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIucGFnZVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjNGE5MGUyXCJcbiAgfSxcbiAgXCIuc3RhdHVzLWJhci1wbGFjZWhvbGRlclwiOiB7XG4gICAgXCJoZWlnaHRcIjogXCI2MHB4XCJcbiAgfSxcbiAgXCIuaGVhZGVyXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5iYXR0ZXJ5LWNvbnRhaW5lclwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjIwMHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIzMDBweFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjUwcHhcIlxuICB9LFxuICBcIi5iYXR0ZXJ5LWltZ1wiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjE0MHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIyNDBweFwiLFxuICAgIFwib2JqZWN0Rml0XCI6IFwiY29udGFpblwiXG4gIH0sXG4gIFwiLmJ0bi1wcmltYXJ5XCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMwMGM4NTNcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMHB4XCIsXG4gICAgXCJ3aWR0aFwiOiBcIjQ4MHB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCI1MHB4XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmJ0bi10ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiZm9udFNpemVcIjogXCIzOHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiNTAwXCJcbiAgfSxcbiAgXCIuZGV0YWlsLWNhcmRcIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyVG9wTGVmdFJhZGl1c1wiOiBcIjQwcHhcIixcbiAgICBcImJvcmRlclRvcFJpZ2h0UmFkaXVzXCI6IFwiNDBweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiLTQwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI2MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI1MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI1MHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJmbGV4XCI6IDFcbiAgfSxcbiAgXCIuY2FyZC10aXRsZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcImZvbnRTaXplXCI6IFwiNDJweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjMwcHhcIlxuICB9LFxuICBcIi51c2FnZS1jb250YWluZXJcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLnVzYWdlLWl0ZW1cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjI1cHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjI1cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaXRlbS1sYWJlbFwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMzRweFwiLFxuICAgIFwid2lkdGhcIjogXCIxNTBweFwiXG4gIH0sXG4gIFwiLml0ZW0tdmFsdWVcIjoge1xuICAgIFwiY29sb3JcIjogXCIjOTk5OTk5XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjM0cHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIxMHB4XCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcInR5cGVcIjogXCJkaXZcIixcbiAgXCJhdHRyXCI6IHt9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJwYWdlXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwic3RhdHVzLWJhci1wbGFjZWhvbGRlclwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJoZWFkZXJcIlxuICAgICAgXSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiYmF0dGVyeS1jb250YWluZXJcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLXBvd2Vyc2F2ZS5wbmdcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJiYXR0ZXJ5LWltZ1wiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJidG4tcHJpbWFyeVwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICBcImNsaWNrXCI6IFwiaGFuZGxlT3B0aW1pemVcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5LiA6ZSu55yB55S1XCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiYnRuLXRleHRcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJkZXRhaWwtY2FyZFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogXCLpooTorqHlj6/nlKjml7bpl7RcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJjYXJkLXRpdGxlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJ1c2FnZS1jb250YWluZXJcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInVzYWdlLWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudXNhZ2VMaXN0fSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIml0ZW0tbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMuJGl0ZW0uaG91cnMpICsgJ+Wwj+aXticgKyAodGhpcy4kaXRlbS5taW51dGVzKSArICfliIbpkp8nfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpdGVtLXZhbHVlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfc3lzdGVtMiIsIl9zeXN0ZW0zIiwiZSIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiX2RlZmF1bHQiLCJleHBvcnRzIiwicHJpdmF0ZSIsImJhdHRlcnlMZXZlbCIsInVzYWdlTGlzdCIsImxhYmVsIiwiaG91cnMiLCJtaW51dGVzIiwib25Jbml0IiwiJHBhZ2UiLCJzZXRUaXRsZUJhciIsInRleHQiLCJnZXRSZWFsQmF0dGVyeURhdGEiLCJzZWxmIiwiYmF0dGVyeSIsImdldFN0YXR1cyIsInN1Y2Nlc3MiLCJkYXRhIiwibGV2ZWwiLCJjYWxjdWxhdGVVc2FnZVRpbWUiLCJmYWlsIiwiZXJyb21zZyIsImVycm9jb2RlIiwiY29uc29sZSIsImxvZyIsInByb21wdCIsInNob3dUb2FzdCIsIm1lc3NhZ2UiLCJwZXJjZW50YWdlIiwiYmFzZUNvbmZpZyIsIm1heCIsIm1hcCIsIml0ZW0iLCJ0b3RhbE1pbnV0ZXMiLCJNYXRoIiwiZmxvb3IiLCJoYW5kbGVPcHRpbWl6ZSIsInNob3dMb2FkaW5nIiwiYnJpZ2h0bmVzcyIsInNldFZhbHVlIiwidmFsdWUiLCJzZXRUaW1lb3V0IiwiaGlkZUxvYWRpbmciLCJvcHRpbWl6ZWRMZXZlbCIsInNob3dEaWFsb2ciLCJ0aXRsZSIsImJ1dHRvbnMiLCJjb2xvciJdLCJzb3VyY2VSb290IjoiIn0=