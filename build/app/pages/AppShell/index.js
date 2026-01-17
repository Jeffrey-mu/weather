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
var _system2 = _interopRequireDefault($app_require$("@app-module/system.device"));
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
  onInit() {
    this.getDeviceInfo();
  },
  getDeviceInfo() {
    const that = this;
    if (_system2.default && typeof _system2.default.getInfo === 'function') {
      _system2.default.getInfo({
        success: function (data) {
          that.deviceInfo = {
            model: data.model || data.brand || '未知设备'
          };
        },
        fail: function (data, code) {
          console.log(`getDeviceInfo fail, code = ${code}`);
        }
      });
    }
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
var _system3 = _interopRequireDefault($app_require$("@app-module/system.shortcut"));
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
  addToDesktop() {
    if (!_system3.default) {
      _system2.default.showToast({
        message: '当前环境不支持添加桌面'
      });
      return;
    }
    if (typeof _system3.default.hasInstalled === 'function') {
      _system3.default.hasInstalled({
        success: ret => {
          if (ret && ret.installed) {
            _system2.default.showToast({
              message: '已添加到桌面'
            });
            return;
          }
          this.installShortcut();
        },
        fail: () => {
          this.installShortcut();
        }
      });
      return;
    }
    this.installShortcut();
  },
  installShortcut() {
    if (typeof _system3.default.install !== 'function') {
      _system2.default.showToast({
        message: '当前版本不支持添加桌面'
      });
      return;
    }
    _system3.default.install({
      success: () => {
        _system2.default.showToast({
          message: '已添加到桌面'
        });
      },
      fail: (data, code) => {
        _system2.default.showToast({
          message: `添加失败(${code})`
        });
      }
    });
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
        _system.default.push({
          uri: '/app/pages/Feedback'
        });
        break;
      case 'help':
        _system.default.push({
          uri: '/app/pages/Help'
        });
        break;
      case 'desktop':
        this.addToDesktop();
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
  ".home": {
    "flex": 1,
    "width": "100%",
    "flexDirection": "column",
    "backgroundColor": "#f7f9fc"
  },
  ".hero": {
    "width": "100%",
    "paddingTop": "70px",
    "paddingRight": "40px",
    "paddingBottom": "34px",
    "paddingLeft": "40px",
    "borderBottomLeftRadius": "70px",
    "borderBottomRightRadius": "70px",
    "backgroundColor": "#4a90e2"
  },
  ".hero-bg": {
    "position": "absolute",
    "top": "0px",
    "left": "0px",
    "right": "0px",
    "bottom": "0px",
    "borderBottomLeftRadius": "70px",
    "borderBottomRightRadius": "70px",
    "backgroundColor": "#4a90e2",
    "opacity": 1
  },
  ".hero-top": {
    "flexDirection": "column"
  },
  ".hero-badge": {
    "height": "44px",
    "paddingTop": "0px",
    "paddingRight": "16px",
    "paddingBottom": "0px",
    "paddingLeft": "16px",
    "borderRadius": "22px",
    "backgroundColor": "rgba(255,255,255,0.18)",
    "alignSelf": "flex-start",
    "justifyContent": "center",
    "marginBottom": "16px"
  },
  ".hero-badge-text": {
    "color": "rgba(255,255,255,0.92)",
    "fontSize": "22px",
    "letterSpacing": "1px"
  },
  ".hero-title": {
    "color": "#ffffff",
    "fontSize": "60px",
    "fontWeight": "bold"
  },
  ".hero-sub": {
    "color": "rgba(255,255,255,0.92)",
    "fontSize": "28px",
    "marginTop": "14px"
  },
  ".device-card": {
    "marginTop": "34px",
    "backgroundColor": "rgba(255,255,255,0.14)",
    "borderRadius": "32px",
    "paddingTop": "28px",
    "paddingRight": "28px",
    "paddingBottom": "28px",
    "paddingLeft": "28px",
    "justifyContent": "space-between",
    "alignItems": "center",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.18)",
    "borderRightColor": "rgba(255,255,255,0.18)",
    "borderBottomColor": "rgba(255,255,255,0.18)",
    "borderLeftColor": "rgba(255,255,255,0.18)"
  },
  ".device-left": {
    "alignItems": "center"
  },
  ".device-icon-wrap": {
    "width": "72px",
    "height": "72px",
    "borderRadius": "36px",
    "backgroundColor": "rgba(255,255,255,0.22)",
    "justifyContent": "center",
    "alignItems": "center",
    "marginRight": "18px"
  },
  ".device-icon": {
    "width": "44px",
    "height": "44px",
    "objectFit": "contain"
  },
  ".device-meta": {
    "flexDirection": "column"
  },
  ".device-model": {
    "color": "#ffffff",
    "fontSize": "34px",
    "fontWeight": "bold"
  },
  ".device-label": {
    "color": "rgba(255,255,255,0.85)",
    "fontSize": "24px",
    "marginTop": "6px"
  },
  ".device-right": {
    "alignItems": "center"
  },
  ".device-chip": {
    "height": "46px",
    "paddingTop": "0px",
    "paddingRight": "18px",
    "paddingBottom": "0px",
    "paddingLeft": "18px",
    "borderRadius": "23px",
    "backgroundColor": "rgba(255,255,255,0.18)",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".device-chip-text": {
    "color": "rgba(255,255,255,0.92)",
    "fontSize": "24px"
  },
  ".section": {
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "40px",
    "paddingLeft": "30px"
  },
  ".section-head": {
    "paddingTop": "0px",
    "paddingRight": "10px",
    "paddingBottom": "0px",
    "paddingLeft": "10px",
    "justifyContent": "space-between",
    "marginBottom": "18px"
  },
  ".section-title": {
    "fontSize": "34px",
    "fontWeight": "bold",
    "color": "#1a202c"
  },
  ".section-desc": {
    "fontSize": "24px",
    "color": "#718096"
  },
  ".tool-grid": {
    "width": "100%",
    "flexDirection": "column"
  },
  ".tool-item": {
    "backgroundColor": "#ffffff",
    "borderRadius": "26px",
    "paddingTop": "26px",
    "paddingRight": "22px",
    "paddingBottom": "26px",
    "paddingLeft": "22px",
    "marginBottom": "18px",
    "alignItems": "center",
    "justifyContent": "space-between",
    "boxShadow": "0 12px 24px rgba(0, 0, 0, 0.05)"
  },
  ".tool-icon-wrap": {
    "width": "76px",
    "height": "76px",
    "borderRadius": "22px",
    "backgroundColor": "#f0f5ff",
    "justifyContent": "center",
    "alignItems": "center",
    "marginRight": "18px"
  },
  ".tool-icon": {
    "width": "50px",
    "height": "50px",
    "objectFit": "contain"
  },
  ".tool-info": {
    "flex": 1,
    "flexDirection": "column"
  },
  ".tool-name": {
    "fontSize": "30px",
    "color": "#2d3748",
    "fontWeight": "bold"
  },
  ".tool-sub": {
    "fontSize": "24px",
    "color": "#a0aec0",
    "marginTop": "8px"
  },
  ".tool-arrow": {
    "width": "40px",
    "height": "40px",
    "borderRadius": "20px",
    "backgroundColor": "#f7fafc",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".tool-arrow-text": {
    "fontSize": "34px",
    "color": "#a0aec0",
    "marginTop": "-2px"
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
    "home"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "hero"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "hero-bg"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "hero-top"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "hero-badge"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "TOOLBOX"
                  },
                  "classList": [
                    "hero-badge-text"
                  ]
                }
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "百宝箱"
              },
              "classList": [
                "hero-title"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "常用工具一站直达"
              },
              "classList": [
                "hero-sub"
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "device-card"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "device-left"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "device-icon-wrap"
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
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "device-meta"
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
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "device-right"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "device-chip"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "已连接"
                      },
                      "classList": [
                        "device-chip-text"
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
        "section"
      ],
      "children": [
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
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "tool-icon-wrap"
                  ],
                  "children": [
                    {
                      "type": "image",
                      "attr": {
                        "src": function () {return this.$item.icon}
                      },
                      "classList": [
                        "tool-icon"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "tool-info"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.$item.name}
                      },
                      "classList": [
                        "tool-name"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": "快速打开"
                      },
                      "classList": [
                        "tool-sub"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "tool-arrow"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "›"
                      },
                      "classList": [
                        "tool-arrow-text"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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SUFBQUUsS0FBQSxHQUFBNUUsSUFBQSxDQUFBQSxJQUFBLENBQUFxSCxRQUFBLElBQUFDLEVBQUEsU0FBQXRILElBQUEsQ0FBQUEsSUFBQSxDQUFBcUgsUUFBQSxJQUFBRSxFQUFBO1lBQ0EsS0FBQWpELFdBQUEsQ0FBQUksT0FBQSxJQUFBRSxLQUFBLEdBQUE1RSxJQUFBLENBQUFBLElBQUEsQ0FBQXFILFFBQUEsSUFBQUcsSUFBQTtZQUNBLEtBQUFsRCxXQUFBLENBQUFJLE9BQUEsSUFBQUUsS0FBQSxHQUFBNUUsSUFBQSxDQUFBQSxJQUFBLENBQUF5SCxPQUFBO1VBQ0E7UUFDQTtRQUNBN0YsSUFBQSxXQUFBQSxDQUFBNUIsSUFBQSxFQUFBNkIsSUFBQSxHQUNBO01BQ0E7SUFDQTtFQUNBO0FBQ0EsRzs7Ozs7Ozs7OztBQy9IQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQ3ZDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQzlNQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQ2pHQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEM7Ozs7Ozs7Ozs7QUNqQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9CQUFvQixhQUFhLG9HQUFvRyxFQUFFO0FBQ3ZJO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtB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QW1qQztBQUM5a0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxtQkFBTyxDQUFDLDJ4QkFBMFk7QUFDdGIsaUNBQWlDLG1CQUFPLENBQUMsc2tDQUF1aUI7QUFDaGxCLENBQUM7QUFDRCxDOzs7Ozs7Ozs7OztBQ1RBLG1CQUFtQixtQkFBTyxDQUFDLGdsRUFBbWpDO0FBQzlrQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esb0NBQW9DLG1CQUFPLENBQUMsNHhCQUEwWTtBQUN0YixpQ0FBaUMsbUJBQU8sQ0FBQyx1a0NBQXVpQjtBQUNobEIsQ0FBQztBQUNELEM7Ozs7Ozs7Ozs7Ozs7Ozs7O1VDVkE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7Ozs7O0FDdEJBLG1CQUFPLENBQUMsMmtCQUF1UztBQUMvUyxtQkFBTyxDQUFDLDJrQkFBdVM7QUFDL1MsbUJBQU8sQ0FBQyx1bEJBQTZTO0FBQ3JULG1CQUFPLENBQUMsbWxCQUEyUztBQUNuVCxtQkFBTyxDQUFDLG1rQkFBbVM7QUFDM1MsbUJBQW1CLG1CQUFPLENBQUMsODNFQUErc0M7QUFDMXVDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyxrZ0NBQStmO0FBQzNpQixpQ0FBaUMsbUJBQU8sQ0FBQyxvakNBQThoQjtBQUN2a0IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9BcHBTaGVsbC9pbmRleC51eD84Y2NjIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/MGViYyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD8zMTAwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9NZS9pbmRleC51eD9jMzczIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9RdW90ZXMvaW5kZXgudXg/NjU4ZiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvV2VhdGhlci9pbmRleC51eD82ODI5Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/NGY0OCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD82MjliIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9NZS9pbmRleC51eD8wMTA1Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9RdW90ZXMvaW5kZXgudXg/ZDFmZCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvV2VhdGhlci9pbmRleC51eD81OGQwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvQXBwU2hlbGwvaW5kZXgudXg/NjRhNyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvQm90dG9tTmF2L2luZGV4LnV4Pzk4OTciLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL0hvbWUvaW5kZXgudXg/NGUwMyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvTWUvaW5kZXgudXg/ZmJmYiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvUXVvdGVzL2luZGV4LnV4P2JhYzkiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXIvaW5kZXgudXg/ODVjZiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL0FwcFNoZWxsL2luZGV4LnV4P2JhYmUiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL0JvdHRvbU5hdi9pbmRleC51eD84Y2ZjIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9Ib21lL2luZGV4LnV4P2UyNDIiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P2ZiYzAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1F1b3Rlcy9pbmRleC51eD9lNWI4Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4PzYyM2EiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9BcHBTaGVsbC9pbmRleC51eD8xYWVlIl0sInNvdXJjZXNDb250ZW50IjpbIjxpbXBvcnQgbmFtZT1cImJvdHRvbS1uYXZcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL0JvdHRvbU5hdlwiPjwvaW1wb3J0PlxuPGltcG9ydCBuYW1lPVwiaG9tZS12aWV3XCIgc3JjPVwiLi4vLi4vY29tcG9uZW50cy92aWV3cy9Ib21lXCI+PC9pbXBvcnQ+XG48aW1wb3J0IG5hbWU9XCJ3ZWF0aGVyLXZpZXdcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXJcIj48L2ltcG9ydD5cbjxpbXBvcnQgbmFtZT1cInF1b3Rlcy12aWV3XCIgc3JjPVwiLi4vLi4vY29tcG9uZW50cy92aWV3cy9RdW90ZXNcIj48L2ltcG9ydD5cbjxpbXBvcnQgbmFtZT1cIm1lLXZpZXdcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL3ZpZXdzL01lXCI+PC9pbXBvcnQ+XG5cbjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImFwcC1zaGVsbFwiPlxuICAgIDwhLS0g5Yqo5oCB5YaF5a655Yy65Z+fIC0tPlxuICAgIDxibG9jayBpZj1cInt7Y3VycmVudFZpZXcgPT09ICdob21lJ319XCI+XG4gICAgICA8aG9tZS12aWV3PjwvaG9tZS12aWV3PlxuICAgIDwvYmxvY2s+XG4gICAgPGJsb2NrIGVsaWY9XCJ7e2N1cnJlbnRWaWV3ID09PSAnd2VhdGhlcid9fVwiPlxuICAgICAgPHdlYXRoZXItdmlldz48L3dlYXRoZXItdmlldz5cbiAgICA8L2Jsb2NrPlxuICAgIDxibG9jayBlbGlmPVwie3tjdXJyZW50VmlldyA9PT0gJ3F1b3Rlcyd9fVwiPlxuICAgICAgPHF1b3Rlcy12aWV3PjwvcXVvdGVzLXZpZXc+XG4gICAgPC9ibG9jaz5cbiAgICA8YmxvY2sgZWxpZj1cInt7Y3VycmVudFZpZXcgPT09ICdtZSd9fVwiPlxuICAgICAgPG1lLXZpZXc+PC9tZS12aWV3PlxuICAgIDwvYmxvY2s+XG5cbiAgICA8IS0tIOWbuuWumueahOW6lemDqOWvvOiIqiAtLT5cbiAgICA8Ym90dG9tLW5hdiBjdXJyZW50LWluZGV4PVwie3tjdXJyZW50SW5kZXh9fVwiIG9uY2hhbmdlPVwiaGFuZGxlTmF2Q2hhbmdlXCI+PC9ib3R0b20tbmF2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG4gIGV4cG9ydCBkZWZhdWx0IHtcbiAgICBwcml2YXRlOiB7XG4gICAgICBjdXJyZW50VmlldzogJ2hvbWUnLFxuICAgICAgY3VycmVudEluZGV4OiAwLFxuICAgICAgdmlld01hcDogWydob21lJywgJ3dlYXRoZXInLCAncXVvdGVzJywgJ21lJ11cbiAgICB9LFxuICAgIGhhbmRsZU5hdkNoYW5nZShldnQpIHtcbiAgICAgIHRoaXMuY3VycmVudFZpZXcgPSB0aGlzLnZpZXdNYXBbZXZ0LmRldGFpbC5pbmRleF07XG4gICAgICB0aGlzLmN1cnJlbnRJbmRleCA9IGV2dC5kZXRhaWwuaW5kZXg7XG4gICAgfVxuICB9XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4gIC5hcHAtc2hlbGwge1xuICAgIGZsZXg6IDE7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBwYWRkaW5nLWJvdHRvbTogMTIwcHg7IC8qIOe7meW6lemDqOWvvOiIqueVmeWHuuepuumXtCAqL1xuICB9XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiYm90dG9tLW5hdlwiPlxuICAgIDxkaXYgY2xhc3M9XCJuYXYtaXRlbVwiIGZvcj1cInt7dGFiTGlzdH19XCIgb25jbGljaz1cIm9uVGFiQ2xpY2soJGlkeClcIj5cbiAgICAgIDxpbWFnZSBjbGFzcz1cImljb25cIiBzcmM9XCJ7eyBjdXJyZW50SW5kZXggPT0gJGlkeCA/ICRpdGVtLnNlbGVjdGVkSWNvbiA6ICRpdGVtLmljb24gfX1cIj48L2ltYWdlPlxuICAgICAgPHRleHQgY2xhc3M9XCJsYWJlbCB7eyBjdXJyZW50SW5kZXggPT0gJGlkeCA/ICdhY3RpdmUnIDogJycgfX1cIj57eyRpdGVtLnRleHR9fTwvdGV4dD5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuZXhwb3J0IGRlZmF1bHQge1xuICBwcm9wczoge1xuICAgIGN1cnJlbnRJbmRleDoge1xuICAgICAgZGVmYXVsdDogMCxcbiAgICB9LFxuICB9LFxuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICB0YWJMaXN0OiBbXG4gICAgICAgIHtcbiAgICAgICAgICB0aWQ6ICdob21lJyxcbiAgICAgICAgICB0ZXh0OiAn6aaW6aG1JyxcbiAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2hvbWUtaW5hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE6aaW6aG15pyq6YCJ5Lit5Zu+5qCHXG4gICAgICAgICAgc2VsZWN0ZWRJY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2hvbWUtYWN0aXZlLnBuZycsIC8vIOivt+abv+aNouS4uuaCqOeahOmmlumhtemAieS4reWbvuagh1xuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgdGlkOiAnd2VhdGhlcicsXG4gICAgICAgICAgdGV4dDogJ+WkqeawlCcsXG4gICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy93ZWF0aGVyLWluYWN0aXZlLnBuZycsIC8vIOivt+abv+aNouS4uuaCqOeahOWkqeawlOacqumAieS4reWbvuagh1xuICAgICAgICAgIHNlbGVjdGVkSWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy93ZWF0aGVyLWFjdGl2ZS5wbmcnLCAvLyDor7fmm7/mjaLkuLrmgqjnmoTlpKnmsJTpgInkuK3lm77moIdcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpZDogJ3F1b3RlcycsXG4gICAgICAgICAgdGV4dDogJ+ivreW9lScsXG4gICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9xdW90ZXMtaW5hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE6K+t5b2V5pyq6YCJ5Lit5Zu+5qCHXG4gICAgICAgICAgc2VsZWN0ZWRJY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL3F1b3Rlcy1hY3RpdmUucG5nJywgLy8g6K+35pu/5o2i5Li65oKo55qE6K+t5b2V6YCJ5Lit5Zu+5qCHXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICB0aWQ6ICdtZScsXG4gICAgICAgICAgdGV4dDogJ+aIkeeahCcsXG4gICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy91c2VyLWluYWN0aXZlLnBuZycsIC8vIOivt+abv+aNouS4uuaCqOeahOaIkeeahOacqumAieS4reWbvuagh1xuICAgICAgICAgIHNlbGVjdGVkSWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy91c2VyLWFjdGl2ZS5wbmcnLCAvLyDor7fmm7/mjaLkuLrmgqjnmoTmiJHnmoTpgInkuK3lm77moIdcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfSxcbiAgb25UYWJDbGljayhpbmRleCkge1xuICAgIC8vIOinpuWPkSBjaGFuZ2Ug5LqL5Lu277yM6YCa55+l54i257uE5Lu25YiH5o2i6KeG5Zu+XG4gICAgdGhpcy4kZW1pdCgnY2hhbmdlJywgeyBpbmRleCB9KTtcbiAgfSxcbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG5AaW1wb3J0ICcuLy4uLy4uL2Fzc2V0cy9zdHlsZXMvc3R5bGUubGVzcyc7XG5cbi5ib3R0b20tbmF2IHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICBib3R0b206IDA7XG4gIGxlZnQ6IDA7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMHB4OyAvKiDpq5jluqblrrnnurPlm77moIcr5paH5a2XICovXG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZWVlZWVlO1xuICAuZmxleC1ib3gtbWl4aW5zKHJvdywgc3BhY2UtYXJvdW5kLCBjZW50ZXIpO1xufVxuXG4ubmF2LWl0ZW0ge1xuICAuZmxleC1ib3gtbWl4aW5zKGNvbHVtbiwgY2VudGVyLCBjZW50ZXIpO1xuICBmbGV4LWdyb3c6IDE7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmljb24ge1xuICB3aWR0aDogNDhweDtcbiAgaGVpZ2h0OiA0OHB4O1xufVxuXG4ubGFiZWwge1xuICBtYXJnaW4tdG9wOiA0cHg7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICM4ODg4ODg7XG59XG5cbi5hY3RpdmUge1xuICBjb2xvcjogIzAwN2JmZjsgLy8g6JOd6Imy6auY5LquXG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiaG9tZVwiPlxuICAgIDxkaXYgY2xhc3M9XCJoZXJvXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVyby1iZ1wiPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImhlcm8tdG9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJoZXJvLWJhZGdlXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJoZXJvLWJhZGdlLXRleHRcIj5UT09MQk9YPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJoZXJvLXRpdGxlXCI+55m+5a6d566xPC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cImhlcm8tc3ViXCI+5bi455So5bel5YW35LiA56uZ55u06L6+PC90ZXh0PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZXZpY2UtY2FyZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGV2aWNlLWxlZnRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGV2aWNlLWljb24td3JhcFwiPlxuICAgICAgICAgICAgPGltYWdlIGNsYXNzPVwiZGV2aWNlLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9wb3dlcnNhdmUtZGV2aWNlLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRldmljZS1tZXRhXCI+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cImRldmljZS1tb2RlbFwiPnt7ZGV2aWNlSW5mby5tb2RlbH19PC90ZXh0PlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJkZXZpY2UtbGFiZWxcIj7orr7lpIflnovlj7c8L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGV2aWNlLXJpZ2h0XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRldmljZS1jaGlwXCI+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cImRldmljZS1jaGlwLXRleHRcIj7lt7Lov57mjqU8L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5cbiAgICA8ZGl2IGNsYXNzPVwic2VjdGlvblwiPlxuXG4gICAgICA8ZGl2IGNsYXNzPVwidG9vbC1ncmlkXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0b29sLWl0ZW1cIiBmb3I9XCJ7e3Rvb2xMaXN0fX1cIiBvbmNsaWNrPVwib25Ub29sQ2xpY2soJGl0ZW0pXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRvb2wtaWNvbi13cmFwXCI+XG4gICAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJ0b29sLWljb25cIiBzcmM9XCJ7eyRpdGVtLmljb259fVwiPjwvaW1hZ2U+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRvb2wtaW5mb1wiPlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJ0b29sLW5hbWVcIj57eyRpdGVtLm5hbWV9fTwvdGV4dD5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwidG9vbC1zdWJcIj7lv6vpgJ/miZPlvIA8L3RleHQ+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRvb2wtYXJyb3dcIj5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwidG9vbC1hcnJvdy10ZXh0XCI+4oC6PC90ZXh0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgcm91dGVyIGZyb20gJ0BzeXN0ZW0ucm91dGVyJztcbmltcG9ydCBkZXZpY2UgZnJvbSAnQHN5c3RlbS5kZXZpY2UnO1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHRvb2xMaXN0OiBbXG4gICAgICAgIHsgaWQ6ICdQb3dlclNhdmVIZWxwZXInLCBuYW1lOiAn55yB55S15Yqp5omLJywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcG93ZXJzYXZlLWhlbHBlci5wbmcnIH0sXG4gICAgICAgIHsgaWQ6ICdCYXJyYWdlJywgbmFtZTogJ+i9u+S+v+W8ueW5lScsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJhcnJhZ2UucG5nJyB9LFxuICAgICAgICB7IGlkOiAnU29uaWNEdXN0JywgbmFtZTogJ+WjsOazoumZpOWwmCcsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLXNvbmljLWR1c3QucG5nJyB9LFxuICAgICAgICB7IGlkOiAnV2VhdGhlcicsIG5hbWU6ICflpKnmsJQnLCBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vdG9vbC13ZWF0aGVyLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ1BlZG9tZXRlcicsIG5hbWU6ICforqHmraUnLCBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vdG9vbC1wZWRvbWV0ZXIucG5nJyB9LFxuICAgICAgICB7IGlkOiAnQmVuY2htYXJrJywgbmFtZTogJ+a1i+ivhCcsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJlbmNobWFyay5wbmcnIH0sXG4gICAgICAgIHsgaWQ6ICdQb3dlclNhdmUnLCBuYW1lOiAn55yB55S1JywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcG93ZXJzYXZlLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ0Jvb2trZWVwaW5nJywgbmFtZTogJ+iusOi0picsIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi90b29sLWJvb2trZWVwaW5nLnBuZycgfSxcbiAgICAgICAgeyBpZDogJ1JlY2lwZXMnLCBuYW1lOiAn6I+c6LCxJywgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3Rvb2wtcmVjaXBlcy5wbmcnIH0sXG4gICAgICBdLFxuICAgICAgZGV2aWNlSW5mbzoge1xuICAgICAgICBtb2RlbDogJ1YxODI0QScsXG4gICAgICB9LFxuICAgIH07XG4gIH0sXG4gIG9uSW5pdCgpIHtcbiAgICB0aGlzLmdldERldmljZUluZm8oKTtcbiAgfSxcbiAgZ2V0RGV2aWNlSW5mbygpIHtcbiAgICBjb25zdCB0aGF0ID0gdGhpcztcbiAgICBpZiAoZGV2aWNlICYmIHR5cGVvZiBkZXZpY2UuZ2V0SW5mbyA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZGV2aWNlLmdldEluZm8oe1xuICAgICAgICBzdWNjZXNzOiBmdW5jdGlvbihkYXRhKSB7XG4gICAgICAgICAgdGhhdC5kZXZpY2VJbmZvID0ge1xuICAgICAgICAgICAgbW9kZWw6IGRhdGEubW9kZWwgfHwgZGF0YS5icmFuZCB8fCAn5pyq55+l6K6+5aSHJyxcbiAgICAgICAgICB9O1xuICAgICAgICB9LFxuICAgICAgICBmYWlsOiBmdW5jdGlvbihkYXRhLCBjb2RlKSB7XG4gICAgICAgICAgY29uc29sZS5sb2coYGdldERldmljZUluZm8gZmFpbCwgY29kZSA9ICR7Y29kZX1gKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9LFxuICBvblRvb2xDbGljayh0b29sKSB7XG4gICAgcm91dGVyLnB1c2goe1xuICAgICAgdXJpOiBgL2FwcC9wYWdlcy9Ub29scy8ke3Rvb2wuaWR9YCxcbiAgICB9KTtcbiAgfSxcbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4uaG9tZSB7XG4gIGZsZXg6IDE7XG4gIHdpZHRoOiAxMDAlO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmOWZjO1xufVxuXG4uaGVybyB7XG4gIHdpZHRoOiAxMDAlO1xuICBwYWRkaW5nOiA3MHB4IDQwcHggMzRweDtcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogNzBweDtcbiAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6IDcwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICM0YTkwZTI7XG59XG5cbi5oZXJvLWJnIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICBib3R0b206IDA7XG4gIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6IDcwcHg7XG4gIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiA3MHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGE5MGUyO1xuICBvcGFjaXR5OiAxO1xufVxuXG4uaGVyby10b3Age1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4uaGVyby1iYWRnZSB7XG4gIGhlaWdodDogNDRweDtcbiAgcGFkZGluZzogMCAxNnB4O1xuICBib3JkZXItcmFkaXVzOiAyMnB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMTgpO1xuICBhbGlnbi1zZWxmOiBmbGV4LXN0YXJ0O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcbn1cblxuLmhlcm8tYmFkZ2UtdGV4dCB7XG4gIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTIpO1xuICBmb250LXNpemU6IDIycHg7XG4gIGxldHRlci1zcGFjaW5nOiAxcHg7XG59XG5cbi5oZXJvLXRpdGxlIHtcbiAgY29sb3I6ICNmZmZmZmY7XG4gIGZvbnQtc2l6ZTogNjBweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5oZXJvLXN1YiB7XG4gIGNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOTIpO1xuICBmb250LXNpemU6IDI4cHg7XG4gIG1hcmdpbi10b3A6IDE0cHg7XG59XG5cbi5kZXZpY2UtY2FyZCB7XG4gIG1hcmdpbi10b3A6IDM0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xNCk7XG4gIGJvcmRlci1yYWRpdXM6IDMycHg7XG4gIHBhZGRpbmc6IDI4cHg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjE4KTtcbn1cblxuLmRldmljZS1sZWZ0IHtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLmRldmljZS1pY29uLXdyYXAge1xuICB3aWR0aDogNzJweDtcbiAgaGVpZ2h0OiA3MnB4O1xuICBib3JkZXItcmFkaXVzOiAzNnB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjIpO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLXJpZ2h0OiAxOHB4O1xufVxuXG4uZGV2aWNlLWljb24ge1xuICB3aWR0aDogNDRweDtcbiAgaGVpZ2h0OiA0NHB4O1xuICBvYmplY3QtZml0OiBjb250YWluO1xufVxuXG4uZGV2aWNlLW1ldGEge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4uZGV2aWNlLW1vZGVsIHtcbiAgY29sb3I6ICNmZmZmZmY7XG4gIGZvbnQtc2l6ZTogMzRweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5kZXZpY2UtbGFiZWwge1xuICBjb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjg1KTtcbiAgZm9udC1zaXplOiAyNHB4O1xuICBtYXJnaW4tdG9wOiA2cHg7XG59XG5cbi5kZXZpY2UtcmlnaHQge1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uZGV2aWNlLWNoaXAge1xuICBoZWlnaHQ6IDQ2cHg7XG4gIHBhZGRpbmc6IDAgMThweDtcbiAgYm9yZGVyLXJhZGl1czogMjNweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjE4KTtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi5kZXZpY2UtY2hpcC10ZXh0IHtcbiAgY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC45Mik7XG4gIGZvbnQtc2l6ZTogMjRweDtcbn1cblxuLnNlY3Rpb24ge1xuICBwYWRkaW5nOiAzMHB4IDMwcHggNDBweDtcbn1cblxuLnNlY3Rpb24taGVhZCB7XG4gIHBhZGRpbmc6IDAgMTBweDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogYmFzZWxpbmU7XG4gIG1hcmdpbi1ib3R0b206IDE4cHg7XG59XG5cbi5zZWN0aW9uLXRpdGxlIHtcbiAgZm9udC1zaXplOiAzNHB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY29sb3I6ICMxYTIwMmM7XG59XG5cbi5zZWN0aW9uLWRlc2Mge1xuICBmb250LXNpemU6IDI0cHg7XG4gIGNvbG9yOiAjNzE4MDk2O1xufVxuXG4udG9vbC1ncmlkIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG5cbi50b29sLWl0ZW0ge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICBib3JkZXItcmFkaXVzOiAyNnB4O1xuICBwYWRkaW5nOiAyNnB4IDIycHg7XG4gIG1hcmdpbi1ib3R0b206IDE4cHg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYm94LXNoYWRvdzogMCAxMnB4IDI0cHggcmdiYSgwLCAwLCAwLCAwLjA1KTtcbn1cblxuLnRvb2wtaWNvbi13cmFwIHtcbiAgd2lkdGg6IDc2cHg7XG4gIGhlaWdodDogNzZweDtcbiAgYm9yZGVyLXJhZGl1czogMjJweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2YwZjVmZjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1yaWdodDogMThweDtcbn1cblxuLnRvb2wtaWNvbiB7XG4gIHdpZHRoOiA1MHB4O1xuICBoZWlnaHQ6IDUwcHg7XG4gIG9iamVjdC1maXQ6IGNvbnRhaW47XG59XG5cbi50b29sLWluZm8ge1xuICBmbGV4OiAxO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4udG9vbC1uYW1lIHtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBjb2xvcjogIzJkMzc0ODtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi50b29sLXN1YiB7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICNhMGFlYzA7XG4gIG1hcmdpbi10b3A6IDhweDtcbn1cblxuLnRvb2wtYXJyb3cge1xuICB3aWR0aDogNDBweDtcbiAgaGVpZ2h0OiA0MHB4O1xuICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmYWZjO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLnRvb2wtYXJyb3ctdGV4dCB7XG4gIGZvbnQtc2l6ZTogMzRweDtcbiAgY29sb3I6ICNhMGFlYzA7XG4gIG1hcmdpbi10b3A6IC0ycHg7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwibWUtcGFnZVwiPlxuICAgIDwhLS0g55So5oi35L+h5oGvIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJ1c2VyLWluZm8tY2FyZFwiPlxuICAgICAgPGltYWdlIGNsYXNzPVwiYXZhdGFyXCIgc3JjPVwiL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vdXNlci1ubS5wbmdcIj48L2ltYWdlPlxuICAgICAgPGRpdiBjbGFzcz1cInVzZXItZGV0YWlsc1wiPlxuICAgICAgICA8dGV4dCBjbGFzcz1cInVzZXItbmFtZVwiPnt7dXNlckluZm8ubmFtZX19PC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cInVzZXItaWRcIj5JRDoge3t1c2VySW5mby5pZH19PC90ZXh0PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIOWkh+ahiOWPtyAtLT5cbiAgICA8ZGl2IGNsYXNzPVwiaWNwLWluZm9cIj5cbiAgICAgIDx0ZXh0IGNsYXNzPVwiaWNwLWxhYmVsXCI+5aSH5qGI5Y+3PC90ZXh0PlxuICAgICAgPHRleHQgY2xhc3M9XCJpY3AtdmFsdWVcIj57e2ljcH19PC90ZXh0PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSDlip/og73liJfooaggLS0+XG4gICAgPGRpdiBjbGFzcz1cIm1lbnUtbGlzdFwiPlxuICAgICAgPGRpdiBjbGFzcz1cIm1lbnUtaXRlbVwiIGZvcj1cInt7bWVudUl0ZW1zfX1cIiBvbmNsaWNrPVwib25JdGVtQ2xpY2soJGl0ZW0uaWQpXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpdGVtLWxlZnRcIj5cbiAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJpdGVtLWljb25cIiBzcmM9XCJ7eyRpdGVtLmljb259fVwiPjwvaW1hZ2U+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJpdGVtLXRleHRcIj57eyRpdGVtLnRleHR9fTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpdGVtLXJpZ2h0XCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJpdGVtLXN1YnRleHRcIiBpZj1cInt7JGl0ZW0uc3VidGV4dH19XCI+e3skaXRlbS5zdWJ0ZXh0fX08L3RleHQ+XG4gICAgICAgICAgPGltYWdlIGNsYXNzPVwiYXJyb3ctaWNvblwiIGVsc2Ugc3JjPVwiL2FwcC9hc3NldHMvaW1hZ2VzL2xzaWNvbi0tcmlnaHQtb3V0bGluZS5wbmdcIj48L2ltYWdlPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgcm91dGVyIGZyb20gJ0BzeXN0ZW0ucm91dGVyJztcbmltcG9ydCBwcm9tcHQgZnJvbSAnQHN5c3RlbS5wcm9tcHQnO1xuaW1wb3J0IHNob3J0Y3V0IGZyb20gJ0BzeXN0ZW0uc2hvcnRjdXQnO1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHVzZXJJbmZvOiB7XG4gICAgICAgIG5hbWU6ICfmuLjlrqInLFxuICAgICAgICBpZDogJzAwMDAwMDAwMScsXG4gICAgICAgIGF2YXRhcjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL21lLWF2YXRhci5wbmcnXG4gICAgICB9LFxuICAgICAgaWNwOiAn5rSlSUNQ5aSHMjAyNTAzMDI3MuWPty0xSycsXG4gICAgICBtZW51SXRlbXM6IFtcbiAgICAgICAgeyBpZDogJ2ZlZWRiYWNrJywgdGV4dDogJ+aKleivieWPjemmiCcsIGljb246ICcvYXBwL2Fzc2V0cy9zdmcvaHVnZWljb25zLS1jb21wbGFpbnQuc3ZnJyB9LFxuICAgICAgICB7IGlkOiAnZGVza3RvcCcsIHRleHQ6ICfmt7vliqDmoYzpnaInLCBpY29uOiAnL2FwcC9hc3NldHMvc3ZnL2xpbmVpY29ucy0tcGhvbmUuc3ZnJyB9LFxuICAgICAgICB7IGlkOiAnaGVscCcsIHRleHQ6ICfluK7liqnkuK3lv4MnLCBpY29uOiAnL2FwcC9hc3NldHMvc3ZnL21hdGVyaWFsLXN5bWJvbHMtLWhlbHAtb3V0bGluZS5zdmcnIH0sXG4gICAgICAgIHsgaWQ6ICdwcml2YWN5JywgdGV4dDogJ+makOengeaUv+etlicsIGljb246ICcvYXBwL2Fzc2V0cy9zdmcvc2ltcGxlLWxpbmUtaWNvbnMtLWRvYy5zdmcnIH0sXG4gICAgICAgIHsgaWQ6ICdhZ3JlZW1lbnQnLCB0ZXh0OiAn55So5oi35Y2P6K6uJywgaWNvbjogJy9hcHAvYXNzZXRzL3N2Zy9tYXRlcmlhbC1zeW1ib2xzLWxpZ2h0LS1kb2NzLW91dGxpbmUuc3ZnJyB9LFxuICAgICAgICB7IGlkOiAndmVyc2lvbicsIHRleHQ6ICfniYjmnKzkv6Hmga8nLCBpY29uOiAnL2FwcC9hc3NldHMvc3ZnL3N0YXNoLS12ZXJzaW9uLnN2ZycsIHN1YnRleHQ6ICd2Mi4wLjYwLXYnIH1cbiAgICAgIF1cbiAgICB9O1xuICB9LFxuICBhZGRUb0Rlc2t0b3AoKSB7XG4gICAgaWYgKCFzaG9ydGN1dCkge1xuICAgICAgcHJvbXB0LnNob3dUb2FzdCh7IG1lc3NhZ2U6ICflvZPliY3njq/looPkuI3mlK/mjIHmt7vliqDmoYzpnaInIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc2hvcnRjdXQuaGFzSW5zdGFsbGVkID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICBzaG9ydGN1dC5oYXNJbnN0YWxsZWQoe1xuICAgICAgICBzdWNjZXNzOiAocmV0KSA9PiB7XG4gICAgICAgICAgaWYgKHJldCAmJiByZXQuaW5zdGFsbGVkKSB7XG4gICAgICAgICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+W3sua3u+WKoOWIsOahjOmdoicgfSk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMuaW5zdGFsbFNob3J0Y3V0KCk7XG4gICAgICAgIH0sXG4gICAgICAgIGZhaWw6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmluc3RhbGxTaG9ydGN1dCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmluc3RhbGxTaG9ydGN1dCgpO1xuICB9LFxuXG4gIGluc3RhbGxTaG9ydGN1dCgpIHtcbiAgICBpZiAodHlwZW9mIHNob3J0Y3V0Lmluc3RhbGwgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn5b2T5YmN54mI5pys5LiN5pSv5oyB5re75Yqg5qGM6Z2iJyB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBzaG9ydGN1dC5pbnN0YWxsKHtcbiAgICAgIHN1Y2Nlc3M6ICgpID0+IHtcbiAgICAgICAgcHJvbXB0LnNob3dUb2FzdCh7IG1lc3NhZ2U6ICflt7Lmt7vliqDliLDmoYzpnaInIH0pO1xuICAgICAgfSxcbiAgICAgIGZhaWw6IChkYXRhLCBjb2RlKSA9PiB7XG4gICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiBg5re75Yqg5aSx6LSlKCR7Y29kZX0pYCB9KTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSxcblxuICBvbkl0ZW1DbGljayhpZCkge1xuICAgIHN3aXRjaCAoaWQpIHtcbiAgICAgIGNhc2UgJ3ByaXZhY3knOlxuICAgICAgICByb3V0ZXIucHVzaCh7IHVyaTogJy9hcHAvcGFnZXMvUHJpdmFjeScgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnYWdyZWVtZW50JzpcbiAgICAgICAgcm91dGVyLnB1c2goeyB1cmk6ICcvYXBwL3BhZ2VzL0FncmVlbWVudCcgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmVlZGJhY2snOlxuICAgICAgICByb3V0ZXIucHVzaCh7IHVyaTogJy9hcHAvcGFnZXMvRmVlZGJhY2snIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2hlbHAnOlxuICAgICAgICByb3V0ZXIucHVzaCh7IHVyaTogJy9hcHAvcGFnZXMvSGVscCcgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZGVza3RvcCc6XG4gICAgICAgIHRoaXMuYWRkVG9EZXNrdG9wKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59O1xuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuLm1lLXBhZ2Uge1xuICBmbGV4OiAxO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmOGZhO1xufVxuXG4udXNlci1pbmZvLWNhcmQge1xuICBwYWRkaW5nOiA0MHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uYXZhdGFyIHtcbiAgd2lkdGg6IDEyMHB4O1xuICBoZWlnaHQ6IDEyMHB4O1xuICBib3JkZXItcmFkaXVzOiA2MHB4O1xuICBtYXJnaW4tcmlnaHQ6IDMwcHg7XG59XG5cbi51c2VyLWRldGFpbHMge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xufVxuXG4udXNlci1uYW1lIHtcbiAgZm9udC1zaXplOiAzNnB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY29sb3I6ICMzMzMzMzM7XG59XG5cbi51c2VyLWlkIHtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBjb2xvcjogIzg4ODg4ODtcbiAgbWFyZ2luLXRvcDogMTBweDtcbn1cblxuLmljcC1pbmZvIHtcbiAgcGFkZGluZzogMzBweCA0MHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZjJmMmYyO1xuICBib3JkZXItYm90dG9tOiAyMHB4IHNvbGlkICNmN2Y4ZmE7XG59XG5cbi5pY3AtbGFiZWwsIC5pY3AtdmFsdWUge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjNjY2NjY2O1xufVxuXG4ubWVudS1saXN0IHtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbn1cblxuLm1lbnUtaXRlbSB7XG4gIGhlaWdodDogMTEwcHg7XG4gIHBhZGRpbmc6IDAgNDBweDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2YyZjJmMjtcbn1cblxuLm1lbnUtaXRlbTpsYXN0LWNoaWxkIHtcbiAgYm9yZGVyLWJvdHRvbTogbm9uZTtcbn1cblxuLml0ZW0tbGVmdCwgLml0ZW0tcmlnaHQge1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uaXRlbS1pY29uIHtcbiAgb2JqZWN0LWZpdDogY29udGFpbjtcbiAgd2lkdGg6IDQwcHg7XG4gIGhlaWdodDogNDBweDtcbiAgbWFyZ2luLXJpZ2h0OiAyMHB4O1xufVxuXG4uaXRlbS10ZXh0IHtcbiAgZm9udC1zaXplOiAzMHB4O1xuICBjb2xvcjogIzMzMzMzMztcbn1cblxuLml0ZW0tc3VidGV4dCB7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgY29sb3I6ICM4ODg4ODg7XG59XG5cbi5hcnJvdy1pY29uIHtcbiAgd2lkdGg6IDMycHg7XG4gIGhlaWdodDogMzJweDtcbiAgb3BhY2l0eTogMC4zO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cInF1b3Rlcy1wYWdlXCI+XG4gICAgPCEtLSDmoIfpopggLS0+XG4gICAgPHRleHQgY2xhc3M9XCJwYWdlLXRpdGxlXCI+5q2j6IO96YeP6K+t5b2VPC90ZXh0PlxuXG4gICAgPCEtLSDlm77niYfngJHluIPmtYEgKOS9v+eUqCBsaXN0IOe7hOS7tikgLS0+XG4gICAgPGxpc3QgY2xhc3M9XCJpbWFnZS1ncmlkXCIgb25zY3JvbGxib3R0b209XCJsb2FkTW9yZURhdGFcIj5cbiAgICAgIDxsaXN0LWl0ZW0gdHlwZT1cImltYWdlLWNhcmRcIiBmb3I9XCJ7e2ltYWdlTGlzdH19XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpbWFnZS1jYXJkXCIgb25jbGljaz1cInNob3dSYW5kb21RdW90ZVwiPlxuICAgICAgICAgIDxpbWFnZSBjbGFzcz1cInF1b3RlLWltYWdlXCIgc3JjPVwie3skaXRlbS5zcmN9fVwiIHJlc2l6ZS1tb2RlPVwiY292ZXJcIj48L2ltYWdlPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvbGlzdC1pdGVtPlxuICAgIDwvbGlzdD5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuaW1wb3J0IHByb21wdCBmcm9tICdAc3lzdGVtLnByb21wdCc7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgLy8g5pu05paw5ZCO55qE5Zu+54mH5YiX6KGoXG4gICAgICBpbWFnZUxpc3Q6IFtcbiAgICAgICAgeyBzcmM6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvUXVvdGVzL3ExLmpwZycgfSxcbiAgICAgICAgeyBzcmM6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvUXVvdGVzL3EyLmpwZycgfSxcbiAgICAgICAgeyBzcmM6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvUXVvdGVzL3EzLmpwZycgfSxcbiAgICAgICAgeyBzcmM6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvUXVvdGVzL3E0LmpwZycgfSxcbiAgICAgICAgeyBzcmM6ICcvYXBwL2Fzc2V0cy9pbWFnZXMvUXVvdGVzL3E1LmpwZycgfSxcbiAgICAgIF0sXG4gICAgICAvLyDor63lvZXliJfooahcbiAgICAgIGNsYXNzaWNRdW90ZXM6IFtcbiAgICAgICAgXCLkurrnlJ/msqHmnInlvanmjpLvvIzmr4/kuIDlpKnpg73mmK/njrDlnLrnm7Tmkq3jgIJcIixcbiAgICAgICAgXCLot6/mvKvmvKvlhbbkv67ov5zlha7vvIzlkL7lsIbkuIrkuIvogIzmsYLntKLjgIJcIixcbiAgICAgICAgXCLkuI3np6/ot6zmraXvvIzml6Dku6Xoh7PljYPph4zvvJvkuI3np6/lsI/mtYHvvIzml6Dku6XmiJDmsZ/mtbfjgIJcIixcbiAgICAgICAgXCLkuJbnlYzkuIrmnIDlv6vkuZDnmoTkuovvvIzojqvov4fkuo7kuLrnkIbmg7PogIzlpYvmlpfjgIJcIixcbiAgICAgICAgXCLnlJ/mtLvlsLHlg4/kuIDnm5Llt6flhYvlipvvvIzkvaDmsLjov5zkuI3nn6XpgZPkuIvkuIDpopfmmK/ku4DkuYjlkbPpgZPjgIJcIixcbiAgICAgICAgXCLlpKnooYzlgaXvvIzlkJvlrZDku6Xoh6rlvLrkuI3mga/vvJvlnLDlir/lnaTvvIzlkJvlrZDku6Xljprlvrfovb3nianjgIJcIixcbiAgICAgICAgXCLlt7HmiYDkuI3mrLLvvIzli7/mlr3kuo7kurrjgIJcIixcbiAgICAgICAgXCLpu5HlpJzml6DorrrmgI7moLfmgqDplb/vvIznmb3mmLzmgLvkvJrliLDmnaXjgIJcIixcbiAgICAgICAgXCLlrqDovrHkuI3mg4rvvIznnIvluq3liY3oirHlvIDoirHokL3vvJvljrvnlZnml6DmhI/vvIzmnJvlpKnkuIrkupHljbfkupHoiJLjgIJcIixcbiAgICAgICAgXCLkurrnlJ/lpoLpgIbml4XvvIzmiJHkuqbmmK/ooYzkurrjgIJcIixcbiAgICAgICAgXCLmmJ/mmJ/kuYvngavvvIzlj6/ku6Xnh47ljp/jgIJcIixcbiAgICAgICAgXCLmsonoiJ/kvqfnlZTljYPluIbov4fvvIznl4XmoJHliY3lpLTkuIfmnKjmmKXjgIJcIixcbiAgICAgICAgXCLmtbfnurPnmb7lt53vvIzmnInlrrnkuYPlpKfvvJvlo4Hnq4vljYPku57vvIzml6DmrLLliJnliJrjgIJcIixcbiAgICAgICAgXCLplb/po47noLTmtarkvJrmnInml7bvvIznm7TmjILkupHluIbmtY7msqfmtbfjgIJcIixcbiAgICAgICAgXCLli7/ku6XmgbblsI/ogIzkuLrkuYvvvIzli7/ku6XlloTlsI/ogIzkuI3kuLrjgIJcIixcbiAgICAgICAgXCLkuInkurrooYzvvIzlv4XmnInmiJHluIjnhInjgILmi6nlhbblloTogIXogIzku47kuYvvvIzlhbbkuI3lloTogIXogIzmlLnkuYvjgIJcIixcbiAgICAgICAgXCLpnZ7mt6Hms4rml6Dku6XmmI7lv5fvvIzpnZ7lroHpnZnml6Dku6Xoh7Tov5zjgIJcIixcbiAgICAgICAgXCLkuLrkuK3ljY7kuYvltJvotbfogIzor7vkuabjgIJcIixcbiAgICAgICAgXCLnnJ/mraPnmoTli4flo6vvvIzmlaLkuo7nm7TpnaLmg6jmt6HnmoTkurrnlJ/vvIzmlaLkuo7mraPop4bmt4vmvJPnmoTpspzooYDjgIJcIixcbiAgICAgICAgXCLkuI3lnKjmsonpu5jkuK3niIblj5HvvIzlsLHlnKjmsonpu5jkuK3nga3kuqHjgIJcIlxuICAgICAgXVxuICAgIH07XG4gIH0sXG4gIHNob3dSYW5kb21RdW90ZSgpIHtcbiAgICAvLyDpmo/mnLrpgInmi6nkuIDmnaHor63lvZVcbiAgICBjb25zdCByYW5kb21JbmRleCA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIHRoaXMuY2xhc3NpY1F1b3Rlcy5sZW5ndGgpO1xuICAgIGNvbnN0IHJhbmRvbVF1b3RlID0gdGhpcy5jbGFzc2ljUXVvdGVzW3JhbmRvbUluZGV4XTtcblxuICAgIC8vIOW8ueWHuuWvueivneahhuaYvuekuuivreW9lVxuICAgIHByb21wdC5zaG93RGlhbG9nKHtcbiAgICAgIHRpdGxlOiAn5q+P5pel5LiA5Y+lJyxcbiAgICAgIG1lc3NhZ2U6IHJhbmRvbVF1b3RlLFxuICAgICAgYnV0dG9uczogW1xuICAgICAgICB7IHRleHQ6ICfmlLbol48nLCBjb2xvcjogJyMwMDdiZmYnIH0sXG4gICAgICAgIHsgdGV4dDogJ+WFs+mXrScsIGNvbG9yOiAnIzY2NjY2NicgfVxuICAgICAgXSxcbiAgICAgIHN1Y2Nlc3M6IGZ1bmN0aW9uKGRhdGEpIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2hhbmRsaW5nIGNhbGxiYWNrJywgZGF0YSk7XG4gICAgICB9LFxuICAgICAgY2FuY2VsOiBmdW5jdGlvbigpIHtcbiAgICAgICAgY29uc29sZS5sb2coJ2hhbmRsaW5nIGNhbmNlbCcpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG59O1xuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuLnF1b3Rlcy1wYWdlIHtcbiAgZmxleDogMTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbn1cblxuLnBhZ2UtdGl0bGUge1xuICBmb250LXNpemU6IDQ4cHg7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBjb2xvcjogIzMzMzMzMztcbiAgbWFyZ2luOiAzMHB4IDIwcHggMjBweCAyMHB4O1xufVxuXG4vKiDlm77niYfnvZHmoLwgKOS9v+eUqCBsaXN0KSAqL1xuLmltYWdlLWdyaWQge1xuICBmbGV4OiAxO1xuICBjb2x1bW5zOiAxOyAvKiDliJvlu7rkuKTliJfngJHluIPmtYEgKi9cbiAgY29sdW1uLWdhcDogMjBweDtcbiAgcGFkZGluZzogMCAyMHB4O1xufVxuXG4uaW1hZ2UtY2FyZCB7XG4gIGJyZWFrLWluc2lkZTogYXZvaWQ7IC8qIOmYsuatouWFg+e0oOWcqOWIl+S4reaWreW8gCAqL1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xufVxuXG4vKiDlm77niYfmoLflvI8gKi9cbi5xdW90ZS1pbWFnZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBib3JkZXItcmFkaXVzOiAyMHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuPC9zdHlsZT5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cIndlYXRoZXItcGFnZVwiPlxuICAgIDwhLS0g6aG26YOo5aSp5rCU5L+h5oGvIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJoZWFkZXJcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJsb2NhdGlvblwiPlxuICAgICAgICA8aW1hZ2UgY2xhc3M9XCJsb2NhdGlvbi1pY29uXCIgc3JjPVwiL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1sb2NhdGlvbi5wbmdcIj48L2ltYWdlPlxuICAgICAgICA8dGV4dCBjbGFzcz1cImxvY2F0aW9uLXRleHRcIj57e3dlYXRoZXJEYXRhLmxvY2F0aW9ufX08L3RleHQ+XG4gICAgICA8L2Rpdj5cbiAgICAgIDx0ZXh0IGNsYXNzPVwidGVtcGVyYXR1cmVcIj57e3dlYXRoZXJEYXRhLnRlbXBlcmF0dXJlfX3CsEM8L3RleHQ+XG4gICAgICA8dGV4dCBjbGFzcz1cImRhdGVcIj57e3dlYXRoZXJEYXRhLmRhdGV9fTwvdGV4dD5cbiAgICA8L2Rpdj5cblxuICAgIDwhLS0g6K+m57uG5L+h5oGv5Y2h54mHIC0tPlxuICAgIDxkaXYgY2xhc3M9XCJkZXRhaWxzLWNhcmRcIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJkZXRhaWwtaXRlbVwiIGZvcj1cInt7d2VhdGhlckRhdGEuZGV0YWlsc319XCI+XG4gICAgICAgIDxpbWFnZSBjbGFzcz1cImRldGFpbC1pY29uXCIgc3JjPVwie3skaXRlbS5pY29ufX1cIj48L2ltYWdlPlxuICAgICAgICA8dGV4dCBjbGFzcz1cImRldGFpbC1sYWJlbFwiPnt7JGl0ZW0ubGFiZWx9fTwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJkZXRhaWwtdmFsdWVcIj57eyRpdGVtLnZhbHVlfX08L3RleHQ+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuaW1wb3J0IGdlb2xvY2F0aW9uIGZyb20gJ0BzeXN0ZW0uZ2VvbG9jYXRpb24nO1xuaW1wb3J0IGZldGNoIGZyb20gJ0BzeXN0ZW0uZmV0Y2gnO1xuaW1wb3J0IGNpdHlKc29uIGZyb20gJy4uLy4uLy4uL2hlbHBlci9jaXR5X2NuLmpzb24nXG5leHBvcnQgZGVmYXVsdCB7XG4gIGRhdGEoKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHdlYXRoZXJEYXRhOiB7XG4gICAgICAgIGxvY2F0aW9uOiAn5YyX5LqsJyxcbiAgICAgICAgdGVtcGVyYXR1cmU6IDUsXG4gICAgICAgIGRhdGU6ICcnLFxuICAgICAgICBkZXRhaWxzOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICfnm7jlr7nmub/luqYnLFxuICAgICAgICAgICAgdmFsdWU6ICc0NicsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1odW1pZGl0eS5wbmcnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+KAi+mjjuWQkS/po47lipsnLFxuICAgICAgICAgICAgdmFsdWU6ICcwLzAnLFxuICAgICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3dlYXRoZXItd2luZC5wbmcnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+WkqeawlOeKtuWGtScsXG4gICAgICAgICAgICB2YWx1ZTogJ+aZtCcsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1jb25kaXRpb24ucG5nJ1xuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbGFiZWw6ICfnqbrmsJTotKjph48nLFxuICAgICAgICAgICAgdmFsdWU6ICfkvJgnLFxuICAgICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3dlYXRoZXItcHJlc3N1cmUucG5nJ1xuICAgICAgICAgIH1cbiAgICAgICAgXVxuICAgICAgfVxuICAgIH07XG4gIH0sXG4gIG9uSW5pdCAoKSB7XG4gICAgdGhpcy5nZXRGb3JtYXR0ZWREYXRlKClcbiAgICB0aGlzLmdldEdlbygpXG4gIH0sXG4gIGdldEZvcm1hdHRlZERhdGUgKCkge1xuICAgIGNvbnN0IGRheXMgPSBbJ+aYn+acn+aXpScsICfmmJ/mnJ/kuIAnLCAn5pif5pyf5LqMJywgJ+aYn+acn+S4iScsICfmmJ/mnJ/lm5snLCAn5pif5pyf5LqUJywgJ+aYn+acn+WFrSddXG4gICAgY29uc3QgdG9kYXkgPSBuZXcgRGF0ZSgpXG4gICAgY29uc3QgZGF5T2ZXZWVrID0gZGF5c1t0b2RheS5nZXREYXkoKV1cbiAgICBjb25zdCB5ZWFyID0gdG9kYXkuZ2V0RnVsbFllYXIoKVxuICAgIGNvbnN0IG1vbnRoID0gKCcwJyArICh0b2RheS5nZXRNb250aCgpICsgMSkpLnNsaWNlKC0yKVxuICAgIGNvbnN0IGRheSA9ICgnMCcgKyB0b2RheS5nZXREYXRlKCkpLnNsaWNlKC0yKVxuICAgIHRoaXMud2VhdGhlckRhdGEuZGF0ZSA9IGAke2RheU9mV2Vla30sICR7eWVhcn0tJHttb250aH0tJHtkYXl9YFxuICB9LFxuICBnZXRHZW8gKCkge1xuICAgIGdlb2xvY2F0aW9uLmdldExvY2F0aW9uKHtcbiAgICAgIHN1Y2Nlc3M6IChkYXRhKSA9PiB7XG4gICAgICAgIHRoaXMucmV2ZXJzZUdlb2NvZGVRdWVyeShkYXRhLmxhdGl0dWRlLCBkYXRhLmxvbmdpdHVkZSlcbiAgICAgIH0sXG4gICAgICBmYWlsOiAoZGF0YSwgY29kZSkgPT4ge1xuICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9uID0gJ+iOt+WPluWksei0pSdcbiAgICAgIH1cbiAgICB9KVxuICB9LFxuICByZXZlcnNlR2VvY29kZVF1ZXJ5IChsYXRpdHVkZSwgbG9uZ2l0dWRlKSB7XG4gICAgaWYgKHR5cGVvZiBnZW9sb2NhdGlvbi5yZXZlcnNlR2VvY29kZVF1ZXJ5ICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9uID0gJ+aXoOazleiOt+WPluS9jee9ridcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBnZW9sb2NhdGlvbi5yZXZlcnNlR2VvY29kZVF1ZXJ5KHtcbiAgICAgIGxhdGl0dWRlOiBsYXRpdHVkZSxcbiAgICAgIGxvbmdpdHVkZTogbG9uZ2l0dWRlLFxuICAgICAgY29vcmRUeXBlOiBcImdjajAyXCIsXG4gICAgICBpbmNsdWRlUG9pSW5mbzogdHJ1ZSxcbiAgICAgIHN1Y2Nlc3M6IChyZXQpID0+IHtcbiAgICAgICAgaWYgKHJldC5jaXR5KSB7XG4gICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbiA9IHJldC5jaXR5XG4gICAgICAgICAgdGhpcy5nZXRXZWF0aGVyKHJldC5jaXR5KVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn5pyq55+l5Z+O5biCJ1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgZmFpbDogKGVycm9tc2csIGVycm9jb2RlKSA9PiB7XG4gICAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn5p+l6K+i5Z+O5biC5aSx6LSlJ1xuICAgICAgfVxuICAgIH0pXG4gIH0sXG4gIGdldFdlYXRoZXIoY2l0eSkge1xuICAgIGNvbnN0IGNpdHlEYXRhID0gY2l0eUpzb24uZmluZChpdGVtID0+IGl0ZW0uY2l0eVpoID09PSBjaXR5LnNsaWNlKDAsIC0xKSlcbiAgICBpZiAoY2l0eURhdGEpIHtcbiAgICAgIGNvbnN0IGNpdHlDb2RlID0gY2l0eURhdGEuaWQuc2xpY2UoMilcbiAgICAgIGZldGNoLmZldGNoKHtcbiAgICAgICAgdXJsOiAnaHR0cDovL3Qud2VhdGhlci5zb2pzb24uY29tL2FwaS93ZWF0aGVyL2NpdHkvJyArIGNpdHlDb2RlLFxuICAgICAgICByZXNwb25zZVR5cGU6ICd0ZXh0JyxcbiAgICAgICAgc3VjY2VzczogKHJlcykgPT4ge1xuICAgICAgICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKHJlcy5kYXRhKVxuICAgICAgICAgIGlmIChkYXRhLnN0YXR1cyA9PT0gMjAwKSB7XG4gICAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLnRlbXBlcmF0dXJlID0gZGF0YS5kYXRhLndlbmR1XG4gICAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmRldGFpbHNbMF0udmFsdWUgPSBkYXRhLmRhdGEuc2hpZHVcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEuZGV0YWlsc1sxXS52YWx1ZSA9IGRhdGEuZGF0YS5mb3JlY2FzdFswXS5meCArICcvJyArIGRhdGEuZGF0YS5mb3JlY2FzdFswXS5mbFxuICAgICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzWzJdLnZhbHVlID0gZGF0YS5kYXRhLmZvcmVjYXN0WzBdLnR5cGVcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEuZGV0YWlsc1szXS52YWx1ZSA9IGRhdGEuZGF0YS5xdWFsaXR5XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICBmYWlsOiBmdW5jdGlvbihkYXRhLCBjb2RlKSB7XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfVxuICB9XG59O1xuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuLndlYXRoZXItcGFnZSB7XG4gIGZsZXg6IDE7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICMwMDdiZmYsICM2NmIyZmYpO1xuICBwYWRkaW5nOiA0MHB4IDIwcHg7XG59XG5cbi5oZWFkZXIge1xuICB3aWR0aDogMTAwJTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgY29sb3I6ICNmZmZmZmY7XG59XG5cbi5sb2NhdGlvbiB7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1ib3R0b206IDgwcHg7XG59XG5cbi5sb2NhdGlvbi1pY29uIHtcbiAgd2lkdGg6IDMycHg7XG4gIGhlaWdodDogMzJweDtcbiAgbWFyZ2luLXJpZ2h0OiAxMHB4O1xufVxuXG4ubG9jYXRpb24tdGV4dCB7XG4gIGZvbnQtc2l6ZTogMzZweDtcbiAgY29sb3I6ICNmZmZmZmY7XG59XG5cbi50ZW1wZXJhdHVyZSB7XG4gIGZvbnQtc2l6ZTogMTgwcHg7XG4gIGZvbnQtd2VpZ2h0OiAyMDA7XG4gIGNvbG9yOiAjZmZmZmZmO1xufVxuXG4uZGF0ZSB7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgY29sb3I6ICNmZmZmZmY7XG4gIG1hcmdpbi10b3A6IDEwcHg7XG4gIG1hcmdpbi1ib3R0b206IDgwcHg7XG59XG5cbi5kZXRhaWxzLWNhcmQge1xuICB3aWR0aDogMTAwJTtcbiAgYmFja2dyb3VuZC1jb2xvcjogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjkpO1xuICBib3JkZXItcmFkaXVzOiAzMHB4O1xuICBwYWRkaW5nOiA0MHB4IDIwcHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1hcm91bmQ7XG59XG5cbi5kZXRhaWwtaXRlbSB7XG4gIHdpZHRoOiA1MCU7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbi1ib3R0b206IDQwcHg7XG59XG5cbi5kZXRhaWwtaWNvbiB7XG4gIHdpZHRoOiA2NHB4O1xuICBoZWlnaHQ6IDY0cHg7XG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XG59XG5cbi5kZXRhaWwtbGFiZWwge1xuICBmb250LXNpemU6IDI0cHg7XG4gIGNvbG9yOiAjNjY2NjY2O1xufVxuXG4uZGV0YWlsLXZhbHVlIHtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBjb2xvcjogIzMzMzMzMztcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIG1hcmdpbi10b3A6IDVweDtcbn1cbjwvc3R5bGU+XG4iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIud2FsbHBhcGVyLWltYWdlXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTAwJVwiLFxuICAgIFwib2JqZWN0Rml0XCI6IFwiY292ZXJcIlxuICB9LFxuICBcIi5ib3R0b20tbmF2XCI6IHtcbiAgICBcInBvc2l0aW9uXCI6IFwiZml4ZWRcIixcbiAgICBcImJvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwibGVmdFwiOiBcIjBweFwiLFxuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclRvcFN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiI2VlZWVlZVwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcInJvd1wiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1hcm91bmRcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5uYXYtaXRlbVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiZmxleEdyb3dcIjogMSxcbiAgICBcInRleHRBbGlnblwiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmljb25cIjoge1xuICAgIFwid2lkdGhcIjogXCI0OHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI0OHB4XCJcbiAgfSxcbiAgXCIubGFiZWxcIjoge1xuICAgIFwibWFyZ2luVG9wXCI6IFwiNHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzg4ODg4OFwiXG4gIH0sXG4gIFwiLmFjdGl2ZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiMwMDdiZmZcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwiLmhvbWVcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjdmOWZjXCJcbiAgfSxcbiAgXCIuaGVyb1wiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI3MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMzRweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21MZWZ0UmFkaXVzXCI6IFwiNzBweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tUmlnaHRSYWRpdXNcIjogXCI3MHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjNGE5MGUyXCJcbiAgfSxcbiAgXCIuaGVyby1iZ1wiOiB7XG4gICAgXCJwb3NpdGlvblwiOiBcImFic29sdXRlXCIsXG4gICAgXCJ0b3BcIjogXCIwcHhcIixcbiAgICBcImxlZnRcIjogXCIwcHhcIixcbiAgICBcInJpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJib3R0b21cIjogXCIwcHhcIixcbiAgICBcImJvcmRlckJvdHRvbUxlZnRSYWRpdXNcIjogXCI3MHB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21SaWdodFJhZGl1c1wiOiBcIjcwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiM0YTkwZTJcIixcbiAgICBcIm9wYWNpdHlcIjogMVxuICB9LFxuICBcIi5oZXJvLXRvcFwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIuaGVyby1iYWRnZVwiOiB7XG4gICAgXCJoZWlnaHRcIjogXCI0NHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIxNnB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjE2cHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIycHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xOClcIixcbiAgICBcImFsaWduU2VsZlwiOiBcImZsZXgtc3RhcnRcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIxNnB4XCJcbiAgfSxcbiAgXCIuaGVyby1iYWRnZS10ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwicmdiYSgyNTUsMjU1LDI1NSwwLjkyKVwiLFxuICAgIFwiZm9udFNpemVcIjogXCIyMnB4XCIsXG4gICAgXCJsZXR0ZXJTcGFjaW5nXCI6IFwiMXB4XCJcbiAgfSxcbiAgXCIuaGVyby10aXRsZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImZvbnRTaXplXCI6IFwiNjBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIlxuICB9LFxuICBcIi5oZXJvLXN1YlwiOiB7XG4gICAgXCJjb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC45MilcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMTRweFwiXG4gIH0sXG4gIFwiLmRldmljZS1jYXJkXCI6IHtcbiAgICBcIm1hcmdpblRvcFwiOiBcIjM0cHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xNClcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMycHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIyOHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyOHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMjhweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyOHB4XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xOClcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCJyZ2JhKDI1NSwyNTUsMjU1LDAuMTgpXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xOClcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xOClcIlxuICB9LFxuICBcIi5kZXZpY2UtbGVmdFwiOiB7XG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuZGV2aWNlLWljb24td3JhcFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjcycHhcIixcbiAgICBcImhlaWdodFwiOiBcIjcycHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjM2cHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4yMilcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjE4cHhcIlxuICB9LFxuICBcIi5kZXZpY2UtaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjQ0cHhcIixcbiAgICBcImhlaWdodFwiOiBcIjQ0cHhcIixcbiAgICBcIm9iamVjdEZpdFwiOiBcImNvbnRhaW5cIlxuICB9LFxuICBcIi5kZXZpY2UtbWV0YVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCJcbiAgfSxcbiAgXCIuZGV2aWNlLW1vZGVsXCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiZm9udFNpemVcIjogXCIzNHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiXG4gIH0sXG4gIFwiLmRldmljZS1sYWJlbFwiOiB7XG4gICAgXCJjb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC44NSlcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiNnB4XCJcbiAgfSxcbiAgXCIuZGV2aWNlLXJpZ2h0XCI6IHtcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5kZXZpY2UtY2hpcFwiOiB7XG4gICAgXCJoZWlnaHRcIjogXCI0NnB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIxOHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjE4cHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIzcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC4xOClcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuZGV2aWNlLWNoaXAtdGV4dFwiOiB7XG4gICAgXCJjb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC45MilcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMjRweFwiXG4gIH0sXG4gIFwiLnNlY3Rpb25cIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIlxuICB9LFxuICBcIi5zZWN0aW9uLWhlYWRcIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIxMHB4XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjE4cHhcIlxuICB9LFxuICBcIi5zZWN0aW9uLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzRweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzFhMjAyY1wiXG4gIH0sXG4gIFwiLnNlY3Rpb24tZGVzY1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzcxODA5NlwiXG4gIH0sXG4gIFwiLnRvb2wtZ3JpZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIlxuICB9LFxuICBcIi50b29sLWl0ZW1cIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjZweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjI2cHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIycHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIyNnB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIycHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjE4cHhcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYm94U2hhZG93XCI6IFwiMCAxMnB4IDI0cHggcmdiYSgwLCAwLCAwLCAwLjA1KVwiXG4gIH0sXG4gIFwiLnRvb2wtaWNvbi13cmFwXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNzZweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNzZweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjJweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2YwZjVmZlwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpblJpZ2h0XCI6IFwiMThweFwiXG4gIH0sXG4gIFwiLnRvb2wtaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjUwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjUwcHhcIixcbiAgICBcIm9iamVjdEZpdFwiOiBcImNvbnRhaW5cIlxuICB9LFxuICBcIi50b29sLWluZm9cIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH0sXG4gIFwiLnRvb2wtbmFtZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMwcHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzJkMzc0OFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIlxuICB9LFxuICBcIi50b29sLXN1YlwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2EwYWVjMFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiOHB4XCJcbiAgfSxcbiAgXCIudG9vbC1hcnJvd1wiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjQwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjQwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmN2ZhZmNcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIudG9vbC1hcnJvdy10ZXh0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzRweFwiLFxuICAgIFwiY29sb3JcIjogXCIjYTBhZWMwXCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCItMnB4XCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5tZS1wYWdlXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmN2Y4ZmFcIlxuICB9LFxuICBcIi51c2VyLWluZm8tY2FyZFwiOiB7XG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmF2YXRhclwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEyMHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMjBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIudXNlci1kZXRhaWxzXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIlxuICB9LFxuICBcIi51c2VyLW5hbWVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzNnB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMzMzMzMzXCJcbiAgfSxcbiAgXCIudXNlci1pZFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzg4ODg4OFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMTBweFwiXG4gIH0sXG4gIFwiLmljcC1pbmZvXCI6IHtcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWJldHdlZW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJUb3BTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiNmMmYyZjJcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMjBweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZjdmOGZhXCJcbiAgfSxcbiAgXCIuaWNwLWxhYmVsXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY2NjY2XCJcbiAgfSxcbiAgXCIuaWNwLXZhbHVlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY2NjY2XCJcbiAgfSxcbiAgXCIubWVudS1saXN0XCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIlxuICB9LFxuICBcIi5tZW51LWl0ZW1cIjoge1xuICAgIFwiaGVpZ2h0XCI6IFwiMTEwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1iZXR3ZWVuXCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZjJmMmYyXCJcbiAgfSxcbiAgXCIuaXRlbS1sZWZ0XCI6IHtcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5pdGVtLXJpZ2h0XCI6IHtcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5pdGVtLWljb25cIjoge1xuICAgIFwib2JqZWN0Rml0XCI6IFwiY29udGFpblwiLFxuICAgIFwid2lkdGhcIjogXCI0MHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5pdGVtLXRleHRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzMHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIlxuICB9LFxuICBcIi5pdGVtLXN1YnRleHRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM4ODg4ODhcIlxuICB9LFxuICBcIi5hcnJvdy1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMzJweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMzJweFwiLFxuICAgIFwib3BhY2l0eVwiOiAwLjNcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5xdW90ZXMtcGFnZVwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCJcbiAgfSxcbiAgXCIucGFnZS10aXRsZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjQ4cHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjMwcHhcIixcbiAgICBcIm1hcmdpblJpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5pbWFnZS1ncmlkXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImNvbHVtbnNcIjogMSxcbiAgICBcImNvbHVtbkdhcFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLmltYWdlLWNhcmRcIjoge1xuICAgIFwiYnJlYWtJbnNpZGVcIjogXCJhdm9pZFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLnF1b3RlLWltYWdlXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwib3ZlcmZsb3dcIjogXCJoaWRkZW5cIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwiLndlYXRoZXItcGFnZVwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJiYWNrZ3JvdW5kXCI6IFwie1xcXCJ2YWx1ZXNcXFwiOlt7XFxcInR5cGVcXFwiOlxcXCJsaW5lYXJHcmFkaWVudFxcXCIsXFxcImRpcmVjdGlvbnNcXFwiOltcXFwidG9cXFwiLFxcXCJib3R0b21cXFwiXSxcXFwidmFsdWVzXFxcIjpbXFxcIiMwMDdiZmZcXFwiLFxcXCIjNjZiMmZmXFxcIl19XX1cIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIuaGVhZGVyXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCJcbiAgfSxcbiAgXCIubG9jYXRpb25cIjoge1xuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiODBweFwiXG4gIH0sXG4gIFwiLmxvY2F0aW9uLWljb25cIjoge1xuICAgIFwid2lkdGhcIjogXCIzMnB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCIzMnB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5sb2NhdGlvbi10ZXh0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzZweFwiLFxuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCJcbiAgfSxcbiAgXCIudGVtcGVyYXR1cmVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIxODBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcIjIwMFwiLFxuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCJcbiAgfSxcbiAgXCIuZGF0ZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMTBweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiODBweFwiXG4gIH0sXG4gIFwiLmRldGFpbHMtY2FyZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMjU1LDI1NSwyNTUsMC45KVwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIixcbiAgICBcImZsZXhXcmFwXCI6IFwid3JhcFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1hcm91bmRcIlxuICB9LFxuICBcIi5kZXRhaWwtaXRlbVwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjUwJVwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiNDBweFwiXG4gIH0sXG4gIFwiLmRldGFpbC1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiNjRweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNjRweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMTBweFwiXG4gIH0sXG4gIFwiLmRldGFpbC1sYWJlbFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2NjY2NlwiXG4gIH0sXG4gIFwiLmRldGFpbC12YWx1ZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzMzMzMzM1wiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjVweFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIuYXBwLXNoZWxsXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMjBweFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiYm90dG9tLW5hdlwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIm5hdi1pdGVtXCJcbiAgICAgIF0sXG4gICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudGFiTGlzdH0sXG4gICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vblRhYkNsaWNrKHRoaXMuJGlkeCxldnQpfVxuICAgICAgfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmN1cnJlbnRJbmRleD09dGhpcy4kaWR4P3RoaXMuJGl0ZW0uc2VsZWN0ZWRJY29uOnRoaXMuJGl0ZW0uaWNvbn1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNvblwiXG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS50ZXh0fVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogZnVuY3Rpb24gKCkge3JldHVybiBbJ2xhYmVsJywgdGhpcy5jdXJyZW50SW5kZXg9PXRoaXMuJGlkeD8nYWN0aXZlJzonJ119XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiaG9tZVwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImhlcm9cIlxuICAgICAgXSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaGVyby1iZ1wiXG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaGVyby10b3BcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImhlcm8tYmFkZ2VcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwiVE9PTEJPWFwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImhlcm8tYmFkZ2UtdGV4dFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIueZvuWuneeusVwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImhlcm8tdGl0bGVcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuW4uOeUqOW3peWFt+S4gOermeebtOi+vlwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImhlcm8tc3ViXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldmljZS1jYXJkXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJkZXZpY2UtbGVmdFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImRldmljZS1pY29uLXdyYXBcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi9wb3dlcnNhdmUtZGV2aWNlLnBuZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImRldmljZS1pY29uXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImRldmljZS1tZXRhXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuZGV2aWNlSW5mby5tb2RlbH1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiZGV2aWNlLW1vZGVsXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLorr7lpIflnovlj7dcIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJkZXZpY2UtbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV2aWNlLXJpZ2h0XCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiZGV2aWNlLWNoaXBcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5bey6L+e5o6lXCJcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiZGV2aWNlLWNoaXAtdGV4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJzZWN0aW9uXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInRvb2wtZ3JpZFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwidG9vbC1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnRvb2xMaXN0fSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vblRvb2xDbGljayh0aGlzLiRpdGVtLGV2dCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInRvb2wtaWNvbi13cmFwXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwic3JjXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5pY29ufVxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ0b29sLWljb25cIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwidG9vbC1pbmZvXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0ubmFtZX1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidG9vbC1uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLlv6vpgJ/miZPlvIBcIlxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ0b29sLXN1YlwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJ0b29sLWFycm93XCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuKAulwiXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcInRvb2wtYXJyb3ctdGV4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcIm1lLXBhZ2VcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJ1c2VyLWluZm8tY2FyZFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3VzZXItbm0ucG5nXCJcbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiYXZhdGFyXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJ1c2VyLWRldGFpbHNcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy51c2VySW5mby5uYW1lfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJ1c2VyLW5hbWVcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgJ0lEOiAnICsgKHRoaXMudXNlckluZm8uaWQpfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJ1c2VyLWlkXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaWNwLWluZm9cIlxuICAgICAgXSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInZhbHVlXCI6IFwi5aSH5qGI5Y+3XCJcbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNwLWxhYmVsXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmljcH1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNwLXZhbHVlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIm1lbnUtbGlzdFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJtZW51LWl0ZW1cIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLm1lbnVJdGVtc30sXG4gICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uSXRlbUNsaWNrKHRoaXMuJGl0ZW0uaWQsZXZ0KX1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJpdGVtLWxlZnRcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLmljb259XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIml0ZW0taWNvblwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS50ZXh0fVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpdGVtLXRleHRcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiaXRlbS1yaWdodFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLnN1YnRleHR9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIml0ZW0tc3VidGV4dFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uc3VidGV4dH1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9sc2ljb24tLXJpZ2h0LW91dGxpbmUucG5nXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiYXJyb3ctaWNvblwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICEodGhpcy4kaXRlbS5zdWJ0ZXh0KX1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwicXVvdGVzLXBhZ2VcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICBcImF0dHJcIjoge1xuICAgICAgICBcInZhbHVlXCI6IFwi5q2j6IO96YeP6K+t5b2VXCJcbiAgICAgIH0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwicGFnZS10aXRsZVwiXG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaW1hZ2UtZ3JpZFwiXG4gICAgICBdLFxuICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICBcInNjcm9sbGJvdHRvbVwiOiBcImxvYWRNb3JlRGF0YVwiXG4gICAgICB9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJsaXN0LWl0ZW1cIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2UtY2FyZFwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaW1hZ2VMaXN0fSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiaW1hZ2UtY2FyZFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IFwic2hvd1JhbmRvbVF1b3RlXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwic3JjXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5zcmN9LFxuICAgICAgICAgICAgICAgICAgICBcInJlc2l6ZU1vZGVcIjogXCJjb3ZlclwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInF1b3RlLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwid2VhdGhlci1wYWdlXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiaGVhZGVyXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImxvY2F0aW9uXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwic3JjXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1sb2NhdGlvbi5wbmdcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJsb2NhdGlvbi1pY29uXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9ufVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJsb2NhdGlvbi10ZXh0XCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICcnICsgKHRoaXMud2VhdGhlckRhdGEudGVtcGVyYXR1cmUpICsgJ8KwQyd9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInRlbXBlcmF0dXJlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLndlYXRoZXJEYXRhLmRhdGV9XG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRhdGVcIlxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwiZGV0YWlscy1jYXJkXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImRldGFpbC1pdGVtXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzfSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInNyY1wiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uaWNvbn1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV0YWlsLWljb25cIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0ubGFiZWx9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldGFpbC1sYWJlbFwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS52YWx1ZX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiZGV0YWlsLXZhbHVlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH1cbiAgXVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcInR5cGVcIjogXCJkaXZcIixcbiAgXCJhdHRyXCI6IHt9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJhcHAtc2hlbGxcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJibG9ja1wiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuY3VycmVudFZpZXc9PT0naG9tZSd9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJob21lLXZpZXdcIixcbiAgICAgICAgICBcImF0dHJcIjoge31cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAodGhpcy5jdXJyZW50Vmlldz09PSd3ZWF0aGVyJykmJiEodGhpcy5jdXJyZW50Vmlldz09PSdob21lJyl9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ3ZWF0aGVyLXZpZXdcIixcbiAgICAgICAgICBcImF0dHJcIjoge31cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiYmxvY2tcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAodGhpcy5jdXJyZW50Vmlldz09PSdxdW90ZXMnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J2hvbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3dlYXRoZXInKX0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInF1b3Rlcy12aWV3XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gKHRoaXMuY3VycmVudFZpZXc9PT0nbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J2hvbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3dlYXRoZXInKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J3F1b3RlcycpfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwibWUtdmlld1wiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJib3R0b20tbmF2XCIsXG4gICAgICBcImF0dHJcIjoge1xuICAgICAgICBcImN1cnJlbnRJbmRleFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuY3VycmVudEluZGV4fVxuICAgICAgfSxcbiAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgXCJjaGFuZ2VcIjogXCJoYW5kbGVOYXZDaGFuZ2VcIlxuICAgICAgfVxuICAgIH1cbiAgXVxufSIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC9ib3R0b20tbmF2JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9Y29tcCZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXBcIilcbn0pO1xuOyIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC9ob21lLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L21lLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L3F1b3Rlcy12aWV3JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9Y29tcCZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXBcIilcbn0pO1xuOyIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC93ZWF0aGVyLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsInJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT1ib3R0b20tbmF2XCIpXG5yZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3V4LWxvYWRlci5qcz9jd2Q9L1VzZXJzL3dqZi9EZXNrdG9wL1lMVC9xdWljay1hcHAvd2VhdGhlci93ZWF0aGVyJnR5cGU9aW1wb3J0IS4uLy4uL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD91eFR5cGU9Y29tcCZuYW1lPWhvbWUtdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXIvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT13ZWF0aGVyLXZpZXdcIilcbnJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vY29tcG9uZW50cy92aWV3cy9RdW90ZXMvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT1xdW90ZXMtdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P3V4VHlwZT1jb21wJm5hbWU9bWUtdmlld1wiKVxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYWNjZXNzLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1wYWdlXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2luZGV4JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZpbXBvcnROYW1lc1tdPWJvdHRvbS1uYXYsaW1wb3J0TmFtZXNbXT1ob21lLXZpZXcsaW1wb3J0TmFtZXNbXT13ZWF0aGVyLXZpZXcsaW1wb3J0TmFtZXNbXT1xdW90ZXMtdmlldyxpbXBvcnROYW1lc1tdPW1lLXZpZXdcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9sZXNzLWxvYWRlci9kaXN0L2Nqcy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbn0pO1xuJGFwcF9ib290c3RyYXAkKCdAYXBwLWNvbXBvbmVudC9pbmRleCcseyBwYWNrYWdlclZlcnNpb246IFFVSUNLQVBQX1RPT0xLSVRfVkVSU0lPTiB9KTsiXSwibmFtZXMiOlsicHJpdmF0ZSIsImN1cnJlbnRWaWV3IiwiY3VycmVudEluZGV4Iiwidmlld01hcCIsImhhbmRsZU5hdkNoYW5nZSIsImV2dCIsImRldGFpbCIsImluZGV4IiwicHJvcHMiLCJkZWZhdWx0IiwiZGF0YSIsInRhYkxpc3QiLCJ0aWQiLCJ0ZXh0IiwiaWNvbiIsInNlbGVjdGVkSWNvbiIsIm9uVGFiQ2xpY2siLCIkZW1pdCIsIl9zeXN0ZW0iLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIl9zeXN0ZW0yIiwiZSIsIl9fZXNNb2R1bGUiLCJfZGVmYXVsdCIsImV4cG9ydHMiLCJ0b29sTGlzdCIsImlkIiwibmFtZSIsImRldmljZUluZm8iLCJtb2RlbCIsIm9uSW5pdCIsImdldERldmljZUluZm8iLCJ0aGF0IiwiZGV2aWNlIiwiZ2V0SW5mbyIsInN1Y2Nlc3MiLCJicmFuZCIsImZhaWwiLCJjb2RlIiwiY29uc29sZSIsImxvZyIsIm9uVG9vbENsaWNrIiwidG9vbCIsInJvdXRlciIsInB1c2giLCJ1cmkiLCJfc3lzdGVtMyIsInVzZXJJbmZvIiwiYXZhdGFyIiwiaWNwIiwibWVudUl0ZW1zIiwic3VidGV4dCIsImFkZFRvRGVza3RvcCIsInNob3J0Y3V0IiwicHJvbXB0Iiwic2hvd1RvYXN0IiwibWVzc2FnZSIsImhhc0luc3RhbGxlZCIsInJldCIsImluc3RhbGxlZCIsImluc3RhbGxTaG9ydGN1dCIsImluc3RhbGwiLCJvbkl0ZW1DbGljayIsImltYWdlTGlzdCIsInNyYyIsImNsYXNzaWNRdW90ZXMiLCJzaG93UmFuZG9tUXVvdGUiLCJyYW5kb21JbmRleCIsIk1hdGgiLCJmbG9vciIsInJhbmRvbSIsImxlbmd0aCIsInJhbmRvbVF1b3RlIiwic2hvd0RpYWxvZyIsInRpdGxlIiwiYnV0dG9ucyIsImNvbG9yIiwiY2FuY2VsIiwiX2NpdHlfY24iLCJ3ZWF0aGVyRGF0YSIsImxvY2F0aW9uIiwidGVtcGVyYXR1cmUiLCJkYXRlIiwiZGV0YWlscyIsImxhYmVsIiwidmFsdWUiLCJnZXRGb3JtYXR0ZWREYXRlIiwiZ2V0R2VvIiwiZGF5cyIsInRvZGF5IiwiRGF0ZSIsImRheU9mV2VlayIsImdldERheSIsInllYXIiLCJnZXRGdWxsWWVhciIsIm1vbnRoIiwiZ2V0TW9udGgiLCJzbGljZSIsImRheSIsImdldERhdGUiLCJnZW9sb2NhdGlvbiIsImdldExvY2F0aW9uIiwicmV2ZXJzZUdlb2NvZGVRdWVyeSIsImxhdGl0dWRlIiwibG9uZ2l0dWRlIiwiY29vcmRUeXBlIiwiaW5jbHVkZVBvaUluZm8iLCJjaXR5IiwiZ2V0V2VhdGhlciIsImVycm9tc2ciLCJlcnJvY29kZSIsImNpdHlEYXRhIiwiY2l0eUpzb24iLCJmaW5kIiwiaXRlbSIsImNpdHlaaCIsImNpdHlDb2RlIiwiZmV0Y2giLCJ1cmwiLCJyZXNwb25zZVR5cGUiLCJyZXMiLCJKU09OIiwicGFyc2UiLCJzdGF0dXMiLCJ3ZW5kdSIsInNoaWR1IiwiZm9yZWNhc3QiLCJmeCIsImZsIiwidHlwZSIsInF1YWxpdHkiXSwic291cmNlUm9vdCI6IiJ9