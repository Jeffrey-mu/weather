(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/AppShell/index.ux?uxType=page":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/AppShell/index.ux?uxType=page ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  private: {
    currentView: 'home',
    currentIndex: 0,
    viewMap: ['home', 'weather', 'quotes', 'me']
  },
  handleNavChange(evt) {
    this.currentView = this.viewMap[evt.detail.index];
    this.currentIndex = evt.detail.index;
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/BottomNav/index.ux?uxType=comp":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/BottomNav/index.ux?uxType=comp ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  props: {
    currentIndex: {
      default: 0
    }
  },
  data() {
    return {
      tabList: [{
        tid: 'home',
        text: '首页',
        icon: '/app/assets/images/home-inactive.png',
        selectedIcon: '/app/assets/images/home-active.png'
      }, {
        tid: 'weather',
        text: '天气',
        icon: '/app/assets/images/weather-inactive.png',
        selectedIcon: '/app/assets/images/weather-active.png'
      }, {
        tid: 'quotes',
        text: '语录',
        icon: '/app/assets/images/quotes-inactive.png',
        selectedIcon: '/app/assets/images/quotes-active.png'
      }, {
        tid: 'me',
        text: '我的',
        icon: '/app/assets/images/user-inactive.png',
        selectedIcon: '/app/assets/images/user-active.png'
      }]
    };
  },
  onTabClick(index) {
    this.$emit('change', {
      index
    });
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Home/index.ux?uxType=comp":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Home/index.ux?uxType=comp ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.router"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      toolList: [{
        id: 'PowerSaveHelper',
        name: '省电助手',
        icon: '/app/assets/images/icon/tool-powersave-helper.png'
      }, {
        id: 'Barrage',
        name: '轻便弹幕',
        icon: '/app/assets/images/icon/tool-barrage.png'
      }, {
        id: 'SonicDust',
        name: '声波除尘',
        icon: '/app/assets/images/icon/tool-sonic-dust.png'
      }, {
        id: 'Weather',
        name: '天气',
        icon: '/app/assets/images/icon/tool-weather.png'
      }, {
        id: 'Pedometer',
        name: '计步',
        icon: '/app/assets/images/icon/tool-pedometer.png'
      }, {
        id: 'Benchmark',
        name: '测评',
        icon: '/app/assets/images/icon/tool-benchmark.png'
      }, {
        id: 'PowerSave',
        name: '省电',
        icon: '/app/assets/images/icon/tool-powersave.png'
      }, {
        id: 'Bookkeeping',
        name: '记账',
        icon: '/app/assets/images/icon/tool-bookkeeping.png'
      }, {
        id: 'Recipes',
        name: '菜谱',
        icon: '/app/assets/images/icon/tool-recipes.png'
      }],
      deviceInfo: {
        model: 'V1824A'
      }
    };
  },
  onToolClick(tool) {
    _system.default.push({
      uri: `/app/pages/Tools/${tool.id}`
    });
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Me/index.ux?uxType=comp":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Me/index.ux?uxType=comp ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.router"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      userInfo: {
        name: '游客',
        id: '000000001',
        avatar: '/app/assets/images/icon/me-avatar.png'
      },
      icp: '津ICP备2025030272号-1K',
      menuItems: [{
        id: 'feedback',
        text: '投诉反馈',
        icon: '/app/assets/svg/hugeicons--complaint.svg'
      }, {
        id: 'desktop',
        text: '添加桌面',
        icon: '/app/assets/svg/lineicons--phone.svg'
      }, {
        id: 'help',
        text: '帮助中心',
        icon: '/app/assets/svg/material-symbols--help-outline.svg'
      }, {
        id: 'privacy',
        text: '隐私政策',
        icon: '/app/assets/svg/simple-line-icons--doc.svg'
      }, {
        id: 'agreement',
        text: '用户协议',
        icon: '/app/assets/svg/material-symbols-light--docs-outline.svg'
      }, {
        id: 'version',
        text: '版本信息',
        icon: '/app/assets/svg/stash--version.svg',
        subtext: 'v2.0.60-v'
      }]
    };
  },
  onItemClick(id) {
    switch (id) {
      case 'privacy':
        _system.default.push({
          uri: '/app/pages/Privacy'
        });
        break;
      case 'agreement':
        _system.default.push({
          uri: '/app/pages/Agreement'
        });
        break;
      case 'feedback':
      case 'desktop':
      case 'help':
        _system2.default.showToast({
          message: '功能待开发'
        });
        break;
      default:
        break;
    }
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Quotes/index.ux?uxType=comp":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Quotes/index.ux?uxType=comp ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.prompt"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      imageList: [{
        src: '/app/assets/images/Quotes/q1.jpg'
      }, {
        src: '/app/assets/images/Quotes/q2.jpg'
      }, {
        src: '/app/assets/images/Quotes/q3.jpg'
      }, {
        src: '/app/assets/images/Quotes/q4.jpg'
      }, {
        src: '/app/assets/images/Quotes/q5.jpg'
      }],
      classicQuotes: ["人生没有彩排，每一天都是现场直播。", "路漫漫其修远兮，吾将上下而求索。", "不积跬步，无以至千里；不积小流，无以成江海。", "世界上最快乐的事，莫过于为理想而奋斗。", "生活就像一盒巧克力，你永远不知道下一颗是什么味道。", "天行健，君子以自强不息；地势坤，君子以厚德载物。", "己所不欲，勿施于人。", "黑夜无论怎样悠长，白昼总会到来。", "宠辱不惊，看庭前花开花落；去留无意，望天上云卷云舒。", "人生如逆旅，我亦是行人。", "星星之火，可以燎原。", "沉舟侧畔千帆过，病树前头万木春。", "海纳百川，有容乃大；壁立千仞，无欲则刚。", "长风破浪会有时，直挂云帆济沧海。", "勿以恶小而为之，勿以善小而不为。", "三人行，必有我师焉。择其善者而从之，其不善者而改之。", "非淡泊无以明志，非宁静无以致远。", "为中华之崛起而读书。", "真正的勇士，敢于直面惨淡的人生，敢于正视淋漓的鲜血。", "不在沉默中爆发，就在沉默中灭亡。"]
    };
  },
  showRandomQuote() {
    const randomIndex = Math.floor(Math.random() * this.classicQuotes.length);
    const randomQuote = this.classicQuotes[randomIndex];
    _system.default.showDialog({
      title: '每日一句',
      message: randomQuote,
      buttons: [{
        text: '收藏',
        color: '#007bff'
      }, {
        text: '关闭',
        color: '#666666'
      }],
      success: function (data) {
        console.log('handling callback', data);
      },
      cancel: function () {
        console.log('handling cancel');
      }
    });
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Weather/index.ux?uxType=comp":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Weather/index.ux?uxType=comp ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.geolocation"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.fetch"));
var _city_cn = _interopRequireDefault(__webpack_require__(/*! ../../../helper/city_cn.json */ "./src/app/helper/city_cn.json"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      weatherData: {
        location: '北京',
        temperature: 5,
        date: '',
        details: [{
          label: '相对湿度',
          value: '46',
          icon: '/app/assets/images/icon/weather-humidity.png'
        }, {
          label: '​风向/风力',
          value: '0/0',
          icon: '/app/assets/images/icon/weather-wind.png'
        }, {
          label: '天气状况',
          value: '晴',
          icon: '/app/assets/images/icon/weather-condition.png'
        }, {
          label: '空气质量',
          value: '优',
          icon: '/app/assets/images/icon/weather-pressure.png'
        }]
      }
    };
  },
  onInit() {
    this.getFormattedDate();
    this.getGeo();
  },
  getFormattedDate() {
    const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const today = new Date();
    const dayOfWeek = days[today.getDay()];
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    this.weatherData.date = `${dayOfWeek}, ${year}-${month}-${day}`;
  },
  getGeo() {
    _system.default.getLocation({
      success: data => {
        this.reverseGeocodeQuery(data.latitude, data.longitude);
      },
      fail: (data, code) => {
        this.weatherData.location = '获取失败';
      }
    });
  },
  reverseGeocodeQuery(latitude, longitude) {
    if (typeof _system.default.reverseGeocodeQuery !== 'function') {
      this.weatherData.location = '无法获取位置';
      return;
    }
    _system.default.reverseGeocodeQuery({
      latitude: latitude,
      longitude: longitude,
      coordType: "gcj02",
      includePoiInfo: true,
      success: ret => {
        if (ret.city) {
          this.weatherData.location = ret.city;
          this.getWeather(ret.city);
        } else {
          this.weatherData.location = '未知城市';
        }
      },
      fail: (erromsg, errocode) => {
        this.weatherData.location = '查询城市失败';
      }
    });
  },
  getWeather(city) {
    const cityData = _city_cn.default.find(item => item.cityZh === city.slice(0, -1));
    if (cityData) {
      const cityCode = cityData.id.slice(2);
      _system2.default.fetch({
        url: 'http://t.weather.sojson.com/api/weather/city/' + cityCode,
        responseType: 'text',
        success: res => {
          const data = JSON.parse(res.data);
          if (data.status === 200) {
            this.weatherData.temperature = data.data.wendu;
            this.weatherData.details[0].value = data.data.shidu;
            this.weatherData.details[1].value = data.data.forecast[0].fx + '/' + data.data.forecast[0].fl;
            this.weatherData.details[2].value = data.data.forecast[0].type;
            this.weatherData.details[3].value = data.data.quality;
          }
        },
        fail: function (data, code) {}
      });
    }
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/BottomNav/index.ux?uxType=comp":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/BottomNav/index.ux?uxType=comp ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".wallpaper-image": {
    "width": "100%",
    "height": "100%",
    "objectFit": "cover"
  },
  ".bottom-nav": {
    "position": "fixed",
    "bottom": "0px",
    "left": "0px",
    "width": "100%",
    "height": "100px",
    "backgroundColor": "#ffffff",
    "borderTopWidth": "1px",
    "borderTopStyle": "solid",
    "borderTopColor": "#eeeeee",
    "flexDirection": "row",
    "justifyContent": "space-around",
    "alignItems": "center"
  },
  ".nav-item": {
    "flexDirection": "column",
    "justifyContent": "center",
    "alignItems": "center",
    "flexGrow": 1,
    "textAlign": "center"
  },
  ".icon": {
    "width": "48px",
    "height": "48px"
  },
  ".label": {
    "marginTop": "4px",
    "fontSize": "24px",
    "color": "#888888"
  },
  ".active": {
    "color": "#007bff"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Home/index.ux?uxType=comp":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Home/index.ux?uxType=comp ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".home-container": {
    "flexDirection": "column",
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px",
    "backgroundColor": "#f7f8fa"
  },
  ".header-title": {
    "fontSize": "48px",
    "fontWeight": "bold",
    "marginLeft": "20px",
    "marginTop": "40px",
    "marginBottom": "20px"
  },
  ".section": {
    "flexDirection": "column",
    "marginTop": "30px"
  },
  ".section-title": {
    "fontSize": "32px",
    "fontWeight": "bold",
    "color": "#333333",
    "marginLeft": "20px",
    "marginBottom": "20px"
  },
  ".tool-grid": {
    "flexWrap": "wrap",
    "justifyContent": "space-between"
  },
  ".tool-item": {
    "width": "48%",
    "height": "120px",
    "backgroundColor": "#ffffff",
    "borderRadius": "20px",
    "marginBottom": "20px",
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px",
    "alignItems": "center",
    "justifyContent": "space-between"
  },
  ".tool-icon": {
    "width": "64px",
    "height": "64px",
    "marginRight": "20px"
  },
  ".tool-name": {
    "fontSize": "28px",
    "color": "#333333"
  },
  ".device-info-card": {
    "backgroundColor": "#ffffff",
    "borderRadius": "20px",
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "alignItems": "center"
  },
  ".device-icon": {
    "width": "80px",
    "height": "80px",
    "marginRight": "30px"
  },
  ".device-details": {
    "flexDirection": "column"
  },
  ".device-model": {
    "fontSize": "32px",
    "color": "#007bff"
  },
  ".device-label": {
    "fontSize": "24px",
    "color": "#888888"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Me/index.ux?uxType=comp":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Me/index.ux?uxType=comp ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".me-page": {
    "flex": 1,
    "flexDirection": "column",
    "backgroundColor": "#f7f8fa"
  },
  ".user-info-card": {
    "paddingTop": "40px",
    "paddingRight": "40px",
    "paddingBottom": "40px",
    "paddingLeft": "40px",
    "backgroundColor": "#ffffff",
    "alignItems": "center"
  },
  ".avatar": {
    "width": "120px",
    "height": "120px",
    "borderRadius": "60px",
    "marginRight": "30px"
  },
  ".user-details": {
    "flexDirection": "column"
  },
  ".user-name": {
    "fontSize": "36px",
    "fontWeight": "bold",
    "color": "#333333"
  },
  ".user-id": {
    "fontSize": "28px",
    "color": "#888888",
    "marginTop": "10px"
  },
  ".icp-info": {
    "paddingTop": "30px",
    "paddingRight": "40px",
    "paddingBottom": "30px",
    "paddingLeft": "40px",
    "backgroundColor": "#ffffff",
    "justifyContent": "space-between",
    "alignItems": "center",
    "borderTopWidth": "1px",
    "borderTopStyle": "solid",
    "borderTopColor": "#f2f2f2",
    "borderBottomWidth": "20px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f7f8fa"
  },
  ".icp-label": {
    "fontSize": "28px",
    "color": "#666666"
  },
  ".icp-value": {
    "fontSize": "28px",
    "color": "#666666"
  },
  ".menu-list": {
    "flexDirection": "column",
    "backgroundColor": "#ffffff"
  },
  ".menu-item": {
    "height": "110px",
    "paddingTop": "0px",
    "paddingRight": "40px",
    "paddingBottom": "0px",
    "paddingLeft": "40px",
    "alignItems": "center",
    "justifyContent": "space-between",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f2f2f2"
  },
  ".item-left": {
    "alignItems": "center"
  },
  ".item-right": {
    "alignItems": "center"
  },
  ".item-icon": {
    "objectFit": "contain",
    "width": "40px",
    "height": "40px",
    "marginRight": "20px"
  },
  ".item-text": {
    "fontSize": "30px",
    "color": "#333333"
  },
  ".item-subtext": {
    "fontSize": "28px",
    "color": "#888888"
  },
  ".arrow-icon": {
    "width": "32px",
    "height": "32px",
    "opacity": 0.3
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Quotes/index.ux?uxType=comp":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Quotes/index.ux?uxType=comp ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".quotes-page": {
    "flex": 1,
    "flexDirection": "column",
    "backgroundColor": "#ffffff"
  },
  ".page-title": {
    "fontSize": "48px",
    "fontWeight": "bold",
    "color": "#333333",
    "marginTop": "30px",
    "marginRight": "20px",
    "marginBottom": "20px",
    "marginLeft": "20px"
  },
  ".image-grid": {
    "flex": 1,
    "columns": 1,
    "columnGap": "20px",
    "paddingTop": "0px",
    "paddingRight": "20px",
    "paddingBottom": "0px",
    "paddingLeft": "20px"
  },
  ".image-card": {
    "breakInside": "avoid",
    "marginBottom": "20px"
  },
  ".quote-image": {
    "width": "100%",
    "borderRadius": "20px",
    "overflow": "hidden"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Weather/index.ux?uxType=comp":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Weather/index.ux?uxType=comp ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".weather-page": {
    "flex": 1,
    "flexDirection": "column",
    "alignItems": "center",
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"to\",\"bottom\"],\"values\":[\"#007bff\",\"#66b2ff\"]}]}",
    "paddingTop": "40px",
    "paddingRight": "20px",
    "paddingBottom": "40px",
    "paddingLeft": "20px"
  },
  ".header": {
    "width": "100%",
    "flexDirection": "column",
    "alignItems": "center",
    "color": "#ffffff"
  },
  ".location": {
    "alignItems": "center",
    "marginBottom": "80px"
  },
  ".location-icon": {
    "width": "32px",
    "height": "32px",
    "marginRight": "10px"
  },
  ".location-text": {
    "fontSize": "36px",
    "color": "#ffffff"
  },
  ".temperature": {
    "fontSize": "180px",
    "fontWeight": "200",
    "color": "#ffffff"
  },
  ".date": {
    "fontSize": "32px",
    "color": "#ffffff",
    "marginTop": "10px",
    "marginBottom": "80px"
  },
  ".details-card": {
    "width": "100%",
    "backgroundColor": "rgba(255,255,255,0.9)",
    "borderRadius": "30px",
    "paddingTop": "40px",
    "paddingRight": "20px",
    "paddingBottom": "40px",
    "paddingLeft": "20px",
    "flexWrap": "wrap",
    "justifyContent": "space-around"
  },
  ".detail-item": {
    "width": "50%",
    "flexDirection": "column",
    "alignItems": "center",
    "marginBottom": "40px"
  },
  ".detail-icon": {
    "width": "64px",
    "height": "64px",
    "marginBottom": "10px"
  },
  ".detail-label": {
    "fontSize": "24px",
    "color": "#666666"
  },
  ".detail-value": {
    "fontSize": "28px",
    "color": "#333333",
    "fontWeight": "bold",
    "marginTop": "5px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/AppShell/index.ux?uxType=page":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/AppShell/index.ux?uxType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".app-shell": {
    "flex": 1,
    "flexDirection": "column",
    "paddingBottom": "120px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/BottomNav/index.ux?uxType=comp&":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/BottomNav/index.ux?uxType=comp& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "bottom-nav"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "nav-item"
      ],
      "repeat": function () {return this.tabList},
      "events": {
        "click": function (evt) { return this.onTabClick(this.$idx,evt)}
      },
      "children": [
        {
          "type": "image",
          "attr": {
            "src": function () {return this.currentIndex==this.$idx?this.$item.selectedIcon:this.$item.icon}
          },
          "classList": [
            "icon"
          ]
        },
        {
          "type": "text",
          "attr": {
            "value": function () {return this.$item.text}
          },
          "classList": function () {return ['label', this.currentIndex==this.$idx?'active':'']}
        }
      ]
    }
  ]
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Home/index.ux?uxType=comp&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Home/index.ux?uxType=comp& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "home-container"
  ],
  "children": [
    {
      "type": "text",
      "attr": {
        "value": "百宝箱"
      },
      "classList": [
        "header-title"
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "section"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "工具包"
          },
          "classList": [
            "section-title"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "tool-grid"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "tool-item"
              ],
              "repeat": function () {return this.toolList},
              "events": {
                "click": function (evt) { return this.onToolClick(this.$item,evt)}
              },
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.icon}
                  },
                  "classList": [
                    "tool-icon"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.$item.name}
                  },
                  "classList": [
                    "tool-name"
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
        "section"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "我的手机信息"
          },
          "classList": [
            "section-title"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "device-info-card"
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
                "device-details"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.deviceInfo.model}
                  },
                  "classList": [
                    "device-model"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "设备型号"
                  },
                  "classList": [
                    "device-label"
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

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Me/index.ux?uxType=comp&":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Me/index.ux?uxType=comp& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "me-page"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "user-info-card"
      ],
      "children": [
        {
          "type": "image",
          "attr": {
            "src": "/app/assets/images/icon/user-nm.png"
          },
          "classList": [
            "avatar"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "user-details"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": function () {return this.userInfo.name}
              },
              "classList": [
                "user-name"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return '' + 'ID: ' + (this.userInfo.id)}
              },
              "classList": [
                "user-id"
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
        "icp-info"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "备案号"
          },
          "classList": [
            "icp-label"
          ]
        },
        {
          "type": "text",
          "attr": {
            "value": function () {return this.icp}
          },
          "classList": [
            "icp-value"
          ]
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "menu-list"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "menu-item"
          ],
          "repeat": function () {return this.menuItems},
          "events": {
            "click": function (evt) { return this.onItemClick(this.$item.id,evt)}
          },
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "item-left"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.icon}
                  },
                  "classList": [
                    "item-icon"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.$item.text}
                  },
                  "classList": [
                    "item-text"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "item-right"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.$item.subtext}
                  },
                  "classList": [
                    "item-subtext"
                  ],
                  "shown": function () {return this.$item.subtext}
                },
                {
                  "type": "image",
                  "attr": {
                    "src": "/app/assets/images/lsicon--right-outline.png"
                  },
                  "classList": [
                    "arrow-icon"
                  ],
                  "shown": function () {return !(this.$item.subtext)}
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Quotes/index.ux?uxType=comp&":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Quotes/index.ux?uxType=comp& ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "quotes-page"
  ],
  "children": [
    {
      "type": "text",
      "attr": {
        "value": "正能量语录"
      },
      "classList": [
        "page-title"
      ]
    },
    {
      "type": "list",
      "attr": {},
      "classList": [
        "image-grid"
      ],
      "events": {
        "scrollbottom": "loadMoreData"
      },
      "children": [
        {
          "type": "list-item",
          "attr": {
            "type": "image-card"
          },
          "repeat": function () {return this.imageList},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "image-card"
              ],
              "events": {
                "click": "showRandomQuote"
              },
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.src},
                    "resizeMode": "cover"
                  },
                  "classList": [
                    "quote-image"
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

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Weather/index.ux?uxType=comp&":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Weather/index.ux?uxType=comp& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "weather-page"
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
          "type": "div",
          "attr": {},
          "classList": [
            "location"
          ],
          "children": [
            {
              "type": "image",
              "attr": {
                "src": "/app/assets/images/icon/weather-location.png"
              },
              "classList": [
                "location-icon"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.weatherData.location}
              },
              "classList": [
                "location-text"
              ]
            }
          ]
        },
        {
          "type": "text",
          "attr": {
            "value": function () {return '' + (this.weatherData.temperature) + '°C'}
          },
          "classList": [
            "temperature"
          ]
        },
        {
          "type": "text",
          "attr": {
            "value": function () {return this.weatherData.date}
          },
          "classList": [
            "date"
          ]
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "details-card"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "detail-item"
          ],
          "repeat": function () {return this.weatherData.details},
          "children": [
            {
              "type": "image",
              "attr": {
                "src": function () {return this.$item.icon}
              },
              "classList": [
                "detail-icon"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.$item.label}
              },
              "classList": [
                "detail-label"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.$item.value}
              },
              "classList": [
                "detail-value"
              ]
            }
          ]
        }
      ]
    }
  ]
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=weather-view,importNames[]=quotes-view,importNames[]=me-view":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=weather-view,importNames[]=quotes-view,importNames[]=me-view ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "app-shell"
  ],
  "children": [
    {
      "type": "block",
      "attr": {},
      "shown": function () {return this.currentView==='home'},
      "children": [
        {
          "type": "home-view",
          "attr": {}
        }
      ]
    },
    {
      "type": "block",
      "attr": {},
      "shown": function () {return (this.currentView==='weather')&&!(this.currentView==='home')},
      "children": [
        {
          "type": "weather-view",
          "attr": {}
        }
      ]
    },
    {
      "type": "block",
      "attr": {},
      "shown": function () {return (this.currentView==='quotes')&&!(this.currentView==='home')&&!(this.currentView==='weather')},
      "children": [
        {
          "type": "quotes-view",
          "attr": {}
        }
      ]
    },
    {
      "type": "block",
      "attr": {},
      "shown": function () {return (this.currentView==='me')&&!(this.currentView==='home')&&!(this.currentView==='weather')&&!(this.currentView==='quotes')},
      "children": [
        {
          "type": "me-view",
          "attr": {}
        }
      ]
    },
    {
      "type": "bottom-nav",
      "attr": {
        "currentIndex": function () {return this.currentIndex}
      },
      "events": {
        "change": "handleNavChange"
      }
    }
  ]
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/BottomNav/index.ux?uxType=comp&name=bottom-nav":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/BottomNav/index.ux?uxType=comp&name=bottom-nav ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/BottomNav/index.ux?uxType=comp")
$app_define$('@app-component/bottom-nav', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/BottomNav/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/BottomNav/index.ux?uxType=comp")
});
;

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Home/index.ux?uxType=comp&name=home-view":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Home/index.ux?uxType=comp&name=home-view ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Home/index.ux?uxType=comp")
$app_define$('@app-component/home-view', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Home/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Home/index.ux?uxType=comp")
});
;

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Me/index.ux?uxType=comp&name=me-view":
/*!************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Me/index.ux?uxType=comp&name=me-view ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Me/index.ux?uxType=comp")
$app_define$('@app-component/me-view', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Me/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Me/index.ux?uxType=comp")
});
;

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Quotes/index.ux?uxType=comp&name=quotes-view":
/*!********************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Quotes/index.ux?uxType=comp&name=quotes-view ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Quotes/index.ux?uxType=comp")
$app_define$('@app-component/quotes-view', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Quotes/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Quotes/index.ux?uxType=comp")
});
;

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Weather/index.ux?uxType=comp&name=weather-view":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Weather/index.ux?uxType=comp&name=weather-view ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Weather/index.ux?uxType=comp")
$app_define$('@app-component/weather-view', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Weather/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Weather/index.ux?uxType=comp")
});
;

/***/ }),

