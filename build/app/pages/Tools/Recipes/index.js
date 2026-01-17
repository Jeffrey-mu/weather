(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Recipes/index.ux?uxType=page":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Recipes/index.ux?uxType=page ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.prompt"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  private: {
    displayDetail: false,
    activeRecipe: {},
    recipes: [{
      id: 1,
      title: "黄金炒饭",
      time: "15分钟",
      cover: "/app/assets/images/Recipes/001.png",
      ingredients: ["隔夜饭 1碗", "鸡蛋 2个", "葱花 少许", "火腿丁 50g"],
      steps: ["将鸡蛋打散，拌入隔夜饭中，让每粒米都沾上蛋液。", "锅中烧热油，倒入拌好蛋液的米饭，快速翻炒。", "加入火腿丁继续翻炒至米粒跳动。", "撒上葱花和盐，出锅！"]
    }, {
      id: 2,
      title: "秘制可乐鸡翅",
      time: "30分钟",
      cover: "/app/assets/images/Recipes/002.png",
      ingredients: ["鸡翅 8个", "可乐 1罐", "生姜 3片", "料酒 1勺", "老抽 半勺"],
      steps: ["鸡翅洗净划两刀，用料酒和姜片腌制10分钟。", "锅中少油，将鸡翅两面煎至金黄。", "倒入一整罐可乐，大火烧开转中火焖煮。", "最后大火收汁，直到汤汁浓稠包裹住鸡翅。"]
    }, {
      id: 3,
      title: "日式照烧鸡腿饭",
      time: "25分钟",
      cover: "/app/assets/images/Recipes/003.png",
      ingredients: ["大鸡腿 1个", "西兰花 适量", "照烧汁 3勺", "蜂蜜 1勺"],
      steps: ["鸡腿去骨切块，皮朝下煎至出油金黄。", "倒入调好的照烧汁和少许水。", "中小火焖煮5分钟后大火收稠。玫瑰花瓣点缀。", "搭配煮熟的西兰花和白米饭食用。"]
    }, {
      id: 4,
      title: "香煎三文鱼配芦笋",
      time: "20分钟",
      cover: "/app/assets/images/Recipes/004.png",
      ingredients: ["三文鱼 1块", "芦笋 6根", "柠檬 1/4个", "黑胡椒 少许"],
      steps: ["三文鱼表面抹盐和黑胡椒腌制5分钟。", "热锅入橄榄油，三文鱼皮朝下中火煎2分钟翻面。", "放入芦笋同煎，挤入柠檬汁提鲜。", "芦笋变软后即可盛出摆盘。"]
    }, {
      id: 5,
      title: "麻婆豆腐",
      time: "15分钟",
      cover: "/app/assets/images/Recipes/005.png",
      ingredients: ["嫩豆腐 1盒", "猪肉末 50g", "豆瓣酱 1勺", "花椒粉 适量"],
      steps: ["豆腐切小块入盐水焯烫去除豆腥味。", "炒肉末至变色，加入豆瓣酱炒出红油。", "下豆腐和少量水焖煮3分钟，勾薄芡。", "撒上花椒粉和葱花增加麻辣口感。"]
    }, {
      id: 6,
      title: "牛油果能量沙拉",
      time: "10分钟",
      cover: "/app/assets/images/Recipes/006.png",
      ingredients: ["牛油果 半个", "水煮蛋 1个", "混合绿叶菜 1份", "坚果 1把"],
      steps: ["绿叶菜洗净沥干水分作为底托。", "牛油果切片，水煮蛋切对半摆放。", "撒上一把混合坚果增加口感层次。", "淋上油醋汁均匀搅拌。"]
    }, {
      id: 7,
      title: "经典意式肉酱面",
      time: "30分钟",
      cover: "/app/assets/images/Recipes/007.png",
      ingredients: ["意面 100g", "肉酱 150g", "番茄 1个", "洋葱 1/4个"],
      steps: ["水开加盐下意面，煮8-10分钟至无硬心。", "另起锅炒香洋葱丁和番茄块，加入成品肉酱。", "将煮好的面放入酱汁锅中充分挂满酱液。", "出锅前撒上芝士粉（可选）。"]
    }, {
      id: 8,
      title: "蒜蓉粉丝蒸虾",
      time: "20分钟",
      cover: "/app/assets/images/Recipes/008.png",
      ingredients: ["鲜虾 10只", "龙口粉丝 1扎", "大蒜 1头", "生抽 2勺"],
      steps: ["粉丝泡软垫底，鲜虾开背去虾线平铺其上。", "大蒜剁末炒香，淋入生抽调成蒜蓉酱。", "将酱汁均匀涂在虾背上，水开蒸5-8分钟。", "出锅淋上一勺热油激发香味。"]
    }, {
      id: 9,
      title: "草莓舒芙蕾松饼",
      time: "40分钟",
      cover: "/app/assets/images/Recipes/009.png",
      ingredients: ["鸡蛋 2个", "牛奶 20g", "低筋面粉 30g", "新鲜草莓 适量"],
      steps: ["蛋白蛋黄分离，蛋黄混合牛奶面粉成糊。", "蛋白加糖打发至硬性发泡，与蛋黄糊切拌均匀。", "平底锅小火，堆叠面糊慢煎至两面金黄蓬松。", "装饰奶油和新鲜草莓。"]
    }, {
      id: 10,
      title: "韩式泡菜豆腐汤",
      time: "20分钟",
      cover: "/app/assets/images/Recipes/010.png",
      ingredients: ["韩式泡菜 100g", "五花肉片 50g", "豆腐 1块", "金针菇 1把"],
      steps: ["五花肉片煸炒出油，加入泡菜炒香。", "倒入清水大火烧开。", "放入豆腐块和金针菇，中小火煮10分钟。", "根据口味加少许韩式辣酱调色调味。"]
    }]
  },
  showDetail(item) {
    this.activeRecipe = item;
    this.displayDetail = true;
  },
  closeDetail() {
    this.displayDetail = false;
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Recipes/index.ux?uxType=page":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Recipes/index.ux?uxType=page ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".container": {
    "flexDirection": "column",
    "backgroundColor": "#f2f2f2",
    "paddingTop": "0px",
    "paddingRight": "30px",
    "paddingBottom": "0px",
    "paddingLeft": "30px"
  },
  ".header": {
    "height": "120px",
    "alignItems": "center"
  },
  ".header-title": {
    "fontSize": "40px",
    "fontWeight": "bold",
    "color": "#1a1a1a"
  },
  ".recipe-list": {
    "flex": 1
  },
  ".recipe-card": {
    "flexDirection": "column",
    "backgroundColor": "#ffffff",
    "borderRadius": "20px",
    "marginBottom": "30px",
    "overflow": "hidden"
  },
  ".recipe-image": {
    "width": "100%",
    "height": "350px",
    "objectFit": "cover"
  },
  ".recipe-info": {
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px",
    "flexDirection": "column"
  },
  ".recipe-name": {
    "fontSize": "34px",
    "fontWeight": "bold",
    "color": "#333333"
  },
  ".recipe-meta": {
    "fontSize": "24px",
    "color": "#999999",
    "marginTop": "10px"
  },
  ".modal": {
    "position": "fixed",
    "top": "0px",
    "left": "0px",
    "right": "0px",
    "bottom": "0px",
    "backgroundColor": "rgba(0,0,0,0.6)",
    "justifyContent": "center",
    "alignItems": "flex-end"
  },
  ".modal-content": {
    "width": "100%",
    "height": "80%",
    "backgroundColor": "#ffffff",
    "borderTopLeftRadius": "40px",
    "borderTopRightRadius": "40px",
    "flexDirection": "column",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px"
  },
  ".modal-header": {
    "justifyContent": "space-between",
    "alignItems": "center",
    "marginBottom": "30px"
  },
  ".modal-title": {
    "fontSize": "36px",
    "fontWeight": "bold"
  },
  ".close-btn": {
    "fontSize": "40px",
    "color": "#666666",
    "paddingTop": "10px",
    "paddingRight": "10px",
    "paddingBottom": "10px",
    "paddingLeft": "10px"
  },
  ".detail-scroll": {
    "flex": 1
  },
  ".sub-label": {
    "fontSize": "30px",
    "fontWeight": "bold",
    "marginTop": "20px",
    "marginRight": "0px",
    "marginBottom": "20px",
    "marginLeft": "0px",
    "color": "#ff5722"
  },
  ".ing-container": {
    "flexWrap": "wrap",
    "marginBottom": "20px"
  },
  ".ing-tag": {
    "backgroundColor": "#fff3e0",
    "color": "#e65100",
    "paddingTop": "10px",
    "paddingRight": "20px",
    "paddingBottom": "10px",
    "paddingLeft": "20px",
    "borderRadius": "10px",
    "marginRight": "15px",
    "marginBottom": "15px",
    "fontSize": "26px"
  },
  ".step-card": {
    "marginBottom": "25px",
    "alignItems": "flex-start"
  },
  ".step-idx": {
    "backgroundColor": "#ff5722",
    "color": "#ffffff",
    "width": "40px",
    "height": "40px",
    "textAlign": "center",
    "borderRadius": "20px",
    "marginRight": "20px",
    "fontSize": "24px"
  },
  ".step-txt": {
    "flex": 1,
    "fontSize": "28px",
    "lineHeight": "40px",
    "color": "#444444"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Recipes/index.ux?uxType=page&":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Recipes/index.ux?uxType=page& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "container"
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
            "value": "今日食谱"
          },
          "classList": [
            "header-title"
          ]
        }
      ]
    },
    {
      "type": "list",
      "attr": {},
      "classList": [
        "recipe-list"
      ],
      "children": [
        {
          "type": "block",
          "attr": {},
          "repeat": function () {return this.recipes},
          "children": [
            {
              "type": "list-item",
              "attr": {
                "type": "recipe-card"
              },
              "classList": [
                "recipe-card"
              ],
              "events": {
                "click": function (evt) { return this.showDetail(this.$item,evt)}
              },
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.cover}
                  },
                  "classList": [
                    "recipe-image"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "recipe-info"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.$item.title}
                      },
                      "classList": [
                        "recipe-name"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return '' + '⏳ ' + (this.$item.time) + ' | ' + (this.$item.ingredients.length) + ' 种食材'}
                      },
                      "classList": [
                        "recipe-meta"
                      ]
                    }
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
        "modal"
      ],
      "shown": function () {return this.displayDetail},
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
                    "value": "✕"
                  },
                  "classList": [
                    "close-btn"
                  ],
                  "events": {
                    "click": "closeDetail"
                  }
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return '' + (this.activeRecipe.title) + ' 教程'}
                  },
                  "classList": [
                    "modal-title"
                  ]
                }
              ]
            },
            {
              "type": "list",
              "attr": {},
              "classList": [
                "detail-scroll"
              ],
              "children": [
                {
                  "type": "list-item",
                  "attr": {
                    "type": "ing-title"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "食材准备"
                      },
                      "classList": [
                        "sub-label"
                      ]
                    }
                  ]
                },
                {
                  "type": "list-item",
                  "attr": {
                    "type": "ing-item"
                  },
                  "classList": [
                    "ing-container"
                  ],
                  "children": [
                    {
                      "type": "block",
                      "attr": {},
                      "repeat": function () {return this.activeRecipe.ingredients},
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.$item}
                          },
                          "classList": [
                            "ing-tag"
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  "type": "list-item",
                  "attr": {
                    "type": "step-title"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "烹饪步骤"
                      },
                      "classList": [
                        "sub-label"
                      ]
                    }
                  ]
                },
                {
                  "type": "block",
                  "attr": {},
                  "repeat": {
                    "exp": function () {return this.activeRecipe.steps},
                    "key": "index",
                    "value": "item"
                  },
                  "children": [
                    {
                      "type": "list-item",
                      "attr": {
                        "type": "step-item"
                      },
                      "classList": [
                        "step-card"
                      ],
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.index+1}
                          },
                          "classList": [
                            "step-idx"
                          ]
                        },
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.item}
                          },
                          "classList": [
                            "step-txt"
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
  !*** ./src/app/pages/Tools/Recipes/index.ux?uxType=page ***!
  \**********************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Recipes/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Recipes/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Recipes/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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M0I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7O1VDM1BBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7Ozs7Ozs7QUNyQkEsbUJBQW1CLG1CQUFPLENBQUMsazVFQUE4dEM7QUFDenZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyx1eEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLCt5QkFBc1o7QUFDL2IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9SZWNpcGVzL2luZGV4LnV4PzMyY2QiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9SZWNpcGVzL2luZGV4LnV4P2I4ZDAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9SZWNpcGVzL2luZGV4LnV4PzZlMTciLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9SZWNpcGVzL2luZGV4LnV4PzM2NGYiXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyXCI+XG4gICAgPGRpdiBjbGFzcz1cImhlYWRlclwiPlxuICAgICAgPHRleHQgY2xhc3M9XCJoZWFkZXItdGl0bGVcIj7ku4rml6Xpo5/osLE8L3RleHQ+XG4gICAgPC9kaXY+XG5cbiAgICA8bGlzdCBjbGFzcz1cInJlY2lwZS1saXN0XCI+XG4gICAgICA8YmxvY2sgZm9yPVwie3tyZWNpcGVzfX1cIj5cbiAgICAgICAgPGxpc3QtaXRlbSB0eXBlPVwicmVjaXBlLWNhcmRcIiBjbGFzcz1cInJlY2lwZS1jYXJkXCIgb25jbGljaz1cInNob3dEZXRhaWwoJGl0ZW0pXCI+XG4gICAgICAgICAgPGltYWdlIGNsYXNzPVwicmVjaXBlLWltYWdlXCIgc3JjPVwie3skaXRlbS5jb3Zlcn19XCI+PC9pbWFnZT5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicmVjaXBlLWluZm9cIj5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicmVjaXBlLW5hbWVcIj57eyRpdGVtLnRpdGxlfX08L3RleHQ+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cInJlY2lwZS1tZXRhXCI+4o+zIHt7JGl0ZW0udGltZX19IHwge3skaXRlbS5pbmdyZWRpZW50cy5sZW5ndGh9fSDnp43po5/mnZA8L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvbGlzdC1pdGVtPlxuICAgICAgPC9ibG9jaz5cbiAgICA8L2xpc3Q+XG5cbiAgICA8ZGl2IGNsYXNzPVwibW9kYWxcIiBpZj1cInt7ZGlzcGxheURldGFpbH19XCI+XG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtY29udGVudFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJjbG9zZS1idG5cIiBvbmNsaWNrPVwiY2xvc2VEZXRhaWxcIj7inJU8L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJtb2RhbC10aXRsZVwiPnt7YWN0aXZlUmVjaXBlLnRpdGxlfX0g5pWZ56iLPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgXG4gICAgICAgIDxsaXN0IGNsYXNzPVwiZGV0YWlsLXNjcm9sbFwiPlxuICAgICAgICAgIDxsaXN0LWl0ZW0gdHlwZT1cImluZy10aXRsZVwiPjx0ZXh0IGNsYXNzPVwic3ViLWxhYmVsXCI+6aOf5p2Q5YeG5aSHPC90ZXh0PjwvbGlzdC1pdGVtPlxuICAgICAgICAgIDxsaXN0LWl0ZW0gdHlwZT1cImluZy1pdGVtXCIgY2xhc3M9XCJpbmctY29udGFpbmVyXCI+XG4gICAgICAgICAgICA8YmxvY2sgZm9yPVwie3thY3RpdmVSZWNpcGUuaW5ncmVkaWVudHN9fVwiPlxuICAgICAgICAgICAgICA8dGV4dCBjbGFzcz1cImluZy10YWdcIj57eyRpdGVtfX08L3RleHQ+XG4gICAgICAgICAgICA8L2Jsb2NrPlxuICAgICAgICAgIDwvbGlzdC1pdGVtPlxuXG4gICAgICAgICAgPGxpc3QtaXRlbSB0eXBlPVwic3RlcC10aXRsZVwiPjx0ZXh0IGNsYXNzPVwic3ViLWxhYmVsXCI+54O56aWq5q2l6aqkPC90ZXh0PjwvbGlzdC1pdGVtPlxuICAgICAgICAgIDxibG9jayBmb3I9XCJ7eyhpbmRleCwgaXRlbSkgaW4gYWN0aXZlUmVjaXBlLnN0ZXBzfX1cIj5cbiAgICAgICAgICAgIDxsaXN0LWl0ZW0gdHlwZT1cInN0ZXAtaXRlbVwiIGNsYXNzPVwic3RlcC1jYXJkXCI+XG4gICAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwic3RlcC1pZHhcIj57e2luZGV4ICsgMX19PC90ZXh0PlxuICAgICAgICAgICAgICA8dGV4dCBjbGFzcz1cInN0ZXAtdHh0XCI+e3tpdGVtfX08L3RleHQ+XG4gICAgICAgICAgICA8L2xpc3QtaXRlbT5cbiAgICAgICAgICA8L2Jsb2NrPlxuICAgICAgICA8L2xpc3Q+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c3R5bGU+XG4gIC5jb250YWluZXIge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2YyZjJmMjtcbiAgICBwYWRkaW5nOiAwIDMwcHg7XG4gIH1cbiAgLmhlYWRlciB7XG4gICAgaGVpZ2h0OiAxMjBweDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICB9XG4gIC5oZWFkZXItdGl0bGUge1xuICAgIGZvbnQtc2l6ZTogNDBweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjb2xvcjogIzFhMWExYTtcbiAgfVxuXG4gIC8qIOWIl+ihqOWNoeeJh+agt+W8jyAqL1xuICAucmVjaXBlLWxpc3Qge1xuICAgIGZsZXg6IDE7XG4gIH1cbiAgLnJlY2lwZS1jYXJkIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xuICAgIG92ZXJmbG93OiBoaWRkZW47XG4gIH1cbiAgLnJlY2lwZS1pbWFnZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAzNTBweDtcbiAgICBvYmplY3QtZml0OiBjb3ZlcjtcbiAgfVxuICAucmVjaXBlLWluZm8ge1xuICAgIHBhZGRpbmc6IDIwcHg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgfVxuICAucmVjaXBlLW5hbWUge1xuICAgIGZvbnQtc2l6ZTogMzRweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBjb2xvcjogIzMzMztcbiAgfVxuICAucmVjaXBlLW1ldGEge1xuICAgIGZvbnQtc2l6ZTogMjRweDtcbiAgICBjb2xvcjogIzk5OTtcbiAgICBtYXJnaW4tdG9wOiAxMHB4O1xuICB9XG5cbiAgLyog5by556qX5qC35byPICovXG4gIC5tb2RhbCB7XG4gICAgcG9zaXRpb246IGZpeGVkO1xuICAgIHRvcDogMDtcbiAgICBsZWZ0OiAwO1xuICAgIHJpZ2h0OiAwO1xuICAgIGJvdHRvbTogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDAsIDAsIDAsIDAuNik7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtZW5kOyAvKiDku47lupXpg6jlvLnlh7rmhJ8gKi9cbiAgfVxuICAubW9kYWwtY29udGVudCB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiA4MCU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiA0MHB4O1xuICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiA0MHB4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZzogNDBweDtcbiAgfVxuICAubW9kYWwtaGVhZGVyIHtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW4tYm90dG9tOiAzMHB4O1xuICB9XG4gIC5tb2RhbC10aXRsZSB7XG4gICAgZm9udC1zaXplOiAzNnB4O1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICB9XG4gIC5jbG9zZS1idG4ge1xuICAgIGZvbnQtc2l6ZTogNDBweDtcbiAgICBjb2xvcjogIzY2NjtcbiAgICBwYWRkaW5nOiAxMHB4O1xuICB9XG5cbiAgLyog6K+m5oOF5YaF6YOo5qC35byPICovXG4gIC5kZXRhaWwtc2Nyb2xsIHtcbiAgICBmbGV4OiAxO1xuICB9XG4gIC5zdWItbGFiZWwge1xuICAgIGZvbnQtc2l6ZTogMzBweDtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBtYXJnaW46IDIwcHggMDtcbiAgICBjb2xvcjogI2ZmNTcyMjtcbiAgfVxuICAuaW5nLWNvbnRhaW5lciB7XG4gICAgZmxleC13cmFwOiB3cmFwO1xuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gIH1cbiAgLmluZy10YWcge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmYzZTA7XG4gICAgY29sb3I6ICNlNjUxMDA7XG4gICAgcGFkZGluZzogMTBweCAyMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgbWFyZ2luLXJpZ2h0OiAxNXB4O1xuICAgIG1hcmdpbi1ib3R0b206IDE1cHg7XG4gICAgZm9udC1zaXplOiAyNnB4O1xuICB9XG4gIC5zdGVwLWNhcmQge1xuICAgIG1hcmdpbi1ib3R0b206IDI1cHg7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gIH1cbiAgLnN0ZXAtaWR4IHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmY1NzIyO1xuICAgIGNvbG9yOiAjZmZmZmZmO1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcbiAgICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG4gICAgZm9udC1zaXplOiAyNHB4O1xuICB9XG4gIC5zdGVwLXR4dCB7XG4gICAgZmxleDogMTtcbiAgICBmb250LXNpemU6IDI4cHg7XG4gICAgbGluZS1oZWlnaHQ6IDQwcHg7XG4gICAgY29sb3I6ICM0NDQ7XG4gIH1cbjwvc3R5bGU+XG5cbjxzY3JpcHQ+XG4gIGltcG9ydCBwcm9tcHQgZnJvbSAnQHN5c3RlbS5wcm9tcHQnXG5cbiAgZXhwb3J0IGRlZmF1bHQge1xuICAgIHByaXZhdGU6IHtcbiAgICAgIGRpc3BsYXlEZXRhaWw6IGZhbHNlLFxuICAgICAgYWN0aXZlUmVjaXBlOiB7fSxcbiAgICAgIHJlY2lwZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAxLFxuICAgICAgICAgIHRpdGxlOiBcIum7hOmHkeeCkumlrVwiLFxuICAgICAgICAgIHRpbWU6IFwiMTXliIbpkp9cIixcbiAgICAgICAgICBjb3ZlcjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvUmVjaXBlcy8wMDEucG5nXCIsXG4gICAgICAgICAgaW5ncmVkaWVudHM6IFtcIumalOWknOmlrSAx56KXXCIsIFwi6bih6JuLIDLkuKpcIiwgXCLokbHoirEg5bCR6K64XCIsIFwi54Gr6IW/5LiBIDUwZ1wiXSxcbiAgICAgICAgICBzdGVwczogW1wi5bCG6bih6JuL5omT5pWj77yM5ouM5YWl6ZqU5aSc6aWt5Lit77yM6K6p5q+P57KS57Gz6YO95rK+5LiK6JuL5ray44CCXCIsIFwi6ZSF5Lit54On54Ot5rK577yM5YCS5YWl5ouM5aW96JuL5ray55qE57Gz6aWt77yM5b+r6YCf57+754KS44CCXCIsIFwi5Yqg5YWl54Gr6IW/5LiB57un57ut57+754KS6Iez57Gz57KS6Lez5Yqo44CCXCIsIFwi5pKS5LiK6JGx6Iqx5ZKM55uQ77yM5Ye66ZSF77yBXCJdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogMixcbiAgICAgICAgICB0aXRsZTogXCLnp5jliLblj6/kuZDpuKHnv4VcIixcbiAgICAgICAgICB0aW1lOiBcIjMw5YiG6ZKfXCIsXG4gICAgICAgICAgY292ZXI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL1JlY2lwZXMvMDAyLnBuZ1wiLFxuICAgICAgICAgIGluZ3JlZGllbnRzOiBbXCLpuKHnv4UgOOS4qlwiLCBcIuWPr+S5kCAx572QXCIsIFwi55Sf5aecIDPniYdcIiwgXCLmlpnphZIgMeWLulwiLCBcIuiAgeaKvSDljYrli7pcIl0sXG4gICAgICAgICAgc3RlcHM6IFtcIum4oee/hea0l+WHgOWIkuS4pOWIgO+8jOeUqOaWmemFkuWSjOWnnOeJh+iFjOWItjEw5YiG6ZKf44CCXCIsIFwi6ZSF5Lit5bCR5rK577yM5bCG6bih57+F5Lik6Z2i54WO6Iez6YeR6buE44CCXCIsIFwi5YCS5YWl5LiA5pW0572Q5Y+v5LmQ77yM5aSn54Gr54On5byA6L2s5Lit54Gr54SW54Wu44CCXCIsIFwi5pyA5ZCO5aSn54Gr5pS25rGB77yM55u05Yiw5rGk5rGB5rWT56ig5YyF6KO55L2P6bih57+F44CCXCJdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogMyxcbiAgICAgICAgICB0aXRsZTogXCLml6XlvI/nhafng6fpuKHohb/ppa1cIixcbiAgICAgICAgICB0aW1lOiBcIjI15YiG6ZKfXCIsXG4gICAgICAgICAgY292ZXI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL1JlY2lwZXMvMDAzLnBuZ1wiLFxuICAgICAgICAgIGluZ3JlZGllbnRzOiBbXCLlpKfpuKHohb8gMeS4qlwiLCBcIuilv+WFsOiKsSDpgILph49cIiwgXCLnhafng6fmsYEgM+WLulwiLCBcIuicguicnCAx5Yu6XCJdLFxuICAgICAgICAgIHN0ZXBzOiBbXCLpuKHohb/ljrvpqqjliIflnZfvvIznmq7mnJ3kuIvnhY7oh7Plh7rmsrnph5Hpu4TjgIJcIiwgXCLlgJLlhaXosIPlpb3nmoTnhafng6fmsYHlkozlsJHorrjmsLTjgIJcIiwgXCLkuK3lsI/ngavnhJbnha415YiG6ZKf5ZCO5aSn54Gr5pS256ig44CC546r55Gw6Iqx55Oj54K557yA44CCXCIsIFwi5pCt6YWN54Wu54af55qE6KW/5YWw6Iqx5ZKM55m957Gz6aWt6aOf55So44CCXCJdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogNCxcbiAgICAgICAgICB0aXRsZTogXCLpppnnhY7kuInmlofpsbzphY3oiqbnrItcIixcbiAgICAgICAgICB0aW1lOiBcIjIw5YiG6ZKfXCIsXG4gICAgICAgICAgY292ZXI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL1JlY2lwZXMvMDA0LnBuZ1wiLFxuICAgICAgICAgIGluZ3JlZGllbnRzOiBbXCLkuInmlofpsbwgMeWdl1wiLCBcIuiKpuesiyA25qC5XCIsIFwi5p+g5qqsIDEvNOS4qlwiLCBcIum7keiDoeakkiDlsJHorrhcIl0sXG4gICAgICAgICAgc3RlcHM6IFtcIuS4ieaWh+mxvOihqOmdouaKueebkOWSjOm7keiDoeakkuiFjOWItjXliIbpkp/jgIJcIiwgXCLng63plIXlhaXmqYTmpoTmsrnvvIzkuInmlofpsbznmq7mnJ3kuIvkuK3ngavnhY4y5YiG6ZKf57+76Z2i44CCXCIsIFwi5pS+5YWl6Iqm56yL5ZCM54WO77yM5oyk5YWl5p+g5qqs5rGB5o+Q6bKc44CCXCIsIFwi6Iqm56yL5Y+Y6L2v5ZCO5Y2z5Y+v55ub5Ye65pGG55uY44CCXCJdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogNSxcbiAgICAgICAgICB0aXRsZTogXCLpurvlqYbosYbohZBcIixcbiAgICAgICAgICB0aW1lOiBcIjE15YiG6ZKfXCIsXG4gICAgICAgICAgY292ZXI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL1JlY2lwZXMvMDA1LnBuZ1wiLFxuICAgICAgICAgIGluZ3JlZGllbnRzOiBbXCLlq6nosYbohZAgMeebklwiLCBcIueMquiCieacqyA1MGdcIiwgXCLosYbnk6PphbEgMeWLulwiLCBcIuiKseakkueyiSDpgILph49cIl0sXG4gICAgICAgICAgc3RlcHM6IFtcIuixhuiFkOWIh+Wwj+Wdl+WFpeebkOawtOeEr+eDq+WOu+mZpOixhuiFpeWRs+OAglwiLCBcIueCkuiCieacq+iHs+WPmOiJsu+8jOWKoOWFpeixhueTo+mFseeCkuWHuue6ouayueOAglwiLCBcIuS4i+ixhuiFkOWSjOWwkemHj+awtOeElueFrjPliIbpkp/vvIzli77oloToiqHjgIJcIiwgXCLmkpLkuIroirHmpJLnsonlkozokbHoirHlop7liqDpurvovqPlj6PmhJ/jgIJcIl1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiA2LFxuICAgICAgICAgIHRpdGxlOiBcIueJm+ayueaenOiDvemHj+aymeaLiVwiLFxuICAgICAgICAgIHRpbWU6IFwiMTDliIbpkp9cIixcbiAgICAgICAgICBjb3ZlcjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvUmVjaXBlcy8wMDYucG5nXCIsXG4gICAgICAgICAgaW5ncmVkaWVudHM6IFtcIueJm+ayueaenCDljYrkuKpcIiwgXCLmsLTnha7om4sgMeS4qlwiLCBcIua3t+WQiOe7v+WPtuiPnCAx5Lu9XCIsIFwi5Z2a5p6cIDHmiopcIl0sXG4gICAgICAgICAgc3RlcHM6IFtcIue7v+WPtuiPnOa0l+WHgOaypeW5suawtOWIhuS9nOS4uuW6leaJmOOAglwiLCBcIueJm+ayueaenOWIh+eJh++8jOawtOeFruibi+WIh+WvueWNiuaRhuaUvuOAglwiLCBcIuaSkuS4iuS4gOaKiua3t+WQiOWdmuaenOWinuWKoOWPo+aEn+WxguasoeOAglwiLCBcIua3i+S4iuayuemGi+axgeWdh+WMgOaQheaLjOOAglwiXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6IDcsXG4gICAgICAgICAgdGl0bGU6IFwi57uP5YW45oSP5byP6IKJ6YWx6Z2iXCIsXG4gICAgICAgICAgdGltZTogXCIzMOWIhumSn1wiLFxuICAgICAgICAgIGNvdmVyOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9SZWNpcGVzLzAwNy5wbmdcIixcbiAgICAgICAgICBpbmdyZWRpZW50czogW1wi5oSP6Z2iIDEwMGdcIiwgXCLogonphbEgMTUwZ1wiLCBcIueVquiMhCAx5LiqXCIsIFwi5rSL6JGxIDEvNOS4qlwiXSxcbiAgICAgICAgICBzdGVwczogW1wi5rC05byA5Yqg55uQ5LiL5oSP6Z2i77yM54WuOC0xMOWIhumSn+iHs+aXoOehrOW/g+OAglwiLCBcIuWPpui1t+mUheeCkummmea0i+iRseS4geWSjOeVquiMhOWdl++8jOWKoOWFpeaIkOWTgeiCiemFseOAglwiLCBcIuWwhueFruWlveeahOmdouaUvuWFpemFseaxgemUheS4reWFheWIhuaMgua7oemFsea2suOAglwiLCBcIuWHuumUheWJjeaSkuS4iuiKneWjq+eyie+8iOWPr+mAie+8ieOAglwiXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6IDgsXG4gICAgICAgICAgdGl0bGU6IFwi6JKc6JOJ57KJ5Lid6JK46Jm+XCIsXG4gICAgICAgICAgdGltZTogXCIyMOWIhumSn1wiLFxuICAgICAgICAgIGNvdmVyOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9SZWNpcGVzLzAwOC5wbmdcIixcbiAgICAgICAgICBpbmdyZWRpZW50czogW1wi6bKc6Jm+IDEw5Y+qXCIsIFwi6b6Z5Y+j57KJ5LidIDHmiY5cIiwgXCLlpKfokpwgMeWktFwiLCBcIueUn+aKvSAy5Yu6XCJdLFxuICAgICAgICAgIHN0ZXBzOiBbXCLnsonkuJ3ms6Hova/lnqvlupXvvIzpspzomb7lvIDog4zljrvomb7nur/lubPpk7rlhbbkuIrjgIJcIiwgXCLlpKfokpzliYHmnKvngpLpppnvvIzmt4vlhaXnlJ/mir3osIPmiJDokpzok4nphbHjgIJcIiwgXCLlsIbphbHmsYHlnYfljIDmtoLlnKjomb7og4zkuIrvvIzmsLTlvIDokrg1LTjliIbpkp/jgIJcIiwgXCLlh7rplIXmt4vkuIrkuIDli7rng63msrnmv4Dlj5HpppnlkbPjgIJcIl1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiA5LFxuICAgICAgICAgIHRpdGxlOiBcIuiNieiOk+iIkuiKmeiVvuadvumlvFwiLFxuICAgICAgICAgIHRpbWU6IFwiNDDliIbpkp9cIixcbiAgICAgICAgICBjb3ZlcjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvUmVjaXBlcy8wMDkucG5nXCIsXG4gICAgICAgICAgaW5ncmVkaWVudHM6IFtcIum4oeibiyAy5LiqXCIsIFwi54mb5aW2IDIwZ1wiLCBcIuS9jueti+mdoueyiSAzMGdcIiwgXCLmlrDpspzojYnojpMg6YCC6YePXCJdLFxuICAgICAgICAgIHN0ZXBzOiBbXCLom4vnmb3om4vpu4TliIbnprvvvIzom4vpu4Tmt7flkIjniZvlpbbpnaLnsonmiJDns4rjgIJcIiwgXCLom4vnmb3liqDns5bmiZPlj5Hoh7PnoazmgKflj5Hms6HvvIzkuI7om4vpu4Tns4rliIfmi4zlnYfljIDjgIJcIiwgXCLlubPlupXplIXlsI/ngavvvIzloIblj6DpnaLns4rmhaLnhY7oh7PkuKTpnaLph5Hpu4Tok6zmnb7jgIJcIiwgXCLoo4XppbDlpbbmsrnlkozmlrDpspzojYnojpPjgIJcIl1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAxMCxcbiAgICAgICAgICB0aXRsZTogXCLpn6nlvI/ms6Hoj5zosYbohZDmsaRcIixcbiAgICAgICAgICB0aW1lOiBcIjIw5YiG6ZKfXCIsXG4gICAgICAgICAgY292ZXI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL1JlY2lwZXMvMDEwLnBuZ1wiLFxuICAgICAgICAgIGluZ3JlZGllbnRzOiBbXCLpn6nlvI/ms6Hoj5wgMTAwZ1wiLCBcIuS6lOiKseiCieeJhyA1MGdcIiwgXCLosYbohZAgMeWdl1wiLCBcIumHkemSiOiPhyAx5oqKXCJdLFxuICAgICAgICAgIHN0ZXBzOiBbXCLkupToirHogonniYfnhbjngpLlh7rmsrnvvIzliqDlhaXms6Hoj5zngpLpppnjgIJcIiwgXCLlgJLlhaXmuIXmsLTlpKfngavng6flvIDjgIJcIiwgXCLmlL7lhaXosYbohZDlnZflkozph5Hpkojoj4fvvIzkuK3lsI/ngavnha4xMOWIhumSn+OAglwiLCBcIuagueaNruWPo+WRs+WKoOWwkeiuuOmfqeW8j+i+o+mFseiwg+iJsuiwg+WRs+OAglwiXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcblxuICAgIHNob3dEZXRhaWwoaXRlbSkge1xuICAgICAgdGhpcy5hY3RpdmVSZWNpcGUgPSBpdGVtO1xuICAgICAgdGhpcy5kaXNwbGF5RGV0YWlsID0gdHJ1ZTtcbiAgICB9LFxuXG4gICAgY2xvc2VEZXRhaWwoKSB7XG4gICAgICB0aGlzLmRpc3BsYXlEZXRhaWwgPSBmYWxzZTtcbiAgICB9XG4gIH1cbjwvc2NyaXB0PiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5jb250YWluZXJcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2YyZjJmMlwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIuaGVhZGVyXCI6IHtcbiAgICBcImhlaWdodFwiOiBcIjEyMHB4XCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaGVhZGVyLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiNDBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzFhMWExYVwiXG4gIH0sXG4gIFwiLnJlY2lwZS1saXN0XCI6IHtcbiAgICBcImZsZXhcIjogMVxuICB9LFxuICBcIi5yZWNpcGUtY2FyZFwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJvdmVyZmxvd1wiOiBcImhpZGRlblwiXG4gIH0sXG4gIFwiLnJlY2lwZS1pbWFnZVwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjM1MHB4XCIsXG4gICAgXCJvYmplY3RGaXRcIjogXCJjb3ZlclwiXG4gIH0sXG4gIFwiLnJlY2lwZS1pbmZvXCI6IHtcbiAgICBcInBhZGRpbmdUb3BcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIucmVjaXBlLW5hbWVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzNHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCJcbiAgfSxcbiAgXCIucmVjaXBlLW1ldGFcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM5OTk5OTlcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5tb2RhbFwiOiB7XG4gICAgXCJwb3NpdGlvblwiOiBcImZpeGVkXCIsXG4gICAgXCJ0b3BcIjogXCIwcHhcIixcbiAgICBcImxlZnRcIjogXCIwcHhcIixcbiAgICBcInJpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJib3R0b21cIjogXCIwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMCwwLDAsMC42KVwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJmbGV4LWVuZFwiXG4gIH0sXG4gIFwiLm1vZGFsLWNvbnRlbnRcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCI4MCVcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlclRvcExlZnRSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJib3JkZXJUb3BSaWdodFJhZGl1c1wiOiBcIjQwcHhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCJcbiAgfSxcbiAgXCIubW9kYWwtaGVhZGVyXCI6IHtcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLm1vZGFsLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzZweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIlxuICB9LFxuICBcIi5jbG9zZS1idG5cIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI0MHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIxMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIxMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIuZGV0YWlsLXNjcm9sbFwiOiB7XG4gICAgXCJmbGV4XCI6IDFcbiAgfSxcbiAgXCIuc3ViLWxhYmVsXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpblJpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5MZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZjU3MjJcIlxuICB9LFxuICBcIi5pbmctY29udGFpbmVyXCI6IHtcbiAgICBcImZsZXhXcmFwXCI6IFwid3JhcFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLmluZy10YWdcIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZjNlMFwiLFxuICAgIFwiY29sb3JcIjogXCIjZTY1MTAwXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjEwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMTBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIxNXB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIxNXB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIlxuICB9LFxuICBcIi5zdGVwLWNhcmRcIjoge1xuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMjVweFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImZsZXgtc3RhcnRcIlxuICB9LFxuICBcIi5zdGVwLWlkeFwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmY1NzIyXCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcIndpZHRoXCI6IFwiNDBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjIwcHhcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiXG4gIH0sXG4gIFwiLnN0ZXAtdHh0XCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwibGluZUhlaWdodFwiOiBcIjQwcHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzQ0NDQ0NFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiY29udGFpbmVyXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaGVhZGVyXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuS7iuaXpemjn+iwsVwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImhlYWRlci10aXRsZVwiXG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwicmVjaXBlLWxpc3RcIlxuICAgICAgXSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnJlY2lwZXN9LFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJsaXN0LWl0ZW1cIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJyZWNpcGUtY2FyZFwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInJlY2lwZS1jYXJkXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5zaG93RGV0YWlsKHRoaXMuJGl0ZW0sZXZ0KX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwic3JjXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5jb3Zlcn1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwicmVjaXBlLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInJlY2lwZS1pbmZvXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udGl0bGV9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcInJlY2lwZS1uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICfij7MgJyArICh0aGlzLiRpdGVtLnRpbWUpICsgJyB8ICcgKyAodGhpcy4kaXRlbS5pbmdyZWRpZW50cy5sZW5ndGgpICsgJyDnp43po5/mnZAnfVxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJyZWNpcGUtbWV0YVwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJtb2RhbFwiXG4gICAgICBdLFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGlzcGxheURldGFpbH0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcIm1vZGFsLWNvbnRlbnRcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcIm1vZGFsLWhlYWRlclwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLinJVcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJjbG9zZS1idG5cIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBcImNsb3NlRGV0YWlsXCJcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLmFjdGl2ZVJlY2lwZS50aXRsZSkgKyAnIOaVmeeoiyd9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm1vZGFsLXRpdGxlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImxpc3RcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJkZXRhaWwtc2Nyb2xsXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwibGlzdC1pdGVtXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbmctdGl0bGVcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6aOf5p2Q5YeG5aSHXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwic3ViLWxhYmVsXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImxpc3QtaXRlbVwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW5nLWl0ZW1cIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpbmctY29udGFpbmVyXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5hY3RpdmVSZWNpcGUuaW5ncmVkaWVudHN9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW19XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcImluZy10YWdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJsaXN0LWl0ZW1cIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInN0ZXAtdGl0bGVcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi54O56aWq5q2l6aqkXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwic3ViLWxhYmVsXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcInJlcGVhdFwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwiZXhwXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5hY3RpdmVSZWNpcGUuc3RlcHN9LFxuICAgICAgICAgICAgICAgICAgICBcImtleVwiOiBcImluZGV4XCIsXG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCJpdGVtXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImxpc3QtaXRlbVwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJzdGVwLWl0ZW1cIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzdGVwLWNhcmRcIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5pbmRleCsxfVxuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJzdGVwLWlkeFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5pdGVtfVxuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJzdGVwLXR4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJlIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJfZGVmYXVsdCIsImV4cG9ydHMiLCJwcml2YXRlIiwiZGlzcGxheURldGFpbCIsImFjdGl2ZVJlY2lwZSIsInJlY2lwZXMiLCJpZCIsInRpdGxlIiwidGltZSIsImNvdmVyIiwiaW5ncmVkaWVudHMiLCJzdGVwcyIsInNob3dEZXRhaWwiLCJpdGVtIiwiY2xvc2VEZXRhaWwiXSwic291cmNlUm9vdCI6IiJ9