(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.storage"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data: {
    displayModal: false,
    activeType: 'in',
    selectedCat: '工资',
    inputAmount: '',
    records: [],
    totalIn: 0,
    totalOut: 0,
    totalBalance: 0,
    categories: {
      in: ['工资', '红包', '奖金', '理财', '兼职', '其他'],
      out: ['餐饮', '购物', '交通', '娱乐', '医疗', '其他']
    }
  },
  computed: {
    currentCategories() {
      return this.categories[this.activeType];
    }
  },
  onInit() {
    this.loadData();
  },
  showModal(visible) {
    this.displayModal = visible;
    if (visible) {
      this.inputAmount = '';
      this.selectedCat = this.categories[this.activeType][0];
    }
  },
  changeType(type) {
    this.activeType = type;
    this.selectedCat = this.categories[type][0];
  },
  selectCat(cat) {
    this.selectedCat = cat;
  },
  updateAmount(e) {
    this.inputAmount = e.value;
  },
  saveRecord() {
    if (!this.inputAmount || isNaN(this.inputAmount)) {
      _system2.default.showToast({
        message: '请输入有效金额'
      });
      return;
    }
    const newRecord = {
      type: this.activeType,
      category: this.selectedCat,
      amount: parseFloat(this.inputAmount).toFixed(2),
      time: new Date().getTime()
    };
    this.records.unshift(newRecord);
    _system.default.set({
      key: 'accounting_data',
      value: JSON.stringify(this.records),
      success: () => {
        this.calculateStats();
        this.showModal(false);
        _system2.default.showToast({
          message: '保存成功'
        });
      }
    });
  },
  loadData() {
    _system.default.get({
      key: 'accounting_data',
      success: data => {
        if (data) {
          this.records = JSON.parse(data);
          this.calculateStats();
        }
      }
    });
  },
  calculateStats() {
    let ti = 0,
      to = 0;
    this.records.forEach(item => {
      const val = parseFloat(item.amount);
      if (item.type === 'in') ti += val;else to += val;
    });
    this.totalIn = ti.toFixed(2);
    this.totalOut = to.toFixed(2);
    this.totalBalance = (ti - to).toFixed(2);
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".page-container": {
    "flexDirection": "column",
    "backgroundColor": "#f5f5f5"
  },
  ".header": {
    "backgroundColor": "#f7e17d",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "flexDirection": "column",
    "alignItems": "center"
  },
  ".month-text": {
    "fontSize": "40px",
    "fontWeight": "bold",
    "marginBottom": "20px"
  },
  ".stat-card": {
    "width": "670px",
    "backgroundColor": "#ffffff",
    "borderRadius": "30px",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "flexDirection": "column",
    "alignItems": "center",
    "boxShadow": "0 4px 10px rgba(0,0,0,0.1)"
  },
  ".stat-label": {
    "color": "#666666",
    "fontSize": "28px"
  },
  ".stat-balance": {
    "fontSize": "80px",
    "fontWeight": "bold",
    "color": "#333333",
    "marginTop": "10px",
    "marginRight": "0px",
    "marginBottom": "10px",
    "marginLeft": "0px"
  },
  ".stat-detail": {
    "width": "100%",
    "justifyContent": "space-around",
    "borderTopWidth": "1px",
    "borderTopStyle": "solid",
    "borderTopColor": "#eeeeee",
    "paddingTop": "20px"
  },
  ".detail-item": {
    "flexDirection": "column",
    "alignItems": "center"
  },
  ".detail-value": {
    "fontSize": "32px",
    "fontWeight": "bold"
  },
  ".add-btn": {
    "marginTop": "30px",
    "backgroundColor": "#e6ce5a",
    "paddingTop": "10px",
    "paddingRight": "40px",
    "paddingBottom": "10px",
    "paddingLeft": "40px",
    "borderRadius": "30px"
  },
  ".add-btn-text": {
    "fontSize": "28px",
    "color": "#333333"
  },
  ".record-list": {
    "flex": 1,
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px"
  },
  ".record-item": {
    "backgroundColor": "#ffffff",
    "marginBottom": "10px",
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "30px",
    "paddingLeft": "30px",
    "borderRadius": "15px",
    "justifyContent": "space-between"
  },
  ".income": {
    "color": "#2ecc71"
  },
  ".expense": {
    "color": "#e74c3c"
  },
  ".modal-mask": {
    "position": "fixed",
    "backgroundColor": "rgba(0,0,0,0.5)",
    "top": "0px",
    "left": "0px",
    "right": "0px",
    "bottom": "0px",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".modal-content": {
    "width": "600px",
    "backgroundColor": "#ffffff",
    "borderRadius": "40px",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "flexDirection": "column"
  },
  ".modal-header": {
    "justifyContent": "space-between",
    "alignItems": "center",
    "marginBottom": "30px"
  },
  ".modal-title": {
    "color": "#3498db",
    "fontSize": "34px"
  },
  ".close-x": {
    "fontSize": "50px",
    "color": "#999999"
  },
  ".tab-bar": {
    "justifyContent": "center",
    "marginBottom": "30px"
  },
  ".tab": {
    "marginTop": "0px",
    "marginRight": "40px",
    "marginBottom": "0px",
    "marginLeft": "40px",
    "fontSize": "32px",
    "paddingBottom": "10px"
  },
  ".active-in": {
    "color": "#2ecc71",
    "borderBottomWidth": "4px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#2ecc71"
  },
  ".active-out": {
    "color": "#e74c3c",
    "borderBottomWidth": "4px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#e74c3c"
  },
  ".tag-grid": {
    "flexWrap": "wrap",
    "marginBottom": "30px"
  },
  ".tag": {
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#dddddd",
    "borderRightColor": "#dddddd",
    "borderBottomColor": "#dddddd",
    "borderLeftColor": "#dddddd",
    "borderRadius": "10px",
    "paddingTop": "10px",
    "paddingRight": "20px",
    "paddingBottom": "10px",
    "paddingLeft": "20px",
    "marginTop": "10px",
    "marginRight": "10px",
    "marginBottom": "10px",
    "marginLeft": "10px",
    "fontSize": "26px",
    "color": "#666666"
  },
  ".tag-selected": {
    "borderTopColor": "#3498db",
    "borderRightColor": "#3498db",
    "borderBottomColor": "#3498db",
    "borderLeftColor": "#3498db",
    "color": "#3498db",
    "backgroundColor": "#ebf5fb"
  },
  ".input-box": {
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#eeeeee",
    "borderRightColor": "#eeeeee",
    "borderBottomColor": "#eeeeee",
    "borderLeftColor": "#eeeeee",
    "height": "100px",
    "borderRadius": "20px",
    "paddingTop": "0px",
    "paddingRight": "30px",
    "paddingBottom": "0px",
    "paddingLeft": "30px",
    "fontSize": "40px",
    "marginBottom": "40px"
  },
  ".save-button": {
    "backgroundColor": "#3498db",
    "height": "100px",
    "borderRadius": "50px",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".save-button-text": {
    "color": "#ffffff",
    "fontSize": "36px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page&":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
      "classList": [
        "header"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "2026年1月"
          },
          "classList": [
            "month-text"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "stat-card"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "本月结余"
              },
              "classList": [
                "stat-label"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.totalBalance}
              },
              "classList": [
                "stat-balance"
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "stat-detail"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "detail-item"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "本月收入"
                      },
                      "classList": [
                        "detail-label"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.totalIn}
                      },
                      "classList": [
                        "detail-value",
                        "income"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "detail-item"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "本月支出"
                      },
                      "classList": [
                        "detail-label"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.totalOut}
                      },
                      "classList": [
                        "detail-value",
                        "expense"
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
            "add-btn"
          ],
          "events": {
            "click": function (evt) { return this.showModal(true,evt)}
          },
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "记一笔"
              },
              "classList": [
                "add-btn-text"
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "list",
      "attr": {},
      "classList": [
        "record-list"
      ],
      "children": [
        {
          "type": "list-item",
          "attr": {
            "type": "record"
          },
          "repeat": function () {return this.records},
          "classList": [
            "record-item"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": function () {return this.$item.category}
              },
              "classList": [
                "record-cat"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return '' + (this.$item.type==='in'?'+':'-') + (this.$item.amount)}
              },
              "classList": function () {return ['record-amount', this.$item.type==='in'?'income':'expense']}
            }
          ]
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "modal-mask"
      ],
      "shown": function () {return this.displayModal},
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "modal-content"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "modal-header"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "记一笔"
                  },
                  "classList": [
                    "modal-title"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "×"
                  },
                  "classList": [
                    "close-x"
                  ],
                  "events": {
                    "click": function (evt) { return this.showModal(false,evt)}
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "tab-bar"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "收入"
                  },
                  "classList": function () {return ['tab', this.activeType==='in'?'active-in':'']},
                  "events": {
                    "click": function (evt) { return this.changeType('in',evt)}
                  }
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "支出"
                  },
                  "classList": function () {return ['tab', this.activeType==='out'?'active-out':'']},
                  "events": {
                    "click": function (evt) { return this.changeType('out',evt)}
                  }
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "tag-grid"
              ],
              "children": [
                {
                  "type": "block",
                  "attr": {},
                  "repeat": {
                    "exp": function () {return this.currentCategories},
                    "value": "cat"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.cat}
                      },
                      "classList": function () {return ['tag', this.selectedCat===this.cat?'tag-selected':'']},
                      "events": {
                        "click": function (evt) { return this.selectCat(this.cat,evt)}
                      }
                    }
                  ]
                }
              ]
            },
            {
              "type": "input",
              "attr": {
                "id": "amountInput",
                "type": "number",
                "placeholder": "0.00",
                "value": function () {return this.inputAmount}
              },
              "id": "amountInput",
              "classList": [
                "input-box"
              ],
              "events": {
                "change": "updateAmount"
              }
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "save-button"
              ],
              "events": {
                "click": "saveRecord"
              },
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "保存"
                  },
                  "classList": [
                    "save-button-text"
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
/*!**************************************************************!*\
  !*** ./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page ***!
  \**************************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Bookkeeping/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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T0FBQTtJQUNBLEtBQUF6QixZQUFBLElBQUF1QyxFQUFBLEdBQUFDLEVBQUEsRUFBQWYsT0FBQTtFQUNBO0FBQ0E7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQzdKQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtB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O1VBQ0E7Ozs7Ozs7Ozs7QUNyQkEsbUJBQW1CLG1CQUFPLENBQUMsczVFQUE4dEM7QUFDenZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQywyeEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLG16QkFBc1o7QUFDL2IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9Cb29ra2VlcGluZy9pbmRleC51eD8zNDJmIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvQm9va2tlZXBpbmcvaW5kZXgudXg/MTlmOSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0Jvb2trZWVwaW5nL2luZGV4LnV4PzZiOWUiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9Cb29ra2VlcGluZy9pbmRleC51eD81M2RlIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cInBhZ2UtY29udGFpbmVyXCI+XG4gICAgPGRpdiBjbGFzcz1cImhlYWRlclwiPlxuICAgICAgPHRleHQgY2xhc3M9XCJtb250aC10ZXh0XCI+MjAyNuW5tDHmnIg8L3RleHQ+XG4gICAgICA8ZGl2IGNsYXNzPVwic3RhdC1jYXJkXCI+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwic3RhdC1sYWJlbFwiPuacrOaciOe7k+S9mTwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJzdGF0LWJhbGFuY2VcIj57eyB0b3RhbEJhbGFuY2UgfX08L3RleHQ+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWRldGFpbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZXRhaWwtaXRlbVwiPlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJkZXRhaWwtbGFiZWxcIj7mnKzmnIjmlLblhaU8L3RleHQ+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cImRldGFpbC12YWx1ZSBpbmNvbWVcIj57eyB0b3RhbEluIH19PC90ZXh0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZXRhaWwtaXRlbVwiPlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJkZXRhaWwtbGFiZWxcIj7mnKzmnIjmlK/lh7o8L3RleHQ+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cImRldGFpbC12YWx1ZSBleHBlbnNlXCI+e3sgdG90YWxPdXQgfX08L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiYWRkLWJ0blwiIG9uY2xpY2s9XCJzaG93TW9kYWwodHJ1ZSlcIj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJhZGQtYnRuLXRleHRcIj7orrDkuIDnrJQ8L3RleHQ+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxsaXN0IGNsYXNzPVwicmVjb3JkLWxpc3RcIj5cbiAgICAgIDxsaXN0LWl0ZW0gdHlwZT1cInJlY29yZFwiIGZvcj1cInt7cmVjb3Jkc319XCIgY2xhc3M9XCJyZWNvcmQtaXRlbVwiPlxuICAgICAgICA8dGV4dCBjbGFzcz1cInJlY29yZC1jYXRcIj57eyRpdGVtLmNhdGVnb3J5fX08L3RleHQ+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwicmVjb3JkLWFtb3VudCB7eyRpdGVtLnR5cGU9PT0naW4nPydpbmNvbWUnOidleHBlbnNlJ319XCI+XG4gICAgICAgICAge3skaXRlbS50eXBlPT09J2luJz8nKyc6Jy0nfX17eyRpdGVtLmFtb3VudH19XG4gICAgICAgIDwvdGV4dD5cbiAgICAgIDwvbGlzdC1pdGVtPlxuICAgIDwvbGlzdD5cblxuICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1tYXNrXCIgaWY9XCJ7e2Rpc3BsYXlNb2RhbH19XCI+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY29udGVudFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJtb2RhbC10aXRsZVwiPuiusOS4gOeslDwvdGV4dD5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImNsb3NlLXhcIiBvbmNsaWNrPVwic2hvd01vZGFsKGZhbHNlKVwiPsOXPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidGFiLWJhclwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwidGFiIHt7YWN0aXZlVHlwZSA9PT0gJ2luJyA/ICdhY3RpdmUtaW4nIDogJyd9fVwiIG9uY2xpY2s9XCJjaGFuZ2VUeXBlKCdpbicpXCI+5pS25YWlPC90ZXh0PlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwidGFiIHt7YWN0aXZlVHlwZSA9PT0gJ291dCcgPyAnYWN0aXZlLW91dCcgOiAnJ319XCIgb25jbGljaz1cImNoYW5nZVR5cGUoJ291dCcpXCI+5pSv5Ye6PC90ZXh0PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidGFnLWdyaWRcIj5cbiAgICAgICAgICA8YmxvY2sgZm9yPVwiY2F0IGluIGN1cnJlbnRDYXRlZ29yaWVzXCI+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cInRhZyB7e3NlbGVjdGVkQ2F0ID09PSBjYXQgPyAndGFnLXNlbGVjdGVkJyA6ICcnfX1cIiBcbiAgICAgICAgICAgICAgICAgIG9uY2xpY2s9XCJzZWxlY3RDYXQoY2F0KVwiPnt7Y2F0fX08L3RleHQ+XG4gICAgICAgICAgPC9ibG9jaz5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGlucHV0IGlkPVwiYW1vdW50SW5wdXRcIiBjbGFzcz1cImlucHV0LWJveFwiIHR5cGU9XCJudW1iZXJcIiBwbGFjZWhvbGRlcj1cIjAuMDBcIiBcbiAgICAgICAgICAgICAgIHZhbHVlPVwie3tpbnB1dEFtb3VudH19XCIgb25jaGFuZ2U9XCJ1cGRhdGVBbW91bnRcIj48L2lucHV0PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJzYXZlLWJ1dHRvblwiIG9uY2xpY2s9XCJzYXZlUmVjb3JkXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJzYXZlLWJ1dHRvbi10ZXh0XCI+5L+d5a2YPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG4gIGltcG9ydCBzdG9yYWdlIGZyb20gJ0BzeXN0ZW0uc3RvcmFnZSdcbiAgaW1wb3J0IHByb21wdCBmcm9tICdAc3lzdGVtLnByb21wdCdcblxuICBleHBvcnQgZGVmYXVsdCB7XG4gICAgZGF0YToge1xuICAgICAgZGlzcGxheU1vZGFsOiBmYWxzZSxcbiAgICAgIGFjdGl2ZVR5cGU6ICdpbicsIC8vICdpbicg5oiWICdvdXQnXG4gICAgICBzZWxlY3RlZENhdDogJ+W3pei1hCcsXG4gICAgICBpbnB1dEFtb3VudDogJycsXG4gICAgICByZWNvcmRzOiBbXSwgLy8g5qC85byPOiB7dHlwZSwgY2F0ZWdvcnksIGFtb3VudCwgdGltZX1cbiAgICAgIHRvdGFsSW46IDAsXG4gICAgICB0b3RhbE91dDogMCxcbiAgICAgIHRvdGFsQmFsYW5jZTogMCxcbiAgICAgIGNhdGVnb3JpZXM6IHtcbiAgICAgICAgaW46IFsn5bel6LWEJywgJ+e6ouWMhScsICflpZbph5EnLCAn55CG6LSiJywgJ+WFvOiBjCcsICflhbbku5YnXSxcbiAgICAgICAgb3V0OiBbJ+mkkOmlricsICfotK3niaknLCAn5Lqk6YCaJywgJ+WoseS5kCcsICfljLvnlpcnLCAn5YW25LuWJ11cbiAgICAgIH1cbiAgICB9LFxuICAgIGNvbXB1dGVkOiB7XG4gICAgICBjdXJyZW50Q2F0ZWdvcmllcygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuY2F0ZWdvcmllc1t0aGlzLmFjdGl2ZVR5cGVdXG4gICAgICB9XG4gICAgfSxcbiAgICBvbkluaXQoKSB7XG4gICAgICB0aGlzLmxvYWREYXRhKClcbiAgICB9LFxuICAgIHNob3dNb2RhbCh2aXNpYmxlKSB7XG4gICAgICB0aGlzLmRpc3BsYXlNb2RhbCA9IHZpc2libGVcbiAgICAgIGlmICh2aXNpYmxlKSB7XG4gICAgICAgIHRoaXMuaW5wdXRBbW91bnQgPSAnJ1xuICAgICAgICB0aGlzLnNlbGVjdGVkQ2F0ID0gdGhpcy5jYXRlZ29yaWVzW3RoaXMuYWN0aXZlVHlwZV1bMF1cbiAgICAgIH1cbiAgICB9LFxuICAgIGNoYW5nZVR5cGUodHlwZSkge1xuICAgICAgdGhpcy5hY3RpdmVUeXBlID0gdHlwZVxuICAgICAgdGhpcy5zZWxlY3RlZENhdCA9IHRoaXMuY2F0ZWdvcmllc1t0eXBlXVswXVxuICAgIH0sXG4gICAgc2VsZWN0Q2F0KGNhdCkge1xuICAgICAgdGhpcy5zZWxlY3RlZENhdCA9IGNhdFxuICAgIH0sXG4gICAgdXBkYXRlQW1vdW50KGUpIHtcbiAgICAgIHRoaXMuaW5wdXRBbW91bnQgPSBlLnZhbHVlXG4gICAgfSxcbiAgICAvLyDmjIHkuYXljJbvvJrkv53lrZjorrDlvZVcbiAgICBzYXZlUmVjb3JkKCkge1xuICAgICAgaWYgKCF0aGlzLmlucHV0QW1vdW50IHx8IGlzTmFOKHRoaXMuaW5wdXRBbW91bnQpKSB7XG4gICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn6K+36L6T5YWl5pyJ5pWI6YeR6aKdJyB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgbmV3UmVjb3JkID0ge1xuICAgICAgICB0eXBlOiB0aGlzLmFjdGl2ZVR5cGUsXG4gICAgICAgIGNhdGVnb3J5OiB0aGlzLnNlbGVjdGVkQ2F0LFxuICAgICAgICBhbW91bnQ6IHBhcnNlRmxvYXQodGhpcy5pbnB1dEFtb3VudCkudG9GaXhlZCgyKSxcbiAgICAgICAgdGltZTogbmV3IERhdGUoKS5nZXRUaW1lKClcbiAgICAgIH1cblxuICAgICAgdGhpcy5yZWNvcmRzLnVuc2hpZnQobmV3UmVjb3JkKSAvLyDmt7vliqDliLDliJfooajpppbpg6hcbiAgICAgIFxuICAgICAgLy8g5YaZ5YWl5a2Y5YKoXG4gICAgICBzdG9yYWdlLnNldCh7XG4gICAgICAgIGtleTogJ2FjY291bnRpbmdfZGF0YScsXG4gICAgICAgIHZhbHVlOiBKU09OLnN0cmluZ2lmeSh0aGlzLnJlY29yZHMpLFxuICAgICAgICBzdWNjZXNzOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5jYWxjdWxhdGVTdGF0cygpXG4gICAgICAgICAgdGhpcy5zaG93TW9kYWwoZmFsc2UpXG4gICAgICAgICAgcHJvbXB0LnNob3dUb2FzdCh7IG1lc3NhZ2U6ICfkv53lrZjmiJDlip8nIH0pXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSxcbiAgICAvLyDmjIHkuYXljJbvvJror7vlj5borrDlvZVcbiAgICBsb2FkRGF0YSgpIHtcbiAgICAgIHN0b3JhZ2UuZ2V0KHtcbiAgICAgICAga2V5OiAnYWNjb3VudGluZ19kYXRhJyxcbiAgICAgICAgc3VjY2VzczogKGRhdGEpID0+IHtcbiAgICAgICAgICBpZiAoZGF0YSkge1xuICAgICAgICAgICAgdGhpcy5yZWNvcmRzID0gSlNPTi5wYXJzZShkYXRhKVxuICAgICAgICAgICAgdGhpcy5jYWxjdWxhdGVTdGF0cygpXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9KVxuICAgIH0sXG4gICAgLy8g6K6h566X57uf6K6h5pWw5o2uXG4gICAgY2FsY3VsYXRlU3RhdHMoKSB7XG4gICAgICBsZXQgdGkgPSAwLCB0byA9IDBcbiAgICAgIHRoaXMucmVjb3Jkcy5mb3JFYWNoKGl0ZW0gPT4ge1xuICAgICAgICBjb25zdCB2YWwgPSBwYXJzZUZsb2F0KGl0ZW0uYW1vdW50KVxuICAgICAgICBpZiAoaXRlbS50eXBlID09PSAnaW4nKSB0aSArPSB2YWxcbiAgICAgICAgZWxzZSB0byArPSB2YWxcbiAgICAgIH0pXG4gICAgICB0aGlzLnRvdGFsSW4gPSB0aS50b0ZpeGVkKDIpXG4gICAgICB0aGlzLnRvdGFsT3V0ID0gdG8udG9GaXhlZCgyKVxuICAgICAgdGhpcy50b3RhbEJhbGFuY2UgPSAodGkgLSB0bykudG9GaXhlZCgyKVxuICAgIH1cbiAgfVxuPC9zY3JpcHQ+XG5cbjxzdHlsZT5cbiAgLnBhZ2UtY29udGFpbmVyIHsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgYmFja2dyb3VuZC1jb2xvcjogI2Y1ZjVmNTsgfVxuICAuaGVhZGVyIHsgYmFja2dyb3VuZC1jb2xvcjogI2Y3ZTE3ZDsgcGFkZGluZzogNDBweDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgYWxpZ24taXRlbXM6IGNlbnRlcjsgfVxuICAubW9udGgtdGV4dCB7IGZvbnQtc2l6ZTogNDBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IG1hcmdpbi1ib3R0b206IDIwcHg7IH1cbiAgXG4gIC5zdGF0LWNhcmQge1xuICAgIHdpZHRoOiA2NzBweDsgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjsgYm9yZGVyLXJhZGl1czogMzBweDtcbiAgICBwYWRkaW5nOiA0MHB4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGJveC1zaGFkb3c6IDAgNHB4IDEwcHggcmdiYSgwLDAsMCwwLjEpO1xuICB9XG4gIC5zdGF0LWxhYmVsIHsgY29sb3I6ICM2NjY7IGZvbnQtc2l6ZTogMjhweDsgfVxuICAuc3RhdC1iYWxhbmNlIHsgZm9udC1zaXplOiA4MHB4OyBmb250LXdlaWdodDogYm9sZDsgY29sb3I6ICMzMzM7IG1hcmdpbjogMTBweCAwOyB9XG4gIC5zdGF0LWRldGFpbCB7IHdpZHRoOiAxMDAlOyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDsgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlZWU7IHBhZGRpbmctdG9wOiAyMHB4OyB9XG4gIC5kZXRhaWwtaXRlbSB7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGFsaWduLWl0ZW1zOiBjZW50ZXI7IH1cbiAgLmRldGFpbC12YWx1ZSB7IGZvbnQtc2l6ZTogMzJweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IH1cbiAgXG4gIC5hZGQtYnRuIHsgbWFyZ2luLXRvcDogMzBweDsgYmFja2dyb3VuZC1jb2xvcjogI2U2Y2U1YTsgcGFkZGluZzogMTBweCA0MHB4OyBib3JkZXItcmFkaXVzOiAzMHB4OyB9XG4gIC5hZGQtYnRuLXRleHQgeyBmb250LXNpemU6IDI4cHg7IGNvbG9yOiAjMzMzOyB9XG5cbiAgLnJlY29yZC1saXN0IHsgZmxleDogMTsgcGFkZGluZzogMjBweDsgfVxuICAucmVjb3JkLWl0ZW0geyBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmOyBtYXJnaW4tYm90dG9tOiAxMHB4OyBwYWRkaW5nOiAzMHB4OyBib3JkZXItcmFkaXVzOiAxNXB4OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IH1cbiAgLmluY29tZSB7IGNvbG9yOiAjMmVjYzcxOyB9XG4gIC5leHBlbnNlIHsgY29sb3I6ICNlNzRjM2M7IH1cblxuICAvKiDlvLnnqpfmoLflvI8gKi9cbiAgLm1vZGFsLW1hc2sge1xuICAgIHBvc2l0aW9uOiBmaXhlZDsgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgwLDAsMCwwLjUpO1xuICAgIHRvcDogMDsgbGVmdDogMDsgcmlnaHQ6IDA7IGJvdHRvbTogMDsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cbiAgLm1vZGFsLWNvbnRlbnQge1xuICAgIHdpZHRoOiA2MDBweDsgYmFja2dyb3VuZC1jb2xvcjogI2ZmZjsgYm9yZGVyLXJhZGl1czogNDBweDsgcGFkZGluZzogNDBweDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgfVxuICAubW9kYWwtaGVhZGVyIHsganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuOyBhbGlnbi1pdGVtczogY2VudGVyOyBtYXJnaW4tYm90dG9tOiAzMHB4OyB9XG4gIC5tb2RhbC10aXRsZSB7IGNvbG9yOiAjMzQ5OGRiOyBmb250LXNpemU6IDM0cHg7IH1cbiAgLmNsb3NlLXggeyBmb250LXNpemU6IDUwcHg7IGNvbG9yOiAjOTk5OyB9XG5cbiAgLnRhYi1iYXIgeyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgbWFyZ2luLWJvdHRvbTogMzBweDsgfVxuICAudGFiIHsgbWFyZ2luOiAwIDQwcHg7IGZvbnQtc2l6ZTogMzJweDsgcGFkZGluZy1ib3R0b206IDEwcHg7IH1cbiAgLmFjdGl2ZS1pbiB7IGNvbG9yOiAjMmVjYzcxOyBib3JkZXItYm90dG9tOiA0cHggc29saWQgIzJlY2M3MTsgfVxuICAuYWN0aXZlLW91dCB7IGNvbG9yOiAjZTc0YzNjOyBib3JkZXItYm90dG9tOiA0cHggc29saWQgI2U3NGMzYzsgfVxuXG4gIC50YWctZ3JpZCB7IGZsZXgtd3JhcDogd3JhcDsgbWFyZ2luLWJvdHRvbTogMzBweDsgfVxuICAudGFnIHtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZGRkOyBib3JkZXItcmFkaXVzOiAxMHB4OyBwYWRkaW5nOiAxMHB4IDIwcHg7XG4gICAgbWFyZ2luOiAxMHB4OyBmb250LXNpemU6IDI2cHg7IGNvbG9yOiAjNjY2O1xuICB9XG4gIC50YWctc2VsZWN0ZWQgeyBib3JkZXItY29sb3I6ICMzNDk4ZGI7IGNvbG9yOiAjMzQ5OGRiOyBiYWNrZ3JvdW5kLWNvbG9yOiAjZWJmNWZiOyB9XG5cbiAgLmlucHV0LWJveCB7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2VlZTsgaGVpZ2h0OiAxMDBweDsgYm9yZGVyLXJhZGl1czogMjBweDtcbiAgICBwYWRkaW5nOiAwIDMwcHg7IGZvbnQtc2l6ZTogNDBweDsgbWFyZ2luLWJvdHRvbTogNDBweDtcbiAgfVxuICAuc2F2ZS1idXR0b24ge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICMzNDk4ZGI7IGhlaWdodDogMTAwcHg7IGJvcmRlci1yYWRpdXM6IDUwcHg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIH1cbiAgLnNhdmUtYnV0dG9uLXRleHQgeyBjb2xvcjogI2ZmZjsgZm9udC1zaXplOiAzNnB4OyB9XG48L3N0eWxlPiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5wYWdlLWNvbnRhaW5lclwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjVmNWY1XCJcbiAgfSxcbiAgXCIuaGVhZGVyXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmN2UxN2RcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIubW9udGgtdGV4dFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjQwcHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuc3RhdC1jYXJkXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNjcwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJib3hTaGFkb3dcIjogXCIwIDRweCAxMHB4IHJnYmEoMCwwLDAsMC4xKVwiXG4gIH0sXG4gIFwiLnN0YXQtbGFiZWxcIjoge1xuICAgIFwiY29sb3JcIjogXCIjNjY2NjY2XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIlxuICB9LFxuICBcIi5zdGF0LWJhbGFuY2VcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI4MHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjBweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMTBweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjBweFwiXG4gIH0sXG4gIFwiLnN0YXQtZGV0YWlsXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1hcm91bmRcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJUb3BTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNlZWVlZWVcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuZGV0YWlsLWl0ZW1cIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmRldGFpbC12YWx1ZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCJcbiAgfSxcbiAgXCIuYWRkLWJ0blwiOiB7XG4gICAgXCJtYXJnaW5Ub3BcIjogXCIzMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZTZjZTVhXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjEwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLmFkZC1idG4tdGV4dFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiXG4gIH0sXG4gIFwiLnJlY29yZC1saXN0XCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcInBhZGRpbmdUb3BcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIucmVjb3JkLWl0ZW1cIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjE1cHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiXG4gIH0sXG4gIFwiLmluY29tZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiMyZWNjNzFcIlxuICB9LFxuICBcIi5leHBlbnNlXCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2U3NGMzY1wiXG4gIH0sXG4gIFwiLm1vZGFsLW1hc2tcIjoge1xuICAgIFwicG9zaXRpb25cIjogXCJmaXhlZFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwicmdiYSgwLDAsMCwwLjUpXCIsXG4gICAgXCJ0b3BcIjogXCIwcHhcIixcbiAgICBcImxlZnRcIjogXCIwcHhcIixcbiAgICBcInJpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJib3R0b21cIjogXCIwcHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIubW9kYWwtY29udGVudFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjYwMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLm1vZGFsLWhlYWRlclwiOiB7XG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjMwcHhcIlxuICB9LFxuICBcIi5tb2RhbC10aXRsZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiMzNDk4ZGJcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMzRweFwiXG4gIH0sXG4gIFwiLmNsb3NlLXhcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI1MHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM5OTk5OTlcIlxuICB9LFxuICBcIi50YWItYmFyXCI6IHtcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIudGFiXCI6IHtcbiAgICBcIm1hcmdpblRvcFwiOiBcIjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIuYWN0aXZlLWluXCI6IHtcbiAgICBcImNvbG9yXCI6IFwiIzJlY2M3MVwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCI0cHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiIzJlY2M3MVwiXG4gIH0sXG4gIFwiLmFjdGl2ZS1vdXRcIjoge1xuICAgIFwiY29sb3JcIjogXCIjZTc0YzNjXCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjRweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZTc0YzNjXCJcbiAgfSxcbiAgXCIudGFnLWdyaWRcIjoge1xuICAgIFwiZmxleFdyYXBcIjogXCJ3cmFwXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIudGFnXCI6IHtcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjZGRkZGRkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiNkZGRkZGRcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjEwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIxMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjEwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjEwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIxMHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2NjY2NlwiXG4gIH0sXG4gIFwiLnRhZy1zZWxlY3RlZFwiOiB7XG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiMzNDk4ZGJcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjMzQ5OGRiXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiMzNDk4ZGJcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiMzNDk4ZGJcIixcbiAgICBcImNvbG9yXCI6IFwiIzM0OThkYlwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ViZjVmYlwiXG4gIH0sXG4gIFwiLmlucHV0LWJveFwiOiB7XG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyUmlnaHRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckxlZnRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZWVlZWVlXCIsXG4gICAgXCJib3JkZXJSaWdodENvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZWVlZWVlXCIsXG4gICAgXCJib3JkZXJMZWZ0Q29sb3JcIjogXCIjZWVlZWVlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjQwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5zYXZlLWJ1dHRvblwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjMzQ5OGRiXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNTBweFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5zYXZlLWJ1dHRvbi10ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiZm9udFNpemVcIjogXCIzNnB4XCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcInR5cGVcIjogXCJkaXZcIixcbiAgXCJhdHRyXCI6IHt9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJwYWdlLWNvbnRhaW5lclwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImhlYWRlclwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogXCIyMDI25bm0MeaciFwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcIm1vbnRoLXRleHRcIlxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInN0YXQtY2FyZFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmnKzmnIjnu5PkvZlcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzdGF0LWxhYmVsXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRvdGFsQmFsYW5jZX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic3RhdC1iYWxhbmNlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwic3RhdC1kZXRhaWxcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJkZXRhaWwtaXRlbVwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmnKzmnIjmlLblhaVcIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJkZXRhaWwtbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudG90YWxJbn1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiZGV0YWlsLXZhbHVlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcImluY29tZVwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJkZXRhaWwtaXRlbVwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmnKzmnIjmlK/lh7pcIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJkZXRhaWwtbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudG90YWxPdXR9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImRldGFpbC12YWx1ZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJleHBlbnNlXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJhZGQtYnRuXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5zaG93TW9kYWwodHJ1ZSxldnQpfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6K6w5LiA56yUXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiYWRkLWJ0bi10ZXh0XCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwibGlzdFwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcInJlY29yZC1saXN0XCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImxpc3QtaXRlbVwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInR5cGVcIjogXCJyZWNvcmRcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnJlY29yZHN9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwicmVjb3JkLWl0ZW1cIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5jYXRlZ29yeX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicmVjb3JkLWNhdFwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy4kaXRlbS50eXBlPT09J2luJz8nKyc6Jy0nKSArICh0aGlzLiRpdGVtLmFtb3VudCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWydyZWNvcmQtYW1vdW50JywgdGhpcy4kaXRlbS50eXBlPT09J2luJz8naW5jb21lJzonZXhwZW5zZSddfVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwibW9kYWwtbWFza1wiXG4gICAgICBdLFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGlzcGxheU1vZGFsfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwibW9kYWwtY29udGVudFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwibW9kYWwtaGVhZGVyXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuiusOS4gOeslFwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm1vZGFsLXRpdGxlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLDl1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImNsb3NlLXhcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLnNob3dNb2RhbChmYWxzZSxldnQpfVxuICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwidGFiLWJhclwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmlLblhaVcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWyd0YWInLCB0aGlzLmFjdGl2ZVR5cGU9PT0naW4nPydhY3RpdmUtaW4nOicnXX0sXG4gICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5jaGFuZ2VUeXBlKCdpbicsZXZ0KX1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmlK/lh7pcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWyd0YWInLCB0aGlzLmFjdGl2ZVR5cGU9PT0nb3V0Jz8nYWN0aXZlLW91dCc6JyddfSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLmNoYW5nZVR5cGUoJ291dCcsZXZ0KX1cbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInRhZy1ncmlkXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwicmVwZWF0XCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJleHBcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmN1cnJlbnRDYXRlZ29yaWVzfSxcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcImNhdFwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmNhdH1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWyd0YWcnLCB0aGlzLnNlbGVjdGVkQ2F0PT09dGhpcy5jYXQ/J3RhZy1zZWxlY3RlZCc6JyddfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMuc2VsZWN0Q2F0KHRoaXMuY2F0LGV2dCl9XG4gICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbnB1dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwiaWRcIjogXCJhbW91bnRJbnB1dFwiLFxuICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcIm51bWJlclwiLFxuICAgICAgICAgICAgICAgIFwicGxhY2Vob2xkZXJcIjogXCIwLjAwXCIsXG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaW5wdXRBbW91bnR9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiaWRcIjogXCJhbW91bnRJbnB1dFwiLFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJpbnB1dC1ib3hcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjaGFuZ2VcIjogXCJ1cGRhdGVBbW91bnRcIlxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzYXZlLWJ1dHRvblwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IFwic2F2ZVJlY29yZFwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLkv53lrZhcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJzYXZlLWJ1dHRvbi10ZXh0XCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfc3lzdGVtMiIsImUiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsImRhdGEiLCJkaXNwbGF5TW9kYWwiLCJhY3RpdmVUeXBlIiwic2VsZWN0ZWRDYXQiLCJpbnB1dEFtb3VudCIsInJlY29yZHMiLCJ0b3RhbEluIiwidG90YWxPdXQiLCJ0b3RhbEJhbGFuY2UiLCJjYXRlZ29yaWVzIiwiaW4iLCJvdXQiLCJjb21wdXRlZCIsImN1cnJlbnRDYXRlZ29yaWVzIiwib25Jbml0IiwibG9hZERhdGEiLCJzaG93TW9kYWwiLCJ2aXNpYmxlIiwiY2hhbmdlVHlwZSIsInR5cGUiLCJzZWxlY3RDYXQiLCJjYXQiLCJ1cGRhdGVBbW91bnQiLCJ2YWx1ZSIsInNhdmVSZWNvcmQiLCJpc05hTiIsInByb21wdCIsInNob3dUb2FzdCIsIm1lc3NhZ2UiLCJuZXdSZWNvcmQiLCJjYXRlZ29yeSIsImFtb3VudCIsInBhcnNlRmxvYXQiLCJ0b0ZpeGVkIiwidGltZSIsIkRhdGUiLCJnZXRUaW1lIiwidW5zaGlmdCIsInN0b3JhZ2UiLCJzZXQiLCJrZXkiLCJKU09OIiwic3RyaW5naWZ5Iiwic3VjY2VzcyIsImNhbGN1bGF0ZVN0YXRzIiwiZ2V0IiwicGFyc2UiLCJ0aSIsInRvIiwiZm9yRWFjaCIsIml0ZW0iLCJ2YWwiXSwic291cmNlUm9vdCI6IiJ9