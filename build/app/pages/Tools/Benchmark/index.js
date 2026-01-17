(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Benchmark/index.ux?uxType=page":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Benchmark/index.ux?uxType=page ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = exports.default = {
  data: {
    state: 'list',
    currentIndex: 0,
    totalScore: 0,
    isFinished: false,
    activeQuiz: null,
    chatHistory: [],
    resultData: {},
    quizList: [{
      category: "核心社交共情力",
      questions: [{
        text: "同事在会议上被批评，散会后遇到他你会？",
        options: [{
          label: "假装没看见避免尴尬",
          score: 1
        }, {
          label: "一起吐槽领导出气",
          score: 2
        }, {
          label: "简单关心并询问是否需分担",
          score: 4
        }]
      }, {
        text: "朋友推荐一部你觉得极无聊的电影，你会？",
        options: [{
          label: "直接说电影太烂",
          score: 1
        }, {
          label: "礼貌回应并聊聊别的",
          score: 4
        }, {
          label: "违心跟风夸赞",
          score: 2
        }]
      }, {
        text: "聚会中发现某位朋友一直沉默不语？",
        options: [{
          label: "不管他，继续聊自己的",
          score: 1
        }, {
          label: "抛出他感兴趣的话题带他入场",
          score: 4
        }, {
          label: "当众问他为什么不说话",
          score: 2
        }]
      }, {
        text: "听到别人在背后议论你的一位好朋友？",
        options: [{
          label: "加入其中分享八卦",
          score: 1
        }, {
          label: "默默离开不做表态",
          score: 2
        }, {
          label: "温和打断或转移话题维护朋友",
          score: 4
        }]
      }, {
        text: "在餐厅服务员不小心把汤洒在你的新衣服上？",
        options: [{
          label: "勃然大怒要求赔偿",
          score: 1
        }, {
          label: "自认倒霉心情全毁",
          score: 2
        }, {
          label: "表示没关系请对方处理一下",
          score: 4
        }]
      }, {
        text: "当你发现最好的朋友有事瞒着你时？",
        options: [{
          label: "感到背叛并质问对方",
          score: 1
        }, {
          label: "猜忌对方不再信任",
          score: 2
        }, {
          label: "等待对方愿意说时倾听",
          score: 4
        }]
      }, {
        text: "长辈在餐桌上反复说你并不认同的观念？",
        options: [{
          label: "当场反驳纠正",
          score: 1
        }, {
          label: "表面迎合内心鄙视",
          score: 2
        }, {
          label: "微笑倾听但不深究",
          score: 4
        }]
      }, {
        text: "深夜接到朋友哭诉失恋的电话？",
        options: [{
          label: "觉得心烦想挂断",
          score: 1
        }, {
          label: "劝对方别哭了没用",
          score: 2
        }, {
          label: "耐心地听他发泄情绪",
          score: 4
        }]
      }, {
        text: "你需要向团队传达一个大家都不喜欢的坏消息？",
        options: [{
          label: "推给上级说是上面的意思",
          score: 1
        }, {
          label: "生硬宣布不解释",
          score: 2
        }, {
          label: "说明难处并寻求大家理解",
          score: 4
        }]
      }, {
        text: "看到路边有人发生争执，你的第一反应？",
        options: [{
          label: "凑过去看热闹",
          score: 1
        }, {
          label: "心烦意乱快速离开",
          score: 2
        }, {
          label: "若情况严重尝试报警或劝解",
          score: 4
        }]
      }],
      results: [{
        min: 0,
        max: 15,
        title: "感知觉察者",
        desc: "你更关注自身边界，对他人的情感信号捕捉尚处于被动状态。",
        advice: "尝试在交流中增加“积极倾听”，多观察对方的眼神和肢体动作。"
      }, {
        min: 16,
        max: 30,
        title: "社交平衡手",
        desc: "你能够较好地处理人际关系，能在顾及他人感受的同时保持分寸。",
        advice: "你可以尝试更主动地引领社交气氛，发挥你的亲和力潜力。"
      }, {
        min: 31,
        max: 40,
        title: "共情大师",
        desc: "你拥有极佳的情感直觉，总能让他人感到被理解和接纳。",
        advice: "你是天然的心理疗愈者，但也要注意不要过度卷入他人的负面情绪。"
      }]
    }, {
      category: "情绪管理与抗压力",
      questions: [{
        text: "下班前被安排了紧急任务，第一反应？",
        options: [{
          label: "内心崩溃摔键盘",
          score: 1
        }, {
          label: "冷静评估优先级按序处理",
          score: 4
        }, {
          label: "边抱怨边消极怠工",
          score: 2
        }]
      }, {
        text: "在重要演讲前感到极度焦虑？",
        options: [{
          label: "手忙脚乱心神不宁",
          score: 1
        }, {
          label: "通过深呼吸快速调节",
          score: 4
        }, {
          label: "硬着头皮上表现僵硬",
          score: 2
        }]
      }, {
        text: "努力的工作被上司全盘否定？",
        options: [{
          label: "深受羞辱想辞职",
          score: 1
        }, {
          label: "忍气吞声郁郁寡欢",
          score: 2
        }, {
          label: "询问原因寻找改进方案",
          score: 4
        }]
      }, {
        text: "在开车或排队时被别人无理插队？",
        options: [{
          label: "大声斥责爆发冲突",
          score: 1
        }, {
          label: "内心诅咒表面忍着",
          score: 2
        }, {
          label: "自嘲对方赶时间不破坏心情",
          score: 4
        }]
      }, {
        text: "面对突如其来的经济损失，你会？",
        options: [{
          label: "陷入绝望无法工作",
          score: 1
        }, {
          label: "疯狂责备自己或家人",
          score: 2
        }, {
          label: "分析损失制定止损计划",
          score: 4
        }]
      }, {
        text: "当你正在专注工作却被家人反复打扰？",
        options: [{
          label: "瞬间爆发怒吼",
          score: 1
        }, {
          label: "压抑愤怒语气生硬",
          score: 2
        }, {
          label: "平静告知稍后会陪他们",
          score: 4
        }]
      }, {
        text: "在竞技游戏或比赛中输掉了？",
        options: [{
          label: "认为对手作弊或摔手柄",
          score: 1
        }, {
          label: "感到沮丧很久走不出来",
          score: 2
        }, {
          label: "总结复盘期待下次进步",
          score: 4
        }]
      }, {
        text: "遇到无法解决的难题时？",
        options: [{
          label: "立刻放弃并自我怀疑",
          score: 1
        }, {
          label: "焦虑打转不肯求助",
          score: 2
        }, {
          label: "寻求专业建议尝试新方法",
          score: 4
        }]
      }, {
        text: "被好朋友误解并拉黑了联系方式？",
        options: [{
          label: "也拉黑对方老死不相往来",
          score: 1
        }, {
          label: "托人传话疯狂解释",
          score: 2
        }, {
          label: "给双方空间等待合适契机澄清",
          score: 4
        }]
      }, {
        text: "发现自己制定的年度目标完全没达成？",
        options: [{
          label: "自暴自弃彻底躺平",
          score: 1
        }, {
          label: "修改目标自欺欺人",
          score: 2
        }, {
          label: "分析原因调整策略重新出发",
          score: 4
        }]
      }],
      results: [{
        min: 0,
        max: 15,
        title: "情绪波动派",
        desc: "你的情绪容易受到外界环境的影响，自控力仍有提升空间。",
        advice: "建议练习“5秒法则”，在情绪爆发前强迫自己倒数5个数。"
      }, {
        min: 16,
        max: 30,
        title: "稳健掌舵人",
        desc: "你基本能驾驭自己的情绪，但在极端压力下偶尔会失衡。",
        advice: "建立一个“减压清单”，在压力临界点时通过固定方式释放。"
      }, {
        min: 31,
        max: 40,
        title: "情绪炼金术师",
        desc: "你是情绪的主人，能将负面能量转化为解决问题的动力。",
        advice: "尝试将你的情绪调节方法总结分享，你的冷静是团队的定海神针。"
      }]
    }]
  },
  startQuiz(index) {
    this.activeQuiz = this.quizList[index];
    this.state = 'quiz';
    this.currentIndex = 0;
    this.totalScore = 0;
    this.isFinished = false;
    this.chatHistory = [];
    this.sendBotMsg(this.activeQuiz.questions[0].text);
  },
  sendBotMsg(content) {
    this.chatHistory.push({
      type: 'bot',
      content
    });
    this.scrollToBottom();
  },
  handleAnswer(opt) {
    this.chatHistory.push({
      type: 'user',
      content: opt.label
    });
    this.totalScore += opt.score;
    setTimeout(() => {
      if (this.currentIndex < this.activeQuiz.questions.length - 1) {
        this.currentIndex++;
        this.sendBotMsg(this.activeQuiz.questions[this.currentIndex].text);
      } else {
        this.finishQuiz();
      }
    }, 500);
  },
  finishQuiz() {
    this.isFinished = true;
    const res = this.activeQuiz.results.find(r => this.totalScore >= r.min && this.totalScore <= r.max);
    this.resultData = res || this.activeQuiz.results[0];
    this.sendBotMsg("对话结束，测评报告已生成如下：");
  },
  goHome() {
    this.state = 'list';
  },
  scrollToBottom() {
    setTimeout(() => {
      this.$element('chatList').scrollTo({
        index: this.chatHistory.length - 1
      });
    }, 100);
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

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Benchmark/index.ux?uxType=page":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Benchmark/index.ux?uxType=page ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".eq-app": {
    "flexDirection": "column",
    "backgroundColor": "#f7f9fc"
  },
  ".list-page": {
    "flexDirection": "column",
    "paddingTop": "60px",
    "paddingRight": "40px",
    "paddingBottom": "60px",
    "paddingLeft": "40px"
  },
  ".header-section": {
    "flexDirection": "column",
    "marginBottom": "60px"
  },
  ".main-title": {
    "fontSize": "48px",
    "fontWeight": "bold",
    "color": "#1a202c"
  },
  ".sub-title": {
    "fontSize": "26px",
    "color": "#718096",
    "marginTop": "10px"
  },
  ".menu-item": {
    "backgroundColor": "#ffffff",
    "borderRadius": "40px",
    "paddingTop": "50px",
    "paddingRight": "40px",
    "paddingBottom": "50px",
    "paddingLeft": "40px",
    "marginBottom": "40px",
    "justifyContent": "space-between",
    "alignItems": "center",
    "boxShadow": "0 12px 25px rgba(102, 126, 234, 0.08)",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "#edf2f7",
    "borderRightColor": "#edf2f7",
    "borderBottomColor": "#edf2f7",
    "borderLeftColor": "#edf2f7"
  },
  ".menu-name": {
    "fontSize": "36px",
    "fontWeight": "bold",
    "color": "#2d3748"
  },
  ".menu-desc": {
    "fontSize": "26px",
    "color": "#718096",
    "marginTop": "12px"
  },
  ".enter-btn": {
    "backgroundColor": "#f0f5ff",
    "color": "#667eea",
    "fontWeight": "bold",
    "fontSize": "26px",
    "paddingTop": "16px",
    "paddingRight": "32px",
    "paddingBottom": "16px",
    "paddingLeft": "32px",
    "borderRadius": "25px"
  },
  ".chat-page": {
    "flexDirection": "column",
    "height": "100%"
  },
  ".chat-header": {
    "height": "120px",
    "paddingTop": "0px",
    "paddingRight": "40px",
    "paddingBottom": "0px",
    "paddingLeft": "40px",
    "backgroundColor": "#ffffff",
    "alignItems": "center",
    "borderBottomWidth": "1px",
    "borderBottomStyle": "solid",
    "borderBottomColor": "#edf2f7"
  },
  ".back-link": {
    "fontSize": "30px",
    "color": "#667eea",
    "width": "100px"
  },
  ".chat-title": {
    "flex": 1,
    "textAlign": "center",
    "fontSize": "32px",
    "fontWeight": "bold",
    "color": "#2d3748"
  },
  ".chat-status": {
    "fontSize": "22px",
    "color": "#48bb78",
    "width": "100px",
    "textAlign": "right"
  },
  ".chat-list": {
    "flex": 1,
    "paddingTop": "40px",
    "paddingRight": "20px",
    "paddingBottom": "40px",
    "paddingLeft": "20px"
  },
  ".msg-row": {
    "marginBottom": "30px",
    "width": "100%"
  },
  ".bot": {
    "justifyContent": "flex-start"
  },
  ".user": {
    "justifyContent": "flex-end"
  },
  ".avatar": {
    "width": "70px",
    "height": "70px",
    "borderRadius": "35px",
    "justifyContent": "center",
    "alignItems": "center",
    "marginRight": "15px"
  },
  ".bot-avt": {
    "backgroundColor": "#667eea"
  },
  ".bot-avt text": {
    "color": "#ffffff",
    "fontSize": "22px",
    "_meta": {
      "ruleDef": [
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "bot-avt"
        },
        {
          "t": "d"
        },
        {
          "t": "t",
          "n": "text"
        }
      ]
    }
  },
  ".bubble": {
    "maxWidth": "500px",
    "paddingTop": "24px",
    "paddingRight": "30px",
    "paddingBottom": "24px",
    "paddingLeft": "30px",
    "borderRadius": "30px"
  },
  ".bot-bubble": {
    "backgroundColor": "#ffffff",
    "borderBottomLeftRadius": "5px"
  },
  ".user-bubble": {
    "backgroundColor": "#667eea",
    "borderBottomRightRadius": "5px"
  },
  ".msg-text": {
    "fontSize": "30px",
    "lineHeight": "45px"
  },
  ".bot-bubble .msg-text": {
    "color": "#4a5568",
    "_meta": {
      "ruleDef": [
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "bot-bubble"
        },
        {
          "t": "d"
        },
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "msg-text"
        }
      ]
    }
  },
  ".user-bubble .msg-text": {
    "color": "#ffffff",
    "_meta": {
      "ruleDef": [
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "user-bubble"
        },
        {
          "t": "d"
        },
        {
          "t": "a",
          "n": "class",
          "i": false,
          "a": "element",
          "v": "msg-text"
        }
      ]
    }
  },
  ".options-area": {
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "30px",
    "paddingLeft": "30px",
    "backgroundColor": "#ffffff",
    "borderTopLeftRadius": "40px",
    "borderTopRightRadius": "40px",
    "flexDirection": "column",
    "boxShadow": "0 -10px 30px rgba(0,0,0,0.05)"
  },
  ".opt-card": {
    "backgroundColor": "#f7f9fc",
    "paddingTop": "30px",
    "paddingRight": "30px",
    "paddingBottom": "30px",
    "paddingLeft": "30px",
    "borderRadius": "20px",
    "marginBottom": "15px",
    "justifyContent": "center"
  },
  ".opt-label": {
    "fontSize": "28px",
    "color": "#2d3748",
    "textAlign": "center"
  },
  ".result-card": {
    "backgroundColor": "#ffffff",
    "borderRadius": "40px",
    "marginTop": "20px",
    "marginRight": "20px",
    "marginBottom": "20px",
    "marginLeft": "20px",
    "paddingTop": "50px",
    "paddingRight": "40px",
    "paddingBottom": "50px",
    "paddingLeft": "40px",
    "flexDirection": "column",
    "alignItems": "center",
    "borderTopWidth": "2px",
    "borderRightWidth": "2px",
    "borderBottomWidth": "2px",
    "borderLeftWidth": "2px",
    "borderStyle": "solid",
    "borderTopColor": "#667eea",
    "borderRightColor": "#667eea",
    "borderBottomColor": "#667eea",
    "borderLeftColor": "#667eea"
  },
  ".result-header": {
    "marginBottom": "30px"
  },
  ".res-score": {
    "fontSize": "100px",
    "fontWeight": "bold",
    "color": "#667eea"
  },
  ".res-tag": {
    "fontSize": "24px",
    "color": "#a0aec0",
    "marginLeft": "10px"
  },
  ".res-title": {
    "fontSize": "40px",
    "fontWeight": "bold",
    "color": "#2d3748",
    "marginBottom": "20px"
  },
  ".res-desc": {
    "fontSize": "28px",
    "color": "#718096",
    "textAlign": "center",
    "lineHeight": "42px"
  },
  ".res-advice": {
    "backgroundColor": "#f0f5ff",
    "paddingTop": "25px",
    "paddingRight": "25px",
    "paddingBottom": "25px",
    "paddingLeft": "25px",
    "borderRadius": "20px",
    "marginTop": "30px",
    "width": "100%"
  },
  ".advice-t": {
    "fontSize": "26px",
    "fontWeight": "bold",
    "color": "#5a67d8"
  },
  ".advice-c": {
    "fontSize": "26px",
    "color": "#667eea",
    "marginTop": "5px"
  },
  ".res-btns": {
    "marginTop": "40px"
  },
  ".btn-back": {
    "fontSize": "30px",
    "color": "#667eea",
    "paddingTop": "20px",
    "paddingRight": "60px",
    "paddingBottom": "20px",
    "paddingLeft": "60px",
    "borderTopWidth": "2px",
    "borderRightWidth": "2px",
    "borderBottomWidth": "2px",
    "borderLeftWidth": "2px",
    "borderStyle": "solid",
    "borderTopColor": "#667eea",
    "borderRightColor": "#667eea",
    "borderBottomColor": "#667eea",
    "borderLeftColor": "#667eea",
    "borderRadius": "40px"
  }
}

