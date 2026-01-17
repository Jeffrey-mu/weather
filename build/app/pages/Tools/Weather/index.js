(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Weather/index.ux?uxType=page&importNames[]=weather-view":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Weather/index.ux?uxType=page&importNames[]=weather-view ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "weather-view",
  "attr": {}
}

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
/*!**********************************************************!*\
  !*** ./src/app/pages/Tools/Weather/index.ux?uxType=page ***!
  \**********************************************************/
__webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!../../../components/views/Weather/index.ux?uxType=comp&name=weather-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/ux-loader.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&type=import!./src/app/components/views/Weather/index.ux?uxType=comp&name=weather-view")
var $app_script$ = null
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page&importNames[]=weather-view */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Weather/index.ux?uxType=page&importNames[]=weather-view")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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LGVBQWU7QUFDZjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7Ozs7O0FDNUdBO0FBQ0E7QUFDQTtBQUNBLEM7Ozs7Ozs7Ozs7O0FDRkEsbUJBQW1CLG1CQUFPLENBQUMsZ2xFQUFtakM7QUFDOWtDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyw0eEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLHVrQ0FBdWlCO0FBQ2hsQixDQUFDO0FBQ0QsQzs7Ozs7Ozs7Ozs7Ozs7Ozs7VUNWQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7Ozs7Ozs7QUN0QkEsbUJBQU8sQ0FBQyw2bEJBQW1UO0FBQzNUO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQywyMEJBQW9hO0FBQ2hkLENBQUM7QUFDRCx5Q0FBeUMsaUJBQWlCLGNBQXdCLEVBQUUsRSIsInNvdXJjZXMiOlsid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4PzY4MjkiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9jb21wb25lbnRzL3ZpZXdzL1dlYXRoZXIvaW5kZXgudXg/NThkMCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL2NvbXBvbmVudHMvdmlld3MvV2VhdGhlci9pbmRleC51eD84NWNmIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvV2VhdGhlci9pbmRleC51eD82NTJlIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4PzYyM2EiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9XZWF0aGVyL2luZGV4LnV4P2RlYzciXSwic291cmNlc0NvbnRlbnQiOlsiPHRlbXBsYXRlPlxuICA8ZGl2IGNsYXNzPVwid2VhdGhlci1wYWdlXCI+XG4gICAgPCEtLSDpobbpg6jlpKnmsJTkv6Hmga8gLS0+XG4gICAgPGRpdiBjbGFzcz1cImhlYWRlclwiPlxuICAgICAgPGRpdiBjbGFzcz1cImxvY2F0aW9uXCI+XG4gICAgICAgIDxpbWFnZSBjbGFzcz1cImxvY2F0aW9uLWljb25cIiBzcmM9XCIvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWxvY2F0aW9uLnBuZ1wiPjwvaW1hZ2U+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwibG9jYXRpb24tdGV4dFwiPnt7d2VhdGhlckRhdGEubG9jYXRpb259fTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgICAgPHRleHQgY2xhc3M9XCJ0ZW1wZXJhdHVyZVwiPnt7d2VhdGhlckRhdGEudGVtcGVyYXR1cmV9fcKwQzwvdGV4dD5cbiAgICAgIDx0ZXh0IGNsYXNzPVwiZGF0ZVwiPnt7d2VhdGhlckRhdGEuZGF0ZX19PC90ZXh0PlxuICAgIDwvZGl2PlxuXG4gICAgPCEtLSDor6bnu4bkv6Hmga/ljaHniYcgLS0+XG4gICAgPGRpdiBjbGFzcz1cImRldGFpbHMtY2FyZFwiPlxuICAgICAgPGRpdiBjbGFzcz1cImRldGFpbC1pdGVtXCIgZm9yPVwie3t3ZWF0aGVyRGF0YS5kZXRhaWxzfX1cIj5cbiAgICAgICAgPGltYWdlIGNsYXNzPVwiZGV0YWlsLWljb25cIiBzcmM9XCJ7eyRpdGVtLmljb259fVwiPjwvaW1hZ2U+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwiZGV0YWlsLWxhYmVsXCI+e3skaXRlbS5sYWJlbH19PC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cImRldGFpbC12YWx1ZVwiPnt7JGl0ZW0udmFsdWV9fTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICA8L2Rpdj5cbjwvdGVtcGxhdGU+XG5cbjxzY3JpcHQ+XG5pbXBvcnQgZ2VvbG9jYXRpb24gZnJvbSAnQHN5c3RlbS5nZW9sb2NhdGlvbic7XG5pbXBvcnQgZmV0Y2ggZnJvbSAnQHN5c3RlbS5mZXRjaCc7XG5pbXBvcnQgY2l0eUpzb24gZnJvbSAnLi4vLi4vLi4vaGVscGVyL2NpdHlfY24uanNvbidcbmV4cG9ydCBkZWZhdWx0IHtcbiAgZGF0YSgpIHtcbiAgICByZXR1cm4ge1xuICAgICAgd2VhdGhlckRhdGE6IHtcbiAgICAgICAgbG9jYXRpb246ICfljJfkuqwnLFxuICAgICAgICB0ZW1wZXJhdHVyZTogNSxcbiAgICAgICAgZGF0ZTogJycsXG4gICAgICAgIGRldGFpbHM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+ebuOWvuea5v+W6picsXG4gICAgICAgICAgICB2YWx1ZTogJzQ2JyxcbiAgICAgICAgICAgIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWh1bWlkaXR5LnBuZydcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAn4oCL6aOO5ZCRL+mjjuWKmycsXG4gICAgICAgICAgICB2YWx1ZTogJzAvMCcsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci13aW5kLnBuZydcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGxhYmVsOiAn5aSp5rCU54q25Ya1JyxcbiAgICAgICAgICAgIHZhbHVlOiAn5pm0JyxcbiAgICAgICAgICAgIGljb246ICcvYXBwL2Fzc2V0cy9pbWFnZXMvaWNvbi93ZWF0aGVyLWNvbmRpdGlvbi5wbmcnXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBsYWJlbDogJ+epuuawlOi0qOmHjycsXG4gICAgICAgICAgICB2YWx1ZTogJ+S8mCcsXG4gICAgICAgICAgICBpY29uOiAnL2FwcC9hc3NldHMvaW1hZ2VzL2ljb24vd2VhdGhlci1wcmVzc3VyZS5wbmcnXG4gICAgICAgICAgfVxuICAgICAgICBdXG4gICAgICB9XG4gICAgfTtcbiAgfSxcbiAgb25Jbml0ICgpIHtcbiAgICB0aGlzLmdldEZvcm1hdHRlZERhdGUoKVxuICAgIHRoaXMuZ2V0R2VvKClcbiAgfSxcbiAgZ2V0Rm9ybWF0dGVkRGF0ZSAoKSB7XG4gICAgY29uc3QgZGF5cyA9IFsn5pif5pyf5pelJywgJ+aYn+acn+S4gCcsICfmmJ/mnJ/kuownLCAn5pif5pyf5LiJJywgJ+aYn+acn+WbmycsICfmmJ/mnJ/kupQnLCAn5pif5pyf5YWtJ11cbiAgICBjb25zdCB0b2RheSA9IG5ldyBEYXRlKClcbiAgICBjb25zdCBkYXlPZldlZWsgPSBkYXlzW3RvZGF5LmdldERheSgpXVxuICAgIGNvbnN0IHllYXIgPSB0b2RheS5nZXRGdWxsWWVhcigpXG4gICAgY29uc3QgbW9udGggPSAoJzAnICsgKHRvZGF5LmdldE1vbnRoKCkgKyAxKSkuc2xpY2UoLTIpXG4gICAgY29uc3QgZGF5ID0gKCcwJyArIHRvZGF5LmdldERhdGUoKSkuc2xpY2UoLTIpXG4gICAgdGhpcy53ZWF0aGVyRGF0YS5kYXRlID0gYCR7ZGF5T2ZXZWVrfSwgJHt5ZWFyfS0ke21vbnRofS0ke2RheX1gXG4gIH0sXG4gIGdldEdlbyAoKSB7XG4gICAgZ2VvbG9jYXRpb24uZ2V0TG9jYXRpb24oe1xuICAgICAgc3VjY2VzczogKGRhdGEpID0+IHtcbiAgICAgICAgdGhpcy5yZXZlcnNlR2VvY29kZVF1ZXJ5KGRhdGEubGF0aXR1ZGUsIGRhdGEubG9uZ2l0dWRlKVxuICAgICAgfSxcbiAgICAgIGZhaWw6IChkYXRhLCBjb2RlKSA9PiB7XG4gICAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn6I635Y+W5aSx6LSlJ1xuICAgICAgfVxuICAgIH0pXG4gIH0sXG4gIHJldmVyc2VHZW9jb2RlUXVlcnkgKGxhdGl0dWRlLCBsb25naXR1ZGUpIHtcbiAgICBpZiAodHlwZW9mIGdlb2xvY2F0aW9uLnJldmVyc2VHZW9jb2RlUXVlcnkgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgIHRoaXMud2VhdGhlckRhdGEubG9jYXRpb24gPSAn5peg5rOV6I635Y+W5L2N572uJ1xuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGdlb2xvY2F0aW9uLnJldmVyc2VHZW9jb2RlUXVlcnkoe1xuICAgICAgbGF0aXR1ZGU6IGxhdGl0dWRlLFxuICAgICAgbG9uZ2l0dWRlOiBsb25naXR1ZGUsXG4gICAgICBjb29yZFR5cGU6IFwiZ2NqMDJcIixcbiAgICAgIGluY2x1ZGVQb2lJbmZvOiB0cnVlLFxuICAgICAgc3VjY2VzczogKHJldCkgPT4ge1xuICAgICAgICBpZiAocmV0LmNpdHkpIHtcbiAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmxvY2F0aW9uID0gcmV0LmNpdHlcbiAgICAgICAgICB0aGlzLmdldFdlYXRoZXIocmV0LmNpdHkpXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbiA9ICfmnKrnn6Xln47luIInXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBmYWlsOiAoZXJyb21zZywgZXJyb2NvZGUpID0+IHtcbiAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbiA9ICfmn6Xor6Lln47luILlpLHotKUnXG4gICAgICB9XG4gICAgfSlcbiAgfSxcbiAgZ2V0V2VhdGhlcihjaXR5KSB7XG4gICAgY29uc3QgY2l0eURhdGEgPSBjaXR5SnNvbi5maW5kKGl0ZW0gPT4gaXRlbS5jaXR5WmggPT09IGNpdHkuc2xpY2UoMCwgLTEpKVxuICAgIGlmIChjaXR5RGF0YSkge1xuICAgICAgY29uc3QgY2l0eUNvZGUgPSBjaXR5RGF0YS5pZC5zbGljZSgyKVxuICAgICAgZmV0Y2guZmV0Y2goe1xuICAgICAgICB1cmw6ICdodHRwOi8vdC53ZWF0aGVyLnNvanNvbi5jb20vYXBpL3dlYXRoZXIvY2l0eS8nICsgY2l0eUNvZGUsXG4gICAgICAgIHJlc3BvbnNlVHlwZTogJ3RleHQnLFxuICAgICAgICBzdWNjZXNzOiAocmVzKSA9PiB7XG4gICAgICAgICAgY29uc3QgZGF0YSA9IEpTT04ucGFyc2UocmVzLmRhdGEpXG4gICAgICAgICAgaWYgKGRhdGEuc3RhdHVzID09PSAyMDApIHtcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEudGVtcGVyYXR1cmUgPSBkYXRhLmRhdGEud2VuZHVcbiAgICAgICAgICAgIHRoaXMud2VhdGhlckRhdGEuZGV0YWlsc1swXS52YWx1ZSA9IGRhdGEuZGF0YS5zaGlkdVxuICAgICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzWzFdLnZhbHVlID0gZGF0YS5kYXRhLmZvcmVjYXN0WzBdLmZ4ICsgJy8nICsgZGF0YS5kYXRhLmZvcmVjYXN0WzBdLmZsXG4gICAgICAgICAgICB0aGlzLndlYXRoZXJEYXRhLmRldGFpbHNbMl0udmFsdWUgPSBkYXRhLmRhdGEuZm9yZWNhc3RbMF0udHlwZVxuICAgICAgICAgICAgdGhpcy53ZWF0aGVyRGF0YS5kZXRhaWxzWzNdLnZhbHVlID0gZGF0YS5kYXRhLnF1YWxpdHlcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIGZhaWw6IGZ1bmN0aW9uKGRhdGEsIGNvZGUpIHtcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICB9XG4gIH1cbn07XG48L3NjcmlwdD5cblxuPHN0eWxlIGxhbmc9XCJsZXNzXCI+XG4ud2VhdGhlci1wYWdlIHtcbiAgZmxleDogMTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzAwN2JmZiwgIzY2YjJmZik7XG4gIHBhZGRpbmc6IDQwcHggMjBweDtcbn1cblxuLmhlYWRlciB7XG4gIHdpZHRoOiAxMDAlO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLmxvY2F0aW9uIHtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogODBweDtcbn1cblxuLmxvY2F0aW9uLWljb24ge1xuICB3aWR0aDogMzJweDtcbiAgaGVpZ2h0OiAzMnB4O1xuICBtYXJnaW4tcmlnaHQ6IDEwcHg7XG59XG5cbi5sb2NhdGlvbi10ZXh0IHtcbiAgZm9udC1zaXplOiAzNnB4O1xuICBjb2xvcjogI2ZmZmZmZjtcbn1cblxuLnRlbXBlcmF0dXJlIHtcbiAgZm9udC1zaXplOiAxODBweDtcbiAgZm9udC13ZWlnaHQ6IDIwMDtcbiAgY29sb3I6ICNmZmZmZmY7XG59XG5cbi5kYXRlIHtcbiAgZm9udC1zaXplOiAzMnB4O1xuICBjb2xvcjogI2ZmZmZmZjtcbiAgbWFyZ2luLXRvcDogMTBweDtcbiAgbWFyZ2luLWJvdHRvbTogODBweDtcbn1cblxuLmRldGFpbHMtY2FyZCB7XG4gIHdpZHRoOiAxMDAlO1xuICBiYWNrZ3JvdW5kLWNvbG9yOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuOSk7XG4gIGJvcmRlci1yYWRpdXM6IDMwcHg7XG4gIHBhZGRpbmc6IDQwcHggMjBweDtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWFyb3VuZDtcbn1cblxuLmRldGFpbC1pdGVtIHtcbiAgd2lkdGg6IDUwJTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luLWJvdHRvbTogNDBweDtcbn1cblxuLmRldGFpbC1pY29uIHtcbiAgd2lkdGg6IDY0cHg7XG4gIGhlaWdodDogNjRweDtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcbn1cblxuLmRldGFpbC1sYWJlbCB7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgY29sb3I6ICM2NjY2NjY7XG59XG5cbi5kZXRhaWwtdmFsdWUge1xuICBmb250LXNpemU6IDI4cHg7XG4gIGNvbG9yOiAjMzMzMzMzO1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgbWFyZ2luLXRvcDogNXB4O1xufVxuPC9zdHlsZT5cbiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi53ZWF0aGVyLXBhZ2VcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYmFja2dyb3VuZFwiOiBcIntcXFwidmFsdWVzXFxcIjpbe1xcXCJ0eXBlXFxcIjpcXFwibGluZWFyR3JhZGllbnRcXFwiLFxcXCJkaXJlY3Rpb25zXFxcIjpbXFxcInRvXFxcIixcXFwiYm90dG9tXFxcIl0sXFxcInZhbHVlc1xcXCI6W1xcXCIjMDA3YmZmXFxcIixcXFwiIzY2YjJmZlxcXCJdfV19XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLmhlYWRlclwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLmxvY2F0aW9uXCI6IHtcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjgwcHhcIlxuICB9LFxuICBcIi5sb2NhdGlvbi1pY29uXCI6IHtcbiAgICBcIndpZHRoXCI6IFwiMzJweFwiLFxuICAgIFwiaGVpZ2h0XCI6IFwiMzJweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIubG9jYXRpb24tdGV4dFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjM2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLnRlbXBlcmF0dXJlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMTgwcHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCIyMDBcIixcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiXG4gIH0sXG4gIFwiLmRhdGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzMnB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjEwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjgwcHhcIlxuICB9LFxuICBcIi5kZXRhaWxzLWNhcmRcIjoge1xuICAgIFwid2lkdGhcIjogXCIxMDAlXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCJyZ2JhKDI1NSwyNTUsMjU1LDAuOSlcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJmbGV4V3JhcFwiOiBcIndyYXBcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYXJvdW5kXCJcbiAgfSxcbiAgXCIuZGV0YWlsLWl0ZW1cIjoge1xuICAgIFwid2lkdGhcIjogXCI1MCVcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5kZXRhaWwtaWNvblwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjY0cHhcIixcbiAgICBcImhlaWdodFwiOiBcIjY0cHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5kZXRhaWwtbGFiZWxcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjY2NjZcIlxuICB9LFxuICBcIi5kZXRhaWwtdmFsdWVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiMzMzMzMzNcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCI1cHhcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcIndlYXRoZXItcGFnZVwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImhlYWRlclwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJsb2NhdGlvblwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiaW1hZ2VcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInNyY1wiOiBcIi9hcHAvYXNzZXRzL2ltYWdlcy9pY29uL3dlYXRoZXItbG9jYXRpb24ucG5nXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwibG9jYXRpb24taWNvblwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy53ZWF0aGVyRGF0YS5sb2NhdGlvbn1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwibG9jYXRpb24tdGV4dFwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLndlYXRoZXJEYXRhLnRlbXBlcmF0dXJlKSArICfCsEMnfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJ0ZW1wZXJhdHVyZVwiXG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy53ZWF0aGVyRGF0YS5kYXRlfVxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJkYXRlXCJcbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImRldGFpbHMtY2FyZFwiXG4gICAgICBdLFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJkZXRhaWwtaXRlbVwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcInJlcGVhdFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMud2VhdGhlckRhdGEuZGV0YWlsc30sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImltYWdlXCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJzcmNcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLmljb259XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldGFpbC1pY29uXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLmxhYmVsfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJkZXRhaWwtbGFiZWxcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udmFsdWV9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImRldGFpbC12YWx1ZVwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwid2VhdGhlci12aWV3XCIsXG4gIFwiYXR0clwiOiB7fVxufSIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zY3JpcHQhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC93ZWF0aGVyLXZpZXcnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1jb21wJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2xlc3MtbG9hZGVyL2Rpc3QvY2pzLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9Y29tcFwiKVxufSk7XG47IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsInJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdXgtbG9hZGVyLmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImdHlwZT1pbXBvcnQhLi4vLi4vLi4vY29tcG9uZW50cy92aWV3cy9XZWF0aGVyL2luZGV4LnV4P3V4VHlwZT1jb21wJm5hbWU9d2VhdGhlci12aWV3XCIpXG52YXIgJGFwcF9zY3JpcHQkID0gbnVsbFxuJGFwcF9kZWZpbmUkKCdAYXBwLWNvbXBvbmVudC9pbmRleCcsIFtdLCBmdW5jdGlvbigkYXBwX3JlcXVpcmUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX21vZHVsZSQpIHtcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZpbXBvcnROYW1lc1tdPXdlYXRoZXItdmlld1wiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJfc3lzdGVtIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfc3lzdGVtMiIsIl9jaXR5X2NuIiwiZSIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiX2RlZmF1bHQiLCJleHBvcnRzIiwiZGF0YSIsIndlYXRoZXJEYXRhIiwibG9jYXRpb24iLCJ0ZW1wZXJhdHVyZSIsImRhdGUiLCJkZXRhaWxzIiwibGFiZWwiLCJ2YWx1ZSIsImljb24iLCJvbkluaXQiLCJnZXRGb3JtYXR0ZWREYXRlIiwiZ2V0R2VvIiwiZGF5cyIsInRvZGF5IiwiRGF0ZSIsImRheU9mV2VlayIsImdldERheSIsInllYXIiLCJnZXRGdWxsWWVhciIsIm1vbnRoIiwiZ2V0TW9udGgiLCJzbGljZSIsImRheSIsImdldERhdGUiLCJnZW9sb2NhdGlvbiIsImdldExvY2F0aW9uIiwic3VjY2VzcyIsInJldmVyc2VHZW9jb2RlUXVlcnkiLCJsYXRpdHVkZSIsImxvbmdpdHVkZSIsImZhaWwiLCJjb2RlIiwiY29vcmRUeXBlIiwiaW5jbHVkZVBvaUluZm8iLCJyZXQiLCJjaXR5IiwiZ2V0V2VhdGhlciIsImVycm9tc2ciLCJlcnJvY29kZSIsImNpdHlEYXRhIiwiY2l0eUpzb24iLCJmaW5kIiwiaXRlbSIsImNpdHlaaCIsImNpdHlDb2RlIiwiaWQiLCJmZXRjaCIsInVybCIsInJlc3BvbnNlVHlwZSIsInJlcyIsIkpTT04iLCJwYXJzZSIsInN0YXR1cyIsIndlbmR1Iiwic2hpZHUiLCJmb3JlY2FzdCIsImZ4IiwiZmwiLCJ0eXBlIiwicXVhbGl0eSJdLCJzb3VyY2VSb290IjoiIn0=