/***/ "./src/app/helper/city_cn.json":
/*!*************************************!*\
  !*** ./src/app/helper/city_cn.json ***!
  \*************************************/
/***/ ((module) => {

"use strict";
module.exports = JSON.parse('[{"id":"CN101010100","cityZh":"北京"},{"id":"CN101011600","cityZh":"东城"},{"id":"CN101011700","cityZh":"西城"},{"id":"CN101020100","cityZh":"上海"},{"id":"CN101020400","cityZh":"黄浦"},{"id":"CN101021300","cityZh":"长宁"},{"id":"CN101021400","cityZh":"静安"},{"id":"CN101021500","cityZh":"普陀"},{"id":"CN101021600","cityZh":"虹口"},{"id":"CN101021700","cityZh":"杨浦"},{"id":"CN101030100","cityZh":"天津"},{"id":"CN101040100","cityZh":"重庆"},{"id":"CN101041200","cityZh":"渝中"},{"id":"CN101043500","cityZh":"大渡口"},{"id":"CN101043700","cityZh":"江北"},{"id":"CN101043800","cityZh":"沙坪坝"},{"id":"CN101043900","cityZh":"九龙坡"},{"id":"CN101044000","cityZh":"南岸"},{"id":"CN101044100","cityZh":"开州"},{"id":"CN101050101","cityZh":"哈尔滨"},{"id":"CN101050201","cityZh":"齐齐哈尔"},{"id":"CN101050301","cityZh":"牡丹江"},{"id":"CN101050401","cityZh":"佳木斯"},{"id":"CN101050501","cityZh":"绥化"},{"id":"CN101050601","cityZh":"黑河"},{"id":"CN101050701","cityZh":"大兴安岭"},{"id":"CN101050801","cityZh":"伊春"},{"id":"CN101050901","cityZh":"大庆"},{"id":"CN101051002","cityZh":"七台河"},{"id":"CN101051101","cityZh":"鸡西"},{"id":"CN101051201","cityZh":"鹤岗"},{"id":"CN101051301","cityZh":"双鸭山"},{"id":"CN101060101","cityZh":"长春"},{"id":"CN101060201","cityZh":"吉林"},{"id":"CN101060306","cityZh":"延边"},{"id":"CN101060401","cityZh":"四平"},{"id":"CN101060501","cityZh":"通化"},{"id":"CN101060601","cityZh":"白城"},{"id":"CN101060701","cityZh":"辽源"},{"id":"CN101060801","cityZh":"松原"},{"id":"CN101060901","cityZh":"白山"},{"id":"CN101070101","cityZh":"沈阳"},{"id":"CN101070201","cityZh":"大连"},{"id":"CN101070301","cityZh":"鞍山"},{"id":"CN101070401","cityZh":"抚顺"},{"id":"CN101070501","cityZh":"本溪"},{"id":"CN101070601","cityZh":"丹东"},{"id":"CN101070701","cityZh":"锦州"},{"id":"CN101070801","cityZh":"营口"},{"id":"CN101070901","cityZh":"阜新"},{"id":"CN101071001","cityZh":"辽阳"},{"id":"CN101071101","cityZh":"铁岭"},{"id":"CN101071201","cityZh":"朝阳"},{"id":"CN101071301","cityZh":"盘锦"},{"id":"CN101071401","cityZh":"葫芦岛"},{"id":"CN101080101","cityZh":"呼和浩特"},{"id":"CN101080201","cityZh":"包头"},{"id":"CN101080301","cityZh":"乌海"},{"id":"CN101080405","cityZh":"乌兰察布"},{"id":"CN101080501","cityZh":"通辽"},{"id":"CN101080601","cityZh":"赤峰"},{"id":"CN101080701","cityZh":"鄂尔多斯"},{"id":"CN101080811","cityZh":"巴彦淖尔"},{"id":"CN101080902","cityZh":"锡林郭勒"},{"id":"CN101081013","cityZh":"呼伦贝尔"},{"id":"CN101081108","cityZh":"兴安盟"},{"id":"CN101081213","cityZh":"阿拉善盟"},{"id":"CN101090101","cityZh":"石家庄"},{"id":"CN101090201","cityZh":"保定"},{"id":"CN101090301","cityZh":"张家口"},{"id":"CN101090402","cityZh":"承德"},{"id":"CN101090501","cityZh":"唐山"},{"id":"CN101090601","cityZh":"廊坊"},{"id":"CN101090701","cityZh":"沧州"},{"id":"CN101090801","cityZh":"衡水"},{"id":"CN101090901","cityZh":"邢台"},{"id":"CN101091001","cityZh":"邯郸"},{"id":"CN101091101","cityZh":"秦皇岛"},{"id":"CN101091201","cityZh":"雄安新区"},{"id":"CN101100101","cityZh":"太原"},{"id":"CN101100201","cityZh":"大同"},{"id":"CN101100203","cityZh":"大同"},{"id":"CN101100301","cityZh":"阳泉"},{"id":"CN101100401","cityZh":"晋中"},{"id":"CN101100501","cityZh":"长治"},{"id":"CN101100601","cityZh":"晋城"},{"id":"CN101100701","cityZh":"临汾"},{"id":"CN101100801","cityZh":"运城"},{"id":"CN101100901","cityZh":"朔州"},{"id":"CN101101001","cityZh":"忻州"},{"id":"CN101101100","cityZh":"吕梁"},{"id":"CN101110101","cityZh":"西安"},{"id":"CN101110200","cityZh":"咸阳"},{"id":"CN101110300","cityZh":"延安"},{"id":"CN101110401","cityZh":"榆林"},{"id":"CN101110501","cityZh":"渭南"},{"id":"CN101110601","cityZh":"商洛"},{"id":"CN101110701","cityZh":"安康"},{"id":"CN101110801","cityZh":"汉中"},{"id":"CN101110901","cityZh":"宝鸡"},{"id":"CN101111001","cityZh":"铜川"},{"id":"CN101111101","cityZh":"杨凌"},{"id":"CN101120101","cityZh":"济南"},{"id":"CN101120201","cityZh":"青岛"},{"id":"CN101120301","cityZh":"淄博"},{"id":"CN101120401","cityZh":"德州"},{"id":"CN101120501","cityZh":"烟台"},{"id":"CN101120601","cityZh":"潍坊"},{"id":"CN101120701","cityZh":"济宁"},{"id":"CN101120801","cityZh":"泰安"},{"id":"CN101120901","cityZh":"临沂"},{"id":"CN101121001","cityZh":"菏泽"},{"id":"CN101121101","cityZh":"滨州"},{"id":"CN101121201","cityZh":"东营"},{"id":"CN101121301","cityZh":"威海"},{"id":"CN101121401","cityZh":"枣庄"},{"id":"CN101121501","cityZh":"日照"},{"id":"CN101121601","cityZh":"莱芜"},{"id":"CN101121701","cityZh":"聊城"},{"id":"CN101130101","cityZh":"乌鲁木齐"},{"id":"CN101130201","cityZh":"克拉玛依"},{"id":"CN101130301","cityZh":"石河子"},{"id":"CN101130401","cityZh":"昌吉"},{"id":"CN101130501","cityZh":"吐鲁番"},{"id":"CN101130609","cityZh":"巴音郭楞"},{"id":"CN101130701","cityZh":"阿拉尔"},{"id":"CN101130801","cityZh":"阿克苏"},{"id":"CN101130901","cityZh":"喀什"},{"id":"CN101131012","cityZh":"伊犁"},{"id":"CN101131101","cityZh":"塔城"},{"id":"CN101131201","cityZh":"哈密"},{"id":"CN101131301","cityZh":"和田"},{"id":"CN101131401","cityZh":"阿勒泰"},{"id":"CN101131505","cityZh":"克州"},{"id":"CN101131604","cityZh":"博尔塔拉"},{"id":"CN101131701","cityZh":"图木舒克"},{"id":"CN101131801","cityZh":"五家渠"},{"id":"CN101131901","cityZh":"铁门关"},{"id":"CN101140101","cityZh":"拉萨"},{"id":"CN101140201","cityZh":"日喀则"},{"id":"CN101140301","cityZh":"山南"},{"id":"CN101140401","cityZh":"林芝"},{"id":"CN101140501","cityZh":"昌都"},{"id":"CN101140601","cityZh":"那曲"},{"id":"CN101140701","cityZh":"阿里"},{"id":"CN101150101","cityZh":"西宁"},{"id":"CN101150207","cityZh":"海东"},{"id":"CN101150305","cityZh":"黄南"},{"id":"CN101150402","cityZh":"海南"},{"id":"CN101150507","cityZh":"果洛"},{"id":"CN101150601","cityZh":"玉树"},{"id":"CN101150702","cityZh":"海西"},{"id":"CN101150804","cityZh":"海北"},{"id":"CN101160101","cityZh":"兰州"},{"id":"CN101160201","cityZh":"定西"},{"id":"CN101160301","cityZh":"平凉"},{"id":"CN101160401","cityZh":"庆阳"},{"id":"CN101160501","cityZh":"武威"},{"id":"CN101160601","cityZh":"金昌"},{"id":"CN101160701","cityZh":"张掖"},{"id":"CN101160801","cityZh":"酒泉"},{"id":"CN101160901","cityZh":"天水"},{"id":"CN101161010","cityZh":"陇南"},{"id":"CN101161101","cityZh":"临夏"},{"id":"CN101161209","cityZh":"甘南"},{"id":"CN101161301","cityZh":"白银"},{"id":"CN101161401","cityZh":"嘉峪关"},{"id":"CN101170101","cityZh":"银川"},{"id":"CN101170201","cityZh":"石嘴山"},{"id":"CN101170301","cityZh":"吴忠"},{"id":"CN101170401","cityZh":"固原"},{"id":"CN101170501","cityZh":"中卫"},{"id":"CN101180101","cityZh":"郑州"},{"id":"CN101180201","cityZh":"安阳"},{"id":"CN101180301","cityZh":"新乡"},{"id":"CN101180401","cityZh":"许昌"},{"id":"CN101180501","cityZh":"平顶山"},{"id":"CN101180601","cityZh":"信阳"},{"id":"CN101180701","cityZh":"南阳"},{"id":"CN101180801","cityZh":"开封"},{"id":"CN101180901","cityZh":"洛阳"},{"id":"CN101181001","cityZh":"商丘"},{"id":"CN101181101","cityZh":"焦作"},{"id":"CN101181201","cityZh":"鹤壁"},{"id":"CN101181301","cityZh":"濮阳"},{"id":"CN101181401","cityZh":"周口"},{"id":"CN101181501","cityZh":"漯河"},{"id":"CN101181601","cityZh":"驻马店"},{"id":"CN101181701","cityZh":"三门峡"},{"id":"CN101181801","cityZh":"济源"},{"id":"CN101190101","cityZh":"南京"},{"id":"CN101190201","cityZh":"无锡"},{"id":"CN101190301","cityZh":"镇江"},{"id":"CN101190401","cityZh":"苏州"},{"id":"CN101190501","cityZh":"南通"},{"id":"CN101190601","cityZh":"扬州"},{"id":"CN101190701","cityZh":"盐城"},{"id":"CN101190801","cityZh":"徐州"},{"id":"CN101190901","cityZh":"淮安"},{"id":"CN101191001","cityZh":"连云港"},{"id":"CN101191101","cityZh":"常州"},{"id":"CN101191201","cityZh":"泰州"},{"id":"CN101191301","cityZh":"宿迁"},{"id":"CN101200101","cityZh":"武汉"},{"id":"CN101200201","cityZh":"襄阳"},{"id":"CN101200301","cityZh":"鄂州"},{"id":"CN101200401","cityZh":"孝感"},{"id":"CN101200501","cityZh":"黄冈"},{"id":"CN101200601","cityZh":"黄石"},{"id":"CN101200701","cityZh":"咸宁"},{"id":"CN101200801","cityZh":"荆州"},{"id":"CN101200901","cityZh":"宜昌"},{"id":"CN101201001","cityZh":"恩施"},{"id":"CN101201101","cityZh":"十堰"},{"id":"CN101201201","cityZh":"神农架"},{"id":"CN101201301","cityZh":"随州"},{"id":"CN101201401","cityZh":"荆门"},{"id":"CN101201501","cityZh":"天门"},{"id":"CN101201601","cityZh":"仙桃"},{"id":"CN101201701","cityZh":"潜江"},{"id":"CN101210101","cityZh":"杭州"},{"id":"CN101210201","cityZh":"湖州"},{"id":"CN101210301","cityZh":"嘉兴"},{"id":"CN101210401","cityZh":"宁波"},{"id":"CN101210507","cityZh":"绍兴"},{"id":"CN101210601","cityZh":"台州"},{"id":"CN101210701","cityZh":"温州"},{"id":"CN101210801","cityZh":"丽水"},{"id":"CN101210901","cityZh":"金华"},{"id":"CN101211001","cityZh":"衢州"},{"id":"CN101211101","cityZh":"舟山"},{"id":"CN101220101","cityZh":"合肥"},{"id":"CN101220201","cityZh":"蚌埠"},{"id":"CN101220301","cityZh":"芜湖"},{"id":"CN101220401","cityZh":"淮南"},{"id":"CN101220501","cityZh":"马鞍山"},{"id":"CN101220601","cityZh":"安庆"},{"id":"CN101220701","cityZh":"宿州"},{"id":"CN101220801","cityZh":"阜阳"},{"id":"CN101220901","cityZh":"亳州"},{"id":"CN101221001","cityZh":"黄山"},{"id":"CN101221101","cityZh":"滁州"},{"id":"CN101221201","cityZh":"淮北"},{"id":"CN101221301","cityZh":"铜陵"},{"id":"CN101221401","cityZh":"宣城"},{"id":"CN101221501","cityZh":"六安"},{"id":"CN101221701","cityZh":"池州"},{"id":"CN101230101","cityZh":"福州"},{"id":"CN101230201","cityZh":"厦门"},{"id":"CN101230301","cityZh":"宁德"},{"id":"CN101230401","cityZh":"莆田"},{"id":"CN101230501","cityZh":"泉州"},{"id":"CN101230601","cityZh":"漳州"},{"id":"CN101230701","cityZh":"龙岩"},{"id":"CN101230801","cityZh":"三明"},{"id":"CN101230901","cityZh":"南平"},{"id":"CN101231001","cityZh":"钓鱼岛"},{"id":"CN101240101","cityZh":"南昌"},{"id":"CN101240201","cityZh":"九江"},{"id":"CN101240301","cityZh":"上饶"},{"id":"CN101240401","cityZh":"抚州"},{"id":"CN101240501","cityZh":"宜春"},{"id":"CN101240601","cityZh":"吉安"},{"id":"CN101240701","cityZh":"赣州"},{"id":"CN101240801","cityZh":"景德镇"},{"id":"CN101240901","cityZh":"萍乡"},{"id":"CN101241001","cityZh":"新余"},{"id":"CN101241101","cityZh":"鹰潭"},{"id":"CN101250101","cityZh":"长沙"},{"id":"CN101250201","cityZh":"湘潭"},{"id":"CN101250301","cityZh":"株洲"},{"id":"CN101250401","cityZh":"衡阳"},{"id":"CN101250501","cityZh":"郴州"},{"id":"CN101250601","cityZh":"常德"},{"id":"CN101250700","cityZh":"益阳"},{"id":"CN101250801","cityZh":"娄底"},{"id":"CN101250901","cityZh":"邵阳"},{"id":"CN101251001","cityZh":"岳阳"},{"id":"CN101251101","cityZh":"张家界"},{"id":"CN101251201","cityZh":"怀化"},{"id":"CN101251401","cityZh":"永州"},{"id":"CN101251509","cityZh":"湘西"},{"id":"CN101260101","cityZh":"贵阳"},{"id":"CN101260201","cityZh":"遵义"},{"id":"CN101260301","cityZh":"安顺"},{"id":"CN101260413","cityZh":"黔南"},{"id":"CN101260506","cityZh":"黔东南"},{"id":"CN101260601","cityZh":"铜仁"},{"id":"CN101260701","cityZh":"毕节"},{"id":"CN101260803","cityZh":"六盘水"},{"id":"CN101260906","cityZh":"黔西南"},{"id":"CN101270101","cityZh":"成都"},{"id":"CN101270201","cityZh":"攀枝花"},{"id":"CN101270301","cityZh":"自贡"},{"id":"CN101270401","cityZh":"绵阳"},{"id":"CN101270501","cityZh":"南充"},{"id":"CN101270601","cityZh":"达州"},{"id":"CN101270701","cityZh":"遂宁"},{"id":"CN101270801","cityZh":"广安"},{"id":"CN101270901","cityZh":"巴中"},{"id":"CN101271001","cityZh":"泸州"},{"id":"CN101271101","cityZh":"宜宾"},{"id":"CN101271201","cityZh":"内江"},{"id":"CN101271301","cityZh":"资阳"},{"id":"CN101271401","cityZh":"乐山"},{"id":"CN101271501","cityZh":"眉山"},{"id":"CN101271601","cityZh":"凉山"},{"id":"CN101271701","cityZh":"雅安"},{"id":"CN101271801","cityZh":"甘孜"},{"id":"CN101271901","cityZh":"阿坝"},{"id":"CN101272001","cityZh":"德阳"},{"id":"CN101272101","cityZh":"广元"},{"id":"CN101280101","cityZh":"广州"},{"id":"CN101280201","cityZh":"韶关"},{"id":"CN101280301","cityZh":"惠州"},{"id":"CN101280401","cityZh":"梅州"},{"id":"CN101280501","cityZh":"汕头"},{"id":"CN101280601","cityZh":"深圳"},{"id":"CN101280701","cityZh":"珠海"},{"id":"CN101280800","cityZh":"佛山"},{"id":"CN101280901","cityZh":"肇庆"},{"id":"CN101281001","cityZh":"湛江"},{"id":"CN101281101","cityZh":"江门"},{"id":"CN101281201","cityZh":"河源"},{"id":"CN101281301","cityZh":"清远"},{"id":"CN101281401","cityZh":"云浮"},{"id":"CN101281501","cityZh":"潮州"},{"id":"CN101281601","cityZh":"东莞"},{"id":"CN101281701","cityZh":"中山"},{"id":"CN101281801","cityZh":"阳江"},{"id":"CN101281901","cityZh":"揭阳"},{"id":"CN101282001","cityZh":"茂名"},{"id":"CN101282101","cityZh":"汕尾"},{"id":"CN101290101","cityZh":"昆明"},{"id":"CN101290201","cityZh":"大理"},{"id":"CN101290301","cityZh":"红河"},{"id":"CN101290401","cityZh":"曲靖"},{"id":"CN101290501","cityZh":"保山"},{"id":"CN101290601","cityZh":"文山"},{"id":"CN101290701","cityZh":"玉溪"},{"id":"CN101290801","cityZh":"楚雄"},{"id":"CN101290901","cityZh":"普洱"},{"id":"CN101291001","cityZh":"昭通"},{"id":"CN101291101","cityZh":"临沧"},{"id":"CN101291201","cityZh":"怒江"},{"id":"CN101291305","cityZh":"迪庆"},{"id":"CN101291401","cityZh":"丽江"},{"id":"CN101291501","cityZh":"德宏"},{"id":"CN101291602","cityZh":"西双版纳"},{"id":"CN101300101","cityZh":"南宁"},{"id":"CN101300201","cityZh":"崇左"},{"id":"CN101300301","cityZh":"柳州"},{"id":"CN101300401","cityZh":"来宾"},{"id":"CN101300501","cityZh":"桂林"},{"id":"CN101300601","cityZh":"梧州"},{"id":"CN101300701","cityZh":"贺州"},{"id":"CN101300801","cityZh":"贵港"},{"id":"CN101300901","cityZh":"玉林"},{"id":"CN101301001","cityZh":"百色"},{"id":"CN101301101","cityZh":"钦州"},{"id":"CN101301201","cityZh":"河池"},{"id":"CN101301301","cityZh":"北海"},{"id":"CN101301401","cityZh":"防城港"},{"id":"CN101310101","cityZh":"海口"},{"id":"CN101310201","cityZh":"三亚"},{"id":"CN101310202","cityZh":"东方"},{"id":"CN101310203","cityZh":"临高"},{"id":"CN101310204","cityZh":"澄迈"},{"id":"CN101310205","cityZh":"儋州"},{"id":"CN101310206","cityZh":"昌江"},{"id":"CN101310207","cityZh":"白沙"},{"id":"CN101310208","cityZh":"琼中"},{"id":"CN101310209","cityZh":"定安"},{"id":"CN101310210","cityZh":"屯昌"},{"id":"CN101310211","cityZh":"琼海"},{"id":"CN101310212","cityZh":"文昌"},{"id":"CN101310214","cityZh":"保亭"},{"id":"CN101310215","cityZh":"万宁"},{"id":"CN101310216","cityZh":"陵水"},{"id":"CN101310221","cityZh":"乐东"},{"id":"CN101310222","cityZh":"五指山"},{"id":"CN101310301","cityZh":"三沙"},{"id":"CN101320101","cityZh":"香港"},{"id":"CN101330101","cityZh":"澳门"},{"id":"CN101340101","cityZh":"台北"},{"id":"CN101340201","cityZh":"高雄"},{"id":"CN101340401","cityZh":"台中"}]');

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
/*!*****************************************************!*\
  !*** ./src/app/pages/AppShell/index.ux?uxType=page ***!
  \*****************************************************/
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/BottomNav/index.ux?uxType=comp&name=bottom-nav */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/BottomNav/index.ux?uxType=comp&name=bottom-nav")
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Home/index.ux?uxType=comp&name=home-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Home/index.ux?uxType=comp&name=home-view")
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Weather/index.ux?uxType=comp&name=weather-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Weather/index.ux?uxType=comp&name=weather-view")
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Quotes/index.ux?uxType=comp&name=quotes-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Quotes/index.ux?uxType=comp&name=quotes-view")
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Me/index.ux?uxType=comp&name=me-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Me/index.ux?uxType=comp&name=me-view")
var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/AppShell/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=weather-view,importNames[]=quotes-view,importNames[]=me-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=weather-view,importNames[]=quotes-view,importNames[]=me-view")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/AppShell/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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NUQsSUFBQSxDQUFBQSxJQUFBLENBQUE2RyxPQUFBO1VBQ0E7UUFDQTtRQUNBNUIsSUFBQSxXQUFBQSxDQUFBakYsSUFBQSxFQUFBa0YsSUFBQSxHQUNBO01BQ0E7SUFDQTtFQUNBO0FBQ0EsRzs7Ozs7Ozs7OztBQy9IQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQ3ZDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7Ozs7O0FDOUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7Ozs7O0FDakdBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQ2pDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0JBQW9CLGFBQWEsb0dBQW9HLEVBQUU7QUFDdkk7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FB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QUFDQTtBQUNBLG9DQUFvQyxtQkFBTyxDQUFDLHV4QkFBMFk7QUFDdGIsaUNBQWlDLG1CQUFPLENBQUMsa2tDQUF1aUI7QUFDaGxCLENBQUM7QUFDRCxDOzs7Ozs7Ozs7OztBQ1RBLG1CQUFtQixtQkFBTyxDQUFDLCtrRUFBbWpDO0FBQzlrQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0NBQW9DLG1CQUFPLENBQUMsMnhCQUEwWTtBQUN0YixpQ0FBaUMsbUJBQU8sQ0FBQyxza0NBQXVpQjtBQUNobEIsQ0FBQztBQUNELEM7Ozs7Ozs7Ozs7O0FDVEEsbUJBQW1CLG1CQUFPLENBQUMsZ2xFQUFtakM7QUFDOWtDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyw0eEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLHVrQ0FBdWlCO0FBQ2hsQixDQUFDO0FBQ0QsQzs7Ozs7Ozs7Ozs7Ozs7Ozs7VUNWQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7Ozs7Ozs7QUN0QkEsbUJBQU8sQ0FBQywya0JBQXVTO0FBQy9TLG1CQUFPLENBQUMsMmtCQUF1UztBQUMvUyxtQkFBTyxDQUFDLHVsQkFBNlM7QUFDclQsbUJBQU8sQ0FBQyxtbEJBQTJTO0FBQ25ULG1CQUFPLENBQUMsbWtCQUFtUztBQUMzUyxtQkFBbUIsbUJBQU8sQ0FBQyw4M0VBQStzQztBQUMxdUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxtQkFBTyxDQUFDLGtnQ0FBK2Y7QUFDM2lCLGlDQUFpQyxtQkFBTyxDQUFDLG9qQ0FBOGhCO0FBQ3ZrQixDQUFDO0FBQ0QseUNBQXlDLGlCQUFpQixjQUF3QixFQUFFLEUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL0FwcFNoZWxsL2luZGV4LnV4PzhjY2MiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL0JvdHRvbU5hdi9pbmRleC51eD8wZWJjIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9Ib21lL2luZGV4LnV4PzMxMDAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P2MzNzMiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1F1b3Rlcy9pbmRleC51eD82NThmIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4PzY4MjkiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL0JvdHRvbU5hdi9pbmRleC51eD80ZjQ4Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9Ib21lL2luZGV4LnV4PzYyOWIiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4PzAxMDUiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1F1b3Rlcy9pbmRleC51eD9kMWZkIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4PzU4ZDAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9BcHBTaGVsbC9pbmRleC51eD82NGE3Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/OTg5NyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD80ZTAzIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9NZS9pbmRleC51eD9mYmZiIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9RdW90ZXMvaW5kZXgudXg/YmFjOSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvV2VhdGhlci9pbmRleC51eD84NWNmIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvQXBwU2hlbGwvaW5kZXgudXg/YmFiZSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvQm90dG9tTmF2L2luZGV4LnV4PzhjZmMiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL0hvbWUvaW5kZXgudXg/ZTI0MiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvTWUvaW5kZXgudXg/ZmJjMCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvUXVvdGVzL2luZGV4LnV4P2U1YjgiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXIvaW5kZXgudXg/NjIzYSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvd2VicGFjay9ib290c3RyYXA/N2Y4MCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL0FwcFNoZWxsL2luZGV4LnV4PzFhZWUiXSwic291cmNlc0NvbnRlbnQiOlsiPGltcG9ydCBuYW1lPVwiYm90dG9tLW5hdlwiIHNyYz1cIi4uLy4uL2NvbXBvbmVudHMvQm90dG9tTmF2XCI+PC9pbXBvcnQ+XG48aW1wb3J0IG5hbWU9XCJob21lLXZpZXdcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL3ZpZXdzL0hvbWVcIj48L2ltcG9ydD5cbjxpbXBvcnQgbmFtZT1cIndlYXRoZXItdmlld1wiIHNyYz1cIi4uLy4uL2NvbXBvbmVudHMvdmlld3MvV2VhdGhlclwiPjwvaW1wb3J0PlxuPGltcG9ydCBuYW1lPVwicXVvdGVzLXZpZXdcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL3ZpZXdzL1F1b3Rlc1wiPjwvaW1wb3J0PlxuPGltcG9ydCBuYW1lPVwibWUtdmlld1wiIHNyYz1cIi4uLy4uL2NvbXBvbmVudHMvdmlld3MvTWVcIj48L2ltcG9ydD5cblxuPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiYXBwLXNoZWxsXCI+XG4gICAgPCEtLSDliqjmgIHlhoXlrrnljLrln58gLS0+XG4gICAgPGJsb2NrIGlmPVwie3tjdXJyZW50VmlldyA9PT0gJ2hvbWUnfX1cIj5cbiAgICAgIDxob21lLXZpZXc+PC9ob21lLXZpZXc+XG4gICAgPC9ibG9jaz5cbiAgICA8YmxvY2sgZWxpZj1cInt7Y3VycmVudFZpZXcgPT09ICd3ZWF0aGVyJ319XCI+XG4gICAgICA8d2VhdGhlci12aWV3Pjwvd2VhdGhlci12aWV3PlxuICAgIDwvYmxvY2s+XG4gICAgPGJsb2NrIGVsaWY9XCJ7e2N1cnJlbnRWaWV3ID09PSAncXVvdGVzJ319XCI+XG4gICAgICA8cXVvdGVzLXZpZXc+PC9xdW90ZXMtdmlldz5cbiAgICA8L2Jsb2NrPlxuICAgIDxibG9jayBlbGlmPVwie3tjdXJyZW50VmlldyA9PT0gJ21lJ319XCI+XG4gICAgICA8bWUtdmlldz48L21lLXZpZXc+XG4gICAgPC9ibG9jaz5cblxuICAgIDwhLS0g5Zu65a6a55qE5bqV6YOo5a+86IiqIC0tPlxuICAgIDxib3R0b20tbmF2IGN1cnJlbnQtaW5kZXg9XCJ7e2N1cnJlbnRJbmRleH19XCIgb25jaGFuZ2U9XCJoYW5kbGVOYXZDaGFuZ2VcIj48L2JvdHRvbS1uYXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbiAgZXhwb3J0IGRlZmF1bHQge1xuICAgIHByaXZhdGU6IHtcbiAgICAgIGN1cnJlbnRWaWV3OiAnaG9tZScsXG4gICAgICBjdXJyZW50SW5kZXg6IDAsXG4gICAgICB2aWV3TWFwOiBbJ2hvbWUnLCAnd2VhdGhlcicsICdxdW90ZXMnLCAnbWUnXVxuICAgIH0sXG4gICAgaGFuZGxlTmF2Q2hhbmdlKGV2dCkge1xuICAgICAgdGhpcy5jdXJyZW50VmlldyA9IHRoaXMudmlld01hcFtldnQuZGV0YWlsLmluZGV4XTtcbiAgICAgIHRoaXMuY3VycmVudEluZGV4ID0gZXZ0LmRldGFpbC5pbmRleDtcbiAgICB9XG4gIH1cbjwvc2NyaXB0PlxuXG48c3R5bGUgbGFuZz1cImxlc3NcIj5cbiAgLmFwcC1zaGVsbCB7XG4gICAgZmxleDogMTtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIHBhZGRpbmctYm90dG9tOiAxMjBweDsgLyog57uZ5bqV6YOo5a+86Iiq55WZ5Ye656m66Ze0ICovXG4gIH1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJib3R0b20tbmF2XCI+XG4gICAgPGRpdiBjbGFzcz1cIm5hdi1pdGVtXCIgZm9yPVwie3t0YWJMaXN0fX1cIiBvbmNsaWNrPVwib25UYWJDbGljaygkaWR4KVwiPlxuICAgICAgPGltYWdlIGNsYXNzPVwiaWNvblwiIHNyYz1cInt7IGN1cnJlbnRJbmRleCA9PSAkaWR4ID8gJGl0ZW0uc2VsZWN0ZWRJY29uIDogJGl0ZW0uaWNvbiB9fVwiPjwvaW1hZ2U+XG4gICAgICA8dGV4dCBjbGFzcz1cImxhYmVsIHt7IGN1cnJlbnRJbmRleCA9PSAkaWR4ID8gJ2FjdGl2ZScgOiAnJyB9fVwiPnt7JGl0ZW0udGV4dH19PC90ZXh0PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5leHBvcnQgZGVmYXVsdCB7XG4gIHByb3BzOiB7XG4gICAgY3VycmVudEluZGV4OiB7XG4gICAgICBkZWZhdWx0OiAwLFxuICAgIH0sXG4gIH0sXG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHRhYkxpc3Q6IFtcbiAgICAgICAge1xuICAgICAgICAgIHRpZDogJ2hvbWUnLFxuICAgICAgICAgIHRleHQ6ICfpppbpobUnLFxuICAgICAgICAgIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaG9tZS1pbmFjdGl2ZS5wbmcnLCAvLyDor7fmm7/mjaLkuLrmgqjnmoTpppbpobXmnKrpgInkuK3lm77moIdcbiAgICAgICAgICBzZWxlY3RlZEljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaG9tZS1hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE6aaW6aG16YCJ5Lit5Zu+5qCHXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICB0aWQ6ICd3ZWF0aGVyJyxcbiAgICAgICAgICB0ZXh0OiAn5aSp5rCUJyxcbiAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3dlYXRoZXItaW5hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE5aSp5rCU5pyq6YCJ5Lit5Zu+5qCHXG4gICAgICAgICAgc2VsZWN0ZWRJY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3dlYXRoZXItYWN0aXZlLnBuZycsIC8vIOivt+abv+aNouS4uuaCqOeahOWkqeawlOmAieS4reWbvuagh1xuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgdGlkOiAncXVvdGVzJyxcbiAgICAgICAgICB0ZXh0OiAn6K+t5b2VJyxcbiAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3F1b3Rlcy1pbmFjdGl2ZS5wbmcnLCAvLyDor7fmm7/mjaLkuLrmgqjnmoTor63lvZXmnKrpgInkuK3lm77moIdcbiAgICAgICAgICBzZWxlY3RlZEljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvcXVvdGVzLWFjdGl2ZS5wbmcnLCAvLyDor7fmm7/mjaLkuLrmgqjnmoTor63lvZXpgInkuK3lm77moIdcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpZDogJ21lJyxcbiAgICAgICAgICB0ZXh0OiAn5oiR55qEJyxcbiAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3VzZXItaW5hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE5oiR55qE5pyq6YCJ5Lit5Zu+5qCHXG4gICAgICAgICAgc2VsZWN0ZWRJY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3VzZXItYWN0aXZlLnBuZycsIC8vIOivt+abv+aNouS4uuaCqOeahOaIkeeahOmAieS4reWbvuagh1xuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9LFxuICBvblRhYkNsaWNrKGluZGV4KSB7XG4gICAgLy8g6Kem5Y+RIGNoYW5nZSDkuovku7bvvIzpgJrnn6XniLbnu4Tku7bliIfmjaLop4blm75cbiAgICB0aGlzLiRlbWl0KCdjaGFuZ2UnLCB7IGluZGV4IH0pO1xuICB9LFxufTtcbjwvc2NyaXB0PlxuXG48c3R5bGUgbGFuZz1cImxlc3NcIj5cbkBpbXBvcnQgJy4vLi4vLi4vYXNzZXRzL3N0eWxlcy9zdHlsZS5sZXNzJztcblxuLmJvdHRvbS1uYXYge1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIGJvdHRvbTogMDtcbiAgbGVmdDogMDtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwcHg7IC8qIOmrmOW6puWuuee6s+WbvuaghyvmloflrZcgKi9cbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlZWVlZWU7XG4gIC5mbGV4LWJveC1taXhpbnMocm93LCBzcGFjZS1hcm91bmQsIGNlbnRlcik7XG59XG5cbi5uYXYtaXRlbSB7XG4gIC5mbGV4LWJveC1taXhpbnMoY29sdW1uLCBjZW50ZXIsIGNlbnRlcik7XG4gIGZsZXgtZ3JvdzogMTtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4uaWNvbiB7XG4gIHdpZHRoOiA0OHB4O1xuICBoZWlnaHQ6IDQ4cHg7XG59XG5cbi5sYWJlbCB7XG4gIG1hcmdpbi10b3A6IDRweDtcbiAgZm9udC1zaXplOiAyNHB4O1xuICBjb2xvcjogIzg4ODg4ODtcbn1cblxuLmFjdGl2ZSB7XG4gIGNvbG9yOiAjMDA3YmZmOyAvLyDok53oibLpq5jkuq5cbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJob21lLWNvbnRhaW5lclwiPlxuICAgIDx0ZXh0IGNsYXNzPVwiaGVhZGVyLXRpdGxlXCI+55m+5a6d566xPC90ZXh0PlxuXG4gICAgPGRpdiBjbGFzcz1cInNlY3Rpb25cIj5cbiAgICAgIDx0ZXh0IGNsYXNzPVwic2VjdGlvbi10aXRsZVwiPuW3peWFt+WMhTwvdGV4dD5cbiAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWdyaWRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRvb2wtaXRlbVwiIGZvcj1cInt7dG9vbExpc3R9fVwiIG9uY2xpY2s9XCJvblRvb2xDbGljaygkaXRlbSlcIj5cbiAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJ0b29sLWljb25cIiBzcmM9XCJ7eyRpdGVtLmljb259fVwiPjwvaW1hZ2U+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJ0b29sLW5hbWVcIj57eyRpdGVtLm5hbWV9fTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uXCI+XG4gICAgICA8dGV4dCBjbGFzcz1cInNlY3Rpb24tdGl0bGVcIj7miJHnmoTmiYvmnLrkv6Hmga88L3RleHQ+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGV2aWNlLWluZm8tY2FyZFwiPlxuICAgICAgICA8aW1hZ2UgY2xhc3M9XCJkZXZpY2UtaWNvblwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Bvd2Vyc2F2ZS1kZXZpY2UucG5nXCI+PC9pbWFnZT5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRldmljZS1kZXRhaWxzXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJkZXZpY2UtbW9kZWxcIj57e2RldmljZUluZm8ubW9kZWx9fTwvdGV4dD5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImRldmljZS1sYWJlbFwiPuiuvuWkh+Wei+WPtzwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbmltcG9ydCByb3V0ZXIgZnJvbSAnQHN5c3RlbS5yb3V0ZXInO1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHRvb2xMaXN0OiBbXG4gICAgICAgIHsgaWQ6ICdQb3dlclNhdmVIZWxwZXInLCBuYW1lOiAn55yB55S15Yqp5omLJywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcG93ZXJzYXZlLWhlbHBlci5wbmcnIH0sXG4gICAgICAgIHsgaWQ6ICdCYXJyYWdlJywgbmFtZTogJ+i9u+S+v+W8ueW5lScsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJhcnJhZ2UucG5nJyB9LFxuICAgICAgICB7IGlkOiAnU29uaWNEdXN0JywgbmFtZTogJ+WjsOazoumZpOWwmCcsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLXNvbmljLWR1c3QucG5nJyB9LFxuICAgICAgICB7IGlkOiAnV2VhdGhlcicsIG5hbWU6ICflpKnmsJQnLCBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vdG9vbC13ZWF0aGVyLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ1BlZG9tZXRlcicsIG5hbWU6ICforqHmraUnLCBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vdG9vbC1wZWRvbWV0ZXIucG5nJyB9LFxuICAgICAgICB7IGlkOiAnQmVuY2htYXJrJywgbmFtZTogJ+a1i+ivhCcsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJlbmNobWFyay5wbmcnIH0sXG4gICAgICAgIHsgaWQ6ICdQb3dlclNhdmUnLCBuYW1lOiAn55yB55S1JywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcG93ZXJzYXZlLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ0Jvb2trZWVwaW5nJywgbmFtZTogJ+iusOi0picsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJvb2trZWVwaW5nLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ1JlY2lwZXMnLCBuYW1lOiAn6I+c6LCxJywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcmVjaXBlcy5wbmcnIH0sXG4gICAgICBdLFxuICAgICAgZGV2aWNlSW5mbzoge1xuICAgICAgICBtb2RlbDogJ1YxODI0QScsXG4gICAgICB9LFxuICAgIH07XG4gIH0sXG4gIG9uVG9vbENsaWNrKHRvb2wpIHtcbiAgICByb3V0ZXIucHVzaCh7XG4gICAgICB1cmk6IGAvYXBwL3BhZ2VzL1Rvb2xzLyR7dG9vbC5pZH1gLFxuICAgIH0pO1xuICB9LFxufTtcbjwvc2NyaXB0PlxuXG48c3R5bGUgbGFuZz1cImxlc3NcIj5cbi5ob21lLWNvbnRhaW5lciB7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIHBhZGRpbmc6IDIwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmN2Y4ZmE7IC8qIExpZ2h0IGdyYXkgYmFja2dyb3VuZCAqL1xufVxuXG4uaGVhZGVyLXRpdGxlIHtcbiAgZm9udC1zaXplOiA0OHB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgbWFyZ2luLWxlZnQ6IDIwcHg7XG4gIG1hcmdpbi10b3A6IDQwcHg7XG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XG59XG5cbi5zZWN0aW9uIHtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgbWFyZ2luLXRvcDogMzBweDtcbn1cblxuLnNlY3Rpb24tdGl0bGUge1xuICBmb250LXNpemU6IDMycHg7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBjb2xvcjogIzMzMzMzMztcbiAgbWFyZ2luLWxlZnQ6IDIwcHg7XG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XG59XG5cbi50b29sLWdyaWQge1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuLnRvb2wtaXRlbSB7XG4gIHdpZHRoOiA0OCU7XG4gIGhlaWdodDogMTIwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjsgLyog5bem5Y+z5biD5bGAICovXG59XG5cbi50b29sLWljb24ge1xuICB3aWR0aDogNjRweDtcbiAgaGVpZ2h0OiA2NHB4O1xuICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG59XG5cbi50b29sLW5hbWUge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjMzMzMzMzO1xufVxuXG4uZGV2aWNlLWluZm8tY2FyZCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gIHBhZGRpbmc6IDQwcHg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5kZXZpY2UtaWNvbiB7XG4gIHdpZHRoOiA4MHB4O1xuICBoZWlnaHQ6IDgwcHg7XG4gIG1hcmdpbi1yaWdodDogMzBweDtcbn1cblxuLmRldmljZS1kZXRhaWxzIHtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cblxuLmRldmljZS1tb2RlbCB7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgY29sb3I6ICMwMDdiZmY7XG59XG5cbi5kZXZpY2UtbGFiZWwge1xuICBmb250LXNpemU6IDI0cHg7XG4gIGNvbG9yOiAjODg4ODg4O1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cIm1lLXBhZ2VcIj5cbiAgICA8IS0tIOeUqOaIt+S/oeaBryAtLT5cbiAgICA8ZGl2IGNsYXNzPVwidXNlci1pbmZvLWNhcmRcIj5cbiAgICAgIDxpbWFnZSBjbGFzcz1cImF2YXRhclwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3VzZXItbm0ucG5nXCI+PC9pbWFnZT5cbiAgICAgIDxkaXYgY2xhc3M9XCJ1c2VyLWRldGFpbHNcIj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJ1c2VyLW5hbWVcIj57e3VzZXJJbmZvLm5hbWV9fTwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJ1c2VyLWlkXCI+SUQ6IHt7dXNlckluZm8uaWR9fTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSDlpIfmoYjlj7cgLS0+XG4gICAgPGRpdiBjbGFzcz1cImljcC1pbmZvXCI+XG4gICAgICA8dGV4dCBjbGFzcz1cImljcC1sYWJlbFwiPuWkh+ahiOWPtzwvdGV4dD5cbiAgICAgIDx0ZXh0IGNsYXNzPVwiaWNwLXZhbHVlXCI+e3tpY3B9fTwvdGV4dD5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0g5Yqf6IO95YiX6KGoIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJtZW51LWxpc3RcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJtZW51LWl0ZW1cIiBmb3I9XCJ7e21lbnVJdGVtc319XCIgb25jbGljaz1cIm9uSXRlbUNsaWNrKCRpdGVtLmlkKVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaXRlbS1sZWZ0XCI+XG4gICAgICAgICAgPGltYWdlIGNsYXNzPVwiaXRlbS1pY29uXCIgc3JjPVwie3skaXRlbS5pY29ufX1cIj48L2ltYWdlPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiaXRlbS10ZXh0XCI+e3skaXRlbS50ZXh0fX08L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaXRlbS1yaWdodFwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiaXRlbS1zdWJ0ZXh0XCIgaWY9XCJ7eyRpdGVtLnN1YnRleHR9fVwiPnt7JGl0ZW0uc3VidGV4dH19PC90ZXh0PlxuICAgICAgICAgIDxpbWFnZSBjbGFzcz1cImFycm93LWljb25cIiBlbHNlIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9sc2ljb24tLXJpZ2h0LW91dGxpbmUucG5nXCI+PC9pbWFnZT5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuaW1wb3J0IHJvdXRlciBmcm9tICdAc3lzdGVtLnJvdXRlcic7XG5pbXBvcnQgcHJvbXB0IGZyb20gJ0BzeXN0ZW0ucHJvbXB0JztcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICB1c2VySW5mbzoge1xuICAgICAgICBuYW1lOiAn5ri45a6iJyxcbiAgICAgICAgaWQ6ICcwMDAwMDAwMDEnLFxuICAgICAgICBhdmF0YXI6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9tZS1hdmF0YXIucG5nJ1xuICAgICAgfSxcbiAgICAgIGljcDogJ+a0pUlDUOWkhzIwMjUwMzAyNzLlj7ctMUsnLFxuICAgICAgbWVudUl0ZW1zOiBbXG4gICAgICAgIHsgaWQ6ICdmZWVkYmFjaycsIHRleHQ6ICfmipXor4nlj43ppognLCBpY29uOiAnL2FwcC9hc3NldHMvc3ZnL2h1Z2VpY29ucy0tY29tcGxhaW50LnN2ZycgfSxcbiAgICAgICAgeyBpZDogJ2Rlc2t0b3AnLCB0ZXh0OiAn5re75Yqg5qGM6Z2iJywgaWNvbjogJy9hcHAvYXNzZXRzL3N2Zy9saW5laWNvbnMtLXBob25lLnN2ZycgfSxcbiAgICAgICAgeyBpZDogJ2hlbHAnLCB0ZXh0OiAn5biu5Yqp5Lit5b+DJywgaWNvbjogJy9hcHAvYXNzZXRzL3N2Zy9tYXRlcmlhbC1zeW1ib2xzLS1oZWxwLW91dGxpbmUuc3ZnJyB9LFxuICAgICAgICB7IGlkOiAncHJpdmFjeScsIHRleHQ6ICfpmpDnp4HmlL/nrZYnLCBpY29uOiAnL2FwcC9hc3NldHMvc3ZnL3NpbXBsZS1saW5lLWljb25zLS1kb2Muc3ZnJyB9LFxuICAgICAgICB7IGlkOiAnYWdyZWVtZW50JywgdGV4dDogJ+eUqOaIt+WNj+iuricsIGljb246ICcvYXBwL2Fzc2V0cy9zdmcvbWF0ZXJpYWwtc3ltYm9scy1saWdodC0tZG9jcy1vdXRsaW5lLnN2ZycgfSxcbiAgICAgICAgeyBpZDogJ3ZlcnNpb24nLCB0ZXh0OiAn54mI5pys5L+h5oGvJywgaWNvbjogJy9hcHAvYXNzZXRzL3N2Zy9zdGFzaC0tdmVyc2lvbi5zdmcnLCBzdWJ0ZXh0OiAndjIuMC42MC12JyB9XG4gICAgICBdXG4gICAgfTtcbiAgfSxcbiAgb25JdGVtQ2xpY2soaWQpIHtcbiAgICBzd2l0Y2ggKGlkKSB7XG4gICAgICBjYXNlICdwcml2YWN5JzpcbiAgICAgICAgcm91dGVyLnB1c2goeyB1cmk6ICcvYXBwL3BhZ2VzL1ByaXZhY3knIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2FncmVlbWVudCc6XG4gICAgICAgIHJvdXRlci5wdXNoKHsgdXJpOiAnL2FwcC9wYWdlcy9BZ3JlZW1lbnQnIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2ZlZWRiYWNrJzpcbiAgICAgIGNhc2UgJ2Rlc2t0b3AnOlxuICAgICAgY2FzZSAnaGVscCc6XG4gICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn5Yqf6IO95b6F5byA5Y+RJyB9KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICBicmVhaztcbiAgICB9XG4gIH1cbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4ubWUtcGFnZSB7XG4gIGZsZXg6IDE7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGJhY2tncm91bmQtY29sb3I6ICNmN2Y4ZmE7XG59XG5cbi51c2VyLWluZm8tY2FyZCB7XG4gIHBhZGRpbmc6IDQwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5hdmF0YXIge1xuICB3aWR0aDogMTIwcHg7XG4gIGhlaWdodDogMTIwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDYwcHg7XG4gIG1hcmdpbi1yaWdodDogMzBweDtcbn1cblxuLnVzZXItZGV0YWlscyB7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG5cbi51c2VyLW5hbWUge1xuICBmb250LXNpemU6IDM2cHg7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBjb2xvcjogIzMzMzMzMztcbn1cblxuLnVzZXItaWQge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjODg4ODg4O1xuICBtYXJnaW4tdG9wOiAxMHB4O1xufVxuXG4uaWNwLWluZm8ge1xuICBwYWRkaW5nOiAzMHB4IDQwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNmMmYyZjI7XG4gIGJvcmRlci1ib3R0b206IDIwcHggc29saWQgI2Y3ZjhmYTtcbn1cblxuLmljcC1sYWJlbCwgLmljcC12YWx1ZSB7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgY29sb3I6ICM2NjY2NjY7XG59XG5cbi5tZW51LWxpc3Qge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xufVxuXG4ubWVudS1pdGVtIHtcbiAgaGVpZ2h0OiAxMTBweDtcbiAgcGFkZGluZzogMCA0MHB4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjJmMmYyO1xufVxuXG4ubWVudS1pdGVtOmxhc3QtY2hpbGQge1xuICBib3JkZXItYm90dG9tOiBub25lO1xufVxuXG4uaXRlbS1sZWZ0LCAuaXRlbS1yaWdodCB7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5pdGVtLWljb24ge1xuICBvYmplY3QtZml0OiBjb250YWluO1xuICB3aWR0aDogNDBweDtcbiAgaGVpZ2h0OiA0MHB4O1xuICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG59XG5cbi5pdGVtLXRleHQge1xuICBmb250LXNpemU6IDMwcHg7XG4gIGNvbG9yOiAjMzMzMzMzO1xufVxuXG4uaXRlbS1zdWJ0ZXh0IHtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBjb2xvcjogIzg4ODg4ODtcbn1cblxuLmFycm93LWljb24ge1xuICB3aWR0aDogMzJweDtcbiAgaGVpZ2h0OiAzMnB4O1xuICBvcGFjaXR5OiAwLjM7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwicXVvdGVzLXBhZ2VcIj5cbiAgICA8IS0tIOagh+mimCAtLT5cbiAgICA8dGV4dCBjbGFzcz1cInBhZ2UtdGl0bGVcIj7mraPog73ph4/or63lvZU8L3RleHQ+XG5cbiAgICA8IS0tIOWbvueJh+eAkeW4g+a1gSAo5L2/55SoIGxpc3Qg57uE5Lu2KSAtLT5cbiAgICA8bGlzdCBjbGFzcz1cImltYWdlLWdyaWRcIiBvbnNjcm9sbGJvdHRvbT1cImxvYWRNb3JlRGF0YVwiPlxuICAgICAgPGxpc3QtaXRlbSB0eXBlPVwiaW1hZ2UtY2FyZFwiIGZvcj1cInt7aW1hZ2VMaXN0fX1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImltYWdlLWNhcmRcIiBvbmNsaWNrPVwic2hvd1JhbmRvbVF1b3RlXCI+XG4gICAgICAgICAgPGltYWdlIGNsYXNzPVwicXVvdGUtaW1hZ2VcIiBzcmM9XCJ7eyRpdGVtLnNyY319XCIgcmVzaXplLW1vZGU9XCJjb3ZlclwiPjwvaW1hZ2U+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9saXN0LWl0ZW0+XG4gICAgPC9saXN0PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgcHJvbXB0IGZyb20gJ0BzeXN0ZW0ucHJvbXB0JztcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICAvLyDmm7TmlrDlkI7nmoTlm77niYfliJfooahcbiAgICAgIGltYWdlTGlzdDogW1xuICAgICAgICB7IHNyYzogJy9hcHAvYXNzZXRzL2ltYWdlcy9RdW90ZXMvcTEuanBnJyB9LFxuICAgICAgICB7IHNyYzogJy9hcHAvYXNzZXRzL2ltYWdlcy9RdW90ZXMvcTIuanBnJyB9LFxuICAgICAgICB7IHNyYzogJy9hcHAvYXNzZXRzL2ltYWdlcy9RdW90ZXMvcTMuanBnJyB9LFxuICAgICAgICB7IHNyYzogJy9hcHAvYXNzZXRzL2ltYWdlcy9RdW90ZXMvcTQuanBnJyB9LFxuICAgICAgICB7IHNyYzogJy9hcHAvYXNzZXRzL2ltYWdlcy9RdW90ZXMvcTUuanBnJyB9LFxuICAgICAgXSxcbiAgICAgIC8vIOivreW9leWIl+ihqFxuICAgICAgY2xhc3NpY1F1b3RlczogW1xuICAgICAgICBcIuS6uueUn+ayoeacieW9qeaOku+8jOavj+S4gOWkqemDveaYr+eOsOWcuuebtOaSreOAglwiLFxuICAgICAgICBcIui3r+a8q+a8q+WFtuS/rui/nOWFru+8jOWQvuWwhuS4iuS4i+iAjOaxgue0ouOAglwiLFxuICAgICAgICBcIuS4jeenr+i3rOatpe+8jOaXoOS7peiHs+WNg+mHjO+8m+S4jeenr+Wwj+a1ge+8jOaXoOS7peaIkOaxn+a1t+OAglwiLFxuICAgICAgICBcIuS4lueVjOS4iuacgOW/q+S5kOeahOS6i++8jOiOq+i/h+S6juS4uueQhuaDs+iAjOWli+aWl+OAglwiLFxuICAgICAgICBcIueUn+a0u+WwseWDj+S4gOebkuW3p+WFi+WKm++8jOS9oOawuOi/nOS4jeefpemBk+S4i+S4gOmil+aYr+S7gOS5iOWRs+mBk+OAglwiLFxuICAgICAgICBcIuWkqeihjOWBpe+8jOWQm+WtkOS7peiHquW8uuS4jeaBr++8m+WcsOWKv+WdpO+8jOWQm+WtkOS7peWOmuW+t+i9veeJqeOAglwiLFxuICAgICAgICBcIuW3seaJgOS4jeassu+8jOWLv+aWveS6juS6uuOAglwiLFxuICAgICAgICBcIum7keWknOaXoOiuuuaAjuagt+aCoOmVv++8jOeZveaYvOaAu+S8muWIsOadpeOAglwiLFxuICAgICAgICBcIuWuoOi+seS4jeaDiu+8jOeci+W6reWJjeiKseW8gOiKseiQve+8m+WOu+eVmeaXoOaEj++8jOacm+WkqeS4iuS6keWNt+S6keiIkuOAglwiLFxuICAgICAgICBcIuS6uueUn+WmgumAhuaXhe+8jOaIkeS6puaYr+ihjOS6uuOAglwiLFxuICAgICAgICBcIuaYn+aYn+S5i+eBq++8jOWPr+S7peeHjuWOn+OAglwiLFxuICAgICAgICBcIuayieiIn+S+p+eVlOWNg+W4hui/h++8jOeXheagkeWJjeWktOS4h+acqOaYpeOAglwiLFxuICAgICAgICBcIua1t+e6s+eZvuW3ne+8jOacieWuueS5g+Wkp++8m+Wjgeeri+WNg+S7nu+8jOaXoOassuWImeWImuOAglwiLFxuICAgICAgICBcIumVv+mjjuegtOa1quS8muacieaXtu+8jOebtOaMguS6keW4hua1juayp+a1t+OAglwiLFxuICAgICAgICBcIuWLv+S7peaBtuWwj+iAjOS4uuS5i++8jOWLv+S7peWWhOWwj+iAjOS4jeS4uuOAglwiLFxuICAgICAgICBcIuS4ieS6uuihjO+8jOW/heacieaIkeW4iOeEieOAguaLqeWFtuWWhOiAheiAjOS7juS5i++8jOWFtuS4jeWWhOiAheiAjOaUueS5i+OAglwiLFxuICAgICAgICBcIumdnua3oeaziuaXoOS7peaYjuW/l++8jOmdnuWugemdmeaXoOS7peiHtOi/nOOAglwiLFxuICAgICAgICBcIuS4uuS4reWNjuS5i+W0m+i1t+iAjOivu+S5puOAglwiLFxuICAgICAgICBcIuecn+ato+eahOWLh+Wjq++8jOaVouS6juebtOmdouaDqOa3oeeahOS6uueUn++8jOaVouS6juato+inhua3i+a8k+eahOmynOihgOOAglwiLFxuICAgICAgICBcIuS4jeWcqOayiem7mOS4reeIhuWPke+8jOWwseWcqOayiem7mOS4reeBreS6oeOAglwiXG4gICAgICBdXG4gICAgfTtcbiAgfSxcbiAgc2hvd1JhbmRvbVF1b3RlKCkge1xuICAgIC8vIOmaj+acuumAieaLqeS4gOadoeivreW9lVxuICAgIGNvbnN0IHJhbmRvbUluZGV4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdGhpcy5jbGFzc2ljUXVvdGVzLmxlbmd0aCk7XG4gICAgY29uc3QgcmFuZG9tUXVvdGUgPSB0aGlzLmNsYXNzaWNRdW90ZXNbcmFuZG9tSW5kZXhdO1xuXG4gICAgLy8g5by55Ye65a+56K+d5qGG5pi+56S66K+t5b2VXG4gICAgcHJvbXB0LnNob3dEaWFsb2coe1xuICAgICAgdGl0bGU6ICfmr4/ml6XkuIDlj6UnLFxuICAgICAgbWVzc2FnZTogcmFuZG9tUXVvdGUsXG4gICAgICBidXR0b25zOiBbXG4gICAgICAgIHsgdGV4dDogJ+aUtuiXjycsIGNvbG9yOiAnIzAwN2JmZicgfSxcbiAgICAgICAgeyB0ZXh0OiAn5YWz6ZetJywgY29sb3I6ICcjNjY2NjY2JyB9XG4gICAgICBdLFxuICAgICAgc3VjY2VzczogZnVuY3Rpb24oZGF0YSkge1xuICAgICAgICBjb25zb2xlLmxvZygnaGFuZGxpbmcgY2FsbGJhY2snLCBkYXRhKTtcbiAgICAgIH0sXG4gICAgICBjYW5jZWw6IGZ1bmN0aW9uKCkge1xuICAgICAgICBjb25zb2xlLmxvZygnaGFuZGxpbmcgY2FuY2VsJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4ucXVvdGVzLXBhZ2Uge1xuICBmbGV4OiAxO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xufVxuXG4ucGFnZS10aXRsZSB7XG4gIGZvbnQtc2l6ZTogNDhweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiAjMzMzMzMzO1xuICBtYXJnaW46IDMwcHggMjBweCAyMHB4IDIwcHg7XG59XG5cbi8qIOWbvueJh+e9keagvCAo5L2/55SoIGxpc3QpICovXG4uaW1hZ2UtZ3JpZCB7XG4gIGZsZXg6IDE7XG4gIGNvbHVtbnM6IDE7IC8qIOWIm+W7uuS4pOWIl+eAkeW4g+a1gSAqL1xuICBjb2x1bW4tZ2FwOiAyMHB4O1xuICBwYWRkaW5nOiAwIDIwcHg7XG59XG5cbi5pbWFnZS1jYXJkIHtcbiAgYnJlYWstaW5zaWRlOiBhdm9pZDsgLyog6Ziy5q2i5YWD57Sg5Zyo5YiX5Lit5pat5byAICovXG4gIG1hcmdpbi1ib3R0b206IDIwcHg7XG59XG5cbi8qIOWbvueJh+agt+W8jyAqL1xuLnF1b3RlLWltYWdlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwid2VhdGhlci1wYWdlXCI+XG4gICAgPCEtLSDpobbpg6jlpKnmsJTkv6Hmga8gLS0+XG4gICAgPGRpdiBjbGFzcz1cImhlYWRlclwiPlxuICAgICAgPGRpdiBjbGFzcz1cImxvY2F0aW9uXCI+XG4gICAgICAgIDxpbWFnZSBjbGFzcz1cImxvY2F0aW9uLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWxvY2F0aW9uLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwibG9jYXRpb24tdGV4dFwiPnt7d2VhdGhlckRhdGEubG9jYXRpb259fTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgICAgPHRleHQgY2xhc3M9XCJ0ZW1wZXJhdHVyZVwiPnt7d2VhdGhlckRhdGEudGVtcGVyYXR1cmV9fcKwQzwvdGV4dD5cbiAgICAgIDx0ZXh0IGNsYXNzPVwiZGF0ZVwiPnt7d2VhdGhlckRhdGEuZGF0ZX19PC90ZXh0PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSDor6bnu4bkv6Hmga/ljaHniYcgLS0+XG4gICAgPGRpdiBjbGFzcz1cImRldGFpbHMtY2FyZFwiPlxuICAgICAgPGRpdiBjbGFzcz1cImRldGFpbC1pdGVtXCIgZm9yPVwie3t3ZWF0aGVyRGF0YS5kZXRhaWxzfX1cIj5cbiAgICAgICAgPGltYWdlIGNsYXNzPVwiZGV0YWlsLWljb25cIiBzcmM9XCJ7eyRpdGVtLmljb259fVwiPjwvaW1hZ2U+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwiZGV0YWlsLWxhYmVsXCI+e3skaXRlbS5sYWJlbH19PC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cImRldGFpbC12YWx1ZVwiPnt7JGl0ZW0udmFsdWV9fTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgZ2VvbG9jYXRpb24gZnJvbSAnQHN5c3RlbS5nZW9sb2NhdGlvbic7XG5pbXBvcnQgZmV0Y2ggZnJvbSAnQHN5c3RlbS5mZXRjaCc7XG5pbXBvcnQgY2l0eUpzb24gZnJvbSAnLi4vLi4vLi4vaGVscGVyL2NpdHlfY24uanNvbidcbmV4cG9ydCBkZWZhdWx0IHtcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgd2VhdGhlckRhdGE6IHtcbiAgICAgICAgbG9jYXRpb246ICfljJfkuqwnLFxuICAgICAgICB0ZW1wZXJhdHVyZTogNSxcbiAgICAgICAgZGF0ZTogJycsXG4gICAgICAgIGRldGFpbHM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+ebuOWvuea5v+W6picsXG4gICAgICAgICAgICB2YWx1ZTogJzQ2JyxcbiAgICAgICAgICAgIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWh1bWlkaXR5LnBuZydcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAn4oCL6aOO5ZCRL+mjjuWKmycsXG4gICAgICAgICAgICB2YWx1ZTogJzAvMCcsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci13aW5kLnBuZydcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAn5aSp5rCU54q25Ya1JyxcbiAgICAgICAgICAgIHZhbHVlOiAn5pm0JyxcbiAgICAgICAgICAgIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWNvbmRpdGlvbi5wbmcnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+epuuawlOi0qOmHjycsXG4gICAgICAgICAgICB2YWx1ZTogJ+S8mCcsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1wcmVzc3VyZS5wbmcnXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9XG4gICAgfTtcbiAgfSxcbiAgb25Jbml0ICgpIHtcbiAgICB0aGlzLmdldEZvcm1hdHRlZERhdGUoKVxuICAgIHRoaXMuZ2V0R2VvKClcbiAgfSxcbiAgZ2V0Rm9ybWF0dGVkRGF0ZSAoKSB7XG4gICAgY29uc3QgZGF5cyA9IFsn5pif5pyf5pelJywgJ+aYn+acn+S4gCcsICfmmJ/mnJ/kuownLCAn5pif5pyf5LiJJywgJ+aYn+acn+WbmycsICfmmJ/mnJ/kupQnLCAn5pif5pyf5YWtJ11cbiAgICBjb25zdCB0b2RheSA9IG5ldyBEYXRlKClcbiAgICBjb25zdCBkYXlPZldlZWsgPSBkYXlzW3RvZGF5LmdldERheSgpXVxuICAgIGNvbnN0IHllYXIgPSB0b2RheS5nZXRGdWxsWWVhcigpXG4gICAgY29uc3QgbW9udGggPSAoJzAnICsgKHRvZGF5LmdldE1vbnRoKCkgKyAxKSkuc2xpY2UoLTIpXG4gICAgY29uc3QgZGF5ID0gKCcwJyArIHRvZGF5LmdldERhdGUoKSkuc2xpY2UoLTIpXG4gICAgdGhpcy53ZWF0aGVyRGF0YS5kYXRlID0gYCR7ZGF5T2ZXZWVrfSwgJHt5ZWFyfS0ke21vbnRofS0ke2RheX1gXG4gIH0sXG4gIGdldEdlbyAoKSB7XG4gICAgZ2VvbG9jYXRpb24uZ2V0TG9jYXRpb24oe1xuICAgICAgc3VjY2VzczogKGRhdGEpID0+IHtcbiAgICAgICAgdGhpcy5yZXZlcnNlR2VvY29kZVF1ZXJ5KGRhdGEubGF0aXR1ZGUsIGRhdGEubG9uZ2l0dWRlKVxuICAgICAgfSxcbiAgICAgIGZhaWw6IChkYXRhLCBjb2RlKSA9PiB7XG4gICAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn6I635Y+W5aSx6LSlJ1xuICAgICAgfVxuICAgIH0pXG4gIH0sXG4gIHJldmVyc2VHZW9jb2RlUXVlcnkgKGxhdGl0dWRlLCBsb25naXR1ZGUpIHtcbiAgICBpZiAodHlwZW9mIGdlb2xvY2F0aW9uLnJldmVyc2VHZW9jb2RlUXVlcnkgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn5peg5rOV6I635Y+W5L2N572uJ1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGdlb2xvY2F0aW9uLnJldmVyc2VHZW9jb2RlUXVlcnkoe1xuICAgICAgbGF0aXR1ZGU6IGxhdGl0dWRlLFxuICAgICAgbG9uZ2l0dWRlOiBsb25naXR1ZGUsXG4gICAgICBjb29yZFR5cGU6IFwiZ2NqMDJcIixcbiAgICAgIGluY2x1ZGVQb2lJbmZvOiB0cnVlLFxuICAgICAgc3VjY2VzczogKHJldCkgPT4ge1xuICAgICAgICBpZiAocmV0LmNpdHkpIHtcbiAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9uID0gcmV0LmNpdHlcbiAgICAgICAgICB0aGlzLmdldFdlYXRoZXIocmV0LmNpdHkpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbiA9ICfmnKrnn6Xln47luIInXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBmYWlsOiAoZXJyb21zZywgZXJyb2NvZGUpID0+IHtcbiAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbiA9ICfmn6Xor6Lln47luILlpLHotKUnXG4gICAgICB9XG4gICAgfSlcbiAgfSxcbiAgZ2V0V2VhdGhlcihjaXR5KSB7XG4gICAgY29uc3QgY2l0eURhdGEgPSBjaXR5SnNvbi5maW5kKGl0ZW0gPT4gaXRlbS5jaXR5WmggPT09IGNpdHkuc2xpY2UoMCwgLTEpKVxuICAgIGlmIChjaXR5RGF0YSkge1xuICAgICAgY29uc3QgY2l0eUNvZGUgPSBjaXR5RGF0YS5pZC5zbGljZSgyKVxuICAgICAgZmV0Y2guZmV0Y2goe1xuICAgICAgICB1cmw6ICdodHRwOi8vdC53ZWF0aGVyLnNvanNvbi5jb20vYXBpL3dlYXRoZXIvY2l0eS8nICsgY2l0eUNvZGUsXG4gICAgICAgIHJlc3BvbnNlVHlwZTogJ3RleHQnLFxuICAgICAgICBzdWNjZXNzOiAocmVzKSA9PiB7XG4gICAgICAgICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmVzLmRhdGEpXG4gICAgICAgICAgaWYgKGRhdGEuc3RhdHVzID09PSAyMDApIHtcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEudGVtcGVyYXR1cmUgPSBkYXRhLmRhdGEud2VuZHVcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEuZGV0YWlsc1swXS52YWx1ZSA9IGRhdGEuZGF0YS5zaGlkdVxuICAgICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzWzFdLnZhbHVlID0gZGF0YS5kYXRhLmZvcmVjYXN0WzBdLmZ4ICsgJy8nICsgZGF0YS5kYXRhLmZvcmVjYXN0WzBdLmZsXG4gICAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmRldGFpbHNbMl0udmFsdWUgPSBkYXRhLmRhdGEuZm9yZWNhc3RbMF0udHlwZVxuICAgICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzWzNdLnZhbHVlID0gZGF0YS5kYXRhLnF1YWxpdHlcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIGZhaWw6IGZ1bmN0aW9uKGRhdGEsIGNvZGUpIHtcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9XG4gIH1cbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4ud2VhdGhlci1wYWdlIHtcbiAgZmxleDogMTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzAwN2JmZiwgIzY2YjJmZik7XG4gIHBhZGRpbmc6IDQwcHggMjBweDtcbn1cblxuLmhlYWRlciB7XG4gIHdpZHRoOiAxMDAlO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLmxvY2F0aW9uIHtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogODBweDtcbn1cblxuLmxvY2F0aW9uLWljb24ge1xuICB3aWR0aDogMzJweDtcbiAgaGVpZ2h0OiAzMnB4O1xuICBtYXJnaW4tcmlnaHQ6IDEwcHg7XG59XG5cbi5sb2NhdGlvbi10ZXh0IHtcbiAgZm9udC1zaXplOiAzNnB4O1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLnRlbXBlcmF0dXJlIHtcbiAgZm9udC1zaXplOiAxODBweDtcbiAgZm9udC13ZWlnaHQ6IDIwMDtcbiAgY29sb3I6ICNmZmZmZmY7XG59XG5cbi5kYXRlIHtcbiAgZm9udC1zaXplOiAzMnB4O1xuICBjb2xvcjogI2ZmZmZmZjtcbiAgbWFyZ2luLXRvcDogMTBweDtcbiAgbWFyZ2luLWJvdHRvbTogODBweDtcbn1cblxuLmRldGFpbHMtY2FyZCB7XG4gIHdpZHRoOiAxMDAlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSk7XG4gIGJvcmRlci1yYWRpdXM6IDMwcHg7XG4gIHBhZGRpbmc6IDQwcHggMjBweDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDtcbn1cblxuLmRldGFpbC1pdGVtIHtcbiAgd2lkdGg6IDUwJTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogNDBweDtcbn1cblxuLmRldGFpbC1pY29uIHtcbiAgd2lkdGg6IDY0cHg7XG4gIGhlaWdodDogNjRweDtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcbn1cblxuLmRldGFpbC1sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICM2NjY2NjY7XG59XG5cbi5kZXRhaWwtdmFsdWUge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjMzMzMzMzO1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgbWFyZ2luLXRvcDogNXB4O1xufVxuPC9zdHlsZT5cbiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi53YWxscGFwZXItaW1hZ2VcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDAlXCIsXG4gICAgXCJvYmplY3RGaXRcIjogXCJjb3ZlclwiXG4gIH0sXG4gIFwiLmJvdHRvbS1uYXZcIjoge1xuICAgIFwicG9zaXRpb25cIjogXCJmaXhlZFwiLFxuICAgIFwiYm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJsZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyVG9wU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZWVlZWVlXCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwicm93XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWFyb3VuZFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLm5hdi1pdGVtXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJmbGV4R3Jvd1wiOiAxLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjQ4cHhcIixcbiAgICBcImhlaWdodFwiOiBcIjQ4cHhcIlxuICB9LFxuICBcIi5sYWJlbFwiOiB7XG4gICAgXCJtYXJnaW5Ub3BcIjogXCI0cHhcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiLFxuICAgIFwiY29sb3JcIjogXCIjODg4ODg4XCJcbiAgfSxcbiAgXCIuYWN0aXZlXCI6IHtcbiAgICBcImNvbG9yXCI6IFwiIzAwN2JmZlwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIuaG9tZS1jb250YWluZXJcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmN2Y4ZmFcIlxuICB9LFxuICBcIi5oZWFkZXItdGl0bGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI0OHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjQwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5zZWN0aW9uXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjMwcHhcIlxuICB9LFxuICBcIi5zZWN0aW9uLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzJweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi50b29sLWdyaWRcIjoge1xuICAgIFwiZmxleFdyYXBcIjogXCJ3cmFwXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIlxuICB9LFxuICBcIi50b29sLWl0ZW1cIjoge1xuICAgIFwid2lkdGhcIjogXCI0OCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEyMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1iZXR3ZWVuXCJcbiAgfSxcbiAgXCIudG9vbC1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNjRweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNjRweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIudG9vbC1uYW1lXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCJcbiAgfSxcbiAgXCIuZGV2aWNlLWluZm8tY2FyZFwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmRldmljZS1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiODBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiODBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIuZGV2aWNlLWRldGFpbHNcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLmRldmljZS1tb2RlbFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzAwN2JmZlwiXG4gIH0sXG4gIFwiLmRldmljZS1sYWJlbFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzg4ODg4OFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIubWUtcGFnZVwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjdmOGZhXCJcbiAgfSxcbiAgXCIudXNlci1pbmZvLWNhcmRcIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjQwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5hdmF0YXJcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMjBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTIwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjYwcHhcIixcbiAgICBcIm1hcmdpblJpZ2h0XCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLnVzZXItZGV0YWlsc1wiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIudXNlci1uYW1lXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzZweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiXG4gIH0sXG4gIFwiLnVzZXItaWRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM4ODg4ODhcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5pY3AtaW5mb1wiOiB7XG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1iZXR3ZWVuXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyVG9wU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZjJmMmYyXCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjIwcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2Y3ZjhmYVwiXG4gIH0sXG4gIFwiLmljcC1sYWJlbFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2NjY2NlwiXG4gIH0sXG4gIFwiLmljcC12YWx1ZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2NjY2NlwiXG4gIH0sXG4gIFwiLm1lbnUtbGlzdFwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCJcbiAgfSxcbiAgXCIubWVudS1pdGVtXCI6IHtcbiAgICBcImhlaWdodFwiOiBcIjExMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjQwcHhcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2YyZjJmMlwiXG4gIH0sXG4gIFwiLml0ZW0tbGVmdFwiOiB7XG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaXRlbS1yaWdodFwiOiB7XG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaXRlbS1pY29uXCI6IHtcbiAgICBcIm9iamVjdEZpdFwiOiBcImNvbnRhaW5cIixcbiAgICBcIndpZHRoXCI6IFwiNDBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuaXRlbS10ZXh0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzBweFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCJcbiAgfSxcbiAgXCIuaXRlbS1zdWJ0ZXh0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjODg4ODg4XCJcbiAgfSxcbiAgXCIuYXJyb3ctaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjMycHhcIixcbiAgICBcImhlaWdodFwiOiBcIjMycHhcIixcbiAgICBcIm9wYWNpdHlcIjogMC4zXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIucXVvdGVzLXBhZ2VcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLnBhZ2UtdGl0bGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI0OHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIzMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuaW1hZ2UtZ3JpZFwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJjb2x1bW5zXCI6IDEsXG4gICAgXCJjb2x1bW5HYXBcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5pbWFnZS1jYXJkXCI6IHtcbiAgICBcImJyZWFrSW5zaWRlXCI6IFwiYXZvaWRcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5xdW90ZS1pbWFnZVwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIwcHhcIixcbiAgICBcIm92ZXJmbG93XCI6IFwiaGlkZGVuXCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi53ZWF0aGVyLXBhZ2VcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYmFja2dyb3VuZFwiOiBcIntcXFwidmFsdWVzXFxcIjpbe1xcXCJ0eXBlXFxcIjpcXFwibGluZWFyR3JhZGllbnRcXFwiLFxcXCJkaXJlY3Rpb25zXFxcIjpbXFxcInRvXFxcIixcXFwiYm90dG9tXFxcIl0sXFxcInZhbHVlc1xcXCI6W1xcXCIjMDA3YmZmXFxcIixcXFwiIzY2YjJmZlxcXCJdfV19XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLmhlYWRlclwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLmxvY2F0aW9uXCI6IHtcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjgwcHhcIlxuICB9LFxuICBcIi5sb2NhdGlvbi1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMzJweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMzJweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIubG9jYXRpb24tdGV4dFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjM2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLnRlbXBlcmF0dXJlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMTgwcHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCIyMDBcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLmRhdGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzMnB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjEwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjgwcHhcIlxuICB9LFxuICBcIi5kZXRhaWxzLWNhcmRcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCJyZ2JhKDI1NSwyNTUsMjU1LDAuOSlcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJmbGV4V3JhcFwiOiBcIndyYXBcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYXJvdW5kXCJcbiAgfSxcbiAgXCIuZGV0YWlsLWl0ZW1cIjoge1xuICAgIFwid2lkdGhcIjogXCI1MCVcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5kZXRhaWwtaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjY0cHhcIixcbiAgICBcImhlaWdodFwiOiBcIjY0cHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5kZXRhaWwtbGFiZWxcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIlxuICB9LFxuICBcIi5kZXRhaWwtdmFsdWVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCI1cHhcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwiLmFwcC1zaGVsbFwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMTIwcHhcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcImJvdHRvbS1uYXZcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJuYXYtaXRlbVwiXG4gICAgICBdLFxuICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRhYkxpc3R9LFxuICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMub25UYWJDbGljayh0aGlzLiRpZHgsZXZ0KX1cbiAgICAgIH0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwic3JjXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jdXJyZW50SW5kZXg9PXRoaXMuJGlkeD90aGlzLiRpdGVtLnNlbGVjdGVkSWNvbjp0aGlzLiRpdGVtLmljb259XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImljb25cIlxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udGV4dH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gWydsYWJlbCcsIHRoaXMuY3VycmVudEluZGV4PT10aGlzLiRpZHg/J2FjdGl2ZSc6JyddfVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcImhvbWUtY29udGFpbmVyXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgXCJ2YWx1ZVwiOiBcIueZvuWuneeusVwiXG4gICAgICB9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImhlYWRlci10aXRsZVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJzZWN0aW9uXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuW3peWFt+WMhVwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInNlY3Rpb24tdGl0bGVcIlxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInRvb2wtZ3JpZFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwidG9vbC1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRvb2xMaXN0fSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vblRvb2xDbGljayh0aGlzLiRpdGVtLGV2dCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uaWNvbn1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwidG9vbC1pY29uXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLm5hbWV9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInRvb2wtbmFtZVwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJzZWN0aW9uXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaIkeeahOaJi+acuuS/oeaBr1wiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInNlY3Rpb24tdGl0bGVcIlxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldmljZS1pbmZvLWNhcmRcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9wb3dlcnNhdmUtZGV2aWNlLnBuZ1wiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldmljZS1pY29uXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV2aWNlLWRldGFpbHNcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5kZXZpY2VJbmZvLm1vZGVsfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJkZXZpY2UtbW9kZWxcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuiuvuWkh+Wei+WPt1wiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImRldmljZS1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcIm1lLXBhZ2VcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJ1c2VyLWluZm8tY2FyZFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3VzZXItbm0ucG5nXCJcbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiYXZhdGFyXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJ1c2VyLWRldGFpbHNcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy51c2VySW5mby5uYW1lfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJ1c2VyLW5hbWVcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgJ0lEOiAnICsgKHRoaXMudXNlckluZm8uaWQpfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJ1c2VyLWlkXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaWNwLWluZm9cIlxuICAgICAgXSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInZhbHVlXCI6IFwi5aSH5qGI5Y+3XCJcbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNwLWxhYmVsXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmljcH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNwLXZhbHVlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIm1lbnUtbGlzdFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJtZW51LWl0ZW1cIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLm1lbnVJdGVtc30sXG4gICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uSXRlbUNsaWNrKHRoaXMuJGl0ZW0uaWQsZXZ0KX1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJpdGVtLWxlZnRcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLmljb259XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIml0ZW0taWNvblwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS50ZXh0fVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpdGVtLXRleHRcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiaXRlbS1yaWdodFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLnN1YnRleHR9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIml0ZW0tc3VidGV4dFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uc3VidGV4dH1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9sc2ljb24tLXJpZ2h0LW91dGxpbmUucG5nXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiYXJyb3ctaWNvblwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICEodGhpcy4kaXRlbS5zdWJ0ZXh0KX1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwicXVvdGVzLXBhZ2VcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICBcImF0dHJcIjoge1xuICAgICAgICBcInZhbHVlXCI6IFwi5q2j6IO96YeP6K+t5b2VXCJcbiAgICAgIH0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwicGFnZS10aXRsZVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaW1hZ2UtZ3JpZFwiXG4gICAgICBdLFxuICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICBcInNjcm9sbGJvdHRvbVwiOiBcImxvYWRNb3JlRGF0YVwiXG4gICAgICB9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJsaXN0LWl0ZW1cIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2UtY2FyZFwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaW1hZ2VMaXN0fSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiaW1hZ2UtY2FyZFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IFwic2hvd1JhbmRvbVF1b3RlXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwic3JjXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5zcmN9LFxuICAgICAgICAgICAgICAgICAgICBcInJlc2l6ZU1vZGVcIjogXCJjb3ZlclwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInF1b3RlLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwid2VhdGhlci1wYWdlXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaGVhZGVyXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImxvY2F0aW9uXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwic3JjXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1sb2NhdGlvbi5wbmdcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJsb2NhdGlvbi1pY29uXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9ufVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJsb2NhdGlvbi10ZXh0XCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMud2VhdGhlckRhdGEudGVtcGVyYXR1cmUpICsgJ8KwQyd9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInRlbXBlcmF0dXJlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLndlYXRoZXJEYXRhLmRhdGV9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRhdGVcIlxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiZGV0YWlscy1jYXJkXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldGFpbC1pdGVtXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzfSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInNyY1wiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uaWNvbn1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV0YWlsLWljb25cIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldGFpbC1sYWJlbFwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS52YWx1ZX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV0YWlsLXZhbHVlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH1cbiAgXVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcInR5cGVcIjogXCJkaXZcIixcbiAgXCJhdHRyXCI6IHt9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJhcHAtc2hlbGxcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJibG9ja1wiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuY3VycmVudFZpZXc9PT0naG9tZSd9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJob21lLXZpZXdcIixcbiAgICAgICAgICBcImF0dHJcIjoge31cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAodGhpcy5jdXJyZW50Vmlldz09PSd3ZWF0aGVyJykmJiEodGhpcy5jdXJyZW50Vmlldz09PSdob21lJyl9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ3ZWF0aGVyLXZpZXdcIixcbiAgICAgICAgICBcImF0dHJcIjoge31cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAodGhpcy5jdXJyZW50Vmlldz09PSdxdW90ZXMnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J2hvbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3dlYXRoZXInKX0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInF1b3Rlcy12aWV3XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gKHRoaXMuY3VycmVudFZpZXc9PT0nbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J2hvbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3dlYXRoZXInKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3F1b3RlcycpfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwibWUtdmlld1wiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJib3R0b20tbmF2XCIsXG4gICAgICBcImF0dHJcIjoge1xuICAgICAgICBcImN1cnJlbnRJbmRleFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuY3VycmVudEluZGV4fVxuICAgICAgfSxcbiAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgXCJjaGFuZ2VcIjogXCJoYW5kbGVOYXZDaGFuZ2VcIlxuICAgICAgfVxuICAgIH1cbiAgXVxufSIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC9ib3R0b20tbmF2JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9Y29tcCZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXBcIilcbn0pO1xuOyIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC9ob21lLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L21lLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L3F1b3Rlcy12aWV3JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9Y29tcCZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXBcIilcbn0pO1xuOyIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC93ZWF0aGVyLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsInJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT1ib3R0b20tbmF2XCIpXG5yZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3V4LWxvYWRlci5qcz9jd2Q9L1VzZXJzL3dqZi9EZXNrdG9wL1lMVC9xdWljay1hcHAvd2VhdGhlci93ZWF0aGVyJnR5cGU9aW1wb3J0IS4uLy4uL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD91eFR5cGU9Y29tcCZuYW1lPWhvbWUtdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXIvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT13ZWF0aGVyLXZpZXdcIilcbnJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vY29tcG9uZW50cy92aWV3cy9RdW90ZXMvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT1xdW90ZXMtdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P3V4VHlwZT1jb21wJm5hbWU9bWUtdmlld1wiKVxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYWNjZXNzLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1wYWdlXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2luZGV4JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZpbXBvcnROYW1lc1tdPWJvdHRvbS1uYXYsaW1wb3J0TmFtZXNbXT1ob21lLXZpZXcsaW1wb3J0TmFtZXNbXT13ZWF0aGVyLXZpZXcsaW1wb3J0TmFtZXNbXT1xdW90ZXMtdmlldyxpbXBvcnROYW1lc1tdPW1lLXZpZXdcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbn0pO1xuJGFwcF9ib290c3RyYXAkKCdAYXBwLWNvbXBvbmVudC9pbmRleCcseyBwYWNrYWdlclZlcnNpb246IFFVSUNLQVBQX1RPT0xLSVRfVkVSU0lPTiB9KTsiXSwibmFtZXMiOlsicHJpdmF0ZSIsImN1cnJlbnRWaWV3IiwiY3VycmVudEluZGV4Iiwidmlld01hcCIsImhhbmRsZU5hdkNoYW5nZSIsImV2dCIsImRldGFpbCIsImluZGV4IiwicHJvcHMiLCJkZWZhdWx0IiwiZGF0YSIsInRhYkxpc3QiLCJ0aWQiLCJ0ZXh0IiwiaWNvbiIsInNlbGVjdGVkSWNvbiIsIm9uVGFiQ2xpY2siLCIkZW1pdCIsIl9zeXN0ZW0iLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsImUiLCJfX2VzTW9kdWxlIiwiX2RlZmF1bHQiLCJleHBvcnRzIiwidG9vbExpc3QiLCJpZCIsIm5hbWUiLCJkZXZpY2VJbmZvIiwibW9kZWwiLCJvblRvb2xDbGljayIsInRvb2wiLCJyb3V0ZXIiLCJwdXNoIiwidXJpIiwiX3N5c3RlbTIiLCJ1c2VySW5mbyIsImF2YXRhciIsImljcCIsIm1lbnVJdGVtcyIsInN1YnRleHQiLCJvbkl0ZW1DbGljayIsInByb21wdCIsInNob3dUb2FzdCIsIm1lc3NhZ2UiLCJpbWFnZUxpc3QiLCJzcmMiLCJjbGFzc2ljUXVvdGVzIiwic2hvd1JhbmRvbVF1b3RlIiwicmFuZG9tSW5kZXgiLCJNYXRoIiwiZmxvb3IiLCJyYW5kb20iLCJsZW5ndGgiLCJyYW5kb21RdW90ZSIsInNob3dEaWFsb2ciLCJ0aXRsZSIsImJ1dHRvbnMiLCJjb2xvciIsInN1Y2Nlc3MiLCJjb25zb2xlIiwibG9nIiwiY2FuY2VsIiwiX2NpdHlfY24iLCJ3ZWF0aGVyRGF0YSIsImxvY2F0aW9uIiwidGVtcGVyYXR1cmUiLCJkYXRlIiwiZGV0YWlscyIsImxhYmVsIiwidmFsdWUiLCJvbkluaXQiLCJnZXRGb3JtYXR0ZWREYXRlIiwiZ2V0R2VvIiwiZGF5cyIsInRvZGF5IiwiRGF0ZSIsImRheU9mV2VlayIsImdldERheSIsInllYXIiLCJnZXRGdWxsWWVhciIsIm1vbnRoIiwiZ2V0TW9udGgiLCJzbGljZSIsImRheSIsImdldERhdGUiLCJnZW9sb2NhdGlvbiIsImdldExvY2F0aW9uIiwicmV2ZXJzZUdlb2NvZGVRdWVyeSIsImxhdGl0dWRlIiwibG9uZ2l0dWRlIiwiZmFpbCIsImNvZGUiLCJjb29yZFR5cGUiLCJpbmNsdWRlUG9pSW5mbyIsInJldCIsImNpdHkiLCJnZXRXZWF0aGVyIiwiZXJyb21zZyIsImVycm9jb2RlIiwiY2l0eURhdGEiLCJjaXR5SnNvbiIsImZpbmQiLCJpdGVtIiwiY2l0eVpoIiwiY2l0eUNvZGUiLCJmZXRjaCIsInVybCIsInJlc3BvbnNlVHlwZSIsInJlcyIsIkpTT04iLCJwYXJzZSIsInN0YXR1cyIsIndlbmR1Iiwic2hpZHUiLCJmb3JlY2FzdCIsImZ4IiwiZmwiLCJ0eXBlIiwicXVhbGl0eSJdLCJzb3VyY2VSb290IjoiIn0=