/***/ }),

/***/ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Benchmark/index.ux?uxType=page&":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Benchmark/index.ux?uxType=page& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "eq-app"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "list-page"
      ],
      "shown": function () {return this.state==='list'},
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "header-section"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "情商测评中心"
              },
              "classList": [
                "main-title"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "请选择一个维度进行深度对话"
              },
              "classList": [
                "sub-title"
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "quiz-menu"
          ],
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "menu-item"
              ],
              "repeat": {
                "exp": function () {return this.quizList},
                "key": "index",
                "value": "item"
              },
              "events": {
                "click": function (evt) { return this.startQuiz(this.index,evt)}
              },
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "menu-info"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.item.category}
                      },
                      "classList": [
                        "menu-name"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return '' + (this.item.questions.length) + ' 个场景对话'}
                      },
                      "classList": [
                        "menu-desc"
                      ]
                    }
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "进入"
                  },
                  "classList": [
                    "enter-btn"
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
        "chat-page"
      ],
      "shown": function () {return this.state==='quiz'},
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "chat-header"
          ],
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "返回"
              },
              "classList": [
                "back-link"
              ],
              "events": {
                "click": "goHome"
              }
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.activeQuiz.category}
              },
              "classList": [
                "chat-title"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "对话中..."
              },
              "classList": [
                "chat-status"
              ]
            }
          ]
        },
        {
          "type": "list",
          "attr": {
            "id": "chatList"
          },
          "classList": [
            "chat-list"
          ],
          "id": "chatList",
          "children": [
            {
              "type": "list-item",
              "attr": {
                "type": "msg"
              },
              "repeat": function () {return this.chatHistory},
              "classList": [
                "chat-item"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "msg-row",
                    "bot"
                  ],
                  "shown": function () {return this.$item.type==='bot'},
                  "children": [
                    {
                      "type": "div",
                      "attr": {},
                      "classList": [
                        "avatar",
                        "bot-avt"
                      ],
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": "AI"
                          }
                        }
                      ]
                    },
                    {
                      "type": "div",
                      "attr": {},
                      "classList": [
                        "bubble",
                        "bot-bubble"
                      ],
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.$item.content}
                          },
                          "classList": [
                            "msg-text"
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
                    "msg-row",
                    "user"
                  ],
                  "shown": function () {return this.$item.type==='user'},
                  "children": [
                    {
                      "type": "div",
                      "attr": {},
                      "classList": [
                        "bubble",
                        "user-bubble"
                      ],
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.$item.content}
                          },
                          "classList": [
                            "msg-text"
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
            "options-area"
          ],
          "shown": function () {return !this.isFinished},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "opt-card"
              ],
              "repeat": {
                "exp": function () {return this.activeQuiz.questions[this.currentIndex].options},
                "key": "idx",
                "value": "opt"
              },
              "events": {
                "click": function (evt) { return this.handleAnswer(this.opt,evt)}
              },
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.opt.label}
                  },
                  "classList": [
                    "opt-label"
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
            "result-card"
          ],
          "shown": function () {return this.isFinished},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "result-header"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.totalScore}
                  },
                  "classList": [
                    "res-score"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": "Final Score"
                  },
                  "classList": [
                    "res-tag"
                  ]
                }
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.resultData.title}
              },
              "classList": [
                "res-title"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.resultData.desc}
              },
              "classList": [
                "res-desc"
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "res-advice"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "建议："
                  },
                  "classList": [
                    "advice-t"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.resultData.advice}
                  },
                  "classList": [
                    "advice-c"
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "res-btns"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": "返回首页"
                  },
                  "classList": [
                    "btn-back"
                  ],
                  "events": {
                    "click": "goHome"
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
/*!************************************************************!*\
  !*** ./src/app/pages/Tools/Benchmark/index.ux?uxType=page ***!
  \************************************************************/

var $app_script$ = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/babel-loader/lib/index.js?cwd=/Users/wjf/Desktop/YLT/quick-app/weather/weather&cacheDirectory&plugins[]=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/babel-plugin-jsx.js&comments=false&configFile=/Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/packager/babel.config.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/app/pages/Tools/Benchmark/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/app/pages/Tools/Benchmark/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../../../../Applications/快应用开发工具.app/Contents/Resources/app/extensions/hap-debugger/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/app/pages/Tools/Benchmark/index.ux?uxType=page")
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXBwL3BhZ2VzL1Rvb2xzL0JlbmNobWFyay9pbmRleC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7aUNBb0VBO0VBQ0FBLElBQUE7SUFDQUMsS0FBQTtJQUNBQyxZQUFBO0lBQ0FDLFVBQUE7SUFDQUMsVUFBQTtJQUNBQyxVQUFBO0lBQ0FDLFdBQUE7SUFDQUMsVUFBQTtJQUVBQyxRQUFBLEdBQ0E7TUFDQUMsUUFBQTtNQUNBQyxTQUFBLEdBQ0E7UUFBQUMsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsRUFDQTtNQUNBQyxPQUFBLEdBQ0E7UUFBQUMsR0FBQTtRQUFBQyxHQUFBO1FBQUFDLEtBQUE7UUFBQUMsSUFBQTtRQUFBQyxNQUFBO01BQUEsR0FDQTtRQUFBSixHQUFBO1FBQUFDLEdBQUE7UUFBQUMsS0FBQTtRQUFBQyxJQUFBO1FBQUFDLE1BQUE7TUFBQSxHQUNBO1FBQUFKLEdBQUE7UUFBQUMsR0FBQTtRQUFBQyxLQUFBO1FBQUFDLElBQUE7UUFBQUMsTUFBQTtNQUFBO0lBRUEsR0FDQTtNQUNBWCxRQUFBO01BQ0FDLFNBQUEsR0FDQTtRQUFBQyxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FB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O0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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QUFDQTtBQUNBLHNDQUFzQztBQUN0QyxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakI7QUFDQTtBQUNBO0FBQ0EsMENBQTBDO0FBQzFDLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQSx3QkFBd0I7QUFDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG1CQUFtQjtBQUNuQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsQzs7Ozs7O1VDM1lBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7O1VBRUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7Ozs7Ozs7Ozs7QUNyQkEsbUJBQW1CLG1CQUFPLENBQUMsbzVFQUE4dEM7QUFDenZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQ0FBb0MsbUJBQU8sQ0FBQyx5eEJBQTBZO0FBQ3RiLGlDQUFpQyxtQkFBTyxDQUFDLGl6QkFBc1o7QUFDL2IsQ0FBQztBQUNELHlDQUF5QyxpQkFBaUIsY0FBd0IsRUFBRSxFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CZW5jaG1hcmsvaW5kZXgudXg/MWZiOCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JlbmNobWFyay9pbmRleC51eD9lMWQwIiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvQmVuY2htYXJrL2luZGV4LnV4PzY1NmEiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yL3dlYnBhY2svYm9vdHN0cmFwPzdmODAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CZW5jaG1hcmsvaW5kZXgudXg/MjIxZSJdLCJzb3VyY2VzQ29udGVudCI6WyI8dGVtcGxhdGU+XG4gIDxkaXYgY2xhc3M9XCJlcS1hcHBcIj5cbiAgICA8ZGl2IGNsYXNzPVwibGlzdC1wYWdlXCIgaWY9XCJ7e3N0YXRlID09PSAnbGlzdCd9fVwiPlxuICAgICAgPGRpdiBjbGFzcz1cImhlYWRlci1zZWN0aW9uXCI+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwibWFpbi10aXRsZVwiPuaDheWVhua1i+ivhOS4reW/gzwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJzdWItdGl0bGVcIj7or7fpgInmi6nkuIDkuKrnu7Tluqbov5vooYzmt7Hluqblr7nor508L3RleHQ+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJxdWl6LW1lbnVcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1lbnUtaXRlbVwiIGZvcj1cInt7KGluZGV4LCBpdGVtKSBpbiBxdWl6TGlzdH19XCIgb25jbGljaz1cInN0YXJ0UXVpeihpbmRleClcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibWVudS1pbmZvXCI+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cIm1lbnUtbmFtZVwiPnt7aXRlbS5jYXRlZ29yeX19PC90ZXh0PlxuICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJtZW51LWRlc2NcIj57e2l0ZW0ucXVlc3Rpb25zLmxlbmd0aH19IOS4quWcuuaZr+WvueivnTwvdGV4dD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImVudGVyLWJ0blwiPui/m+WFpTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cblxuICAgIDxkaXYgY2xhc3M9XCJjaGF0LXBhZ2VcIiBpZj1cInt7c3RhdGUgPT09ICdxdWl6J319XCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2hhdC1oZWFkZXJcIj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJiYWNrLWxpbmtcIiBvbmNsaWNrPVwiZ29Ib21lXCI+6L+U5ZuePC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cImNoYXQtdGl0bGVcIj57e2FjdGl2ZVF1aXouY2F0ZWdvcnl9fTwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJjaGF0LXN0YXR1c1wiPuWvueivneS4rS4uLjwvdGV4dD5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8bGlzdCBjbGFzcz1cImNoYXQtbGlzdFwiIGlkPVwiY2hhdExpc3RcIj5cbiAgICAgICAgPGxpc3QtaXRlbSB0eXBlPVwibXNnXCIgZm9yPVwie3tjaGF0SGlzdG9yeX19XCIgY2xhc3M9XCJjaGF0LWl0ZW1cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibXNnLXJvdyBib3RcIiBpZj1cInt7JGl0ZW0udHlwZSA9PT0gJ2JvdCd9fVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImF2YXRhciBib3QtYXZ0XCI+PHRleHQ+QUk8L3RleHQ+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnViYmxlIGJvdC1idWJibGVcIj5cbiAgICAgICAgICAgICAgPHRleHQgY2xhc3M9XCJtc2ctdGV4dFwiPnt7JGl0ZW0uY29udGVudH19PC90ZXh0PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1zZy1yb3cgdXNlclwiIGlmPVwie3skaXRlbS50eXBlID09PSAndXNlcid9fVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJ1YmJsZSB1c2VyLWJ1YmJsZVwiPlxuICAgICAgICAgICAgICA8dGV4dCBjbGFzcz1cIm1zZy10ZXh0XCI+e3skaXRlbS5jb250ZW50fX08L3RleHQ+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9saXN0LWl0ZW0+XG4gICAgICA8L2xpc3Q+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJvcHRpb25zLWFyZWFcIiBpZj1cInt7IWlzRmluaXNoZWR9fVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwib3B0LWNhcmRcIiBmb3I9XCJ7eyhpZHgsIG9wdCkgaW4gYWN0aXZlUXVpei5xdWVzdGlvbnNbY3VycmVudEluZGV4XS5vcHRpb25zfX1cIiBcbiAgICAgICAgICAgICBvbmNsaWNrPVwiaGFuZGxlQW5zd2VyKG9wdClcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cIm9wdC1sYWJlbFwiPnt7b3B0LmxhYmVsfX08L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtY2FyZFwiIGlmPVwie3tpc0ZpbmlzaGVkfX1cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1oZWFkZXJcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cInJlcy1zY29yZVwiPnt7dG90YWxTY29yZX19PC90ZXh0PlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicmVzLXRhZ1wiPkZpbmFsIFNjb3JlPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJyZXMtdGl0bGVcIj57e3Jlc3VsdERhdGEudGl0bGV9fTwvdGV4dD5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJyZXMtZGVzY1wiPnt7cmVzdWx0RGF0YS5kZXNjfX08L3RleHQ+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXMtYWR2aWNlXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJhZHZpY2UtdFwiPuW7uuiuru+8mjwvdGV4dD5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImFkdmljZS1jXCI+e3tyZXN1bHREYXRhLmFkdmljZX19PC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlcy1idG5zXCI+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJidG4tYmFja1wiIG9uY2xpY2s9XCJnb0hvbWVcIj7ov5Tlm57pppbpobU8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gIDwvZGl2PlxuPC90ZW1wbGF0ZT5cblxuPHNjcmlwdD5cbiAgZXhwb3J0IGRlZmF1bHQge1xuICAgIGRhdGE6IHtcbiAgICAgIHN0YXRlOiAnbGlzdCcsIC8vIGxpc3QsIHF1aXpcbiAgICAgIGN1cnJlbnRJbmRleDogMCxcbiAgICAgIHRvdGFsU2NvcmU6IDAsXG4gICAgICBpc0ZpbmlzaGVkOiBmYWxzZSxcbiAgICAgIGFjdGl2ZVF1aXo6IG51bGwsXG4gICAgICBjaGF0SGlzdG9yeTogW10sXG4gICAgICByZXN1bHREYXRhOiB7fSxcbiAgICAgIC8vIOmimOebruS4juWIpOWumumAu+i+keWIhuemu+W5tuWtmOWFpSBEQVRBXG4gICAgICBxdWl6TGlzdDogW1xuICAgICAgICB7XG4gICAgICAgICAgY2F0ZWdvcnk6IFwi5qC45b+D56S+5Lqk5YWx5oOF5YqbXCIsXG4gICAgICAgICAgcXVlc3Rpb25zOiBbXG4gICAgICAgICAgICB7IHRleHQ6IFwi5ZCM5LqL5Zyo5Lya6K6u5LiK6KKr5om56K+E77yM5pWj5Lya5ZCO6YGH5Yiw5LuW5L2g5Lya77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLlgYfoo4XmsqHnnIvop4Hpgb/lhY3lsLTlsKxcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuS4gOi1t+WQkOanvemihuWvvOWHuuawlFwiLCBzY29yZToyfSwge2xhYmVsOlwi566A5Y2V5YWz5b+D5bm26K+i6Zeu5piv5ZCm6ZyA5YiG5ouFXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuaci+WPi+aOqOiNkOS4gOmDqOS9oOinieW+l+aegeaXoOiBiueahOeUteW9se+8jOS9oOS8mu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi55u05o6l6K+055S15b2x5aSq54OCXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLnpLzosozlm57lupTlubbogYrogYrliKvnmoRcIiwgc2NvcmU6NH0sIHtsYWJlbDpcIui/neW/g+i3n+mjjuWkuOi1nlwiLCBzY29yZToyfV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLogZrkvJrkuK3lj5HnjrDmn5DkvY3mnIvlj4vkuIDnm7Tmsonpu5jkuI3or63vvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuS4jeeuoeS7lu+8jOe7p+e7reiBiuiHquW3seeahFwiLCBzY29yZToxfSwge2xhYmVsOlwi5oqb5Ye65LuW5oSf5YW06Laj55qE6K+d6aKY5bim5LuW5YWl5Zy6XCIsIHNjb3JlOjR9LCB7bGFiZWw6XCLlvZPkvJfpl67ku5bkuLrku4DkuYjkuI3or7Tor51cIiwgc2NvcmU6Mn1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5ZCs5Yiw5Yir5Lq65Zyo6IOM5ZCO6K6u6K665L2g55qE5LiA5L2N5aW95pyL5Y+L77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLliqDlhaXlhbbkuK3liIbkuqvlhavljaZcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIum7mOm7mOemu+W8gOS4jeWBmuihqOaAgVwiLCBzY29yZToyfSwge2xhYmVsOlwi5rip5ZKM5omT5pat5oiW6L2s56e76K+d6aKY57u05oqk5pyL5Y+LXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuWcqOmkkOWOheacjeWKoeWRmOS4jeWwj+W/g+aKiuaxpOa0kuWcqOS9oOeahOaWsOiho+acjeS4iu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5YuD54S25aSn5oCS6KaB5rGC6LWU5YG/XCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLoh6rorqTlgJLpnInlv4Pmg4Xlhajmr4FcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuihqOekuuayoeWFs+ezu+ivt+WvueaWueWkhOeQhuS4gOS4i1wiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLlvZPkvaDlj5HnjrDmnIDlpb3nmoTmnIvlj4vmnInkuovnnpLnnYDkvaDml7bvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuaEn+WIsOiDjOWPm+W5tui0qOmXruWvueaWuVwiLCBzY29yZToxfSwge2xhYmVsOlwi54yc5b+M5a+55pa55LiN5YaN5L+h5Lu7XCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLnrYnlvoXlr7nmlrnmhL/mhI/or7Tml7blgL7lkKxcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi6ZW/6L6I5Zyo6aSQ5qGM5LiK5Y+N5aSN6K+05L2g5bm25LiN6K6k5ZCM55qE6KeC5b+177yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLlvZPlnLrlj43pqbPnuqDmraNcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuihqOmdoui/juWQiOWGheW/g+mEmeinhlwiLCBzY29yZToyfSwge2xhYmVsOlwi5b6u56yR5YC+5ZCs5L2G5LiN5rex56m2XCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIua3seWknOaOpeWIsOaci+WPi+WTreivieWkseaBi+eahOeUteivne+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi6KeJ5b6X5b+D54Om5oOz5oyC5patXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLlip3lr7nmlrnliKvlk63kuobmsqHnlKhcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuiAkOW/g+WcsOWQrOS7luWPkeazhOaDhee7qlwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLkvaDpnIDopoHlkJHlm6LpmJ/kvKDovr7kuIDkuKrlpKflrrbpg73kuI3llpzmrKLnmoTlnY/mtojmga/vvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuaOqOe7meS4iue6p+ivtOaYr+S4iumdoueahOaEj+aAnVwiLCBzY29yZToxfSwge2xhYmVsOlwi55Sf56Gs5a6j5biD5LiN6Kej6YeKXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLor7TmmI7pmr7lpITlubblr7vmsYLlpKflrrbnkIbop6NcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi55yL5Yiw6Lev6L655pyJ5Lq65Y+R55Sf5LqJ5omn77yM5L2g55qE56ys5LiA5Y+N5bqU77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLlh5Hov4fljrvnnIvng63pl7lcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuW/g+eDpuaEj+S5seW/q+mAn+emu+W8gFwiLCBzY29yZToyfSwge2xhYmVsOlwi6Iul5oOF5Ya15Lil6YeN5bCd6K+V5oql6K2m5oiW5Yqd6KejXCIsIHNjb3JlOjR9XSB9XG4gICAgICAgICAgXSxcbiAgICAgICAgICByZXN1bHRzOiBbXG4gICAgICAgICAgICB7IG1pbjogMCwgbWF4OiAxNSwgdGl0bGU6IFwi5oSf55+l6KeJ5a+f6ICFXCIsIGRlc2M6IFwi5L2g5pu05YWz5rOo6Ieq6Lqr6L6555WM77yM5a+55LuW5Lq655qE5oOF5oSf5L+h5Y+35o2V5o2J5bCa5aSE5LqO6KKr5Yqo54q25oCB44CCXCIsIGFkdmljZTogXCLlsJ3or5XlnKjkuqTmtYHkuK3lop7liqDigJznp6/mnoHlgL7lkKzigJ3vvIzlpJrop4Llr5/lr7nmlrnnmoTnnLznpZ7lkozogqLkvZPliqjkvZzjgIJcIiB9LFxuICAgICAgICAgICAgeyBtaW46IDE2LCBtYXg6IDMwLCB0aXRsZTogXCLnpL7kuqTlubPooaHmiYtcIiwgZGVzYzogXCLkvaDog73lpJ/ovoPlpb3lnLDlpITnkIbkurrpmYXlhbPns7vvvIzog73lnKjpob7lj4rku5bkurrmhJ/lj5fnmoTlkIzml7bkv53mjIHliIblr7jjgIJcIiwgYWR2aWNlOiBcIuS9oOWPr+S7peWwneivleabtOS4u+WKqOWcsOW8lemihuekvuS6pOawlOawm++8jOWPkeaMpeS9oOeahOS6suWSjOWKm+a9nOWKm+OAglwiIH0sXG4gICAgICAgICAgICB7IG1pbjogMzEsIG1heDogNDAsIHRpdGxlOiBcIuWFseaDheWkp+W4iFwiLCBkZXNjOiBcIuS9oOaLpeacieaegeS9s+eahOaDheaEn+ebtOinie+8jOaAu+iDveiuqeS7luS6uuaEn+WIsOiiq+eQhuino+WSjOaOpee6s+OAglwiLCBhZHZpY2U6IFwi5L2g5piv5aSp54S255qE5b+D55CG55aX5oSI6ICF77yM5L2G5Lmf6KaB5rOo5oSP5LiN6KaB6L+H5bqm5Y235YWl5LuW5Lq655qE6LSf6Z2i5oOF57uq44CCXCIgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGNhdGVnb3J5OiBcIuaDhee7queuoeeQhuS4juaKl+WOi+WKm1wiLFxuICAgICAgICAgIHF1ZXN0aW9uczogW1xuICAgICAgICAgICAgeyB0ZXh0OiBcIuS4i+ePreWJjeiiq+WuieaOkuS6hue0p+aApeS7u+WKoe+8jOesrOS4gOWPjeW6lO+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5YaF5b+D5bSp5rqD5pGU6ZSu55uYXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLlhrfpnZnor4TkvLDkvJjlhYjnuqfmjInluo/lpITnkIZcIiwgc2NvcmU6NH0sIHtsYWJlbDpcIui+ueaKseaAqOi+uea2iOaegeaAoOW3pVwiLCBzY29yZToyfV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLlnKjph43opoHmvJTorrLliY3mhJ/liLDmnoHluqbnhKbomZHvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuaJi+W/meiEmuS5seW/g+elnuS4jeWugVwiLCBzY29yZToxfSwge2xhYmVsOlwi6YCa6L+H5rex5ZG85ZC45b+r6YCf6LCD6IqCXCIsIHNjb3JlOjR9LCB7bGFiZWw6XCLnoaznnYDlpLTnmq7kuIrooajnjrDlg7XnoaxcIiwgc2NvcmU6Mn1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5Yqq5Yqb55qE5bel5L2c6KKr5LiK5Y+45YWo55uY5ZCm5a6a77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLmt7Hlj5fnvp7ovrHmg7Povp7ogYxcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuW/jeawlOWQnuWjsOmDgemDgeWvoeasolwiLCBzY29yZToyfSwge2xhYmVsOlwi6K+i6Zeu5Y6f5Zug5a+75om+5pS56L+b5pa55qGIXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuWcqOW8gOi9puaIluaOkumYn+aXtuiiq+WIq+S6uuaXoOeQhuaPkumYn++8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5aSn5aOw5pal6LSj54iG5Y+R5Yay56qBXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLlhoXlv4Por4XlkpLooajpnaLlv43nnYBcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuiHquWYsuWvueaWuei1tuaXtumXtOS4jeegtOWdj+W/g+aDhVwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLpnaLlr7nnqoHlpoLlhbbmnaXnmoTnu4/mtY7mjZ/lpLHvvIzkvaDkvJrvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIumZt+WFpee7neacm+aXoOazleW3peS9nFwiLCBzY29yZToxfSwge2xhYmVsOlwi55av54uC6LSj5aSH6Ieq5bex5oiW5a625Lq6XCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLliIbmnpDmjZ/lpLHliLblrprmraLmjZ/orqHliJJcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5b2T5L2g5q2j5Zyo5LiT5rOo5bel5L2c5Y206KKr5a625Lq65Y+N5aSN5omT5omw77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLnnqzpl7TniIblj5HmgJLlkLxcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuWOi+aKkeaEpOaAkuivreawlOeUn+ehrFwiLCBzY29yZToyfSwge2xhYmVsOlwi5bmz6Z2Z5ZGK55+l56iN5ZCO5Lya6Zmq5LuW5LusXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuWcqOernuaKgOa4uOaIj+aIluavlOi1m+S4rei+k+aOieS6hu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi6K6k5Li65a+55omL5L2c5byK5oiW5pGU5omL5p+EXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLmhJ/liLDmsq7kuKflvojkuYXotbDkuI3lh7rmnaVcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuaAu+e7k+WkjeebmOacn+W+heS4i+asoei/m+atpVwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLpgYfliLDml6Dms5Xop6PlhrPnmoTpmr7popjml7bvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIueri+WIu+aUvuW8g+W5tuiHquaIkeaAgOeWkVwiLCBzY29yZToxfSwge2xhYmVsOlwi54Sm6JmR5omT6L2s5LiN6IKv5rGC5YqpXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLlr7vmsYLkuJPkuJrlu7rorq7lsJ3or5XmlrDmlrnms5VcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi6KKr5aW95pyL5Y+L6K+v6Kej5bm25ouJ6buR5LqG6IGU57O75pa55byP77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLkuZ/mi4npu5Hlr7nmlrnogIHmrbvkuI3nm7jlvoDmnaVcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuaJmOS6uuS8oOivneeWr+eLguino+mHilwiLCBzY29yZToyfSwge2xhYmVsOlwi57uZ5Y+M5pa556m66Ze0562J5b6F5ZCI6YCC5aWR5py65r6E5riFXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuWPkeeOsOiHquW3seWItuWumueahOW5tOW6puebruagh+WujOWFqOayoei+vuaIkO+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi6Ieq5pq06Ieq5byD5b275bqV6Lq65bmzXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLkv67mlLnnm67moIfoh6rmrLrmrLrkurpcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuWIhuaekOWOn+WboOiwg+aVtOetlueVpemHjeaWsOWHuuWPkVwiLCBzY29yZTo0fV0gfVxuICAgICAgICAgIF0sXG4gICAgICAgICAgcmVzdWx0czogW1xuICAgICAgICAgICAgeyBtaW46IDAsIG1heDogMTUsIHRpdGxlOiBcIuaDhee7quazouWKqOa0vlwiLCBkZXNjOiBcIuS9oOeahOaDhee7quWuueaYk+WPl+WIsOWklueVjOeOr+Wig+eahOW9seWTje+8jOiHquaOp+WKm+S7jeacieaPkOWNh+epuumXtOOAglwiLCBhZHZpY2U6IFwi5bu66K6u57uD5Lmg4oCcNeenkuazleWImeKAne+8jOWcqOaDhee7queIhuWPkeWJjeW8uui/q+iHquW3seWAkuaVsDXkuKrmlbDjgIJcIiB9LFxuICAgICAgICAgICAgeyBtaW46IDE2LCBtYXg6IDMwLCB0aXRsZTogXCLnqLPlgaXmjozoiLXkurpcIiwgZGVzYzogXCLkvaDln7rmnKzog73pqb7pqa3oh6rlt7HnmoTmg4Xnu6rvvIzkvYblnKjmnoHnq6/ljovlipvkuIvlgbblsJTkvJrlpLHooaHjgIJcIiwgYWR2aWNlOiBcIuW7uueri+S4gOS4quKAnOWHj+WOi+a4heWNleKAne+8jOWcqOWOi+WKm+S4tOeVjOeCueaXtumAmui/h+WbuuWumuaWueW8j+mHiuaUvuOAglwiIH0sXG4gICAgICAgICAgICB7IG1pbjogMzEsIG1heDogNDAsIHRpdGxlOiBcIuaDhee7queCvOmHkeacr+W4iFwiLCBkZXNjOiBcIuS9oOaYr+aDhee7queahOS4u+S6uu+8jOiDveWwhui0n+mdouiDvemHj+i9rOWMluS4uuino+WGs+mXrumimOeahOWKqOWKm+OAglwiLCBhZHZpY2U6IFwi5bCd6K+V5bCG5L2g55qE5oOF57uq6LCD6IqC5pa55rOV5oC757uT5YiG5Lqr77yM5L2g55qE5Ya36Z2Z5piv5Zui6Zif55qE5a6a5rW356We6ZKI44CCXCIgfVxuICAgICAgICAgIF1cbiAgICAgICAgfVxuICAgICAgXVxuICAgIH0sXG5cbiAgICBzdGFydFF1aXooaW5kZXgpIHtcbiAgICAgIHRoaXMuYWN0aXZlUXVpeiA9IHRoaXMucXVpekxpc3RbaW5kZXhdO1xuICAgICAgdGhpcy5zdGF0ZSA9ICdxdWl6JztcbiAgICAgIHRoaXMuY3VycmVudEluZGV4ID0gMDtcbiAgICAgIHRoaXMudG90YWxTY29yZSA9IDA7XG4gICAgICB0aGlzLmlzRmluaXNoZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2hhdEhpc3RvcnkgPSBbXTtcbiAgICAgIC8vIOacuuWZqOS6uuWPkemAgeesrOS4gOadoea2iOaBr1xuICAgICAgdGhpcy5zZW5kQm90TXNnKHRoaXMuYWN0aXZlUXVpei5xdWVzdGlvbnNbMF0udGV4dCk7XG4gICAgfSxcblxuICAgIHNlbmRCb3RNc2coY29udGVudCkge1xuICAgICAgdGhpcy5jaGF0SGlzdG9yeS5wdXNoKHsgdHlwZTogJ2JvdCcsIGNvbnRlbnQgfSk7XG4gICAgICB0aGlzLnNjcm9sbFRvQm90dG9tKCk7XG4gICAgfSxcblxuICAgIGhhbmRsZUFuc3dlcihvcHQpIHtcbiAgICAgIC8vIOiusOW9leeUqOaIt+WbnuetlFxuICAgICAgdGhpcy5jaGF0SGlzdG9yeS5wdXNoKHsgdHlwZTogJ3VzZXInLCBjb250ZW50OiBvcHQubGFiZWwgfSk7XG4gICAgICB0aGlzLnRvdGFsU2NvcmUgKz0gb3B0LnNjb3JlO1xuXG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudEluZGV4IDwgdGhpcy5hY3RpdmVRdWl6LnF1ZXN0aW9ucy5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgdGhpcy5jdXJyZW50SW5kZXgrKztcbiAgICAgICAgICB0aGlzLnNlbmRCb3RNc2codGhpcy5hY3RpdmVRdWl6LnF1ZXN0aW9uc1t0aGlzLmN1cnJlbnRJbmRleF0udGV4dCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5maW5pc2hRdWl6KCk7XG4gICAgICAgIH1cbiAgICAgIH0sIDUwMCk7XG4gICAgfSxcblxuICAgIGZpbmlzaFF1aXooKSB7XG4gICAgICB0aGlzLmlzRmluaXNoZWQgPSB0cnVlO1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5hY3RpdmVRdWl6LnJlc3VsdHMuZmluZChyID0+IHRoaXMudG90YWxTY29yZSA+PSByLm1pbiAmJiB0aGlzLnRvdGFsU2NvcmUgPD0gci5tYXgpO1xuICAgICAgdGhpcy5yZXN1bHREYXRhID0gcmVzIHx8IHRoaXMuYWN0aXZlUXVpei5yZXN1bHRzWzBdO1xuICAgICAgdGhpcy5zZW5kQm90TXNnKFwi5a+56K+d57uT5p2f77yM5rWL6K+E5oql5ZGK5bey55Sf5oiQ5aaC5LiL77yaXCIpO1xuICAgIH0sXG5cbiAgICBnb0hvbWUoKSB7XG4gICAgICB0aGlzLnN0YXRlID0gJ2xpc3QnO1xuICAgIH0sXG5cbiAgICBzY3JvbGxUb0JvdHRvbSgpIHtcbiAgICAgIC8vIOaooeaLn+a7muWKqOWIsOacgOW6lemDqFxuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRoaXMuJGVsZW1lbnQoJ2NoYXRMaXN0Jykuc2Nyb2xsVG8oeyBpbmRleDogdGhpcy5jaGF0SGlzdG9yeS5sZW5ndGggLSAxIH0pO1xuICAgICAgfSwgMTAwKTtcbiAgICB9XG4gIH1cbjwvc2NyaXB0PlxuXG48c3R5bGU+XG4gIC5lcS1hcHAge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y3ZjlmYztcbiAgfVxuXG4gIC8qIOWIl+ihqOmhtSAqL1xuICAubGlzdC1wYWdlIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIHBhZGRpbmc6IDYwcHggNDBweDtcbiAgfVxuICAuaGVhZGVyLXNlY3Rpb24ge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgbWFyZ2luLWJvdHRvbTogNjBweDtcbiAgfVxuICAubWFpbi10aXRsZSB7IGZvbnQtc2l6ZTogNDhweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjMWEyMDJjOyB9XG4gIC5zdWItdGl0bGUgeyBmb250LXNpemU6IDI2cHg7IGNvbG9yOiAjNzE4MDk2OyBtYXJnaW4tdG9wOiAxMHB4OyB9XG4gIFxuICAubWVudS1pdGVtIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICAgIGJvcmRlci1yYWRpdXM6IDQwcHg7XG4gICAgcGFkZGluZzogNTBweCA0MHB4O1xuICAgIG1hcmdpbi1ib3R0b206IDQwcHg7XG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgYm94LXNoYWRvdzogMCAxMnB4IDI1cHggcmdiYSgxMDIsIDEyNiwgMjM0LCAwLjA4KTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZWRmMmY3O1xuICB9XG4gIC5tZW51LW5hbWUgeyBmb250LXNpemU6IDM2cHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBjb2xvcjogIzJkMzc0ODsgfVxuICAubWVudS1kZXNjIHsgZm9udC1zaXplOiAyNnB4OyBjb2xvcjogIzcxODA5NjsgbWFyZ2luLXRvcDogMTJweDsgfVxuICAuZW50ZXItYnRuIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjBmNWZmO1xuICAgIGNvbG9yOiAjNjY3ZWVhO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xuICAgIGZvbnQtc2l6ZTogMjZweDtcbiAgICBwYWRkaW5nOiAxNnB4IDMycHg7XG4gICAgYm9yZGVyLXJhZGl1czogMjVweDtcbiAgfVxuXG4gIC8qIOiBiuWkqemhtSAqL1xuICAuY2hhdC1wYWdlIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGhlaWdodDogMTAwJTtcbiAgfVxuICAuY2hhdC1oZWFkZXIge1xuICAgIGhlaWdodDogMTIwcHg7XG4gICAgcGFkZGluZzogMCA0MHB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2VkZjJmNztcbiAgfVxuICAuYmFjay1saW5rIHsgZm9udC1zaXplOiAzMHB4OyBjb2xvcjogIzY2N2VlYTsgd2lkdGg6IDEwMHB4OyB9XG4gIC5jaGF0LXRpdGxlIHsgZmxleDogMTsgdGV4dC1hbGlnbjogY2VudGVyOyBmb250LXNpemU6IDMycHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBjb2xvcjogIzJkMzc0ODsgfVxuICAuY2hhdC1zdGF0dXMgeyBmb250LXNpemU6IDIycHg7IGNvbG9yOiAjNDhiYjc4OyB3aWR0aDogMTAwcHg7IHRleHQtYWxpZ246IHJpZ2h0OyB9XG5cbiAgLmNoYXQtbGlzdCB7XG4gICAgZmxleDogMTtcbiAgICBwYWRkaW5nOiA0MHB4IDIwcHg7XG4gIH1cbiAgLm1zZy1yb3cge1xuICAgIG1hcmdpbi1ib3R0b206IDMwcHg7XG4gICAgd2lkdGg6IDEwMCU7XG4gIH1cbiAgLmJvdCB7IGp1c3RpZnktY29udGVudDogZmxleC1zdGFydDsgfVxuICAudXNlciB7IGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7IH1cbiAgXG4gIC5hdmF0YXIge1xuICAgIHdpZHRoOiA3MHB4O1xuICAgIGhlaWdodDogNzBweDtcbiAgICBib3JkZXItcmFkaXVzOiAzNXB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgbWFyZ2luLXJpZ2h0OiAxNXB4O1xuICB9XG4gIC5ib3QtYXZ0IHsgYmFja2dyb3VuZC1jb2xvcjogIzY2N2VlYTsgfVxuICAuYm90LWF2dCB0ZXh0IHsgY29sb3I6ICNmZmZmZmY7IGZvbnQtc2l6ZTogMjJweDsgfVxuXG4gIC5idWJibGUge1xuICAgIG1heC13aWR0aDogNTAwcHg7XG4gICAgcGFkZGluZzogMjRweCAzMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDMwcHg7XG4gIH1cbiAgLmJvdC1idWJibGUgeyBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmOyBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiA1cHg7IH1cbiAgLnVzZXItYnViYmxlIHsgYmFja2dyb3VuZC1jb2xvcjogIzY2N2VlYTsgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6IDVweDsgfVxuICAubXNnLXRleHQgeyBmb250LXNpemU6IDMwcHg7IGxpbmUtaGVpZ2h0OiA0NXB4OyB9XG4gIC5ib3QtYnViYmxlIC5tc2ctdGV4dCB7IGNvbG9yOiAjNGE1NTY4OyB9XG4gIC51c2VyLWJ1YmJsZSAubXNnLXRleHQgeyBjb2xvcjogI2ZmZmZmZjsgfVxuXG4gIC8qIOW6lemDqOmAiemhueWNoSAqL1xuICAub3B0aW9ucy1hcmVhIHtcbiAgICBwYWRkaW5nOiAzMHB4O1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNDBweDtcbiAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogNDBweDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGJveC1zaGFkb3c6IDAgLTEwcHggMzBweCByZ2JhKDAsMCwwLDAuMDUpO1xuICB9XG4gIC5vcHQtY2FyZCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2Y3ZjlmYztcbiAgICBwYWRkaW5nOiAzMHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDIwcHg7XG4gICAgbWFyZ2luLWJvdHRvbTogMTVweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgfVxuICAub3B0LWxhYmVsIHsgZm9udC1zaXplOiAyOHB4OyBjb2xvcjogIzJkMzc0ODsgdGV4dC1hbGlnbjogY2VudGVyOyB9XG5cbiAgLyog57uT5p6c5Y2h54mHICovXG4gIC5yZXN1bHQtY2FyZCB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgICBib3JkZXItcmFkaXVzOiA0MHB4O1xuICAgIG1hcmdpbjogMjBweDtcbiAgICBwYWRkaW5nOiA1MHB4IDQwcHg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGJvcmRlcjogMnB4IHNvbGlkICM2NjdlZWE7XG4gIH1cbiAgLnJlc3VsdC1oZWFkZXIgeyBhbGlnbi1pdGVtczogYmFzZWxpbmU7IG1hcmdpbi1ib3R0b206IDMwcHg7IH1cbiAgLnJlcy1zY29yZSB7IGZvbnQtc2l6ZTogMTAwcHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBjb2xvcjogIzY2N2VlYTsgfVxuICAucmVzLXRhZyB7IGZvbnQtc2l6ZTogMjRweDsgY29sb3I6ICNhMGFlYzA7IG1hcmdpbi1sZWZ0OiAxMHB4OyB9XG4gIC5yZXMtdGl0bGUgeyBmb250LXNpemU6IDQwcHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBjb2xvcjogIzJkMzc0ODsgbWFyZ2luLWJvdHRvbTogMjBweDsgfVxuICAucmVzLWRlc2MgeyBmb250LXNpemU6IDI4cHg7IGNvbG9yOiAjNzE4MDk2OyB0ZXh0LWFsaWduOiBjZW50ZXI7IGxpbmUtaGVpZ2h0OiA0MnB4OyB9XG4gIC5yZXMtYWR2aWNlIHsgYmFja2dyb3VuZC1jb2xvcjogI2YwZjVmZjsgcGFkZGluZzogMjVweDsgYm9yZGVyLXJhZGl1czogMjBweDsgbWFyZ2luLXRvcDogMzBweDsgd2lkdGg6IDEwMCU7IH1cbiAgLmFkdmljZS10IHsgZm9udC1zaXplOiAyNnB4OyBmb250LXdlaWdodDogYm9sZDsgY29sb3I6ICM1YTY3ZDg7IH1cbiAgLmFkdmljZS1jIHsgZm9udC1zaXplOiAyNnB4OyBjb2xvcjogIzY2N2VlYTsgbWFyZ2luLXRvcDogNXB4OyB9XG4gIC5yZXMtYnRucyB7IG1hcmdpbi10b3A6IDQwcHg7IH1cbiAgLmJ0bi1iYWNrIHsgZm9udC1zaXplOiAzMHB4OyBjb2xvcjogIzY2N2VlYTsgcGFkZGluZzogMjBweCA2MHB4OyBib3JkZXI6IDJweCBzb2xpZCAjNjY3ZWVhOyBib3JkZXItcmFkaXVzOiA0MHB4OyB9XG48L3N0eWxlPiIsIm1vZHVsZS5leHBvcnRzID0ge1xuICBcIi5lcS1hcHBcIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2Y3ZjlmY1wiXG4gIH0sXG4gIFwiLmxpc3QtcGFnZVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjYwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiXG4gIH0sXG4gIFwiLmhlYWRlci1zZWN0aW9uXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjYwcHhcIlxuICB9LFxuICBcIi5tYWluLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiNDhweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzFhMjAyY1wiXG4gIH0sXG4gIFwiLnN1Yi10aXRsZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzcxODA5NlwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMTBweFwiXG4gIH0sXG4gIFwiLm1lbnUtaXRlbVwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNTBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjUwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiNDBweFwiLFxuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJzcGFjZS1iZXR3ZWVuXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJib3hTaGFkb3dcIjogXCIwIDEycHggMjVweCByZ2JhKDEwMiwgMTI2LCAyMzQsIDAuMDgpXCIsXG4gICAgXCJib3JkZXJUb3BXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyUmlnaHRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckxlZnRXaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyVG9wQ29sb3JcIjogXCIjZWRmMmY3XCIsXG4gICAgXCJib3JkZXJSaWdodENvbG9yXCI6IFwiI2VkZjJmN1wiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZWRmMmY3XCIsXG4gICAgXCJib3JkZXJMZWZ0Q29sb3JcIjogXCIjZWRmMmY3XCJcbiAgfSxcbiAgXCIubWVudS1uYW1lXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzZweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzJkMzc0OFwiXG4gIH0sXG4gIFwiLm1lbnUtZGVzY1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzcxODA5NlwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMTJweFwiXG4gIH0sXG4gIFwiLmVudGVyLWJ0blwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjBmNWZmXCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIxNnB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIzMnB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMTZweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMnB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyNXB4XCJcbiAgfSxcbiAgXCIuY2hhdC1wYWdlXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImhlaWdodFwiOiBcIjEwMCVcIlxuICB9LFxuICBcIi5jaGF0LWhlYWRlclwiOiB7XG4gICAgXCJoZWlnaHRcIjogXCIxMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjFweFwiLFxuICAgIFwiYm9yZGVyQm90dG9tU3R5bGVcIjogXCJzb2xpZFwiLFxuICAgIFwiYm9yZGVyQm90dG9tQ29sb3JcIjogXCIjZWRmMmY3XCJcbiAgfSxcbiAgXCIuYmFjay1saW5rXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzBweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMHB4XCJcbiAgfSxcbiAgXCIuY2hhdC10aXRsZVwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJjZW50ZXJcIixcbiAgICBcImZvbnRTaXplXCI6IFwiMzJweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzJkMzc0OFwiXG4gIH0sXG4gIFwiLmNoYXQtc3RhdHVzXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjJweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNDhiYjc4XCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMHB4XCIsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJyaWdodFwiXG4gIH0sXG4gIFwiLmNoYXQtbGlzdFwiOiB7XG4gICAgXCJmbGV4XCI6IDEsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLm1zZy1yb3dcIjoge1xuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMzBweFwiLFxuICAgIFwid2lkdGhcIjogXCIxMDAlXCJcbiAgfSxcbiAgXCIuYm90XCI6IHtcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiZmxleC1zdGFydFwiXG4gIH0sXG4gIFwiLnVzZXJcIjoge1xuICAgIFwianVzdGlmeUNvbnRlbnRcIjogXCJmbGV4LWVuZFwiXG4gIH0sXG4gIFwiLmF2YXRhclwiOiB7XG4gICAgXCJ3aWR0aFwiOiBcIjcwcHhcIixcbiAgICBcImhlaWdodFwiOiBcIjcwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjM1cHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCIsXG4gICAgXCJhbGlnbkl0ZW1zXCI6IFwiY2VudGVyXCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjE1cHhcIlxuICB9LFxuICBcIi5ib3QtYXZ0XCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiM2NjdlZWFcIlxuICB9LFxuICBcIi5ib3QtYXZ0IHRleHRcIjoge1xuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjIycHhcIixcbiAgICBcIl9tZXRhXCI6IHtcbiAgICAgIFwicnVsZURlZlwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJhXCIsXG4gICAgICAgICAgXCJuXCI6IFwiY2xhc3NcIixcbiAgICAgICAgICBcImlcIjogZmFsc2UsXG4gICAgICAgICAgXCJhXCI6IFwiZWxlbWVudFwiLFxuICAgICAgICAgIFwidlwiOiBcImJvdC1hdnRcIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiZFwiXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJ0XCIsXG4gICAgICAgICAgXCJuXCI6IFwidGV4dFwiXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIH0sXG4gIFwiLmJ1YmJsZVwiOiB7XG4gICAgXCJtYXhXaWR0aFwiOiBcIjUwMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMjRweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjI0cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMzBweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLmJvdC1idWJibGVcIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyQm90dG9tTGVmdFJhZGl1c1wiOiBcIjVweFwiXG4gIH0sXG4gIFwiLnVzZXItYnViYmxlXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlckJvdHRvbVJpZ2h0UmFkaXVzXCI6IFwiNXB4XCJcbiAgfSxcbiAgXCIubXNnLXRleHRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIzMHB4XCIsXG4gICAgXCJsaW5lSGVpZ2h0XCI6IFwiNDVweFwiXG4gIH0sXG4gIFwiLmJvdC1idWJibGUgLm1zZy10ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwiIzRhNTU2OFwiLFxuICAgIFwiX21ldGFcIjoge1xuICAgICAgXCJydWxlRGVmXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImFcIixcbiAgICAgICAgICBcIm5cIjogXCJjbGFzc1wiLFxuICAgICAgICAgIFwiaVwiOiBmYWxzZSxcbiAgICAgICAgICBcImFcIjogXCJlbGVtZW50XCIsXG4gICAgICAgICAgXCJ2XCI6IFwiYm90LWJ1YmJsZVwiXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJkXCJcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImFcIixcbiAgICAgICAgICBcIm5cIjogXCJjbGFzc1wiLFxuICAgICAgICAgIFwiaVwiOiBmYWxzZSxcbiAgICAgICAgICBcImFcIjogXCJlbGVtZW50XCIsXG4gICAgICAgICAgXCJ2XCI6IFwibXNnLXRleHRcIlxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICB9LFxuICBcIi51c2VyLWJ1YmJsZSAubXNnLXRleHRcIjoge1xuICAgIFwiY29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJfbWV0YVwiOiB7XG4gICAgICBcInJ1bGVEZWZcIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiYVwiLFxuICAgICAgICAgIFwiblwiOiBcImNsYXNzXCIsXG4gICAgICAgICAgXCJpXCI6IGZhbHNlLFxuICAgICAgICAgIFwiYVwiOiBcImVsZW1lbnRcIixcbiAgICAgICAgICBcInZcIjogXCJ1c2VyLWJ1YmJsZVwiXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJkXCJcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImFcIixcbiAgICAgICAgICBcIm5cIjogXCJjbGFzc1wiLFxuICAgICAgICAgIFwiaVwiOiBmYWxzZSxcbiAgICAgICAgICBcImFcIjogXCJlbGVtZW50XCIsXG4gICAgICAgICAgXCJ2XCI6IFwibXNnLXRleHRcIlxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICB9LFxuICBcIi5vcHRpb25zLWFyZWFcIjoge1xuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIixcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlclRvcExlZnRSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJib3JkZXJUb3BSaWdodFJhZGl1c1wiOiBcIjQwcHhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImJveFNoYWRvd1wiOiBcIjAgLTEwcHggMzBweCByZ2JhKDAsMCwwLDAuMDUpXCJcbiAgfSxcbiAgXCIub3B0LWNhcmRcIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2Y3ZjlmY1wiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjE1cHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIub3B0LWxhYmVsXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjMmQzNzQ4XCIsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJjZW50ZXJcIlxuICB9LFxuICBcIi5yZXN1bHQtY2FyZFwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5SaWdodFwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiNTBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjUwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlclJpZ2h0V2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJMZWZ0V2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlclN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwiYm9yZGVyUmlnaHRDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwiYm9yZGVyTGVmdENvbG9yXCI6IFwiIzY2N2VlYVwiXG4gIH0sXG4gIFwiLnJlc3VsdC1oZWFkZXJcIjoge1xuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMzBweFwiXG4gIH0sXG4gIFwiLnJlcy1zY29yZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjEwMHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY3ZWVhXCJcbiAgfSxcbiAgXCIucmVzLXRhZ1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI0cHhcIixcbiAgICBcImNvbG9yXCI6IFwiI2EwYWVjMFwiLFxuICAgIFwibWFyZ2luTGVmdFwiOiBcIjEwcHhcIlxuICB9LFxuICBcIi5yZXMtdGl0bGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI0MHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMmQzNzQ4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCJcbiAgfSxcbiAgXCIucmVzLWRlc2NcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyOHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM3MTgwOTZcIixcbiAgICBcInRleHRBbGlnblwiOiBcImNlbnRlclwiLFxuICAgIFwibGluZUhlaWdodFwiOiBcIjQycHhcIlxuICB9LFxuICBcIi5yZXMtYWR2aWNlXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmMGY1ZmZcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIyNXB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIyNXB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMjVweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIyNXB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIzMHB4XCIsXG4gICAgXCJ3aWR0aFwiOiBcIjEwMCVcIlxuICB9LFxuICBcIi5hZHZpY2UtdFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiM1YTY3ZDhcIlxuICB9LFxuICBcIi5hZHZpY2UtY1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI2cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiNXB4XCJcbiAgfSxcbiAgXCIucmVzLWJ0bnNcIjoge1xuICAgIFwibWFyZ2luVG9wXCI6IFwiNDBweFwiXG4gIH0sXG4gIFwiLmJ0bi1iYWNrXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzBweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiNjBweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNjBweFwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlclJpZ2h0V2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJMZWZ0V2lkdGhcIjogXCIycHhcIixcbiAgICBcImJvcmRlclN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwiYm9yZGVyUmlnaHRDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwiYm9yZGVyTGVmdENvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNDBweFwiXG4gIH1cbn0iLCJtb2R1bGUuZXhwb3J0cyA9IHtcbiAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gIFwiYXR0clwiOiB7fSxcbiAgXCJjbGFzc0xpc3RcIjogW1xuICAgIFwiZXEtYXBwXCJcbiAgXSxcbiAgXCJjaGlsZHJlblwiOiBbXG4gICAge1xuICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICBcImF0dHJcIjoge30sXG4gICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgIFwibGlzdC1wYWdlXCJcbiAgICAgIF0sXG4gICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5zdGF0ZT09PSdsaXN0J30sXG4gICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImhlYWRlci1zZWN0aW9uXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuaDheWVhua1i+ivhOS4reW/g1wiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcIm1haW4tdGl0bGVcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuivt+mAieaLqeS4gOS4que7tOW6pui/m+ihjOa3seW6puWvueivnVwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInN1Yi10aXRsZVwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJxdWl6LW1lbnVcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcIm1lbnUtaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwicmVwZWF0XCI6IHtcbiAgICAgICAgICAgICAgICBcImV4cFwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMucXVpekxpc3R9LFxuICAgICAgICAgICAgICAgIFwia2V5XCI6IFwiaW5kZXhcIixcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwiaXRlbVwiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICBcImNsaWNrXCI6IGZ1bmN0aW9uIChldnQpIHsgcmV0dXJuIHRoaXMuc3RhcnRRdWl6KHRoaXMuaW5kZXgsZXZ0KX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibWVudS1pbmZvXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaXRlbS5jYXRlZ29yeX1cbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwibWVudS1uYW1lXCJcbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiAnJyArICh0aGlzLml0ZW0ucXVlc3Rpb25zLmxlbmd0aCkgKyAnIOS4quWcuuaZr+WvueivnSd9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcIm1lbnUtZGVzY1wiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6L+b5YWlXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiZW50ZXItYnRuXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9LFxuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImNoYXQtcGFnZVwiXG4gICAgICBdLFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuc3RhdGU9PT0ncXVpeid9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJjaGF0LWhlYWRlclwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLov5Tlm55cIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJiYWNrLWxpbmtcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBcImdvSG9tZVwiXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5hY3RpdmVRdWl6LmNhdGVnb3J5fVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJjaGF0LXRpdGxlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLlr7nor53kuK0uLi5cIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJjaGF0LXN0YXR1c1wiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJsaXN0XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgIFwiaWRcIjogXCJjaGF0TGlzdFwiXG4gICAgICAgICAgfSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcImNoYXQtbGlzdFwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImlkXCI6IFwiY2hhdExpc3RcIixcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwibGlzdC1pdGVtXCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwibXNnXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJyZXBlYXRcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmNoYXRIaXN0b3J5fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiY2hhdC1pdGVtXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwibXNnLXJvd1wiLFxuICAgICAgICAgICAgICAgICAgICBcImJvdFwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udHlwZT09PSdib3QnfSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYXZhdGFyXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcImJvdC1hdnRcIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwiQUlcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYnViYmxlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcImJvdC1idWJibGVcIlxuICAgICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS5jb250ZW50fVxuICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJtc2ctdGV4dFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm1zZy1yb3dcIixcbiAgICAgICAgICAgICAgICAgICAgXCJ1c2VyXCJcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy4kaXRlbS50eXBlPT09J3VzZXInfSxcbiAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiYnViYmxlXCIsXG4gICAgICAgICAgICAgICAgICAgICAgICBcInVzZXItYnViYmxlXCJcbiAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uY29udGVudH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwibXNnLXRleHRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwib3B0aW9ucy1hcmVhXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiAhdGhpcy5pc0ZpbmlzaGVkfSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwib3B0LWNhcmRcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcInJlcGVhdFwiOiB7XG4gICAgICAgICAgICAgICAgXCJleHBcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmFjdGl2ZVF1aXoucXVlc3Rpb25zW3RoaXMuY3VycmVudEluZGV4XS5vcHRpb25zfSxcbiAgICAgICAgICAgICAgICBcImtleVwiOiBcImlkeFwiLFxuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCJvcHRcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLmhhbmRsZUFuc3dlcih0aGlzLm9wdCxldnQpfVxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5vcHQubGFiZWx9XG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm9wdC1sYWJlbFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwicmVzdWx0LWNhcmRcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuaXNGaW5pc2hlZH0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInJlc3VsdC1oZWFkZXJcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy50b3RhbFNjb3JlfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJyZXMtc2NvcmVcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIkZpbmFsIFNjb3JlXCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwicmVzLXRhZ1wiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMucmVzdWx0RGF0YS50aXRsZX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicmVzLXRpdGxlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnJlc3VsdERhdGEuZGVzY31cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicmVzLWRlc2NcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJyZXMtYWR2aWNlXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIuW7uuiuru+8mlwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImFkdmljZS10XCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnJlc3VsdERhdGEuYWR2aWNlfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJhZHZpY2UtY1wiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJyZXMtYnRuc1wiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLov5Tlm57pppbpobVcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJidG4tYmFja1wiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgICAgICBcImNsaWNrXCI6IFwiZ29Ib21lXCJcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICBdXG4gICAgICAgIH1cbiAgICAgIF1cbiAgICB9XG4gIF1cbn0iLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG52YXIgX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fID0ge307XG5cbi8vIFRoZSByZXF1aXJlIGZ1bmN0aW9uXG5mdW5jdGlvbiBfX3dlYnBhY2tfcmVxdWlyZV9fKG1vZHVsZUlkKSB7XG5cdC8vIENoZWNrIGlmIG1vZHVsZSBpcyBpbiBjYWNoZVxuXHR2YXIgY2FjaGVkTW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXTtcblx0aWYgKGNhY2hlZE1vZHVsZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0cmV0dXJuIGNhY2hlZE1vZHVsZS5leHBvcnRzO1xuXHR9XG5cdC8vIENyZWF0ZSBhIG5ldyBtb2R1bGUgKGFuZCBwdXQgaXQgaW50byB0aGUgY2FjaGUpXG5cdHZhciBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdF9fd2VicGFja19tb2R1bGVzX19bbW9kdWxlSWRdKG1vZHVsZSwgbW9kdWxlLmV4cG9ydHMsIF9fd2VicGFja19yZXF1aXJlX18pO1xuXG5cdC8vIFJldHVybiB0aGUgZXhwb3J0cyBvZiB0aGUgbW9kdWxlXG5cdHJldHVybiBtb2R1bGUuZXhwb3J0cztcbn1cblxuIiwiXG52YXIgJGFwcF9zY3JpcHQkID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zY3JpcHQtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9saWIvbG9hZGVycy9tb2R1bGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/Y3dkPS9Vc2Vycy93amYvRGVza3RvcC9ZTFQvcXVpY2stYXBwL3dlYXRoZXIvd2VhdGhlciZjYWNoZURpcmVjdG9yeSZwbHVnaW5zW109L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2JhYmVsLXBsdWdpbi1qc3guanMmY29tbWVudHM9ZmFsc2UmY29uZmlnRmlsZT0vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L3BhY2thZ2VyL2JhYmVsLmNvbmZpZy5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9hY2Nlc3MtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c2NyaXB0IS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbiRhcHBfZGVmaW5lJCgnQGFwcC1jb21wb25lbnQvaW5kZXgnLCBbXSwgZnVuY3Rpb24oJGFwcF9yZXF1aXJlJCwgJGFwcF9leHBvcnRzJCwgJGFwcF9tb2R1bGUkKSB7XG4gICAgICRhcHBfc2NyaXB0JCgkYXBwX21vZHVsZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfcmVxdWlyZSQpXG4gICAgICAgIGlmICgkYXBwX2V4cG9ydHMkLl9fZXNNb2R1bGUgJiYgJGFwcF9leHBvcnRzJC5kZWZhdWx0KSB7XG4gICAgICAgICAgJGFwcF9tb2R1bGUkLmV4cG9ydHMgPSAkYXBwX2V4cG9ydHMkLmRlZmF1bHRcbiAgICAgICAgfVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnRlbXBsYXRlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy90ZW1wbGF0ZS1sb2FkZXIuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvZnJhZ21lbnQtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT10ZW1wbGF0ZSEuL2luZGV4LnV4P3V4VHlwZT1wYWdlJlwiKVxuICAgICRhcHBfbW9kdWxlJC5leHBvcnRzLnN0eWxlID0gcmVxdWlyZShcIiEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9zdHlsZS1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9c3R5bGUhLi9pbmRleC51eD91eFR5cGU9cGFnZVwiKVxufSk7XG4kYXBwX2Jvb3RzdHJhcCQoJ0BhcHAtY29tcG9uZW50L2luZGV4Jyx7IHBhY2thZ2VyVmVyc2lvbjogUVVJQ0tBUFBfVE9PTEtJVF9WRVJTSU9OIH0pOyJdLCJuYW1lcyI6WyJkYXRhIiwic3RhdGUiLCJjdXJyZW50SW5kZXgiLCJ0b3RhbFNjb3JlIiwiaXNGaW5pc2hlZCIsImFjdGl2ZVF1aXoiLCJjaGF0SGlzdG9yeSIsInJlc3VsdERhdGEiLCJxdWl6TGlzdCIsImNhdGVnb3J5IiwicXVlc3Rpb25zIiwidGV4dCIsIm9wdGlvbnMiLCJsYWJlbCIsInNjb3JlIiwicmVzdWx0cyIsIm1pbiIsIm1heCIsInRpdGxlIiwiZGVzYyIsImFkdmljZSIsInN0YXJ0UXVpeiIsImluZGV4Iiwic2VuZEJvdE1zZyIsImNvbnRlbnQiLCJwdXNoIiwidHlwZSIsInNjcm9sbFRvQm90dG9tIiwiaGFuZGxlQW5zd2VyIiwib3B0Iiwic2V0VGltZW91dCIsImxlbmd0aCIsImZpbmlzaFF1aXoiLCJyZXMiLCJmaW5kIiwiciIsImdvSG9tZSIsIiRlbGVtZW50Iiwic2Nyb2xsVG8iXSwic291cmNlUm9vdCI6IiJ9