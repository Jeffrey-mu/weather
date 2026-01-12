/******/ (() => { // webpackBootstrap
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
    currentView: 'Home',
    currentIndex: 0,
    viewMap: ['Home', 'Category', 'Me']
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
        tid: 'Home',
        text: '首页',
        icon: '/app/assets/images/material-symbols--home-outline-rounded.png',
        selectedIcon: '/app/assets/images/material-symbols--home-outline-rounded (2).png'
      }, {
        tid: 'Category',
        text: '分类',
        icon: '/app/assets/images/oui--vis-tag-cloud (1).png',
        selectedIcon: '/app/assets/images/oui--vis-tag-cloud.png'
      }, {
        tid: 'Me',
        text: '我的',
        icon: '/app/assets/images/bx--user.png',
        selectedIcon: '/app/assets/images/bx--user (1).png'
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Category/index.ux?uxType=comp":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Category/index.ux?uxType=comp ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _mock = __webpack_require__(/*! ../../../helper/mock.js */ "./src/app/helper/mock.js");
var _system = _interopRequireDefault($app_require$("@app-module/system.router"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      categories: _mock.categories,
      currentWallpapers: [],
      currentIndex: 0
    };
  },
  onInit() {
    this.currentWallpapers = _mock.categorizedWallpapers[_mock.categories[0].id];
  },
  onCategoryClick(index) {
    this.currentIndex = index;
    this.currentWallpapers = _mock.categorizedWallpapers[_mock.categories[index].id];
  },
  onImageClick(url) {
    _system.default.push({
      uri: '/app/pages/Preview',
      params: {
        url: encodeURIComponent(url)
      }
    });
  }
};}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Home/index.ux?uxType=comp":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Home/index.ux?uxType=comp ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _mock = __webpack_require__(/*! ../../../helper/mock.js */ "./src/app/helper/mock.js");
var _system = _interopRequireDefault($app_require$("@app-module/system.router"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.prompt"));
var _utils = _interopRequireDefault(__webpack_require__(/*! ../../../helper/utils.js */ "./src/app/helper/utils.js"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  private: {
    wallpaperList: []
  },
  data() {
    return {
      currentIndex: 0
    };
  },
  onInit() {
    this.wallpaperList = _mock.wallpaperList;
  },
  onSwiperChange(e) {
    this.currentIndex = e.index;
  },
  onImageClick(url) {
    _system.default.push({
      uri: '/app/pages/Preview',
      params: {
        url: encodeURIComponent(url)
      }
    });
  },
  onDownload(url) {
    this.onImageClick(url);
  },
  onShare(url) {
    _utils.default.shareImage(url);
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
var _system = _interopRequireDefault($app_require$("@app-module/system.prompt"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.app"));
var _system3 = _interopRequireDefault($app_require$("@app-module/system.router"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  data() {
    return {
      menu: [{
        id: 'agreement',
        text: '用户协议'
      }, {
        id: 'privacy',
        text: '隐私政策'
      }, {
        id: 'version',
        text: '版本号',
        sub: _system2.default.getInfo ? _system2.default.getInfo().versionName : '1.0.0'
      }]
    };
  },
  onItemClick(id) {
    switch (id) {
      case 'favorite':
        _system.default.showToast({
          message: '我的收藏 (TODO)'
        });
        break;
      case 'download':
        _system.default.showToast({
          message: '我的下载 (TODO)'
        });
        break;
      case 'privacy':
        _system3.default.push({
          uri: '/app/pages/Privacy'
        });
        break;
      case 'agreement':
        _system3.default.push({
          uri: '/app/pages/Agreement'
        });
        break;
      case 'feedback':
        _system3.default.push({
          uri: '/app/pages/Feedback'
        });
        break;
      default:
        break;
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
    "backgroundColor": "#000000",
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
    "display": "none",
    "width": "48px",
    "height": "48px"
  },
  ".label": {
    "marginTop": "4px",
    "fontSize": "24px",
    "color": "#888888"
  },
  ".active": {
    "color": "#ffffff"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Category/index.ux?uxType=comp":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Category/index.ux?uxType=comp ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".wallpaper-image": {
    "width": "100%",
    "height": "100%",
    "objectFit": "cover"
  },
  ".category-view": {
    "flexDirection": "column",
    "flex": 1,
    "backgroundColor": "#ffffff",
    "width": "100%",
    "height": "100%"
  },
  ".tabs-wrapper": {
    "width": "100%",
    "backgroundColor": "#ffffff",
    "paddingTop": "80px",
    "paddingRight": "0px",
    "paddingBottom": "0px",
    "paddingLeft": "20px",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f0f0f0"
  },
  ".tabs-scroller": {
    "height": "80px",
    "width": "100%",
    "flexDirection": "row"
  },
  ".tab-item": {
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "marginRight": "40px"
  },
  ".tab-text": {
    "fontSize": "28px",
    "color": "#666666",
    "paddingBottom": "10px"
  },
  ".text-active": {
    "color": "#007AFF",
    "fontWeight": "bold"
  },
  ".active-line": {
    "width": "40px",
    "height": "4px",
    "backgroundColor": "rgba(0,0,0,0)",
    "borderRadius": "2px"
  },
  ".show-line": {
    "backgroundColor": "#007AFF"
  },
  ".wallpaper-grid": {
    "flex": 1,
    "paddingTop": "20px",
    "paddingRight": "20px",
    "paddingBottom": "20px",
    "paddingLeft": "20px"
  },
  ".wallpaper-card": {
    "width": "100%",
    "height": "420px",
    "paddingTop": "10px",
    "paddingRight": "10px",
    "paddingBottom": "10px",
    "paddingLeft": "10px"
  },
  ".image-box": {
    "width": "100%",
    "height": "100%",
    "borderRadius": "24px",
    "overflow": "hidden"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Home/index.ux?uxType=comp":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Home/index.ux?uxType=comp ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".wallpaper-image": {
    "width": "100%",
    "height": "100%",
    "objectFit": "cover"
  },
  ".home-view": {
    "width": "100%",
    "height": "100%",
    "flex": 1,
    "backgroundColor": "#000000"
  },
  ".wallpaper-swiper": {
    "flex": 1,
    "width": "100%",
    "height": "100%"
  },
  ".wallpaper-item": {
    "width": "100%",
    "height": "100%"
  },
  ".wallpaper-container": {
    "width": "100%",
    "height": "100%"
  },
  ".floating-actions": {
    "position": "absolute",
    "right": "40px",
    "bottom": "200px",
    "flexDirection": "column",
    "justifyContent": "center",
    "alignItems": "center"
  },
  ".action-btn": {
    "flexDirection": "column",
    "justifyContent": "center",
    "alignItems": "center",
    "marginBottom": "60px"
  },
  ".action-icon": {
    "width": "72px",
    "height": "72px"
  },
  ".action-label": {
    "color": "#ffffff",
    "fontSize": "24px",
    "marginTop": "8px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Me/index.ux?uxType=comp":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Me/index.ux?uxType=comp ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".wallpaper-image": {
    "width": "100%",
    "height": "100%",
    "objectFit": "cover"
  },
  ".me-view": {
    "flex": 1,
    "flexDirection": "column",
    "backgroundColor": "#f8f8f8",
    "paddingBottom": "120px"
  },
  ".header-section": {
    "width": "100%",
    "height": "450px",
    "backgroundColor": "#005aea",
    "flexDirection": "column",
    "justifyContent": "center",
    "alignItems": "center",
    "marginBottom": "30px"
  },
  ".avatar-wrap": {
    "width": "140px",
    "height": "140px",
    "borderRadius": "70px",
    "overflow": "hidden",
    "boxShadow": "0 10px 30px rgba(0, 0, 0, 0.05)",
    "marginBottom": "20px"
  },
  ".menu-container": {},
  ".menu-card": {
    "width": "100%",
    "backgroundColor": "#ffffff",
    "flexDirection": "column",
    "paddingTop": "10px",
    "paddingRight": "0px",
    "paddingBottom": "10px",
    "paddingLeft": "0px"
  },
  ".menu-item": {
    "height": "110px",
    "marginTop": "0px",
    "marginRight": "32px",
    "marginBottom": "0px",
    "marginLeft": "32px",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#f2f2f2",
    "justifyContent": "space-between",
    "alignItems": "center",
    "backgroundColor:active": "#fafafa"
  },
  ".no-border": {
    "borderBottomWidth": "0px"
  },
  ".menu-text": {
    "fontSize": "30px",
    "color": "#666666"
  },
  ".menu-sub": {
    "fontSize": "26px",
    "color": "#bbbbbb",
    "marginRight": "12px"
  },
  ".arrow-icon": {
    "width": "50px",
    "height": "50px",
    "opacity": 0.2
  },
  ".footer-info": {
    "marginTop": "80px",
    "justifyContent": "center"
  },
  ".copyright": {
    "fontSize": "22px",
    "color": "#cccccc"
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
    "flexDirection": "column"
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Category/index.ux?uxType=comp&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Category/index.ux?uxType=comp& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "category-view"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "tabs-wrapper"
      ],
      "children": [
        {
          "type": "list",
          "attr": {
            "scrollDirection": "horizontal",
            "showScrollbar": "false"
          },
          "classList": [
            "tabs-scroller"
          ],
          "children": [
            {
              "type": "list-item",
              "attr": {
                "type": "tab"
              },
              "classList": [
                "tab-item"
              ],
              "repeat": function () {return this.categories},
              "events": {
                "click": function (evt) { return this.onCategoryClick(this.$idx,evt)}
              },
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.$item.name}
                  },
                  "classList": function () {return ['tab-text', this.currentIndex==this.$idx?'text-active':'']}
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['active-line', this.currentIndex==this.$idx?'show-line':'']}
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "list",
      "attr": {
        "columns": "2",
        "scrollbar": "hide"
      },
      "classList": [
        "wallpaper-grid"
      ],
      "children": [
        {
          "type": "list-item",
          "attr": {},
          "repeat": function () {return this.currentWallpapers},
          "classList": [
            "wallpaper-card"
          ],
          "events": {
            "click": function (evt) { return this.onImageClick(this.$item.url,evt)}
          },
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "image-box"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.url},
                    "alt": "/app/components/views/Category/wallpaper"
                  },
                  "classList": [
                    "wallpaper-image"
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Home/index.ux?uxType=comp&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Home/index.ux?uxType=comp& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "stack",
  "attr": {},
  "classList": [
    "home-view"
  ],
  "children": [
    {
      "type": "swiper",
      "attr": {
        "vertical": "true",
        "autoplay": "false",
        "debounce": "0",
        "indicator": "false",
        "index": function () {return this.currentIndex}
      },
      "classList": [
        "wallpaper-swiper"
      ],
      "events": {
        "change": "onSwiperChange"
      },
      "children": [
        {
          "type": "swiper-item",
          "attr": {},
          "repeat": function () {return this.wallpaperList},
          "classList": [
            "wallpaper-item"
          ],
          "children": [
            {
              "type": "stack",
              "attr": {},
              "classList": [
                "wallpaper-container"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.$item.url}
                  },
                  "classList": [
                    "wallpaper-image"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "floating-actions"
                  ],
                  "children": [
                    {
                      "type": "div",
                      "attr": {},
                      "classList": [
                        "action-btn"
                      ],
                      "events": {
                        "click": function (evt) { return this.onDownload(this.$item.url,evt)}
                      },
                      "children": [
                        {
                          "type": "image",
                          "attr": {
                            "src": "/app/assets/images/icomoon-free--cloud-download.png"
                          },
                          "classList": [
                            "action-icon"
                          ]
                        },
                        {
                          "type": "text",
                          "attr": {
                            "value": "下载"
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
                        "action-btn"
                      ],
                      "events": {
                        "click": function (evt) { return this.onShare(this.$item.url,evt)}
                      },
                      "children": [
                        {
                          "type": "image",
                          "attr": {
                            "src": "/app/assets/images/icon-park-solid--share-two.png"
                          },
                          "classList": [
                            "action-icon"
                          ]
                        },
                        {
                          "type": "text",
                          "attr": {
                            "value": "分享"
                          },
                          "classList": [
                            "action-label"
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
    "me-view"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "header-section"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "avatar-wrap"
          ],
          "children": [
            {
              "type": "image",
              "attr": {
                "src": "/app/assets/images/logo.png"
              },
              "classList": [
                "avatar"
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
        "menu-container"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "menu-card"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "repeat": {
                "exp": function () {return this.menu},
                "key": "index",
                "value": "item"
              },
              "classList": function () {return ['menu-item', this.index===this.menu.length-1?'no-border':'']},
              "events": {
                "click": function (evt) { return this.onItemClick(this.item.id,evt)}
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
                      "type": "text",
                      "attr": {
                        "value": function () {return this.item.text}
                      },
                      "classList": [
                        "menu-text"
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
                        "value": function () {return this.item.sub}
                      },
                      "classList": [
                        "menu-sub"
                      ],
                      "shown": function () {return this.item.sub}
                    },
                    {
                      "type": "image",
                      "attr": {
                        "src": "/app/assets/images/lsicon--right-outline.png"
                      },
                      "shown": function () {return !(this.item.sub)},
                      "classList": [
                        "arrow-icon"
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
        "footer-info"
      ],
      "children": [
        {
          "type": "text",
          "attr": {
            "value": "Copyright © 2024 壁纸工作室"
          },
          "classList": [
            "copyright"
          ]
        }
      ]
    }
  ]
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=category-view,importNames[]=me-view":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=category-view,importNames[]=me-view ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
      "shown": function () {return this.currentView==='Home'},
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
      "shown": function () {return (this.currentView==='Category')&&!(this.currentView==='Home')},
      "children": [
        {
          "type": "category-view",
          "attr": {}
        }
      ]
    },
    {
      "type": "block",
      "attr": {},
      "shown": function () {return (this.currentView==='Me')&&!(this.currentView==='Home')&&!(this.currentView==='Category')},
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Category/index.ux?uxType=comp&name=category-view":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Category/index.ux?uxType=comp&name=category-view ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {


var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/components/views/Category/index.ux?uxType=comp")
$app_define$('@app-component/category-view', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=comp& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/components/views/Category/index.ux?uxType=comp&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=comp */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/components/views/Category/index.ux?uxType=comp")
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

/***/ "./src/app/helper/mock.js":
/*!********************************!*\
  !*** ./src/app/helper/mock.js ***!
  \********************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports.wallpaperList = exports.categorizedWallpapers = exports.categories = void 0;
// mock.js
// 模拟壁纸数据
const wallpaperData = [{
  "type": "动漫｜二次元",
  "data": [{
    "id": "16258537836301696.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/16258537836301696.jpg"
  }, {
    "id": "16546545709469056.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/16546545709469056.jpg"
  }, {
    "id": "17223062102068608.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17223062102068608.jpg"
  }, {
    "id": "17728937692548480.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17728937692548480.jpg"
  }, {
    "id": "17759397907647872.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17759397907647872.jpg"
  }, {
    "id": "17838722046545280.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17838722046545280.jpg"
  }, {
    "id": "17854742796946816.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17854742796946816.jpg"
  }, {
    "id": "17905810120101248.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/17905810120101248.jpg"
  }, {
    "id": "18058657724681600.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/18058657724681600.jpg"
  }, {
    "id": "18076214006173056.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/18076214006173056.jpg"
  }, {
    "id": "18131827335679360.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/18131827335679360.jpg"
  }, {
    "id": "18148595407637888.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/18148595407637888.jpg"
  }, {
    "id": "18148604440006016.jpg",
    "url": "/app/assets/images/wallpapers/动漫｜二次元/18148604440006016.jpg"
  }]
}, {
  "type": "安逸｜自由",
  "data": [{
    "id": "15752853885980992.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/15752853885980992.jpg"
  }, {
    "id": "16715232053087616.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/16715232053087616.jpg"
  }, {
    "id": "16884738561199488.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/16884738561199488.jpg"
  }, {
    "id": "17223058711891328.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17223058711891328.jpg"
  }, {
    "id": "17223131832438144.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17223131832438144.jpg"
  }, {
    "id": "17266284241079680.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17266284241079680.jpg"
  }, {
    "id": "17638039745056128.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17638039745056128.jpg"
  }, {
    "id": "17648894224878976.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17648894224878976.jpg"
  }, {
    "id": "17866357634616704.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17866357634616704.jpg"
  }, {
    "id": "17893957401955712.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17893957401955712.jpg"
  }, {
    "id": "17893957589585280.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17893957589585280.jpg"
  }, {
    "id": "17893957647650176.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/17893957647650176.jpg"
  }, {
    "id": "18188682213379456.jpg",
    "url": "/app/assets/images/wallpapers/安逸｜自由/18188682213379456.jpg"
  }]
}, {
  "type": "未定义",
  "data": [{
    "id": "15533318128963904.jpg",
    "url": "/app/assets/images/wallpapers/未定义/15533318128963904.jpg"
  }, {
    "id": "15636559067058496.jpg",
    "url": "/app/assets/images/wallpapers/未定义/15636559067058496.jpg"
  }, {
    "id": "16546193516973440.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16546193516973440.jpg"
  }, {
    "id": "16636016830696832.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636016830696832.jpg"
  }, {
    "id": "16636016895315328.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636016895315328.jpg"
  }, {
    "id": "16636017044540800.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636017044540800.jpg"
  }, {
    "id": "16636017175350656.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636017175350656.jpg"
  }, {
    "id": "16636017236364672.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636017236364672.jpg"
  }, {
    "id": "16636017371630976.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16636017371630976.jpg"
  }, {
    "id": "16903469306269056.jpg",
    "url": "/app/assets/images/wallpapers/未定义/16903469306269056.jpg"
  }, {
    "id": "17223059530042752.jpg",
    "url": "/app/assets/images/wallpapers/未定义/17223059530042752.jpg"
  }, {
    "id": "bd86f70f0f8aab0cbe0433707b19f8b8.jpg",
    "url": "/app/assets/images/wallpapers/未定义/bd86f70f0f8aab0cbe0433707b19f8b8.jpg"
  }, {
    "id": "e58e7365cac0d5957d2c6c7d8e0e9e41.jpg",
    "url": "/app/assets/images/wallpapers/未定义/e58e7365cac0d5957d2c6c7d8e0e9e41.jpg"
  }]
}, {
  "type": "游戏｜玩具",
  "data": [{
    "id": "15189047095954752.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/15189047095954752.jpg"
  }, {
    "id": "15737077869351232.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/15737077869351232.jpg"
  }, {
    "id": "17747334177017216.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/17747334177017216.jpg"
  }, {
    "id": "17814183849676160.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/17814183849676160.jpg"
  }, {
    "id": "18171712251809152.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18171712251809152.jpg"
  }, {
    "id": "18181449530920320.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181449530920320.jpg"
  }, {
    "id": "18181449714355584.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181449714355584.jpg"
  }, {
    "id": "18181449800142208.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181449800142208.jpg"
  }, {
    "id": "18181449879637376.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181449879637376.jpg"
  }, {
    "id": "18181450147941760.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181450147941760.jpg"
  }, {
    "id": "18181450243427712.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181450243427712.jpg"
  }, {
    "id": "18181923653995904.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18181923653995904.jpg"
  }, {
    "id": "18182034115513728.jpg",
    "url": "/app/assets/images/wallpapers/游戏｜玩具/18182034115513728.jpg"
  }]
}, {
  "type": "科幻｜星云",
  "data": [{
    "id": "17648894224878976.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/17648894224878976.jpg"
  }, {
    "id": "17911984163769728.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/17911984163769728.jpg"
  }, {
    "id": "17979353376214400.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/17979353376214400.jpg"
  }, {
    "id": "18031385902763392.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18031385902763392.jpg"
  }, {
    "id": "18058657724681600.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18058657724681600.jpg"
  }, {
    "id": "18076214006173056.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18076214006173056.jpg"
  }, {
    "id": "18092529752198528.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18092529752198528.jpg"
  }, {
    "id": "18097791733714304.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18097791733714304.jpg"
  }, {
    "id": "18098513528147328.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18098513528147328.jpg"
  }, {
    "id": "18098515183586688.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18098515183586688.jpg"
  }, {
    "id": "18131827335679360.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18131827335679360.jpg"
  }, {
    "id": "18140121411210624.jpg",
    "url": "/app/assets/images/wallpapers/科幻｜星云/18140121411210624.jpg"
  }]
}, {
  "type": "程序｜代码",
  "data": [{
    "id": "141a8048b9c6954c68c24696a3a41301.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/141a8048b9c6954c68c24696a3a41301.jpg"
  }, {
    "id": "16885047262760320.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/16885047262760320.jpg"
  }, {
    "id": "16885047760702848.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/16885047760702848.jpg"
  }, {
    "id": "1c93c3599025a6a47035ab87ae93eabc.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/1c93c3599025a6a47035ab87ae93eabc.jpg"
  }, {
    "id": "3567844e812bf2ae3641f56e3fc5b6a23567844e812bf2ae3641f56e3fc5b6a2.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/3567844e812bf2ae3641f56e3fc5b6a23567844e812bf2ae3641f56e3fc5b6a2.jpg"
  }, {
    "id": "3ec870ec3fac5d789334ac3705e29967.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/3ec870ec3fac5d789334ac3705e29967.jpg"
  }, {
    "id": "7b37f8275580d4ae647de380a5ee53677b37f8275580d4ae647de380a5ee5367.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/7b37f8275580d4ae647de380a5ee53677b37f8275580d4ae647de380a5ee5367.jpg"
  }, {
    "id": "c586aa05d9f4923c89250b753db6988ec586aa05d9f4923c89250b753db6988e.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/c586aa05d9f4923c89250b753db6988ec586aa05d9f4923c89250b753db6988e.jpg"
  }, {
    "id": "dcf862c43b8ed0e3b21d1c47ed054ed9.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/dcf862c43b8ed0e3b21d1c47ed054ed9.jpg"
  }, {
    "id": "dcf862c43b8ed0e3b21d1c47ed054ed9dcf862c43b8ed0e3b21d1c47ed054ed9.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/dcf862c43b8ed0e3b21d1c47ed054ed9dcf862c43b8ed0e3b21d1c47ed054ed9.jpg"
  }, {
    "id": "e91042d24598c705be31211c19038f83.jpg",
    "url": "/app/assets/images/wallpapers/程序｜代码/e91042d24598c705be31211c19038f83.jpg"
  }]
}, {
  "type": "自制｜艺术",
  "data": [{
    "id": "17648894224878976.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/17648894224878976.jpg"
  }, {
    "id": "17911984163769728.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/17911984163769728.jpg"
  }, {
    "id": "17979353376214400.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/17979353376214400.jpg"
  }, {
    "id": "18031385902763392.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18031385902763392.jpg"
  }, {
    "id": "18058657724681600.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18058657724681600.jpg"
  }, {
    "id": "18076214006173056.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18076214006173056.jpg"
  }, {
    "id": "18092529752198528.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18092529752198528.jpg"
  }, {
    "id": "18097791733714304.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18097791733714304.jpg"
  }, {
    "id": "18098513528147328.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18098513528147328.jpg"
  }, {
    "id": "18098515183586688.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18098515183586688.jpg"
  }, {
    "id": "18131827335679360.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18131827335679360.jpg"
  }, {
    "id": "18140121411210624.jpg",
    "url": "/app/assets/images/wallpapers/自制｜艺术/18140121411210624.jpg"
  }]
}, {
  "type": "魅力｜迷人",
  "data": [{
    "id": "17213255560842624.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17213255560842624.jpg"
  }, {
    "id": "17740657128557952.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17740657128557952.jpg"
  }, {
    "id": "17867238227365248.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17867238227365248.jpg"
  }, {
    "id": "17951816501218688.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17951816501218688.jpg"
  }, {
    "id": "17951858751360384.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17951858751360384.jpg"
  }, {
    "id": "17951878625742208.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/17951878625742208.jpg"
  }, {
    "id": "18085974041283968.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18085974041283968.jpg"
  }, {
    "id": "18097791477861760.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18097791477861760.jpg"
  }, {
    "id": "18097791733714304.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18097791733714304.jpg"
  }, {
    "id": "18133610587606400.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18133610587606400.jpg"
  }, {
    "id": "18140121411210624.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18140121411210624.jpg"
  }, {
    "id": "18174459824033152.jpg",
    "url": "/app/assets/images/wallpapers/魅力｜迷人/18174459824033152.jpg"
  }]
}];
function generateMockData(count = 30) {
  return wallpaperData[0].data;
}
const wallpaperList = exports.wallpaperList = generateMockData();
const categories = exports.categories = wallpaperData.map(item => {
  return {
    name: item.type,
    id: item.type
  };
});
const categorizedWallpapers = exports.categorizedWallpapers = wallpaperData.reduce((acc, item) => {
  acc[item.type] = item.data;
  return acc;
}, {});

/***/ }),

/***/ "./src/app/helper/utils.js":
/*!*********************************!*\
  !*** ./src/app/helper/utils.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, exports) => {

"use strict";


Object.defineProperty(exports, "__esModule", ({
  value: true
}));
exports["default"] = void 0;
/**
 * 您可以将常用的方法、或系统 API，统一封装，暴露全局，以便各页面、组件调用，而无需 require / import.
 */
const prompt = $app_require$('@app-module/system.prompt');

/**
 * 拼接 url 和参数
 */
function queryString(url, query) {
  let str = [];
  for (let key in query) {
    str.push(key + '=' + query[key]);
  }
  let paramStr = str.join('&');
  return paramStr ? `${url}?${paramStr}` : url;
}
function showToast(message = '', duration = 0) {
  if (!message) return;
  prompt.showToast({
    message: message,
    duration
  });
}

/*
 * 分享图片至系统分享面板
 * @param {String} url 远程图片链接或本地路径
 */
function shareImage(url, cb = () => {}) {
  if (!url) return;
  const share = $app_require$('@app-module/system.share');
  const request = $app_require$('@app-module/system.request');
  const prompt = $app_require$('@app-module/system.prompt');

  // 如果是以 http 开头，先下载到缓存再分享；否则认为已是本地 uri
  const isRemote = /^https?:/.test(url);
  const doShare = localUri => {
    share.share({
      type: 'image',
      uri: localUri,
      success: () => {
        prompt.showToast({
          message: '已调起分享'
        });
        cb(true);
      },
      fail: () => {
        prompt.showToast({
          message: '分享失败'
        });
        cb(false);
      }
    });
  };
  if (!isRemote) {
    doShare(url);
    return;
  }
  const tempPath = `internal://cache/share_${Date.now()}.jpg`;
  request.download({
    url,
    fileUri: tempPath,
    success: d => {
      request.onDownloadComplete(({
        token,
        success
      }) => {
        if (success) doShare(tempPath);else prompt.showToast({
          message: '下载失败, 无法分享'
        });
      });
    },
    fail: () => {
      prompt.showToast({
        message: '下载失败, 无法分享'
      });
    }
  });
}
var _default = exports["default"] = {
  showToast,
  queryString,
  shareImage
};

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
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Category/index.ux?uxType=comp&name=category-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Category/index.ux?uxType=comp&name=category-view")
__webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../components/views/Me/index.ux?uxType=comp&name=me-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Me/index.ux?uxType=comp&name=me-view")
var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/AppShell/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=category-view,importNames[]=me-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/AppShell/index.ux?uxType=page&importNames[]=bottom-nav,importNames[]=home-view,importNames[]=category-view,importNames[]=me-view")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/less-loader/dist/cjs.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/AppShell/index.ux?uxType=page")
});
$app_bootstrap$('@app-component/index',{ packagerVersion: "2.0.6-beta.1" });
})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7Ozs7OztBQ3hDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEM7Ozs7Ozs7Ozs7QUMxRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtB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QUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQztBQUVMLENBQUMsRUFDRDtFQUNFLE1BQU0sRUFBRSxPQUFPO0VBQ2YsTUFBTSxFQUFFLENBQ047SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUM7QUFFTCxDQUFDLEVBQ0Q7RUFDRSxNQUFNLEVBQUUsS0FBSztFQUNiLE1BQU0sRUFBRSxDQUNOO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSxzQ0FBc0M7SUFDNUMsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHNDQUFzQztJQUM1QyxLQUFLLEVBQUU7RUFDVCxDQUFDO0FBRUwsQ0FBQyxFQUNEO0VBQ0UsTUFBTSxFQUFFLE9BQU87RUFDZixNQUFNLEVBQUUsQ0FDTjtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQztBQUVMLENBQUMsRUFDRDtFQUNFLE1BQU0sRUFBRSxPQUFPO0VBQ2YsTUFBTSxFQUFFLENBQ047SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDO0FBRUwsQ0FBQyxFQUNEO0VBQ0UsTUFBTSxFQUFFLE9BQU87RUFDZixNQUFNLEVBQUUsQ0FDTjtJQUNFLElBQUksRUFBRSxzQ0FBc0M7SUFDNUMsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSxzQ0FBc0M7SUFDNUMsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHNFQUFzRTtJQUM1RSxLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsc0NBQXNDO0lBQzVDLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSxzRUFBc0U7SUFDNUUsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHNFQUFzRTtJQUM1RSxLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsc0NBQXNDO0lBQzVDLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSxzRUFBc0U7SUFDNUUsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHNDQUFzQztJQUM1QyxLQUFLLEVBQUU7RUFDVCxDQUFDO0FBRUwsQ0FBQyxFQUNEO0VBQ0UsTUFBTSxFQUFFLE9BQU87RUFDZixNQUFNLEVBQUUsQ0FDTjtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUM7QUFFTCxDQUFDLEVBQ0Q7RUFDRSxNQUFNLEVBQUUsT0FBTztFQUNmLE1BQU0sRUFBRSxDQUNOO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1QkFBdUI7SUFDN0IsS0FBSyxFQUFFO0VBQ1QsQ0FBQyxFQUNEO0lBQ0UsSUFBSSxFQUFFLHVCQUF1QjtJQUM3QixLQUFLLEVBQUU7RUFDVCxDQUFDLEVBQ0Q7SUFDRSxJQUFJLEVBQUUsdUJBQXVCO0lBQzdCLEtBQUssRUFBRTtFQUNULENBQUMsRUFDRDtJQUNFLElBQUksRUFBRSx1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Q0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyxnOUJBQXNlO0FBQ2xoQixpQ0FBaUMsbUJBQU8sQ0FBQyxvakNBQThoQjtBQUN2a0IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9BcHBTaGVsbC9pbmRleC51eD84Y2NjIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/MGViYyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvQ2F0ZWdvcnkvaW5kZXgudXg/Y2JjNSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD8zMTAwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9NZS9pbmRleC51eD9jMzczIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/NGY0OCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvQ2F0ZWdvcnkvaW5kZXgudXg/NTBkZCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD82MjliIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9NZS9pbmRleC51eD8wMTA1Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvQXBwU2hlbGwvaW5kZXgudXg/NjRhNyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvQm90dG9tTmF2L2luZGV4LnV4Pzk4OTciLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL0NhdGVnb3J5L2luZGV4LnV4P2YyYTMiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL0hvbWUvaW5kZXgudXg/NGUwMyIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvTWUvaW5kZXgudXg/ZmJmYiIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL0FwcFNoZWxsL2luZGV4LnV4PzczMDEiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL0JvdHRvbU5hdi9pbmRleC51eD84Y2ZjIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9DYXRlZ29yeS9pbmRleC51eD9hNjdmIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9Ib21lL2luZGV4LnV4P2UyNDIiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P2ZiYzAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9oZWxwZXIvbW9jay5qcz84MjU2Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvaGVscGVyL3V0aWxzLmpzPzk3NzkiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9BcHBTaGVsbC9pbmRleC51eD8xYWVlIl0sInNvdXJjZXNDb250ZW50IjpbIjxpbXBvcnQgbmFtZT1cImJvdHRvbS1uYXZcIiBzcmM9XCIuLi8uLi9jb21wb25lbnRzL0JvdHRvbU5hdlwiPjwvaW1wb3J0PlxuPGltcG9ydCBuYW1lPVwiaG9tZS12aWV3XCIgc3JjPVwiLi4vLi4vY29tcG9uZW50cy92aWV3cy9Ib21lXCI+PC9pbXBvcnQ+XG48aW1wb3J0IG5hbWU9XCJjYXRlZ29yeS12aWV3XCIgc3JjPVwiLi4vLi4vY29tcG9uZW50cy92aWV3cy9DYXRlZ29yeVwiPjwvaW1wb3J0PlxuPGltcG9ydCBuYW1lPVwibWUtdmlld1wiIHNyYz1cIi4uLy4uL2NvbXBvbmVudHMvdmlld3MvTWVcIj48L2ltcG9ydD5cblxuPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwiYXBwLXNoZWxsXCI+XG4gICAgPCEtLSDliqjmgIHlhoXlrrnljLrln58gLS0+XG4gICAgPGJsb2NrIGlmPVwie3tjdXJyZW50VmlldyA9PT0gJ0hvbWUnfX1cIj5cbiAgICAgIDxob21lLXZpZXc+PC9ob21lLXZpZXc+XG4gICAgPC9ibG9jaz5cbiAgICA8YmxvY2sgZWxpZj1cInt7Y3VycmVudFZpZXcgPT09ICdDYXRlZ29yeSd9fVwiPlxuICAgICAgPGNhdGVnb3J5LXZpZXc+PC9jYXRlZ29yeS12aWV3PlxuICAgIDwvYmxvY2s+XG4gICAgPGJsb2NrIGVsaWY9XCJ7e2N1cnJlbnRWaWV3ID09PSAnTWUnfX1cIj5cbiAgICAgIDxtZS12aWV3PjwvbWUtdmlldz5cbiAgICA8L2Jsb2NrPlxuXG4gICAgPCEtLSDlm7rlrprnmoTlupXpg6jlr7zoiKogLS0+XG4gICAgPGJvdHRvbS1uYXYgY3VycmVudC1pbmRleD1cInt7Y3VycmVudEluZGV4fX1cIiBvbmNoYW5nZT1cImhhbmRsZU5hdkNoYW5nZVwiPjwvYm90dG9tLW5hdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuICBleHBvcnQgZGVmYXVsdCB7XG4gICAgcHJpdmF0ZToge1xuICAgICAgY3VycmVudFZpZXc6ICdIb21lJyxcbiAgICAgIGN1cnJlbnRJbmRleDogMCxcbiAgICAgIHZpZXdNYXA6IFsnSG9tZScsICdDYXRlZ29yeScsICdNZSddXG4gICAgfSxcbiAgICBoYW5kbGVOYXZDaGFuZ2UoZXZ0KSB7XG4gICAgICB0aGlzLmN1cnJlbnRWaWV3ID0gdGhpcy52aWV3TWFwW2V2dC5kZXRhaWwuaW5kZXhdO1xuICAgICAgdGhpcy5jdXJyZW50SW5kZXggPSBldnQuZGV0YWlsLmluZGV4O1xuICAgIH1cbiAgfVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuICAuYXBwLXNoZWxsIHtcbiAgICBmbGV4OiAxO1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIH1cbjwvc3R5bGU+XG5cbiIsIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImJvdHRvbS1uYXZcIj5cbiAgICA8ZGl2IGNsYXNzPVwibmF2LWl0ZW1cIiBmb3I9XCJ7e3RhYkxpc3R9fVwiIG9uY2xpY2s9XCJvblRhYkNsaWNrKCRpZHgpXCI+XG4gICAgICA8aW1hZ2UgY2xhc3M9XCJpY29uXCIgc3JjPVwie3sgY3VycmVudEluZGV4ID09ICRpZHggPyAkaXRlbS5zZWxlY3RlZEljb24gOiAkaXRlbS5pY29uIH19XCI+PC9pbWFnZT5cbiAgICAgIDx0ZXh0IGNsYXNzPVwibGFiZWwge3sgY3VycmVudEluZGV4ID09ICRpZHggPyAnYWN0aXZlJyA6ICcnIH19XCI+e3skaXRlbS50ZXh0fX08L3RleHQ+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgcHJvcHM6IHtcbiAgICBjdXJyZW50SW5kZXg6IHtcbiAgICAgIGRlZmF1bHQ6IDAsXG4gICAgfSxcbiAgfSxcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgdGFiTGlzdDogW1xuICAgICAgICB7XG4gICAgICAgICAgdGlkOiAnSG9tZScsXG4gICAgICAgICAgdGV4dDogJ+mmlumhtScsXG4gICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9tYXRlcmlhbC1zeW1ib2xzLS1ob21lLW91dGxpbmUtcm91bmRlZC5wbmcnLFxuICAgICAgICAgIHNlbGVjdGVkSWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9tYXRlcmlhbC1zeW1ib2xzLS1ob21lLW91dGxpbmUtcm91bmRlZCAoMikucG5nJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpZDogJ0NhdGVnb3J5JyxcbiAgICAgICAgICB0ZXh0OiAn5YiG57G7JyxcbiAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL291aS0tdmlzLXRhZy1jbG91ZCAoMSkucG5nJyxcbiAgICAgICAgICBzZWxlY3RlZEljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvb3VpLS12aXMtdGFnLWNsb3VkLnBuZycsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICB0aWQ6ICdNZScsXG4gICAgICAgICAgdGV4dDogJ+aIkeeahCcsXG4gICAgICAgICAgaWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9ieC0tdXNlci5wbmcnLFxuICAgICAgICAgIHNlbGVjdGVkSWNvbjogJy9hcHAvYXNzZXRzL2ltYWdlcy9ieC0tdXNlciAoMSkucG5nJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfSxcbiAgb25UYWJDbGljayhpbmRleCkge1xuICAgIC8vIOinpuWPkSBjaGFuZ2Ug5LqL5Lu277yM6YCa55+l54i257uE5Lu25YiH5o2i6KeG5Zu+XG4gICAgdGhpcy4kZW1pdCgnY2hhbmdlJywgeyBpbmRleCB9KTtcbiAgfSxcbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG5AaW1wb3J0ICcuLy4uLy4uL2Fzc2V0cy9zdHlsZXMvc3R5bGUubGVzcyc7XG5cbi5ib3R0b20tbmF2IHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICBib3R0b206IDA7XG4gIGxlZnQ6IDA7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMHB4OyAvKiDpq5jluqblrrnnurPlm77moIcr5paH5a2XICovXG4gIGJhY2tncm91bmQtY29sb3I6ICMwMDAwMDA7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZWVlZWVlO1xuICAuZmxleC1ib3gtbWl4aW5zKHJvdywgc3BhY2UtYXJvdW5kLCBjZW50ZXIpO1xufVxuXG4ubmF2LWl0ZW0ge1xuICAuZmxleC1ib3gtbWl4aW5zKGNvbHVtbiwgY2VudGVyLCBjZW50ZXIpO1xuICBmbGV4LWdyb3c6IDE7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLmljb24ge1xuICBkaXNwbGF5OiBub25lO1xuICB3aWR0aDogNDhweDtcbiAgaGVpZ2h0OiA0OHB4O1xufVxuXG4ubGFiZWwge1xuICBtYXJnaW4tdG9wOiA0cHg7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICM4ODg4ODg7XG59XG5cbi5hY3RpdmUge1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJjYXRlZ29yeS12aWV3XCI+XG4gICAgPCEtLSDpobbpg6jmqKrlkJHlj6/mu5rliqjliIbnsbvmoIfnrb4gLS0+XG4gICAgPGRpdiBjbGFzcz1cInRhYnMtd3JhcHBlclwiPlxuICAgICAgPGxpc3RcbiAgICAgICAgY2xhc3M9XCJ0YWJzLXNjcm9sbGVyXCJcbiAgICAgICAgc2Nyb2xsLWRpcmVjdGlvbj1cImhvcml6b250YWxcIlxuICAgICAgICBzaG93LXNjcm9sbGJhcj1cImZhbHNlXCJcbiAgICAgID5cbiAgICAgICAgPGxpc3QtaXRlbVxuICAgICAgICAgIHR5cGU9XCJ0YWJcIlxuICAgICAgICAgIGNsYXNzPVwidGFiLWl0ZW1cIlxuICAgICAgICAgIGZvcj1cInt7IGNhdGVnb3JpZXMgfX1cIlxuICAgICAgICAgIG9uY2xpY2s9XCJvbkNhdGVnb3J5Q2xpY2soJGlkeClcIlxuICAgICAgICA+XG4gICAgICAgICAgPHRleHRcbiAgICAgICAgICAgIGNsYXNzPVwidGFiLXRleHQge3sgY3VycmVudEluZGV4ID09ICRpZHggPyAndGV4dC1hY3RpdmUnIDogJycgfX1cIlxuICAgICAgICAgID5cbiAgICAgICAgICAgIHt7ICRpdGVtLm5hbWUgfX1cbiAgICAgICAgICA8L3RleHQ+XG4gICAgICAgICAgPGRpdlxuICAgICAgICAgICAgY2xhc3M9XCJhY3RpdmUtbGluZSB7eyBjdXJyZW50SW5kZXggPT0gJGlkeCA/ICdzaG93LWxpbmUnIDogJycgfX1cIlxuICAgICAgICAgID48L2Rpdj5cbiAgICAgICAgPC9saXN0LWl0ZW0+XG4gICAgICA8L2xpc3Q+XG4gICAgPC9kaXY+XG5cbiAgICA8IS0tIOWPs+S+p+Wjgee6uOe9keagvCAtLT5cbiAgICA8bGlzdCBjbGFzcz1cIndhbGxwYXBlci1ncmlkXCIgY29sdW1ucz1cIjJcIiBzY3JvbGxiYXI9XCJoaWRlXCI+XG4gICAgICA8bGlzdC1pdGVtXG4gICAgICAgIGZvcj1cInt7IGN1cnJlbnRXYWxscGFwZXJzIH19XCJcbiAgICAgICAgY2xhc3M9XCJ3YWxscGFwZXItY2FyZFwiXG4gICAgICAgIG9uY2xpY2s9XCJvbkltYWdlQ2xpY2soJGl0ZW0udXJsKVwiXG4gICAgICA+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJpbWFnZS1ib3hcIj5cbiAgICAgICAgICA8aW1hZ2VcbiAgICAgICAgICAgIHNyYz1cInt7JGl0ZW0udXJsfX1cIlxuICAgICAgICAgICAgY2xhc3M9XCJ3YWxscGFwZXItaW1hZ2VcIlxuICAgICAgICAgICAgYWx0PVwid2FsbHBhcGVyXCJcbiAgICAgICAgICA+PC9pbWFnZT5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2xpc3QtaXRlbT5cbiAgICA8L2xpc3Q+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbmltcG9ydCB7IGNhdGVnb3JpZXMsIGNhdGVnb3JpemVkV2FsbHBhcGVycyB9IGZyb20gJy4uLy4uLy4uL2hlbHBlci9tb2NrLmpzJ1xuaW1wb3J0IHJvdXRlciBmcm9tICdAc3lzdGVtLnJvdXRlcidcblxuZXhwb3J0IGRlZmF1bHQge1xuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICBjYXRlZ29yaWVzLFxuICAgICAgY3VycmVudFdhbGxwYXBlcnM6IFtdLFxuICAgICAgY3VycmVudEluZGV4OiAwLFxuICAgIH1cbiAgfSxcbiAgb25Jbml0KCkge1xuICAgIHRoaXMuY3VycmVudFdhbGxwYXBlcnMgPSBjYXRlZ29yaXplZFdhbGxwYXBlcnNbY2F0ZWdvcmllc1swXS5pZF1cbiAgfSxcbiAgb25DYXRlZ29yeUNsaWNrKGluZGV4KSB7XG4gICAgdGhpcy5jdXJyZW50SW5kZXggPSBpbmRleFxuICAgIHRoaXMuY3VycmVudFdhbGxwYXBlcnMgPSBjYXRlZ29yaXplZFdhbGxwYXBlcnNbY2F0ZWdvcmllc1tpbmRleF0uaWRdXG4gIH0sXG4gIG9uSW1hZ2VDbGljayh1cmwpIHtcbiAgICByb3V0ZXIucHVzaCh7XG4gICAgICB1cmk6ICcvYXBwL3BhZ2VzL1ByZXZpZXcnLFxuICAgICAgcGFyYW1zOiB7IHVybDogZW5jb2RlVVJJQ29tcG9uZW50KHVybCkgfSxcbiAgICB9KVxuICB9LFxufVxuPC9zY3JpcHQ+XG5cbjxzdHlsZSBsYW5nPVwibGVzc1wiPlxuQGltcG9ydCAnLi4vLi4vLi4vYXNzZXRzL3N0eWxlcy9zdHlsZS5sZXNzJztcblxuLyoqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqXG4gIOazqOaEj++8muW/q+W6lOeUqOaJgOacieWFg+e0oOm7mOiupOS4uiBmbGV4IOW4g+WxgO+8m1xuICDku6XkuIvmoLflvI/lj6rorr7nva7lv4XopoHnmoQgZmxleC1kaXJlY3Rpb24gLyDlsLrlr7hcbiAqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKioqKi9cblxuLmNhdGVnb3J5LXZpZXcge1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBmbGV4OiAxO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xufVxuLyog6aG26YOoIHRhYnMgKi9cbi50YWJzLXdyYXBwZXIge1xuICB3aWR0aDogMTAwJTtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgcGFkZGluZzogMjBweCAwIDAgMjBweDtcbiAgcGFkZGluZy10b3A6IDgwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjBmMGYwO1xufVxuXG4udGFicy1zY3JvbGxlciB7XG4gIGhlaWdodDogODBweDsgLyog56iN5b6u5aKe5Yqg6auY5bqm5Lul5a6557qz5LiL5YiS57q/ICovXG4gIHdpZHRoOiAxMDAlO1xuICBmbGV4LWRpcmVjdGlvbjogcm93O1xufVxuXG4udGFiLWl0ZW0ge1xuICAvKiBsaXN0LWl0ZW0g5Zyo5qiq5ZCRIGxpc3Qg5Lit5Lya6Ieq5Yqo5qiq5ZCR5o6S5YiXICovXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBtYXJnaW4tcmlnaHQ6IDQwcHg7XG59XG5cbi50YWItdGV4dCB7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgY29sb3I6ICM2NjY2NjY7XG4gIHBhZGRpbmctYm90dG9tOiAxMHB4O1xufVxuXG4udGV4dC1hY3RpdmUge1xuICBjb2xvcjogQGJyYW5kO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cblxuLyog5LiL5YiS57q/5qC35byP5pu/5LujIDo6YWZ0ZXIgKi9cbi5hY3RpdmUtbGluZSB7XG4gIHdpZHRoOiA0MHB4O1xuICBoZWlnaHQ6IDRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdHJhbnNwYXJlbnQ7XG4gIGJvcmRlci1yYWRpdXM6IDJweDtcbn1cblxuLnNob3ctbGluZSB7XG4gIGJhY2tncm91bmQtY29sb3I6IEBicmFuZDtcbn1cbi8qIOWjgee6uOe9keagvCAqL1xuLndhbGxwYXBlci1ncmlkIHtcbiAgZmxleDogMTtcbiAgcGFkZGluZzogMjBweDtcbn1cblxuLndhbGxwYXBlci1jYXJkIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogNDIwcHg7XG4gIHBhZGRpbmc6IDEwcHg7XG59XG5cbi5pbWFnZS1ib3gge1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuICBib3JkZXItcmFkaXVzOiAyNHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xufVxuXG4ud2FsbHBhcGVyLWltYWdlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgb2JqZWN0LWZpdDogY292ZXI7XG59XG48L3N0eWxlPlxuIiwiPHRlbXBsYXRlPlxuICA8c3RhY2sgY2xhc3M9XCJob21lLXZpZXdcIj5cbiAgICA8IS0tIOWeguebtCBzd2lwZXIg5YWo5bGP5YiH5o2i5aOB57q4IC0tPlxuICAgIDxzd2lwZXIgY2xhc3M9XCJ3YWxscGFwZXItc3dpcGVyXCIgdmVydGljYWw9XCJ0cnVlXCIgYXV0b3BsYXk9XCJmYWxzZVwiIGRlYm91bmNlPVwiMFwiIGluZGljYXRvcj1cImZhbHNlXCIgaW5kZXg9XCJ7e2N1cnJlbnRJbmRleH19XCIgb25jaGFuZ2U9XCJvblN3aXBlckNoYW5nZVwiPlxuICAgICAgPHN3aXBlci1pdGVtIGZvcj1cInt7d2FsbHBhcGVyTGlzdH19XCIgY2xhc3M9XCJ3YWxscGFwZXItaXRlbVwiPlxuICAgICAgICA8c3RhY2sgY2xhc3M9XCJ3YWxscGFwZXItY29udGFpbmVyXCI+XG4gICAgICAgICAgPGltYWdlIHNyYz1cInt7JGl0ZW0udXJsfX1cIiBjbGFzcz1cIndhbGxwYXBlci1pbWFnZVwiID48L2ltYWdlPlxuXG4gICAgICAgICAgPCEtLSDlj7Pkvqfmgqzmta7kuIvovb0gLyDliIbkuqvmjInpkq4gLS0+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsb2F0aW5nLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhY3Rpb24tYnRuXCIgb25jbGljaz1cIm9uRG93bmxvYWQoJGl0ZW0udXJsKVwiPlxuICAgICAgICAgICAgICA8aW1hZ2UgY2xhc3M9XCJhY3Rpb24taWNvblwiIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29tb29uLWZyZWUtLWNsb3VkLWRvd25sb2FkLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiYWN0aW9uLWxhYmVsXCI+5LiL6L29PC90ZXh0PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWN0aW9uLWJ0blwiIG9uY2xpY2s9XCJvblNoYXJlKCRpdGVtLnVybClcIj5cbiAgICAgICAgICAgICAgPGltYWdlIGNsYXNzPVwiYWN0aW9uLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi1wYXJrLXNvbGlkLS1zaGFyZS10d28ucG5nXCI+PC9pbWFnZT5cbiAgICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJhY3Rpb24tbGFiZWxcIj7liIbkuqs8L3RleHQ+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9zdGFjaz5cbiAgICAgIDwvc3dpcGVyLWl0ZW0+XG4gICAgPC9zd2lwZXI+XG4gIDwvc3RhY2s+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuaW1wb3J0IHsgd2FsbHBhcGVyTGlzdCB9IGZyb20gJy4uLy4uLy4uL2hlbHBlci9tb2NrLmpzJ1xuaW1wb3J0IHJvdXRlciBmcm9tICdAc3lzdGVtLnJvdXRlcidcbmltcG9ydCBwcm9tcHQgZnJvbSAnQHN5c3RlbS5wcm9tcHQnXG5pbXBvcnQgdXRpbHMgZnJvbSAnLi4vLi4vLi4vaGVscGVyL3V0aWxzLmpzJ1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIHByaXZhdGU6IHtcbiAgICB3YWxscGFwZXJMaXN0OiBbXVxuICB9LFxuICBkYXRhKCkge1xuICAgIHJldHVybiB7XG4gICAgICBjdXJyZW50SW5kZXg6IDBcbiAgICB9XG4gIH0sXG4gIG9uSW5pdCgpIHtcbiAgICB0aGlzLndhbGxwYXBlckxpc3QgPSB3YWxscGFwZXJMaXN0XG4gIH0sXG4gIG9uU3dpcGVyQ2hhbmdlKGUpIHtcbiAgICB0aGlzLmN1cnJlbnRJbmRleCA9IGUuaW5kZXhcbiAgfSxcbiAgb25JbWFnZUNsaWNrKHVybCkge1xuICAgIHJvdXRlci5wdXNoKHtcbiAgICAgIHVyaTogJy9hcHAvcGFnZXMvUHJldmlldycsXG4gICAgICBwYXJhbXM6IHsgdXJsOiBlbmNvZGVVUklDb21wb25lbnQodXJsKSB9XG4gICAgfSlcbiAgfSxcbiAgb25Eb3dubG9hZCh1cmwpIHtcbiAgICAvLyDnm7TmjqXot7PovazpooTop4jpobXlubbop6blj5HkuIvovb3pgLvovpHvvIjkuZ/lj6/lnKjmraTlrp7njrDkuIvovb3vvIlcbiAgICB0aGlzLm9uSW1hZ2VDbGljayh1cmwpXG4gIH0sXG4gIG9uU2hhcmUodXJsKSB7XG4gICAgLy8g5L2/55So5YWo5bGA5bel5YW35pa55rOV5YiG5Lqr5Zu+54mHXG4gICAgdXRpbHMuc2hhcmVJbWFnZSh1cmwpXG4gIH1cbn1cbjwvc2NyaXB0PlxuXG48c3R5bGUgbGFuZz1cImxlc3NcIj5cbkBpbXBvcnQgJy4uLy4uLy4uL2Fzc2V0cy9zdHlsZXMvc3R5bGUubGVzcyc7XG5cbi5ob21lLXZpZXcge1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xuICBmbGV4OiAxO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDAwMDAwO1xufVxuXG4ud2FsbHBhcGVyLXN3aXBlciB7XG4gIGZsZXg6IDE7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi53YWxscGFwZXItaXRlbSB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG59XG5cbi53YWxscGFwZXItY29udGFpbmVyIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbn1cblxuLndhbGxwYXBlci1pbWFnZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDEwMCU7XG4gIG9iamVjdC1maXQ6IGNvdmVyO1xufVxuXG4uZmxvYXRpbmctYWN0aW9ucyB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgcmlnaHQ6IDQwcHg7XG4gIGJvdHRvbTogMjAwcHg7XG4gIC5mbGV4LWJveC1taXhpbnMoY29sdW1uLCBjZW50ZXIsIGNlbnRlcik7XG59XG5cbi5hY3Rpb24tYnRuIHtcbiAgLmZsZXgtYm94LW1peGlucyhjb2x1bW4sIGNlbnRlciwgY2VudGVyKTtcbiAgbWFyZ2luLWJvdHRvbTogNjBweDtcbn1cblxuLmFjdGlvbi1pY29uIHtcbiAgd2lkdGg6IDcycHg7XG4gIGhlaWdodDogNzJweDtcbn1cblxuLmFjdGlvbi1sYWJlbCB7XG4gIGNvbG9yOiAjZmZmZmZmO1xuICBmb250LXNpemU6IDI0cHg7XG4gIG1hcmdpbi10b3A6IDhweDtcbn1cbjwvc3R5bGU+XG4iLCI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJtZS12aWV3XCI+XG4gICAgPGRpdiBjbGFzcz1cImhlYWRlci1zZWN0aW9uXCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiYXZhdGFyLXdyYXBcIj5cbiAgICAgICAgPGltYWdlIGNsYXNzPVwiYXZhdGFyXCIgc3JjPVwiL2FwcC9hc3NldHMvaW1hZ2VzL2xvZ28ucG5nXCI+PC9pbWFnZT5cbiAgICAgIDwvZGl2PlxuICAgICAgPCEtLSA8dGV4dCBjbGFzcz1cImFwcC1uYW1lXCI+6auY5riF5aOB57q457K+6YCJPC90ZXh0PlxuICAgICAgPHRleHQgY2xhc3M9XCJhcHAtc2xvZ2FuXCI+5Y+R546w5bGe5LqO5L2g55qE5qGM6Z2i576O5a2mPC90ZXh0PiAtLT5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgY2xhc3M9XCJtZW51LWNvbnRhaW5lclwiPlxuICAgICAgPGRpdiBjbGFzcz1cIm1lbnUtY2FyZFwiPlxuICAgICAgICA8ZGl2XG4gICAgICAgICAgZm9yPVwie3soaW5kZXgsIGl0ZW0pIGluIG1lbnV9fVwiXG4gICAgICAgICAgY2xhc3M9XCJtZW51LWl0ZW0ge3tpbmRleCA9PT0gbWVudS5sZW5ndGgtMSA/ICduby1ib3JkZXInIDogJyd9fVwiXG4gICAgICAgICAgb25jbGljaz1cIm9uSXRlbUNsaWNrKGl0ZW0uaWQpXCJcbiAgICAgICAgPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpdGVtLWxlZnRcIj5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibWVudS10ZXh0XCI+e3sgaXRlbS50ZXh0IH19PC90ZXh0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJpdGVtLXJpZ2h0XCI+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cIm1lbnUtc3ViXCIgaWY9XCJ7e2l0ZW0uc3VifX1cIj57eyBpdGVtLnN1YiB9fTwvdGV4dD5cbiAgICAgICAgICAgIDxpbWFnZVxuICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgIGNsYXNzPVwiYXJyb3ctaWNvblwiXG4gICAgICAgICAgICAgIHNyYz1cIi9hcHAvYXNzZXRzL2ltYWdlcy9sc2ljb24tLXJpZ2h0LW91dGxpbmUucG5nXCJcbiAgICAgICAgICAgID48L2ltYWdlPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImZvb3Rlci1pbmZvXCI+XG4gICAgICA8dGV4dCBjbGFzcz1cImNvcHlyaWdodFwiPkNvcHlyaWdodCDCqSAyMDI0IOWjgee6uOW3peS9nOWupDwvdGV4dD5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuPHNjcmlwdD5cbmltcG9ydCBwcm9tcHQgZnJvbSAnQHN5c3RlbS5wcm9tcHQnO1xuaW1wb3J0IGFwcEluZm8gZnJvbSAnQHN5c3RlbS5hcHAnO1xuaW1wb3J0IHJvdXRlciBmcm9tICdAc3lzdGVtLnJvdXRlcic7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgbWVudTogW1xuICAgICAgICAvLyB7IGlkOiAnZmF2b3JpdGUnLCB0ZXh0OiAn5oiR55qE5pS26JePJyB9LFxuICAgICAgICAvLyB7IGlkOiAnZG93bmxvYWQnLCB0ZXh0OiAn5oiR55qE5LiL6L29JyB9LFxuICAgICAgICB7IGlkOiAnYWdyZWVtZW50JywgdGV4dDogJ+eUqOaIt+WNj+iuricgfSxcbiAgICAgICAgeyBpZDogJ3ByaXZhY3knLCB0ZXh0OiAn6ZqQ56eB5pS/562WJyB9LFxuICAgICAgICAvLyB7IGlkOiAnZmVlZGJhY2snLCB0ZXh0OiAn5oSP6KeB5Y+N6aaIJyB9LFxuICAgICAgICB7IGlkOiAndmVyc2lvbicsIHRleHQ6ICfniYjmnKzlj7cnLCBzdWI6IGFwcEluZm8uZ2V0SW5mbyA/IGFwcEluZm8uZ2V0SW5mbygpLnZlcnNpb25OYW1lIDogJzEuMC4wJyB9XG4gICAgICBdXG4gICAgfTtcbiAgfSxcbiAgb25JdGVtQ2xpY2soaWQpIHtcbiAgICBzd2l0Y2ggKGlkKSB7XG4gICAgICBjYXNlICdmYXZvcml0ZSc6XG4gICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn5oiR55qE5pS26JePIChUT0RPKScgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZG93bmxvYWQnOlxuICAgICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+aIkeeahOS4i+i9vSAoVE9ETyknIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ByaXZhY3knOlxuICAgICAgICByb3V0ZXIucHVzaCh7IHVyaTogJy9hcHAvcGFnZXMvUHJpdmFjeScgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnYWdyZWVtZW50JzpcbiAgICAgICAgcm91dGVyLnB1c2goeyB1cmk6ICcvYXBwL3BhZ2VzL0FncmVlbWVudCcgfSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmVlZGJhY2snOlxuICAgICAgICByb3V0ZXIucHVzaCh7IHVyaTogJy9hcHAvcGFnZXMvRmVlZGJhY2snIH0pO1xuICAgICAgICBicmVhaztcbiAgICAgIC8vIOeJiOacrOWPt+eCueWHu+WPr+aXoOaTjeS9nFxuICAgICAgZGVmYXVsdDpcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59O1xuPC9zY3JpcHQ+XG48c3R5bGUgbGFuZz1cImxlc3NcIj5cbkBpbXBvcnQgJy4uLy4uLy4uL2Fzc2V0cy9zdHlsZXMvc3R5bGUubGVzcyc7XG4ubWUtdmlldyB7XG4gIGZsZXg6IDE7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGJhY2tncm91bmQtY29sb3I6ICNmOGY4Zjg7XG4gIHBhZGRpbmctYm90dG9tOiAxMjBweDtcbn1cbi5oZWFkZXItc2VjdGlvbiB7XG4gIHdpZHRoOiAxMDAlO1xuICBoZWlnaHQ6IDQ1MHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDA1YWVhO1xuICAuZmxleC1ib3gtbWl4aW5zKGNvbHVtbiwgY2VudGVyLCBjZW50ZXIpO1xuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xufVxuLmF2YXRhci13cmFwIHtcbiAgd2lkdGg6IDE0MHB4O1xuICBoZWlnaHQ6IDE0MHB4O1xuICBib3JkZXItcmFkaXVzOiA3MHB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICBib3gtc2hhZG93OiAwIDEwcHggMzBweCByZ2JhKDAsIDAsIDAsIDAuMDUpO1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xufVxuLm1lbnUtY29udGFpbmVyIHtcbiAgLyogcGFkZGluZzogMCA0MHB4OyAqL1xufVxuLm1lbnUtY2FyZCB7XG4gIHdpZHRoOiAxMDAlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICAvKiBib3JkZXItcmFkaXVzOiA0MHB4OyAqL1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBwYWRkaW5nOiAxMHB4IDA7XG59XG4ubWVudS1pdGVtIHtcbiAgaGVpZ2h0OiAxMTBweDtcbiAgbWFyZ2luOiAwIDMycHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjJmMmYyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICY6YWN0aXZlIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmFmYWZhO1xuICB9XG59XG4ubm8tYm9yZGVyIHtcbiAgYm9yZGVyLWJvdHRvbTogMHB4O1xufVxuLm1lbnUtdGV4dCB7XG4gIGZvbnQtc2l6ZTogMzBweDtcbiAgY29sb3I6ICM2NjY2NjY7XG59XG4ubWVudS1zdWIge1xuICBmb250LXNpemU6IDI2cHg7XG4gIGNvbG9yOiAjYmJiO1xuICBtYXJnaW4tcmlnaHQ6IDEycHg7XG59XG4uYXJyb3ctaWNvbiB7XG4gIHdpZHRoOiA1MHB4O1xuICBoZWlnaHQ6IDUwcHg7XG4gIG9wYWNpdHk6IDAuMjtcbn1cbi5mb290ZXItaW5mbyB7XG4gIG1hcmdpbi10b3A6IDgwcHg7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuLmNvcHlyaWdodCB7XG4gIGZvbnQtc2l6ZTogMjJweDtcbiAgY29sb3I6ICNjY2M7XG59XG48L3N0eWxlPiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi53YWxscGFwZXItaW1hZ2VcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDAlXCIsXG4gICAgXCJvYmplY3RGaXRcIjogXCJjb3ZlclwiXG4gIH0sXG4gIFwiLmJvdHRvbS1uYXZcIjoge1xuICAgIFwicG9zaXRpb25cIjogXCJmaXhlZFwiLFxuICAgIFwiYm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJsZWZ0XCI6IFwiMHB4XCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjMDAwMDAwXCIsXG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyVG9wU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZWVlZWVlXCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwicm93XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcInNwYWNlLWFyb3VuZFwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLm5hdi1pdGVtXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJmbGV4R3Jvd1wiOiAxLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuaWNvblwiOiB7XG4gICAgXCJkaXNwbGF5XCI6IFwibm9uZVwiLFxuICAgIFwid2lkdGhcIjogXCI0OHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI0OHB4XCJcbiAgfSxcbiAgXCIubGFiZWxcIjoge1xuICAgIFwibWFyZ2luVG9wXCI6IFwiNHB4XCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzg4ODg4OFwiXG4gIH0sXG4gIFwiLmFjdGl2ZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwiLndhbGxwYXBlci1pbWFnZVwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMCVcIixcbiAgICBcIm9iamVjdEZpdFwiOiBcImNvdmVyXCJcbiAgfSxcbiAgXCIuY2F0ZWdvcnktdmlld1wiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMCVcIlxuICB9LFxuICBcIi50YWJzLXdyYXBwZXJcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiODBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21TdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNmMGYwZjBcIlxuICB9LFxuICBcIi50YWJzLXNjcm9sbGVyXCI6IHtcbiAgICBcImhlaWdodFwiOiBcIjgwcHhcIixcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcInJvd1wiXG4gIH0sXG4gIFwiLnRhYi1pdGVtXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi50YWItdGV4dFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2NjY2NlwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi50ZXh0LWFjdGl2ZVwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiMwMDdBRkZcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCJcbiAgfSxcbiAgXCIuYWN0aXZlLWxpbmVcIjoge1xuICAgIFwid2lkdGhcIjogXCI0MHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI0cHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcInJnYmEoMCwwLDAsMClcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjJweFwiXG4gIH0sXG4gIFwiLnNob3ctbGluZVwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjMDA3QUZGXCJcbiAgfSxcbiAgXCIud2FsbHBhcGVyLWdyaWRcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi53YWxscGFwZXItY2FyZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjQyMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMTBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjEwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMTBweFwiXG4gIH0sXG4gIFwiLmltYWdlLWJveFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMCVcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjI0cHhcIixcbiAgICBcIm92ZXJmbG93XCI6IFwiaGlkZGVuXCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi53YWxscGFwZXItaW1hZ2VcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDAlXCIsXG4gICAgXCJvYmplY3RGaXRcIjogXCJjb3ZlclwiXG4gIH0sXG4gIFwiLmhvbWUtdmlld1wiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImhlaWdodFwiOiBcIjEwMCVcIixcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMwMDAwMDBcIlxuICB9LFxuICBcIi53YWxscGFwZXItc3dpcGVyXCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTAwJVwiXG4gIH0sXG4gIFwiLndhbGxwYXBlci1pdGVtXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTAwJVwiXG4gIH0sXG4gIFwiLndhbGxwYXBlci1jb250YWluZXJcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDAlXCJcbiAgfSxcbiAgXCIuZmxvYXRpbmctYWN0aW9uc1wiOiB7XG4gICAgXCJwb3NpdGlvblwiOiBcImFic29sdXRlXCIsXG4gICAgXCJyaWdodFwiOiBcIjQwcHhcIixcbiAgICBcImJvdHRvbVwiOiBcIjIwMHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLmFjdGlvbi1idG5cIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJjZW50ZXJcIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjYwcHhcIlxuICB9LFxuICBcIi5hY3Rpb24taWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjcycHhcIixcbiAgICBcImhlaWdodFwiOiBcIjcycHhcIlxuICB9LFxuICBcIi5hY3Rpb24tbGFiZWxcIjoge1xuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjhweFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCIud2FsbHBhcGVyLWltYWdlXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTAwJVwiLFxuICAgIFwib2JqZWN0Rml0XCI6IFwiY292ZXJcIlxuICB9LFxuICBcIi5tZS12aWV3XCI6IHtcbiAgICBcImZsZXhcIjogMSxcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmOGY4ZjhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMjBweFwiXG4gIH0sXG4gIFwiLmhlYWRlci1zZWN0aW9uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiNDUwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiMwMDVhZWFcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIzMHB4XCJcbiAgfSxcbiAgXCIuYXZhdGFyLXdyYXBcIjoge1xuICAgIFwid2lkdGhcIjogXCIxNDBweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMTQwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjcwcHhcIixcbiAgICBcIm92ZXJmbG93XCI6IFwiaGlkZGVuXCIsXG4gICAgXCJib3hTaGFkb3dcIjogXCIwIDEwcHggMzBweCByZ2JhKDAsIDAsIDAsIDAuMDUpXCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIubWVudS1jb250YWluZXJcIjoge30sXG4gIFwiLm1lbnUtY2FyZFwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIxMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIxMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjBweFwiXG4gIH0sXG4gIFwiLm1lbnUtaXRlbVwiOiB7XG4gICAgXCJoZWlnaHRcIjogXCIxMTBweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjMycHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjMycHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21TdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiNmMmYyZjJcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yOmFjdGl2ZVwiOiBcIiNmYWZhZmFcIlxuICB9LFxuICBcIi5uby1ib3JkZXJcIjoge1xuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIwcHhcIlxuICB9LFxuICBcIi5tZW51LXRleHRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzMHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIlxuICB9LFxuICBcIi5tZW51LXN1YlwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2JiYmJiYlwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIxMnB4XCJcbiAgfSxcbiAgXCIuYXJyb3ctaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjUwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjUwcHhcIixcbiAgICBcIm9wYWNpdHlcIjogMC4yXG4gIH0sXG4gIFwiLmZvb3Rlci1pbmZvXCI6IHtcbiAgICBcIm1hcmdpblRvcFwiOiBcIjgwcHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIuY29weXJpZ2h0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjJweFwiLFxuICAgIFwiY29sb3JcIjogXCIjY2NjY2NjXCJcbiAgfVxufSIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5hcHAtc2hlbGxcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiYm90dG9tLW5hdlwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIm5hdi1pdGVtXCJcbiAgICAgIF0sXG4gICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudGFiTGlzdH0sXG4gICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vblRhYkNsaWNrKHRoaXMuJGlkeCxldnQpfVxuICAgICAgfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmN1cnJlbnRJbmRleD09dGhpcy4kaWR4P3RoaXMuJGl0ZW0uc2VsZWN0ZWRJY29uOnRoaXMuJGl0ZW0uaWNvbn1cbiAgICAgICAgICB9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiaWNvblwiXG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS50ZXh0fVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogZnVuY3Rpb24gKCkge3JldHVybiBbJ2xhYmVsJywgdGhpcy5jdXJyZW50SW5kZXg9PXRoaXMuJGlkeD8nYWN0aXZlJzonJ119XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiY2F0ZWdvcnktdmlld1wiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcInRhYnMtd3JhcHBlclwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwic2Nyb2xsRGlyZWN0aW9uXCI6IFwiaG9yaXpvbnRhbFwiLFxuICAgICAgICAgICAgXCJzaG93U2Nyb2xsYmFyXCI6IFwiZmFsc2VcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJ0YWJzLXNjcm9sbGVyXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJsaXN0LWl0ZW1cIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0YWJcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJ0YWItaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jYXRlZ29yaWVzfSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5vbkNhdGVnb3J5Q2xpY2sodGhpcy4kaWR4LGV2dCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLm5hbWV9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogZnVuY3Rpb24gKCkge3JldHVybiBbJ3RhYi10ZXh0JywgdGhpcy5jdXJyZW50SW5kZXg9PXRoaXMuJGlkeD8ndGV4dC1hY3RpdmUnOicnXX1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogZnVuY3Rpb24gKCkge3JldHVybiBbJ2FjdGl2ZS1saW5lJywgdGhpcy5jdXJyZW50SW5kZXg9PXRoaXMuJGlkeD8nc2hvdy1saW5lJzonJ119XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICBcImF0dHJcIjoge1xuICAgICAgICBcImNvbHVtbnNcIjogXCIyXCIsXG4gICAgICAgIFwic2Nyb2xsYmFyXCI6IFwiaGlkZVwiXG4gICAgICB9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIndhbGxwYXBlci1ncmlkXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImxpc3QtaXRlbVwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuY3VycmVudFdhbGxwYXBlcnN9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwid2FsbHBhcGVyLWNhcmRcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uSW1hZ2VDbGljayh0aGlzLiRpdGVtLnVybCxldnQpfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImltYWdlLWJveFwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInNyY1wiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udXJsfSxcbiAgICAgICAgICAgICAgICAgICAgXCJhbHRcIjogXCIvYXBwL2NvbXBvbmVudHMvdmlld3MvQ2F0ZWdvcnkvd2FsbHBhcGVyXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwid2FsbHBhcGVyLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwic3RhY2tcIixcbiAgXCJhdHRyXCI6IHt9LFxuICBcImNsYXNzTGlzdFwiOiBbXG4gICAgXCJob21lLXZpZXdcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJzd2lwZXJcIixcbiAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgIFwidmVydGljYWxcIjogXCJ0cnVlXCIsXG4gICAgICAgIFwiYXV0b3BsYXlcIjogXCJmYWxzZVwiLFxuICAgICAgICBcImRlYm91bmNlXCI6IFwiMFwiLFxuICAgICAgICBcImluZGljYXRvclwiOiBcImZhbHNlXCIsXG4gICAgICAgIFwiaW5kZXhcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmN1cnJlbnRJbmRleH1cbiAgICAgIH0sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwid2FsbHBhcGVyLXN3aXBlclwiXG4gICAgICBdLFxuICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICBcImNoYW5nZVwiOiBcIm9uU3dpcGVyQ2hhbmdlXCJcbiAgICAgIH0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInN3aXBlci1pdGVtXCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy53YWxscGFwZXJMaXN0fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcIndhbGxwYXBlci1pdGVtXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJzdGFja1wiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcIndhbGxwYXBlci1jb250YWluZXJcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLnVybH1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwid2FsbHBhcGVyLWltYWdlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImZsb2F0aW5nLWFjdGlvbnNcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYWN0aW9uLWJ0blwiXG4gICAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMub25Eb3dubG9hZCh0aGlzLiRpdGVtLnVybCxldnQpfVxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbW9vbi1mcmVlLS1jbG91ZC1kb3dubG9hZC5wbmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhY3Rpb24taWNvblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5LiL6L29XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiYWN0aW9uLWxhYmVsXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImFjdGlvbi1idG5cIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uU2hhcmUodGhpcy4kaXRlbS51cmwsZXZ0KX1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJpbWFnZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwic3JjXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24tcGFyay1zb2xpZC0tc2hhcmUtdHdvLnBuZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcImFjdGlvbi1pY29uXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLliIbkuqtcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhY3Rpb24tbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcIm1lLXZpZXdcIlxuICBdLFxuICBcImNoaWxkcmVuXCI6IFtcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJoZWFkZXItc2VjdGlvblwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJhdmF0YXItd3JhcFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9sb2dvLnBuZ1wiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImF2YXRhclwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcIm1lbnUtY29udGFpbmVyXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcIm1lbnUtY2FyZFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJyZXBlYXRcIjoge1xuICAgICAgICAgICAgICAgIFwiZXhwXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5tZW51fSxcbiAgICAgICAgICAgICAgICBcImtleVwiOiBcImluZGV4XCIsXG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIml0ZW1cIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIFsnbWVudS1pdGVtJywgdGhpcy5pbmRleD09PXRoaXMubWVudS5sZW5ndGgtMT8nbm8tYm9yZGVyJzonJ119LFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLm9uSXRlbUNsaWNrKHRoaXMuaXRlbS5pZCxldnQpfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpdGVtLWxlZnRcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5pdGVtLnRleHR9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcIm1lbnUtdGV4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJpdGVtLXJpZ2h0XCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaXRlbS5zdWJ9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcIm1lbnUtc3ViXCJcbiAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLml0ZW0uc3VifVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJzcmNcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvbHNpY29uLS1yaWdodC1vdXRsaW5lLnBuZ1wiXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gISh0aGlzLml0ZW0uc3ViKX0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJhcnJvdy1pY29uXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImZvb3Rlci1pbmZvXCJcbiAgICAgIF0sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIkNvcHlyaWdodCDCqSAyMDI0IOWjgee6uOW3peS9nOWupFwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImNvcHlyaWdodFwiXG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcImFwcC1zaGVsbFwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jdXJyZW50Vmlldz09PSdIb21lJ30sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImhvbWUtdmlld1wiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJibG9ja1wiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuICh0aGlzLmN1cnJlbnRWaWV3PT09J0NhdGVnb3J5JykmJiEodGhpcy5jdXJyZW50Vmlldz09PSdIb21lJyl9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJjYXRlZ29yeS12aWV3XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImJsb2NrXCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gKHRoaXMuY3VycmVudFZpZXc9PT0nTWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J0hvbWUnKSYmISh0aGlzLmN1cnJlbnRWaWV3PT09J0NhdGVnb3J5Jyl9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJtZS12aWV3XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9XG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImJvdHRvbS1uYXZcIixcbiAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgIFwiY3VycmVudEluZGV4XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jdXJyZW50SW5kZXh9XG4gICAgICB9LFxuICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICBcImNoYW5nZVwiOiBcImhhbmRsZU5hdkNoYW5nZVwiXG4gICAgICB9XG4gICAgfVxuICBdXG59IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2JvdHRvbS1uYXYnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2NhdGVnb3J5LXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2hvbWUtdmlldycsIFtdLCBmdW5jdGlvbigkYXBwX3JlcXVpcmUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX21vZHVsZSQpIHtcbiAgICAgJGFwcF9zY3JpcHQkKCRhcHBfbW9kdWxlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9yZXF1aXJlJClcbiAgICAgICAgaWYgKCRhcHBfZXhwb3J0cyQuX19lc01vZHVsZSAmJiAkYXBwX2V4cG9ydHMkLmRlZmF1bHQpIHtcbiAgICAgICAgICAkYXBwX21vZHVsZSQuZXhwb3J0cyA9ICRhcHBfZXhwb3J0cyQuZGVmYXVsdFxuICAgICAgICB9XG4gICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMudGVtcGxhdGUgPSByZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3RlbXBsYXRlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXRlbXBsYXRlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXAmXCIpXG4gICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMuc3R5bGUgPSByZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3N0eWxlLWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvbGVzcy1sb2FkZXIvZGlzdC9janMuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG59KTtcbjsiLCJcbnZhciAkYXBwX3NjcmlwdCQgPSByZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3NjcmlwdC1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2xpYi9sb2FkZXJzL21vZHVsZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz9jd2Q9L1VzZXJzL3dqZi9EZXNrdG9wL1lMVC9xdWljay1hcHAvd2VhdGhlci93ZWF0aGVyJmNhY2hlRGlyZWN0b3J5JnBsdWdpbnNbXT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYmFiZWwtcGx1Z2luLWpzeC5qcyZjb21tZW50cz1mYWxzZSZjb25maWdGaWxlPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvYmFiZWwuY29uZmlnLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPWNvbXBcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvbWUtdmlldycsIFtdLCBmdW5jdGlvbigkYXBwX3JlcXVpcmUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX21vZHVsZSQpIHtcbiAgICAgJGFwcF9zY3JpcHQkKCRhcHBfbW9kdWxlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9yZXF1aXJlJClcbiAgICAgICAgaWYgKCRhcHBfZXhwb3J0cyQuX19lc01vZHVsZSAmJiAkYXBwX2V4cG9ydHMkLmRlZmF1bHQpIHtcbiAgICAgICAgICAkYXBwX21vZHVsZSQuZXhwb3J0cyA9ICRhcHBfZXhwb3J0cyQuZGVmYXVsdFxuICAgICAgICB9XG4gICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMudGVtcGxhdGUgPSByZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3RlbXBsYXRlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXRlbXBsYXRlIS4vaW5kZXgudXg/dXhUeXBlPWNvbXAmXCIpXG4gICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMuc3R5bGUgPSByZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3N0eWxlLWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvbGVzcy1sb2FkZXIvZGlzdC9janMuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wXCIpXG59KTtcbjsiLCIvLyBtb2NrLmpzXG4vLyDmqKHmi5/lo4HnurjmlbDmja5cbmNvbnN0IHdhbGxwYXBlckRhdGEgPSBbXG4gIHtcbiAgICBcInR5cGVcIjogXCLliqjmvKvvvZzkuozmrKHlhYNcIixcbiAgICBcImRhdGFcIjogW1xuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTYyNTg1Mzc4MzYzMDE2OTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE2MjU4NTM3ODM2MzAxNjk2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTY1NDY1NDU3MDk0NjkwNTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE2NTQ2NTQ1NzA5NDY5MDU2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTcyMjMwNjIxMDIwNjg2MDguanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3MjIzMDYyMTAyMDY4NjA4LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc3Mjg5Mzc2OTI1NDg0ODAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3NzI4OTM3NjkyNTQ4NDgwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc3NTkzOTc5MDc2NDc4NzIuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3NzU5Mzk3OTA3NjQ3ODcyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc4Mzg3MjIwNDY1NDUyODAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3ODM4NzIyMDQ2NTQ1MjgwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc4NTQ3NDI3OTY5NDY4MTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3ODU0NzQyNzk2OTQ2ODE2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc5MDU4MTAxMjAxMDEyNDguanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE3OTA1ODEwMTIwMTAxMjQ4LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgwNTg2NTc3MjQ2ODE2MDAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE4MDU4NjU3NzI0NjgxNjAwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgwNzYyMTQwMDYxNzMwNTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE4MDc2MjE0MDA2MTczMDU2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxMzE4MjczMzU2NzkzNjAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE4MTMxODI3MzM1Njc5MzYwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxNDg1OTU0MDc2Mzc4ODguanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE4MTQ4NTk1NDA3NjM3ODg4LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxNDg2MDQ0NDAwMDYwMTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5Yqo5ryr772c5LqM5qyh5YWDLzE4MTQ4NjA0NDQwMDA2MDE2LmpwZ1wiXG4gICAgICB9XG4gICAgXVxuICB9LFxuICB7XG4gICAgXCJ0eXBlXCI6IFwi5a6J6YC4772c6Ieq55SxXCIsXG4gICAgXCJkYXRhXCI6IFtcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE1NzUyODUzODg1OTgwOTkyLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNTc1Mjg1Mzg4NTk4MDk5Mi5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE2NzE1MjMyMDUzMDg3NjE2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNjcxNTIzMjA1MzA4NzYxNi5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE2ODg0NzM4NTYxMTk5NDg4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNjg4NDczODU2MTE5OTQ4OC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3MjIzMDU4NzExODkxMzI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzIyMzA1ODcxMTg5MTMyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3MjIzMTMxODMyNDM4MTQ0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzIyMzEzMTgzMjQzODE0NC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3MjY2Mjg0MjQxMDc5NjgwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzI2NjI4NDI0MTA3OTY4MC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3NjM4MDM5NzQ1MDU2MTI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzYzODAzOTc0NTA1NjEyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3NjQ4ODk0MjI0ODc4OTc2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzY0ODg5NDIyNDg3ODk3Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3ODY2MzU3NjM0NjE2NzA0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzg2NjM1NzYzNDYxNjcwNC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3ODkzOTU3NDAxOTU1NzEyLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzg5Mzk1NzQwMTk1NTcxMi5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3ODkzOTU3NTg5NTg1MjgwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzg5Mzk1NzU4OTU4NTI4MC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3ODkzOTU3NjQ3NjUwMTc2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xNzg5Mzk1NzY0NzY1MDE3Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MTg4NjgyMjEzMzc5NDU2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+WuiemAuO+9nOiHqueUsS8xODE4ODY4MjIxMzM3OTQ1Ni5qcGdcIlxuICAgICAgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIFwidHlwZVwiOiBcIuacquWumuS5iVwiLFxuICAgIFwiZGF0YVwiOiBbXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNTUzMzMxODEyODk2MzkwNC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTU1MzMzMTgxMjg5NjM5MDQuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNTYzNjU1OTA2NzA1ODQ5Ni5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTU2MzY1NTkwNjcwNTg0OTYuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjU0NjE5MzUxNjk3MzQ0MC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY1NDYxOTM1MTY5NzM0NDAuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNjgzMDY5NjgzMi5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTY4MzA2OTY4MzIuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNjg5NTMxNTMyOC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTY4OTUzMTUzMjguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNzA0NDU0MDgwMC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTcwNDQ1NDA4MDAuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNzE3NTM1MDY1Ni5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTcxNzUzNTA2NTYuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNzIzNjM2NDY3Mi5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTcyMzYzNjQ2NzIuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjYzNjAxNzM3MTYzMDk3Ni5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY2MzYwMTczNzE2MzA5NzYuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjkwMzQ2OTMwNjI2OTA1Ni5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTY5MDM0NjkzMDYyNjkwNTYuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzIyMzA1OTUzMDA0Mjc1Mi5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvMTcyMjMwNTk1MzAwNDI3NTIuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCJiZDg2ZjcwZjBmOGFhYjBjYmUwNDMzNzA3YjE5ZjhiOC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvYmQ4NmY3MGYwZjhhYWIwY2JlMDQzMzcwN2IxOWY4YjguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCJlNThlNzM2NWNhYzBkNTk1N2QyYzZjN2Q4ZTBlOWU0MS5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/mnKrlrprkuYkvZTU4ZTczNjVjYWMwZDU5NTdkMmM2YzdkOGUwZTllNDEuanBnXCJcbiAgICAgIH1cbiAgICBdXG4gIH0sXG4gIHtcbiAgICBcInR5cGVcIjogXCLmuLjmiI/vvZznjqnlhbdcIixcbiAgICBcImRhdGFcIjogW1xuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTUxODkwNDcwOTU5NTQ3NTIuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE1MTg5MDQ3MDk1OTU0NzUyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTU3MzcwNzc4NjkzNTEyMzIuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE1NzM3MDc3ODY5MzUxMjMyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc3NDczMzQxNzcwMTcyMTYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE3NzQ3MzM0MTc3MDE3MjE2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTc4MTQxODM4NDk2NzYxNjAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE3ODE0MTgzODQ5Njc2MTYwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxNzE3MTIyNTE4MDkxNTIuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTcxNzEyMjUxODA5MTUyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NDk1MzA5MjAzMjAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDQ5NTMwOTIwMzIwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NDk3MTQzNTU1ODQuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDQ5NzE0MzU1NTg0LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NDk4MDAxNDIyMDguanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDQ5ODAwMTQyMjA4LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NDk4Nzk2MzczNzYuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDQ5ODc5NjM3Mzc2LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NTAxNDc5NDE3NjAuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDUwMTQ3OTQxNzYwLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE0NTAyNDM0Mjc3MTIuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxNDUwMjQzNDI3NzEyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODE5MjM2NTM5OTU5MDQuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgxOTIzNjUzOTk1OTA0LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiMTgxODIwMzQxMTU1MTM3MjguanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv5ri45oiP772c546p5YW3LzE4MTgyMDM0MTE1NTEzNzI4LmpwZ1wiXG4gICAgICB9XG4gICAgXVxuICB9LFxuICB7XG4gICAgXCJ0eXBlXCI6IFwi56eR5bm7772c5pif5LqRXCIsXG4gICAgXCJkYXRhXCI6IFtcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3NjQ4ODk0MjI0ODc4OTc2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xNzY0ODg5NDIyNDg3ODk3Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3OTExOTg0MTYzNzY5NzI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xNzkxMTk4NDE2Mzc2OTcyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3OTc5MzUzMzc2MjE0NDAwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xNzk3OTM1MzM3NjIxNDQwMC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDMxMzg1OTAyNzYzMzkyLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODAzMTM4NTkwMjc2MzM5Mi5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDU4NjU3NzI0NjgxNjAwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA1ODY1NzcyNDY4MTYwMC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDc2MjE0MDA2MTczMDU2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA3NjIxNDAwNjE3MzA1Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDkyNTI5NzUyMTk4NTI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA5MjUyOTc1MjE5ODUyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk3NzkxNzMzNzE0MzA0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA5Nzc5MTczMzcxNDMwNC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk4NTEzNTI4MTQ3MzI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA5ODUxMzUyODE0NzMyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk4NTE1MTgzNTg2Njg4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODA5ODUxNTE4MzU4NjY4OC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MTMxODI3MzM1Njc5MzYwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODEzMTgyNzMzNTY3OTM2MC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MTQwMTIxNDExMjEwNjI0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+enkeW5u++9nOaYn+S6kS8xODE0MDEyMTQxMTIxMDYyNC5qcGdcIlxuICAgICAgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIFwidHlwZVwiOiBcIueoi+W6j++9nOS7o+eggVwiLFxuICAgIFwiZGF0YVwiOiBbXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNDFhODA0OGI5YzY5NTRjNjhjMjQ2OTZhM2E0MTMwMS5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvMTQxYTgwNDhiOWM2OTU0YzY4YzI0Njk2YTNhNDEzMDEuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjg4NTA0NzI2Mjc2MDMyMC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvMTY4ODUwNDcyNjI3NjAzMjAuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNjg4NTA0Nzc2MDcwMjg0OC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvMTY4ODUwNDc3NjA3MDI4NDguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxYzkzYzM1OTkwMjVhNmE0NzAzNWFiODdhZTkzZWFiYy5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvMWM5M2MzNTk5MDI1YTZhNDcwMzVhYjg3YWU5M2VhYmMuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIzNTY3ODQ0ZTgxMmJmMmFlMzY0MWY1NmUzZmM1YjZhMjM1Njc4NDRlODEyYmYyYWUzNjQxZjU2ZTNmYzViNmEyLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+eoi+W6j++9nOS7o+eggS8zNTY3ODQ0ZTgxMmJmMmFlMzY0MWY1NmUzZmM1YjZhMjM1Njc4NDRlODEyYmYyYWUzNjQxZjU2ZTNmYzViNmEyLmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiM2VjODcwZWMzZmFjNWQ3ODkzMzRhYzM3MDVlMjk5NjcuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv56iL5bqP772c5Luj56CBLzNlYzg3MGVjM2ZhYzVkNzg5MzM0YWMzNzA1ZTI5OTY3LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiN2IzN2Y4Mjc1NTgwZDRhZTY0N2RlMzgwYTVlZTUzNjc3YjM3ZjgyNzU1ODBkNGFlNjQ3ZGUzODBhNWVlNTM2Ny5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvN2IzN2Y4Mjc1NTgwZDRhZTY0N2RlMzgwYTVlZTUzNjc3YjM3ZjgyNzU1ODBkNGFlNjQ3ZGUzODBhNWVlNTM2Ny5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcImM1ODZhYTA1ZDlmNDkyM2M4OTI1MGI3NTNkYjY5ODhlYzU4NmFhMDVkOWY0OTIzYzg5MjUwYjc1M2RiNjk4OGUuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv56iL5bqP772c5Luj56CBL2M1ODZhYTA1ZDlmNDkyM2M4OTI1MGI3NTNkYjY5ODhlYzU4NmFhMDVkOWY0OTIzYzg5MjUwYjc1M2RiNjk4OGUuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCJkY2Y4NjJjNDNiOGVkMGUzYjIxZDFjNDdlZDA1NGVkOS5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/nqIvluo/vvZzku6PnoIEvZGNmODYyYzQzYjhlZDBlM2IyMWQxYzQ3ZWQwNTRlZDkuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCJkY2Y4NjJjNDNiOGVkMGUzYjIxZDFjNDdlZDA1NGVkOWRjZjg2MmM0M2I4ZWQwZTNiMjFkMWM0N2VkMDU0ZWQ5LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+eoi+W6j++9nOS7o+eggS9kY2Y4NjJjNDNiOGVkMGUzYjIxZDFjNDdlZDA1NGVkOWRjZjg2MmM0M2I4ZWQwZTNiMjFkMWM0N2VkMDU0ZWQ5LmpwZ1wiXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBcImlkXCI6IFwiZTkxMDQyZDI0NTk4YzcwNWJlMzEyMTFjMTkwMzhmODMuanBnXCIsXG4gICAgICAgIFwidXJsXCI6IFwiL2FwcC9hc3NldHMvaW1hZ2VzL3dhbGxwYXBlcnMv56iL5bqP772c5Luj56CBL2U5MTA0MmQyNDU5OGM3MDViZTMxMjExYzE5MDM4ZjgzLmpwZ1wiXG4gICAgICB9XG4gICAgXVxuICB9LFxuICB7XG4gICAgXCJ0eXBlXCI6IFwi6Ieq5Yi2772c6Im65pyvXCIsXG4gICAgXCJkYXRhXCI6IFtcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3NjQ4ODk0MjI0ODc4OTc2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xNzY0ODg5NDIyNDg3ODk3Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3OTExOTg0MTYzNzY5NzI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xNzkxMTk4NDE2Mzc2OTcyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE3OTc5MzUzMzc2MjE0NDAwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xNzk3OTM1MzM3NjIxNDQwMC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDMxMzg1OTAyNzYzMzkyLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODAzMTM4NTkwMjc2MzM5Mi5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDU4NjU3NzI0NjgxNjAwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA1ODY1NzcyNDY4MTYwMC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDc2MjE0MDA2MTczMDU2LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA3NjIxNDAwNjE3MzA1Ni5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDkyNTI5NzUyMTk4NTI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA5MjUyOTc1MjE5ODUyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk3NzkxNzMzNzE0MzA0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA5Nzc5MTczMzcxNDMwNC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk4NTEzNTI4MTQ3MzI4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA5ODUxMzUyODE0NzMyOC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MDk4NTE1MTgzNTg2Njg4LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODA5ODUxNTE4MzU4NjY4OC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MTMxODI3MzM1Njc5MzYwLmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODEzMTgyNzMzNTY3OTM2MC5qcGdcIlxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgXCJpZFwiOiBcIjE4MTQwMTIxNDExMjEwNjI0LmpwZ1wiLFxuICAgICAgICBcInVybFwiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy93YWxscGFwZXJzL+iHquWItu+9nOiJuuacry8xODE0MDEyMTQxMTIxMDYyNC5qcGdcIlxuICAgICAgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIFwidHlwZVwiOiBcIumtheWKm++9nOi/t+S6ulwiLFxuICAgIFwiZGF0YVwiOiBbXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzIxMzI1NTU2MDg0MjYyNC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTcyMTMyNTU1NjA4NDI2MjQuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzc0MDY1NzEyODU1Nzk1Mi5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTc3NDA2NTcxMjg1NTc5NTIuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzg2NzIzODIyNzM2NTI0OC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTc4NjcyMzgyMjczNjUyNDguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzk1MTgxNjUwMTIxODY4OC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTc5NTE4MTY1MDEyMTg2ODguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzk1MTg1ODc1MTM2MDM4NC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTc5NTE4NTg3NTEzNjAzODQuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxNzk1MTg3ODYyNTc0MjIwOC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTc5NTE4Nzg2MjU3NDIyMDguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODA4NTk3NDA0MTI4Mzk2OC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgwODU5NzQwNDEyODM5NjguanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODA5Nzc5MTQ3Nzg2MTc2MC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgwOTc3OTE0Nzc4NjE3NjAuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODA5Nzc5MTczMzcxNDMwNC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgwOTc3OTE3MzM3MTQzMDQuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODEzMzYxMDU4NzYwNjQwMC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgxMzM2MTA1ODc2MDY0MDAuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODE0MDEyMTQxMTIxMDYyNC5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgxNDAxMjE0MTEyMTA2MjQuanBnXCJcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIFwiaWRcIjogXCIxODE3NDQ1OTgyNDAzMzE1Mi5qcGdcIixcbiAgICAgICAgXCJ1cmxcIjogXCIvYXBwL2Fzc2V0cy9pbWFnZXMvd2FsbHBhcGVycy/prYXlipvvvZzov7fkurovMTgxNzQ0NTk4MjQwMzMxNTIuanBnXCJcbiAgICAgIH1cbiAgICBdXG4gIH1cbl1cbmZ1bmN0aW9uIGdlbmVyYXRlTW9ja0RhdGEoY291bnQgPSAzMCkge1xuICByZXR1cm4gd2FsbHBhcGVyRGF0YVswXS5kYXRhXG59XG5cbmV4cG9ydCBjb25zdCB3YWxscGFwZXJMaXN0ID0gZ2VuZXJhdGVNb2NrRGF0YSgpO1xuXG5leHBvcnQgY29uc3QgY2F0ZWdvcmllcyA9IHdhbGxwYXBlckRhdGEubWFwKGl0ZW0gPT4ge1xuICByZXR1cm4ge1xuICAgIG5hbWU6IGl0ZW0udHlwZSxcbiAgICBpZDogaXRlbS50eXBlXG4gIH1cbn0pXG5leHBvcnQgY29uc3QgY2F0ZWdvcml6ZWRXYWxscGFwZXJzID0gd2FsbHBhcGVyRGF0YS5yZWR1Y2UoKGFjYywgaXRlbSkgPT4ge1xuICBhY2NbaXRlbS50eXBlXSA9IGl0ZW0uZGF0YTtcbiAgcmV0dXJuIGFjYztcbn0sIHt9KVxuXG5cbiIsIi8qKlxuICog5oKo5Y+v5Lul5bCG5bi455So55qE5pa55rOV44CB5oiW57O757ufIEFQSe+8jOe7n+S4gOWwgeijhe+8jOaatOmcsuWFqOWxgO+8jOS7peS+v+WQhOmhtemdouOAgee7hOS7tuiwg+eUqO+8jOiAjOaXoOmcgCByZXF1aXJlIC8gaW1wb3J0LlxuICovXG5jb25zdCBwcm9tcHQgPSByZXF1aXJlKCdAc3lzdGVtLnByb21wdCcpXG5cbi8qKlxuICog5ou85o6lIHVybCDlkozlj4LmlbBcbiAqL1xuZnVuY3Rpb24gcXVlcnlTdHJpbmcodXJsLCBxdWVyeSkge1xuICBsZXQgc3RyID0gW11cbiAgZm9yIChsZXQga2V5IGluIHF1ZXJ5KSB7XG4gICAgc3RyLnB1c2goa2V5ICsgJz0nICsgcXVlcnlba2V5XSlcbiAgfVxuICBsZXQgcGFyYW1TdHIgPSBzdHIuam9pbignJicpXG4gIHJldHVybiBwYXJhbVN0ciA/IGAke3VybH0/JHtwYXJhbVN0cn1gIDogdXJsXG59XG5cbmZ1bmN0aW9uIHNob3dUb2FzdChtZXNzYWdlID0gJycsIGR1cmF0aW9uID0gMCkge1xuICBpZiAoIW1lc3NhZ2UpIHJldHVyblxuICBwcm9tcHQuc2hvd1RvYXN0KHtcbiAgICBtZXNzYWdlOiBtZXNzYWdlLFxuICAgIGR1cmF0aW9uXG4gIH0pXG59XG5cbi8qXG4gKiDliIbkuqvlm77niYfoh7Pns7vnu5/liIbkuqvpnaLmnb9cbiAqIEBwYXJhbSB7U3RyaW5nfSB1cmwg6L+c56iL5Zu+54mH6ZO+5o6l5oiW5pys5Zyw6Lev5b6EXG4gKi9cbmZ1bmN0aW9uIHNoYXJlSW1hZ2UodXJsLCBjYiA9ICgpID0+IHt9KSB7XG4gIGlmICghdXJsKSByZXR1cm5cbiAgY29uc3Qgc2hhcmUgPSByZXF1aXJlKCdAc3lzdGVtLnNoYXJlJylcbiAgY29uc3QgcmVxdWVzdCA9IHJlcXVpcmUoJ0BzeXN0ZW0ucmVxdWVzdCcpXG4gIGNvbnN0IHByb21wdCA9IHJlcXVpcmUoJ0BzeXN0ZW0ucHJvbXB0JylcblxuICAvLyDlpoLmnpzmmK/ku6UgaHR0cCDlvIDlpLTvvIzlhYjkuIvovb3liLDnvJPlrZjlho3liIbkuqvvvJvlkKbliJnorqTkuLrlt7LmmK/mnKzlnLAgdXJpXG4gIGNvbnN0IGlzUmVtb3RlID0gL15odHRwcz86Ly50ZXN0KHVybClcbiAgY29uc3QgZG9TaGFyZSA9IChsb2NhbFVyaSkgPT4ge1xuICAgIHNoYXJlLnNoYXJlKHtcbiAgICAgIHR5cGU6ICdpbWFnZScsXG4gICAgICB1cmk6IGxvY2FsVXJpLFxuICAgICAgc3VjY2VzczogKCkgPT4ge1xuICAgICAgICBwcm9tcHQuc2hvd1RvYXN0KHsgbWVzc2FnZTogJ+W3suiwg+i1t+WIhuS6qycgfSlcbiAgICAgICAgY2IodHJ1ZSlcbiAgICAgIH0sXG4gICAgICBmYWlsOiAoKSA9PiB7XG4gICAgICAgIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn5YiG5Lqr5aSx6LSlJyB9KVxuICAgICAgICBjYihmYWxzZSlcbiAgICAgIH1cbiAgICB9KVxuICB9XG5cbiAgaWYgKCFpc1JlbW90ZSkge1xuICAgIGRvU2hhcmUodXJsKVxuICAgIHJldHVyblxuICB9XG5cbiAgY29uc3QgdGVtcFBhdGggPSBgaW50ZXJuYWw6Ly9jYWNoZS9zaGFyZV8ke0RhdGUubm93KCl9LmpwZ2BcbiAgcmVxdWVzdC5kb3dubG9hZCh7XG4gICAgdXJsLFxuICAgIGZpbGVVcmk6IHRlbXBQYXRoLFxuICAgIHN1Y2Nlc3M6IChkKSA9PiB7XG4gICAgICByZXF1ZXN0Lm9uRG93bmxvYWRDb21wbGV0ZSgoeyB0b2tlbiwgc3VjY2VzcyB9KSA9PiB7XG4gICAgICAgIGlmIChzdWNjZXNzKSBkb1NoYXJlKHRlbXBQYXRoKVxuICAgICAgICBlbHNlIHByb21wdC5zaG93VG9hc3QoeyBtZXNzYWdlOiAn5LiL6L295aSx6LSlLCDml6Dms5XliIbkuqsnIH0pXG4gICAgICB9KVxuICAgIH0sXG4gICAgZmFpbDogKCkgPT4ge1xuICAgICAgcHJvbXB0LnNob3dUb2FzdCh7IG1lc3NhZ2U6ICfkuIvovb3lpLHotKUsIOaXoOazleWIhuS6qycgfSlcbiAgICB9XG4gIH0pXG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgc2hvd1RvYXN0LFxuICBxdWVyeVN0cmluZyxcbiAgc2hhcmVJbWFnZVxufVxuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsInJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vY29tcG9uZW50cy9Cb3R0b21OYXYvaW5kZXgudXg/dXhUeXBlPWNvbXAmbmFtZT1ib3R0b20tbmF2XCIpXG5yZXF1aXJlKFwiIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL3V4LWxvYWRlci5qcz9jd2Q9L1VzZXJzL3dqZi9EZXNrdG9wL1lMVC9xdWljay1hcHAvd2VhdGhlci93ZWF0aGVyJnR5cGU9aW1wb3J0IS4uLy4uL2NvbXBvbmVudHMvdmlld3MvSG9tZS9pbmRleC51eD91eFR5cGU9Y29tcCZuYW1lPWhvbWUtdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL0NhdGVnb3J5L2luZGV4LnV4P3V4VHlwZT1jb21wJm5hbWU9Y2F0ZWdvcnktdmlld1wiKVxucmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy91eC1sb2FkZXIuanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZ0eXBlPWltcG9ydCEuLi8uLi9jb21wb25lbnRzL3ZpZXdzL01lL2luZGV4LnV4P3V4VHlwZT1jb21wJm5hbWU9bWUtdmlld1wiKVxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYWNjZXNzLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1wYWdlXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2luZGV4JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZpbXBvcnROYW1lc1tdPWJvdHRvbS1uYXYsaW1wb3J0TmFtZXNbXT1ob21lLXZpZXcsaW1wb3J0TmFtZXNbXT1jYXRlZ29yeS12aWV3LGltcG9ydE5hbWVzW109bWUtdmlld1wiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJwcml2YXRlIiwiY3VycmVudFZpZXciLCJjdXJyZW50SW5kZXgiLCJ2aWV3TWFwIiwiaGFuZGxlTmF2Q2hhbmdlIiwiZXZ0IiwiZGV0YWlsIiwiaW5kZXgiLCJwcm9wcyIsImRlZmF1bHQiLCJkYXRhIiwidGFiTGlzdCIsInRpZCIsInRleHQiLCJpY29uIiwic2VsZWN0ZWRJY29uIiwib25UYWJDbGljayIsIiRlbWl0IiwiX21vY2siLCJyZXF1aXJlIiwiX3N5c3RlbSIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJlIiwiX19lc01vZHVsZSIsIl9kZWZhdWx0IiwiZXhwb3J0cyIsImNhdGVnb3JpZXMiLCJjdXJyZW50V2FsbHBhcGVycyIsIm9uSW5pdCIsImNhdGVnb3JpemVkV2FsbHBhcGVycyIsImlkIiwib25DYXRlZ29yeUNsaWNrIiwib25JbWFnZUNsaWNrIiwidXJsIiwicm91dGVyIiwicHVzaCIsInVyaSIsInBhcmFtcyIsImVuY29kZVVSSUNvbXBvbmVudCIsIl9zeXN0ZW0yIiwiX3V0aWxzIiwid2FsbHBhcGVyTGlzdCIsIm9uU3dpcGVyQ2hhbmdlIiwib25Eb3dubG9hZCIsIm9uU2hhcmUiLCJ1dGlscyIsInNoYXJlSW1hZ2UiLCJfc3lzdGVtMyIsIm1lbnUiLCJzdWIiLCJhcHBJbmZvIiwiZ2V0SW5mbyIsInZlcnNpb25OYW1lIiwib25JdGVtQ2xpY2siLCJwcm9tcHQiLCJzaG93VG9hc3QiLCJtZXNzYWdlIiwid2FsbHBhcGVyRGF0YSIsImdlbmVyYXRlTW9ja0RhdGEiLCJjb3VudCIsIm1hcCIsIml0ZW0iLCJuYW1lIiwidHlwZSIsInJlZHVjZSIsImFjYyIsInF1ZXJ5U3RyaW5nIiwicXVlcnkiLCJzdHIiLCJrZXkiLCJwYXJhbVN0ciIsImpvaW4iLCJkdXJhdGlvbiIsImNiIiwic2hhcmUiLCJyZXF1ZXN0IiwiaXNSZW1vdGUiLCJ0ZXN0IiwiZG9TaGFyZSIsImxvY2FsVXJpIiwic3VjY2VzcyIsImZhaWwiLCJ0ZW1wUGF0aCIsIkRhdGUiLCJub3ciLCJkb3dubG9hZCIsImZpbGVVcmkiLCJkIiwib25Eb3dubG9hZENvbXBsZXRlIiwidG9rZW4iXSwic291cmNlUm9vdCI6IiJ9