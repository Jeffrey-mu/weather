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
  ".quiz-menu": {
    "flexDirection": "column"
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYXBwL3BhZ2VzL1Rvb2xzL0JlbmNobWFyay9pbmRleC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7aUNBb0VBO0VBQ0FBLElBQUE7SUFDQUMsS0FBQTtJQUNBQyxZQUFBO0lBQ0FDLFVBQUE7SUFDQUMsVUFBQTtJQUNBQyxVQUFBO0lBQ0FDLFdBQUE7SUFDQUMsVUFBQTtJQUVBQyxRQUFBLEdBQ0E7TUFDQUMsUUFBQTtNQUNBQyxTQUFBLEdBQ0E7UUFBQUMsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsRUFDQTtNQUNBQyxPQUFBLEdBQ0E7UUFBQUMsR0FBQTtRQUFBQyxHQUFBO1FBQUFDLEtBQUE7UUFBQUMsSUFBQTtRQUFBQyxNQUFBO01BQUEsR0FDQTtRQUFBSixHQUFBO1FBQUFDLEdBQUE7UUFBQUMsS0FBQTtRQUFBQyxJQUFBO1FBQUFDLE1BQUE7TUFBQSxHQUNBO1FBQUFKLEdBQUE7UUFBQUMsR0FBQTtRQUFBQyxLQUFBO1FBQUFDLElBQUE7UUFBQUMsTUFBQTtNQUFBO0lBRUEsR0FDQTtNQUNBWCxRQUFBO01BQ0FDLFNBQUEsR0FDQTtRQUFBQyxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7TUFBQSxHQUNBO1FBQUFILElBQUE7UUFBQUMsT0FBQTtVQUFBQyxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtVQUFBRCxLQUFBO1VBQUFDLEtBQUE7UUFBQTtNQUFBLEdBQ0E7UUFBQUgsSUFBQTtRQUFBQyxPQUFBO1VBQUFDLEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO1VBQUFELEtBQUE7VUFBQUMsS0FBQTtRQUFBO01BQUEsR0FDQTtRQUFBSCxJQUFBO1FBQUFDLE9BQUE7VUFBQUMsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FBQTtVQUFBQyxLQUFBO1FBQUE7VUFBQUQsS0FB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LEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0EsR0FBRztBQUNIO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUc7QUFDSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHO0FBQ0g7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0Esc0NBQXNDO0FBQ3RDLGVBQWU7QUFDZjtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQSwwQ0FBMEM7QUFDMUMsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBLHdCQUF3QjtBQUN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsbUJBQW1CO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxDOzs7Ozs7VUMzWUE7VUFDQTs7VUFFQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTs7VUFFQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTs7Ozs7Ozs7OztBQ3JCQSxtQkFBbUIsbUJBQU8sQ0FBQyxvNUVBQTh0QztBQUN6dkM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLG9DQUFvQyxtQkFBTyxDQUFDLHl4QkFBMFk7QUFDdGIsaUNBQWlDLG1CQUFPLENBQUMsaXpCQUFzWjtBQUMvYixDQUFDO0FBQ0QseUNBQXlDLGlCQUFpQixjQUF3QixFQUFFLEUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JlbmNobWFyay9pbmRleC51eD8xZmI4Iiwid2VicGFjazovL3F1aWNrYXBwLWNvZGUtMi8uL3NyYy9hcHAvcGFnZXMvVG9vbHMvQmVuY2htYXJrL2luZGV4LnV4P2UxZDAiLCJ3ZWJwYWNrOi8vcXVpY2thcHAtY29kZS0yLy4vc3JjL2FwcC9wYWdlcy9Ub29scy9CZW5jaG1hcmsvaW5kZXgudXg/NjU2YSIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvd2VicGFjay9ib290c3RyYXA/N2Y4MCIsIndlYnBhY2s6Ly9xdWlja2FwcC1jb2RlLTIvLi9zcmMvYXBwL3BhZ2VzL1Rvb2xzL0JlbmNobWFyay9pbmRleC51eD8yMjFlIl0sInNvdXJjZXNDb250ZW50IjpbIjx0ZW1wbGF0ZT5cbiAgPGRpdiBjbGFzcz1cImVxLWFwcFwiPlxuICAgIDxkaXYgY2xhc3M9XCJsaXN0LXBhZ2VcIiBpZj1cInt7c3RhdGUgPT09ICdsaXN0J319XCI+XG4gICAgICA8ZGl2IGNsYXNzPVwiaGVhZGVyLXNlY3Rpb25cIj5cbiAgICAgICAgPHRleHQgY2xhc3M9XCJtYWluLXRpdGxlXCI+5oOF5ZWG5rWL6K+E5Lit5b+DPC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cInN1Yi10aXRsZVwiPuivt+mAieaLqeS4gOS4que7tOW6pui/m+ihjOa3seW6puWvueivnTwvdGV4dD5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInF1aXotbWVudVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWVudS1pdGVtXCIgZm9yPVwie3soaW5kZXgsIGl0ZW0pIGluIHF1aXpMaXN0fX1cIiBvbmNsaWNrPVwic3RhcnRRdWl6KGluZGV4KVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZW51LWluZm9cIj5cbiAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibWVudS1uYW1lXCI+e3tpdGVtLmNhdGVnb3J5fX08L3RleHQ+XG4gICAgICAgICAgICA8dGV4dCBjbGFzcz1cIm1lbnUtZGVzY1wiPnt7aXRlbS5xdWVzdGlvbnMubGVuZ3RofX0g5Liq5Zy65pmv5a+56K+dPC90ZXh0PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiZW50ZXItYnRuXCI+6L+b5YWlPC90ZXh0PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cImNoYXQtcGFnZVwiIGlmPVwie3tzdGF0ZSA9PT0gJ3F1aXonfX1cIj5cbiAgICAgIDxkaXYgY2xhc3M9XCJjaGF0LWhlYWRlclwiPlxuICAgICAgICA8dGV4dCBjbGFzcz1cImJhY2stbGlua1wiIG9uY2xpY2s9XCJnb0hvbWVcIj7ov5Tlm548L3RleHQ+XG4gICAgICAgIDx0ZXh0IGNsYXNzPVwiY2hhdC10aXRsZVwiPnt7YWN0aXZlUXVpei5jYXRlZ29yeX19PC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cImNoYXQtc3RhdHVzXCI+5a+56K+d5LitLi4uPC90ZXh0PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxsaXN0IGNsYXNzPVwiY2hhdC1saXN0XCIgaWQ9XCJjaGF0TGlzdFwiPlxuICAgICAgICA8bGlzdC1pdGVtIHR5cGU9XCJtc2dcIiBmb3I9XCJ7e2NoYXRIaXN0b3J5fX1cIiBjbGFzcz1cImNoYXQtaXRlbVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtc2ctcm93IGJvdFwiIGlmPVwie3skaXRlbS50eXBlID09PSAnYm90J319XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYXZhdGFyIGJvdC1hdnRcIj48dGV4dD5BSTwvdGV4dD48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJidWJibGUgYm90LWJ1YmJsZVwiPlxuICAgICAgICAgICAgICA8dGV4dCBjbGFzcz1cIm1zZy10ZXh0XCI+e3skaXRlbS5jb250ZW50fX08L3RleHQ+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibXNnLXJvdyB1c2VyXCIgaWY9XCJ7eyRpdGVtLnR5cGUgPT09ICd1c2VyJ319XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYnViYmxlIHVzZXItYnViYmxlXCI+XG4gICAgICAgICAgICAgIDx0ZXh0IGNsYXNzPVwibXNnLXRleHRcIj57eyRpdGVtLmNvbnRlbnR9fTwvdGV4dD5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2xpc3QtaXRlbT5cbiAgICAgIDwvbGlzdD5cblxuICAgICAgPGRpdiBjbGFzcz1cIm9wdGlvbnMtYXJlYVwiIGlmPVwie3shaXNGaW5pc2hlZH19XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvcHQtY2FyZFwiIGZvcj1cInt7KGlkeCwgb3B0KSBpbiBhY3RpdmVRdWl6LnF1ZXN0aW9uc1tjdXJyZW50SW5kZXhdLm9wdGlvbnN9fVwiIFxuICAgICAgICAgICAgIG9uY2xpY2s9XCJoYW5kbGVBbnN3ZXIob3B0KVwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwib3B0LWxhYmVsXCI+e3tvcHQubGFiZWx9fTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cInJlc3VsdC1jYXJkXCIgaWY9XCJ7e2lzRmluaXNoZWR9fVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVzdWx0LWhlYWRlclwiPlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwicmVzLXNjb3JlXCI+e3t0b3RhbFNjb3JlfX08L3RleHQ+XG4gICAgICAgICAgPHRleHQgY2xhc3M9XCJyZXMtdGFnXCI+RmluYWwgU2NvcmU8L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8dGV4dCBjbGFzcz1cInJlcy10aXRsZVwiPnt7cmVzdWx0RGF0YS50aXRsZX19PC90ZXh0PlxuICAgICAgICA8dGV4dCBjbGFzcz1cInJlcy1kZXNjXCI+e3tyZXN1bHREYXRhLmRlc2N9fTwvdGV4dD5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJlcy1hZHZpY2VcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImFkdmljZS10XCI+5bu66K6u77yaPC90ZXh0PlxuICAgICAgICAgIDx0ZXh0IGNsYXNzPVwiYWR2aWNlLWNcIj57e3Jlc3VsdERhdGEuYWR2aWNlfX08L3RleHQ+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicmVzLWJ0bnNcIj5cbiAgICAgICAgICA8dGV4dCBjbGFzcz1cImJ0bi1iYWNrXCIgb25jbGljaz1cImdvSG9tZVwiPui/lOWbnummlumhtTwvdGV4dD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbiAgPC9kaXY+XG48L3RlbXBsYXRlPlxuXG48c2NyaXB0PlxuICBleHBvcnQgZGVmYXVsdCB7XG4gICAgZGF0YToge1xuICAgICAgc3RhdGU6ICdsaXN0JywgLy8gbGlzdCwgcXVpelxuICAgICAgY3VycmVudEluZGV4OiAwLFxuICAgICAgdG90YWxTY29yZTogMCxcbiAgICAgIGlzRmluaXNoZWQ6IGZhbHNlLFxuICAgICAgYWN0aXZlUXVpejogbnVsbCxcbiAgICAgIGNoYXRIaXN0b3J5OiBbXSxcbiAgICAgIHJlc3VsdERhdGE6IHt9LFxuICAgICAgLy8g6aKY55uu5LiO5Yik5a6a6YC76L6R5YiG56a75bm25a2Y5YWlIERBVEFcbiAgICAgIHF1aXpMaXN0OiBbXG4gICAgICAgIHtcbiAgICAgICAgICBjYXRlZ29yeTogXCLmoLjlv4PnpL7kuqTlhbHmg4XliptcIixcbiAgICAgICAgICBxdWVzdGlvbnM6IFtcbiAgICAgICAgICAgIHsgdGV4dDogXCLlkIzkuovlnKjkvJrorq7kuIrooqvmibnor4TvvIzmlaPkvJrlkI7pgYfliLDku5bkvaDkvJrvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuWBh+ijheayoeeci+ingemBv+WFjeWwtOWwrFwiLCBzY29yZToxfSwge2xhYmVsOlwi5LiA6LW35ZCQ5qe96aKG5a+85Ye65rCUXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLnroDljZXlhbPlv4Plubbor6Lpl67mmK/lkKbpnIDliIbmi4VcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5pyL5Y+L5o6o6I2Q5LiA6YOo5L2g6KeJ5b6X5p6B5peg6IGK55qE55S15b2x77yM5L2g5Lya77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLnm7TmjqXor7TnlLXlvbHlpKrng4JcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuekvOiyjOWbnuW6lOW5tuiBiuiBiuWIq+eahFwiLCBzY29yZTo0fSwge2xhYmVsOlwi6L+d5b+D6Lef6aOO5aS46LWeXCIsIHNjb3JlOjJ9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuiBmuS8muS4reWPkeeOsOafkOS9jeaci+WPi+S4gOebtOayiem7mOS4jeivre+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5LiN566h5LuW77yM57un57ut6IGK6Ieq5bex55qEXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLmipvlh7rku5bmhJ/lhbTotqPnmoTor53popjluKbku5blhaXlnLpcIiwgc2NvcmU6NH0sIHtsYWJlbDpcIuW9k+S8l+mXruS7luS4uuS7gOS5iOS4jeivtOivnVwiLCBzY29yZToyfV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLlkKzliLDliKvkurrlnKjog4zlkI7orq7orrrkvaDnmoTkuIDkvY3lpb3mnIvlj4vvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuWKoOWFpeWFtuS4reWIhuS6q+WFq+WNplwiLCBzY29yZToxfSwge2xhYmVsOlwi6buY6buY56a75byA5LiN5YGa6KGo5oCBXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLmuKnlkozmiZPmlq3miJbovaznp7vor53popjnu7TmiqTmnIvlj4tcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5Zyo6aSQ5Y6F5pyN5Yqh5ZGY5LiN5bCP5b+D5oqK5rGk5rSS5Zyo5L2g55qE5paw6KGj5pyN5LiK77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLli4PnhLblpKfmgJLopoHmsYLotZTlgb9cIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuiHquiupOWAkumcieW/g+aDheWFqOavgVwiLCBzY29yZToyfSwge2xhYmVsOlwi6KGo56S65rKh5YWz57O76K+35a+55pa55aSE55CG5LiA5LiLXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuW9k+S9oOWPkeeOsOacgOWlveeahOaci+WPi+acieS6i+eekuedgOS9oOaXtu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5oSf5Yiw6IOM5Y+b5bm26LSo6Zeu5a+55pa5XCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLnjJzlv4zlr7nmlrnkuI3lho3kv6Hku7tcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuetieW+heWvueaWueaEv+aEj+ivtOaXtuWAvuWQrFwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLplb/ovojlnKjppJDmoYzkuIrlj43lpI3or7TkvaDlubbkuI3orqTlkIznmoTop4Llv7XvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuW9k+WcuuWPjemps+e6oOato1wiLCBzY29yZToxfSwge2xhYmVsOlwi6KGo6Z2i6L+O5ZCI5YaF5b+D6YSZ6KeGXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLlvq7nrJHlgL7lkKzkvYbkuI3mt7HnqbZcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5rex5aSc5o6l5Yiw5pyL5Y+L5ZOt6K+J5aSx5oGL55qE55S16K+d77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLop4nlvpflv4Png6bmg7PmjILmlq1cIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuWKneWvueaWueWIq+WTreS6huayoeeUqFwiLCBzY29yZToyfSwge2xhYmVsOlwi6ICQ5b+D5Zyw5ZCs5LuW5Y+R5rOE5oOF57uqXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuS9oOmcgOimgeWQkeWboumYn+S8oOi+vuS4gOS4quWkp+WutumDveS4jeWWnOasoueahOWdj+a2iOaBr++8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5o6o57uZ5LiK57qn6K+05piv5LiK6Z2i55qE5oSP5oCdXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLnlJ/noazlrqPluIPkuI3op6Pph4pcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuivtOaYjumavuWkhOW5tuWvu+axguWkp+WutueQhuino1wiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLnnIvliLDot6/ovrnmnInkurrlj5HnlJ/kuonmiafvvIzkvaDnmoTnrKzkuIDlj43lupTvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuWHkei/h+WOu+eci+eDremXuVwiLCBzY29yZToxfSwge2xhYmVsOlwi5b+D54Om5oSP5Lmx5b+r6YCf56a75byAXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLoi6Xmg4XlhrXkuKXph43lsJ3or5XmiqXorabmiJblip3op6NcIiwgc2NvcmU6NH1dIH1cbiAgICAgICAgICBdLFxuICAgICAgICAgIHJlc3VsdHM6IFtcbiAgICAgICAgICAgIHsgbWluOiAwLCBtYXg6IDE1LCB0aXRsZTogXCLmhJ/nn6Xop4nlr5/ogIVcIiwgZGVzYzogXCLkvaDmm7TlhbPms6joh6rouqvovrnnlYzvvIzlr7nku5bkurrnmoTmg4XmhJ/kv6Hlj7fmjZXmjYnlsJrlpITkuo7ooqvliqjnirbmgIHjgIJcIiwgYWR2aWNlOiBcIuWwneivleWcqOS6pOa1geS4reWinuWKoOKAnOenr+aegeWAvuWQrOKAne+8jOWkmuinguWvn+WvueaWueeahOecvOelnuWSjOiCouS9k+WKqOS9nOOAglwiIH0sXG4gICAgICAgICAgICB7IG1pbjogMTYsIG1heDogMzAsIHRpdGxlOiBcIuekvuS6pOW5s+ihoeaJi1wiLCBkZXNjOiBcIuS9oOiDveWkn+i+g+WlveWcsOWkhOeQhuS6uumZheWFs+ezu++8jOiDveWcqOmhvuWPiuS7luS6uuaEn+WPl+eahOWQjOaXtuS/neaMgeWIhuWvuOOAglwiLCBhZHZpY2U6IFwi5L2g5Y+v5Lul5bCd6K+V5pu05Li75Yqo5Zyw5byV6aKG56S+5Lqk5rCU5rCb77yM5Y+R5oyl5L2g55qE5Lqy5ZKM5Yqb5r2c5Yqb44CCXCIgfSxcbiAgICAgICAgICAgIHsgbWluOiAzMSwgbWF4OiA0MCwgdGl0bGU6IFwi5YWx5oOF5aSn5biIXCIsIGRlc2M6IFwi5L2g5oul5pyJ5p6B5L2z55qE5oOF5oSf55u06KeJ77yM5oC76IO96K6p5LuW5Lq65oSf5Yiw6KKr55CG6Kej5ZKM5o6l57qz44CCXCIsIGFkdmljZTogXCLkvaDmmK/lpKnnhLbnmoTlv4PnkIbnlpfmhIjogIXvvIzkvYbkuZ/opoHms6jmhI/kuI3opoHov4fluqbljbflhaXku5bkurrnmoTotJ/pnaLmg4Xnu6rjgIJcIiB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgY2F0ZWdvcnk6IFwi5oOF57uq566h55CG5LiO5oqX5Y6L5YqbXCIsXG4gICAgICAgICAgcXVlc3Rpb25zOiBbXG4gICAgICAgICAgICB7IHRleHQ6IFwi5LiL54+t5YmN6KKr5a6J5o6S5LqG57Sn5oCl5Lu75Yqh77yM56ys5LiA5Y+N5bqU77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLlhoXlv4PltKnmuoPmkZTplK7nm5hcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuWGt+mdmeivhOS8sOS8mOWFiOe6p+aMieW6j+WkhOeQhlwiLCBzY29yZTo0fSwge2xhYmVsOlwi6L655oqx5oCo6L655raI5p6B5oCg5belXCIsIHNjb3JlOjJ9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIuWcqOmHjeimgea8lOiusuWJjeaEn+WIsOaegeW6pueEpuiZke+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi5omL5b+Z6ISa5Lmx5b+D56We5LiN5a6BXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLpgJrov4fmt7HlkbzlkLjlv6vpgJ/osIPoioJcIiwgc2NvcmU6NH0sIHtsYWJlbDpcIuehrOedgOWktOearuS4iuihqOeOsOWDteehrFwiLCBzY29yZToyfV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLliqrlipvnmoTlt6XkvZzooqvkuIrlj7jlhajnm5jlkKblrprvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIua3seWPl+e+nui+seaDs+i+nuiBjFwiLCBzY29yZToxfSwge2xhYmVsOlwi5b+N5rCU5ZCe5aOw6YOB6YOB5a+h5qyiXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLor6Lpl67ljp/lm6Dlr7vmib7mlLnov5vmlrnmoYhcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5Zyo5byA6L2m5oiW5o6S6Zif5pe26KKr5Yir5Lq65peg55CG5o+S6Zif77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLlpKflo7DmlqXotKPniIblj5HlhrLnqoFcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuWGheW/g+ivheWSkuihqOmdouW/jeedgFwiLCBzY29yZToyfSwge2xhYmVsOlwi6Ieq5Ziy5a+55pa56LW25pe26Ze05LiN56C05Z2P5b+D5oOFXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIumdouWvueeqgeWmguWFtuadpeeahOe7j+a1juaNn+Wkse+8jOS9oOS8mu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi6Zm35YWl57ud5pyb5peg5rOV5bel5L2cXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLnlq/ni4LotKPlpIfoh6rlt7HmiJblrrbkurpcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuWIhuaekOaNn+WkseWItuWumuatouaNn+iuoeWIklwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLlvZPkvaDmraPlnKjkuJPms6jlt6XkvZzljbTooqvlrrbkurrlj43lpI3miZPmibDvvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIueerOmXtOeIhuWPkeaAkuWQvFwiLCBzY29yZToxfSwge2xhYmVsOlwi5Y6L5oqR5oSk5oCS6K+t5rCU55Sf56GsXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLlubPpnZnlkYrnn6XnqI3lkI7kvJrpmarku5bku6xcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5Zyo56ue5oqA5ri45oiP5oiW5q+U6LWb5Lit6L6T5o6J5LqG77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLorqTkuLrlr7nmiYvkvZzlvIrmiJbmkZTmiYvmn4RcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuaEn+WIsOayruS4p+W+iOS5hei1sOS4jeWHuuadpVwiLCBzY29yZToyfSwge2xhYmVsOlwi5oC757uT5aSN55uY5pyf5b6F5LiL5qyh6L+b5q2lXCIsIHNjb3JlOjR9XSB9LFxuICAgICAgICAgICAgeyB0ZXh0OiBcIumBh+WIsOaXoOazleino+WGs+eahOmavumimOaXtu+8n1wiLCBvcHRpb25zOiBbe2xhYmVsOlwi56uL5Yi75pS+5byD5bm26Ieq5oiR5oCA55aRXCIsIHNjb3JlOjF9LCB7bGFiZWw6XCLnhKbomZHmiZPovazkuI3ogq/msYLliqlcIiwgc2NvcmU6Mn0sIHtsYWJlbDpcIuWvu+axguS4k+S4muW7uuiuruWwneivleaWsOaWueazlVwiLCBzY29yZTo0fV0gfSxcbiAgICAgICAgICAgIHsgdGV4dDogXCLooqvlpb3mnIvlj4vor6/op6Plubbmi4npu5HkuobogZTns7vmlrnlvI/vvJ9cIiwgb3B0aW9uczogW3tsYWJlbDpcIuS5n+aLiem7keWvueaWueiAgeatu+S4jeebuOW+gOadpVwiLCBzY29yZToxfSwge2xhYmVsOlwi5omY5Lq65Lyg6K+d55av54uC6Kej6YeKXCIsIHNjb3JlOjJ9LCB7bGFiZWw6XCLnu5nlj4zmlrnnqbrpl7TnrYnlvoXlkIjpgILlpZHmnLrmvoTmuIVcIiwgc2NvcmU6NH1dIH0sXG4gICAgICAgICAgICB7IHRleHQ6IFwi5Y+R546w6Ieq5bex5Yi25a6a55qE5bm05bqm55uu5qCH5a6M5YWo5rKh6L6+5oiQ77yfXCIsIG9wdGlvbnM6IFt7bGFiZWw6XCLoh6rmmrToh6rlvIPlvbvlupXourrlubNcIiwgc2NvcmU6MX0sIHtsYWJlbDpcIuS/ruaUueebruagh+iHquasuuasuuS6ulwiLCBzY29yZToyfSwge2xhYmVsOlwi5YiG5p6Q5Y6f5Zug6LCD5pW0562W55Wl6YeN5paw5Ye65Y+RXCIsIHNjb3JlOjR9XSB9XG4gICAgICAgICAgXSxcbiAgICAgICAgICByZXN1bHRzOiBbXG4gICAgICAgICAgICB7IG1pbjogMCwgbWF4OiAxNSwgdGl0bGU6IFwi5oOF57uq5rOi5Yqo5rS+XCIsIGRlc2M6IFwi5L2g55qE5oOF57uq5a655piT5Y+X5Yiw5aSW55WM546v5aKD55qE5b2x5ZON77yM6Ieq5o6n5Yqb5LuN5pyJ5o+Q5Y2H56m66Ze044CCXCIsIGFkdmljZTogXCLlu7rorq7nu4PkuaDigJw156eS5rOV5YiZ4oCd77yM5Zyo5oOF57uq54iG5Y+R5YmN5by66L+r6Ieq5bex5YCS5pWwNeS4quaVsOOAglwiIH0sXG4gICAgICAgICAgICB7IG1pbjogMTYsIG1heDogMzAsIHRpdGxlOiBcIueos+WBpeaOjOiIteS6ulwiLCBkZXNjOiBcIuS9oOWfuuacrOiDvempvumpreiHquW3seeahOaDhee7qu+8jOS9huWcqOaegeerr+WOi+WKm+S4i+WBtuWwlOS8muWkseihoeOAglwiLCBhZHZpY2U6IFwi5bu656uL5LiA5Liq4oCc5YeP5Y6L5riF5Y2V4oCd77yM5Zyo5Y6L5Yqb5Li055WM54K55pe26YCa6L+H5Zu65a6a5pa55byP6YeK5pS+44CCXCIgfSxcbiAgICAgICAgICAgIHsgbWluOiAzMSwgbWF4OiA0MCwgdGl0bGU6IFwi5oOF57uq54K86YeR5pyv5biIXCIsIGRlc2M6IFwi5L2g5piv5oOF57uq55qE5Li75Lq677yM6IO95bCG6LSf6Z2i6IO96YeP6L2s5YyW5Li66Kej5Yaz6Zeu6aKY55qE5Yqo5Yqb44CCXCIsIGFkdmljZTogXCLlsJ3or5XlsIbkvaDnmoTmg4Xnu6rosIPoioLmlrnms5XmgLvnu5PliIbkuqvvvIzkvaDnmoTlhrfpnZnmmK/lm6LpmJ/nmoTlrprmtbfnpZ7pkojjgIJcIiB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcblxuICAgIHN0YXJ0UXVpeihpbmRleCkge1xuICAgICAgdGhpcy5hY3RpdmVRdWl6ID0gdGhpcy5xdWl6TGlzdFtpbmRleF07XG4gICAgICB0aGlzLnN0YXRlID0gJ3F1aXonO1xuICAgICAgdGhpcy5jdXJyZW50SW5kZXggPSAwO1xuICAgICAgdGhpcy50b3RhbFNjb3JlID0gMDtcbiAgICAgIHRoaXMuaXNGaW5pc2hlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5jaGF0SGlzdG9yeSA9IFtdO1xuICAgICAgLy8g5py65Zmo5Lq65Y+R6YCB56ys5LiA5p2h5raI5oGvXG4gICAgICB0aGlzLnNlbmRCb3RNc2codGhpcy5hY3RpdmVRdWl6LnF1ZXN0aW9uc1swXS50ZXh0KTtcbiAgICB9LFxuXG4gICAgc2VuZEJvdE1zZyhjb250ZW50KSB7XG4gICAgICB0aGlzLmNoYXRIaXN0b3J5LnB1c2goeyB0eXBlOiAnYm90JywgY29udGVudCB9KTtcbiAgICAgIHRoaXMuc2Nyb2xsVG9Cb3R0b20oKTtcbiAgICB9LFxuXG4gICAgaGFuZGxlQW5zd2VyKG9wdCkge1xuICAgICAgLy8g6K6w5b2V55So5oi35Zue562UXG4gICAgICB0aGlzLmNoYXRIaXN0b3J5LnB1c2goeyB0eXBlOiAndXNlcicsIGNvbnRlbnQ6IG9wdC5sYWJlbCB9KTtcbiAgICAgIHRoaXMudG90YWxTY29yZSArPSBvcHQuc2NvcmU7XG5cbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5jdXJyZW50SW5kZXggPCB0aGlzLmFjdGl2ZVF1aXoucXVlc3Rpb25zLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgICB0aGlzLmN1cnJlbnRJbmRleCsrO1xuICAgICAgICAgIHRoaXMuc2VuZEJvdE1zZyh0aGlzLmFjdGl2ZVF1aXoucXVlc3Rpb25zW3RoaXMuY3VycmVudEluZGV4XS50ZXh0KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmZpbmlzaFF1aXooKTtcbiAgICAgICAgfVxuICAgICAgfSwgNTAwKTtcbiAgICB9LFxuXG4gICAgZmluaXNoUXVpeigpIHtcbiAgICAgIHRoaXMuaXNGaW5pc2hlZCA9IHRydWU7XG4gICAgICBjb25zdCByZXMgPSB0aGlzLmFjdGl2ZVF1aXoucmVzdWx0cy5maW5kKHIgPT4gdGhpcy50b3RhbFNjb3JlID49IHIubWluICYmIHRoaXMudG90YWxTY29yZSA8PSByLm1heCk7XG4gICAgICB0aGlzLnJlc3VsdERhdGEgPSByZXMgfHwgdGhpcy5hY3RpdmVRdWl6LnJlc3VsdHNbMF07XG4gICAgICB0aGlzLnNlbmRCb3RNc2coXCLlr7nor53nu5PmnZ/vvIzmtYvor4TmiqXlkYrlt7LnlJ/miJDlpoLkuIvvvJpcIik7XG4gICAgfSxcblxuICAgIGdvSG9tZSgpIHtcbiAgICAgIHRoaXMuc3RhdGUgPSAnbGlzdCc7XG4gICAgfSxcblxuICAgIHNjcm9sbFRvQm90dG9tKCkge1xuICAgICAgLy8g5qih5ouf5rua5Yqo5Yiw5pyA5bqV6YOoXG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy4kZWxlbWVudCgnY2hhdExpc3QnKS5zY3JvbGxUbyh7IGluZGV4OiB0aGlzLmNoYXRIaXN0b3J5Lmxlbmd0aCAtIDEgfSk7XG4gICAgICB9LCAxMDApO1xuICAgIH1cbiAgfVxuPC9zY3JpcHQ+XG5cbjxzdHlsZT5cbiAgLmVxLWFwcCB7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmOWZjO1xuICB9XG5cbiAgLyog5YiX6KGo6aG1ICovXG4gIC5saXN0LXBhZ2Uge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgcGFkZGluZzogNjBweCA0MHB4O1xuICB9XG4gIC5oZWFkZXItc2VjdGlvbiB7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBtYXJnaW4tYm90dG9tOiA2MHB4O1xuICB9XG4gIC5tYWluLXRpdGxlIHsgZm9udC1zaXplOiA0OHB4OyBmb250LXdlaWdodDogYm9sZDsgY29sb3I6ICMxYTIwMmM7IH1cbiAgLnN1Yi10aXRsZSB7IGZvbnQtc2l6ZTogMjZweDsgY29sb3I6ICM3MTgwOTY7IG1hcmdpbi10b3A6IDEwcHg7IH1cbiAgLnF1aXotbWVudSB7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgIFxuICB9XG4gIC5tZW51LWl0ZW0ge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XG4gICAgYm9yZGVyLXJhZGl1czogNDBweDtcbiAgICBwYWRkaW5nOiA1MHB4IDQwcHg7XG4gICAgbWFyZ2luLWJvdHRvbTogNDBweDtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBib3gtc2hhZG93OiAwIDEycHggMjVweCByZ2JhKDEwMiwgMTI2LCAyMzQsIDAuMDgpO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNlZGYyZjc7XG4gIH1cbiAgLm1lbnUtbmFtZSB7IGZvbnQtc2l6ZTogMzZweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjMmQzNzQ4OyB9XG4gIC5tZW51LWRlc2MgeyBmb250LXNpemU6IDI2cHg7IGNvbG9yOiAjNzE4MDk2OyBtYXJnaW4tdG9wOiAxMnB4OyB9XG4gIC5lbnRlci1idG4ge1xuICAgIGJhY2tncm91bmQtY29sb3I6ICNmMGY1ZmY7XG4gICAgY29sb3I6ICM2NjdlZWE7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgZm9udC1zaXplOiAyNnB4O1xuICAgIHBhZGRpbmc6IDE2cHggMzJweDtcbiAgICBib3JkZXItcmFkaXVzOiAyNXB4O1xuICB9XG5cbiAgLyog6IGK5aSp6aG1ICovXG4gIC5jaGF0LXBhZ2Uge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgaGVpZ2h0OiAxMDAlO1xuICB9XG4gIC5jaGF0LWhlYWRlciB7XG4gICAgaGVpZ2h0OiAxMjBweDtcbiAgICBwYWRkaW5nOiAwIDQwcHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZWRmMmY3O1xuICB9XG4gIC5iYWNrLWxpbmsgeyBmb250LXNpemU6IDMwcHg7IGNvbG9yOiAjNjY3ZWVhOyB3aWR0aDogMTAwcHg7IH1cbiAgLmNoYXQtdGl0bGUgeyBmbGV4OiAxOyB0ZXh0LWFsaWduOiBjZW50ZXI7IGZvbnQtc2l6ZTogMzJweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjMmQzNzQ4OyB9XG4gIC5jaGF0LXN0YXR1cyB7IGZvbnQtc2l6ZTogMjJweDsgY29sb3I6ICM0OGJiNzg7IHdpZHRoOiAxMDBweDsgdGV4dC1hbGlnbjogcmlnaHQ7IH1cblxuICAuY2hhdC1saXN0IHtcbiAgICBmbGV4OiAxO1xuICAgIHBhZGRpbmc6IDQwcHggMjBweDtcbiAgfVxuICAubXNnLXJvdyB7XG4gICAgbWFyZ2luLWJvdHRvbTogMzBweDtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxuICAuYm90IHsganVzdGlmeS1jb250ZW50OiBmbGV4LXN0YXJ0OyB9XG4gIC51c2VyIHsganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDsgfVxuICBcbiAgLmF2YXRhciB7XG4gICAgd2lkdGg6IDcwcHg7XG4gICAgaGVpZ2h0OiA3MHB4O1xuICAgIGJvcmRlci1yYWRpdXM6IDM1cHg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBtYXJnaW4tcmlnaHQ6IDE1cHg7XG4gIH1cbiAgLmJvdC1hdnQgeyBiYWNrZ3JvdW5kLWNvbG9yOiAjNjY3ZWVhOyB9XG4gIC5ib3QtYXZ0IHRleHQgeyBjb2xvcjogI2ZmZmZmZjsgZm9udC1zaXplOiAyMnB4OyB9XG5cbiAgLmJ1YmJsZSB7XG4gICAgbWF4LXdpZHRoOiA1MDBweDtcbiAgICBwYWRkaW5nOiAyNHB4IDMwcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMzBweDtcbiAgfVxuICAuYm90LWJ1YmJsZSB7IGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7IGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6IDVweDsgfVxuICAudXNlci1idWJibGUgeyBiYWNrZ3JvdW5kLWNvbG9yOiAjNjY3ZWVhOyBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogNXB4OyB9XG4gIC5tc2ctdGV4dCB7IGZvbnQtc2l6ZTogMzBweDsgbGluZS1oZWlnaHQ6IDQ1cHg7IH1cbiAgLmJvdC1idWJibGUgLm1zZy10ZXh0IHsgY29sb3I6ICM0YTU1Njg7IH1cbiAgLnVzZXItYnViYmxlIC5tc2ctdGV4dCB7IGNvbG9yOiAjZmZmZmZmOyB9XG5cbiAgLyog5bqV6YOo6YCJ6aG55Y2hICovXG4gIC5vcHRpb25zLWFyZWEge1xuICAgIHBhZGRpbmc6IDMwcHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogI2ZmZmZmZjtcbiAgICBib3JkZXItdG9wLWxlZnQtcmFkaXVzOiA0MHB4O1xuICAgIGJvcmRlci10b3AtcmlnaHQtcmFkaXVzOiA0MHB4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYm94LXNoYWRvdzogMCAtMTBweCAzMHB4IHJnYmEoMCwwLDAsMC4wNSk7XG4gIH1cbiAgLm9wdC1jYXJkIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjdmOWZjO1xuICAgIHBhZGRpbmc6IDMwcHg7XG4gICAgYm9yZGVyLXJhZGl1czogMjBweDtcbiAgICBtYXJnaW4tYm90dG9tOiAxNXB4O1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB9XG4gIC5vcHQtbGFiZWwgeyBmb250LXNpemU6IDI4cHg7IGNvbG9yOiAjMmQzNzQ4OyB0ZXh0LWFsaWduOiBjZW50ZXI7IH1cblxuICAvKiDnu5PmnpzljaHniYcgKi9cbiAgLnJlc3VsdC1jYXJkIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmZmZmO1xuICAgIGJvcmRlci1yYWRpdXM6IDQwcHg7XG4gICAgbWFyZ2luOiAyMHB4O1xuICAgIHBhZGRpbmc6IDUwcHggNDBweDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgYm9yZGVyOiAycHggc29saWQgIzY2N2VlYTtcbiAgfVxuICAucmVzdWx0LWhlYWRlciB7IGFsaWduLWl0ZW1zOiBiYXNlbGluZTsgbWFyZ2luLWJvdHRvbTogMzBweDsgfVxuICAucmVzLXNjb3JlIHsgZm9udC1zaXplOiAxMDBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjNjY3ZWVhOyB9XG4gIC5yZXMtdGFnIHsgZm9udC1zaXplOiAyNHB4OyBjb2xvcjogI2EwYWVjMDsgbWFyZ2luLWxlZnQ6IDEwcHg7IH1cbiAgLnJlcy10aXRsZSB7IGZvbnQtc2l6ZTogNDBweDsgZm9udC13ZWlnaHQ6IGJvbGQ7IGNvbG9yOiAjMmQzNzQ4OyBtYXJnaW4tYm90dG9tOiAyMHB4OyB9XG4gIC5yZXMtZGVzYyB7IGZvbnQtc2l6ZTogMjhweDsgY29sb3I6ICM3MTgwOTY7IHRleHQtYWxpZ246IGNlbnRlcjsgbGluZS1oZWlnaHQ6IDQycHg7IH1cbiAgLnJlcy1hZHZpY2UgeyBiYWNrZ3JvdW5kLWNvbG9yOiAjZjBmNWZmOyBwYWRkaW5nOiAyNXB4OyBib3JkZXItcmFkaXVzOiAyMHB4OyBtYXJnaW4tdG9wOiAzMHB4OyB3aWR0aDogMTAwJTsgfVxuICAuYWR2aWNlLXQgeyBmb250LXNpemU6IDI2cHg7IGZvbnQtd2VpZ2h0OiBib2xkOyBjb2xvcjogIzVhNjdkODsgfVxuICAuYWR2aWNlLWMgeyBmb250LXNpemU6IDI2cHg7IGNvbG9yOiAjNjY3ZWVhOyBtYXJnaW4tdG9wOiA1cHg7IH1cbiAgLnJlcy1idG5zIHsgbWFyZ2luLXRvcDogNDBweDsgfVxuICAuYnRuLWJhY2sgeyBmb250LXNpemU6IDMwcHg7IGNvbG9yOiAjNjY3ZWVhOyBwYWRkaW5nOiAyMHB4IDYwcHg7IGJvcmRlcjogMnB4IHNvbGlkICM2NjdlZWE7IGJvcmRlci1yYWRpdXM6IDQwcHg7IH1cbjwvc3R5bGU+IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwiLmVxLWFwcFwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjdmOWZjXCJcbiAgfSxcbiAgXCIubGlzdC1wYWdlXCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCI2MHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiNjBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCI0MHB4XCJcbiAgfSxcbiAgXCIuaGVhZGVyLXNlY3Rpb25cIjoge1xuICAgIFwiZmxleERpcmVjdGlvblwiOiBcImNvbHVtblwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiNjBweFwiXG4gIH0sXG4gIFwiLm1haW4tdGl0bGVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCI0OHB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjMWEyMDJjXCJcbiAgfSxcbiAgXCIuc3ViLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjZweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNzE4MDk2XCIsXG4gICAgXCJtYXJnaW5Ub3BcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIucXVpei1tZW51XCI6IHtcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIlxuICB9LFxuICBcIi5tZW51LWl0ZW1cIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNDBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjUwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI1MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjQwcHhcIixcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjQwcHhcIixcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwic3BhY2UtYmV0d2VlblwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYm94U2hhZG93XCI6IFwiMCAxMnB4IDI1cHggcmdiYSgxMDIsIDEyNiwgMjM0LCAwLjA4KVwiLFxuICAgIFwiYm9yZGVyVG9wV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclJpZ2h0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVdpZHRoXCI6IFwiMXB4XCIsXG4gICAgXCJib3JkZXJMZWZ0V2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlclN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlclRvcENvbG9yXCI6IFwiI2VkZjJmN1wiLFxuICAgIFwiYm9yZGVyUmlnaHRDb2xvclwiOiBcIiNlZGYyZjdcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2VkZjJmN1wiLFxuICAgIFwiYm9yZGVyTGVmdENvbG9yXCI6IFwiI2VkZjJmN1wiXG4gIH0sXG4gIFwiLm1lbnUtbmFtZVwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjM2cHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiMyZDM3NDhcIlxuICB9LFxuICBcIi5tZW51LWRlc2NcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNnB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM3MTgwOTZcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjEycHhcIlxuICB9LFxuICBcIi5lbnRlci1idG5cIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2YwZjVmZlwiLFxuICAgIFwiY29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiZm9udFNpemVcIjogXCIyNnB4XCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMTZweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMzJweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjE2cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMzJweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjVweFwiXG4gIH0sXG4gIFwiLmNoYXQtcGFnZVwiOiB7XG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJoZWlnaHRcIjogXCIxMDAlXCJcbiAgfSxcbiAgXCIuY2hhdC1oZWFkZXJcIjoge1xuICAgIFwiaGVpZ2h0XCI6IFwiMTIwcHhcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIwcHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiNDBweFwiLFxuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwiYm9yZGVyQm90dG9tV2lkdGhcIjogXCIxcHhcIixcbiAgICBcImJvcmRlckJvdHRvbVN0eWxlXCI6IFwic29saWRcIixcbiAgICBcImJvcmRlckJvdHRvbUNvbG9yXCI6IFwiI2VkZjJmN1wiXG4gIH0sXG4gIFwiLmJhY2stbGlua1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMwcHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwid2lkdGhcIjogXCIxMDBweFwiXG4gIH0sXG4gIFwiLmNoYXQtdGl0bGVcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCIsXG4gICAgXCJmb250U2l6ZVwiOiBcIjMycHhcIixcbiAgICBcImZvbnRXZWlnaHRcIjogXCJib2xkXCIsXG4gICAgXCJjb2xvclwiOiBcIiMyZDM3NDhcIlxuICB9LFxuICBcIi5jaGF0LXN0YXR1c1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjIycHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzQ4YmI3OFwiLFxuICAgIFwid2lkdGhcIjogXCIxMDBweFwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwicmlnaHRcIlxuICB9LFxuICBcIi5jaGF0LWxpc3RcIjoge1xuICAgIFwiZmxleFwiOiAxLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI0MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjIwcHhcIlxuICB9LFxuICBcIi5tc2ctcm93XCI6IHtcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjMwcHhcIixcbiAgICBcIndpZHRoXCI6IFwiMTAwJVwiXG4gIH0sXG4gIFwiLmJvdFwiOiB7XG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImZsZXgtc3RhcnRcIlxuICB9LFxuICBcIi51c2VyXCI6IHtcbiAgICBcImp1c3RpZnlDb250ZW50XCI6IFwiZmxleC1lbmRcIlxuICB9LFxuICBcIi5hdmF0YXJcIjoge1xuICAgIFwid2lkdGhcIjogXCI3MHB4XCIsXG4gICAgXCJoZWlnaHRcIjogXCI3MHB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIzNXB4XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiLFxuICAgIFwiYWxpZ25JdGVtc1wiOiBcImNlbnRlclwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIxNXB4XCJcbiAgfSxcbiAgXCIuYm90LWF2dFwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjNjY3ZWVhXCJcbiAgfSxcbiAgXCIuYm90LWF2dCB0ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiZm9udFNpemVcIjogXCIyMnB4XCIsXG4gICAgXCJfbWV0YVwiOiB7XG4gICAgICBcInJ1bGVEZWZcIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiYVwiLFxuICAgICAgICAgIFwiblwiOiBcImNsYXNzXCIsXG4gICAgICAgICAgXCJpXCI6IGZhbHNlLFxuICAgICAgICAgIFwiYVwiOiBcImVsZW1lbnRcIixcbiAgICAgICAgICBcInZcIjogXCJib3QtYXZ0XCJcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImRcIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwidFwiLFxuICAgICAgICAgIFwiblwiOiBcInRleHRcIlxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICB9LFxuICBcIi5idWJibGVcIjoge1xuICAgIFwibWF4V2lkdGhcIjogXCI1MDBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjI0cHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjMwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIyNHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjMwcHhcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjMwcHhcIlxuICB9LFxuICBcIi5ib3QtYnViYmxlXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmZmZmZmZcIixcbiAgICBcImJvcmRlckJvdHRvbUxlZnRSYWRpdXNcIjogXCI1cHhcIlxuICB9LFxuICBcIi51c2VyLWJ1YmJsZVwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJib3JkZXJCb3R0b21SaWdodFJhZGl1c1wiOiBcIjVweFwiXG4gIH0sXG4gIFwiLm1zZy10ZXh0XCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMzBweFwiLFxuICAgIFwibGluZUhlaWdodFwiOiBcIjQ1cHhcIlxuICB9LFxuICBcIi5ib3QtYnViYmxlIC5tc2ctdGV4dFwiOiB7XG4gICAgXCJjb2xvclwiOiBcIiM0YTU1NjhcIixcbiAgICBcIl9tZXRhXCI6IHtcbiAgICAgIFwicnVsZURlZlwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJhXCIsXG4gICAgICAgICAgXCJuXCI6IFwiY2xhc3NcIixcbiAgICAgICAgICBcImlcIjogZmFsc2UsXG4gICAgICAgICAgXCJhXCI6IFwiZWxlbWVudFwiLFxuICAgICAgICAgIFwidlwiOiBcImJvdC1idWJibGVcIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiZFwiXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJhXCIsXG4gICAgICAgICAgXCJuXCI6IFwiY2xhc3NcIixcbiAgICAgICAgICBcImlcIjogZmFsc2UsXG4gICAgICAgICAgXCJhXCI6IFwiZWxlbWVudFwiLFxuICAgICAgICAgIFwidlwiOiBcIm1zZy10ZXh0XCJcbiAgICAgICAgfVxuICAgICAgXVxuICAgIH1cbiAgfSxcbiAgXCIudXNlci1idWJibGUgLm1zZy10ZXh0XCI6IHtcbiAgICBcImNvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiX21ldGFcIjoge1xuICAgICAgXCJydWxlRGVmXCI6IFtcbiAgICAgICAge1xuICAgICAgICAgIFwidFwiOiBcImFcIixcbiAgICAgICAgICBcIm5cIjogXCJjbGFzc1wiLFxuICAgICAgICAgIFwiaVwiOiBmYWxzZSxcbiAgICAgICAgICBcImFcIjogXCJlbGVtZW50XCIsXG4gICAgICAgICAgXCJ2XCI6IFwidXNlci1idWJibGVcIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0XCI6IFwiZFwiXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBcInRcIjogXCJhXCIsXG4gICAgICAgICAgXCJuXCI6IFwiY2xhc3NcIixcbiAgICAgICAgICBcImlcIjogZmFsc2UsXG4gICAgICAgICAgXCJhXCI6IFwiZWxlbWVudFwiLFxuICAgICAgICAgIFwidlwiOiBcIm1zZy10ZXh0XCJcbiAgICAgICAgfVxuICAgICAgXVxuICAgIH1cbiAgfSxcbiAgXCIub3B0aW9ucy1hcmVhXCI6IHtcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZmZmZmZmXCIsXG4gICAgXCJib3JkZXJUb3BMZWZ0UmFkaXVzXCI6IFwiNDBweFwiLFxuICAgIFwiYm9yZGVyVG9wUmlnaHRSYWRpdXNcIjogXCI0MHB4XCIsXG4gICAgXCJmbGV4RGlyZWN0aW9uXCI6IFwiY29sdW1uXCIsXG4gICAgXCJib3hTaGFkb3dcIjogXCIwIC0xMHB4IDMwcHggcmdiYSgwLDAsMCwwLjA1KVwiXG4gIH0sXG4gIFwiLm9wdC1jYXJkXCI6IHtcbiAgICBcImJhY2tncm91bmRDb2xvclwiOiBcIiNmN2Y5ZmNcIixcbiAgICBcInBhZGRpbmdUb3BcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nUmlnaHRcIjogXCIzMHB4XCIsXG4gICAgXCJwYWRkaW5nQm90dG9tXCI6IFwiMzBweFwiLFxuICAgIFwicGFkZGluZ0xlZnRcIjogXCIzMHB4XCIsXG4gICAgXCJib3JkZXJSYWRpdXNcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIxNXB4XCIsXG4gICAgXCJqdXN0aWZ5Q29udGVudFwiOiBcImNlbnRlclwiXG4gIH0sXG4gIFwiLm9wdC1sYWJlbFwiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjI4cHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzJkMzc0OFwiLFxuICAgIFwidGV4dEFsaWduXCI6IFwiY2VudGVyXCJcbiAgfSxcbiAgXCIucmVzdWx0LWNhcmRcIjoge1xuICAgIFwiYmFja2dyb3VuZENvbG9yXCI6IFwiI2ZmZmZmZlwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiNDBweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luUmlnaHRcIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5Cb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJtYXJnaW5MZWZ0XCI6IFwiMjBweFwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjUwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjQwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCI1MHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjQwcHhcIixcbiAgICBcImZsZXhEaXJlY3Rpb25cIjogXCJjb2x1bW5cIixcbiAgICBcImFsaWduSXRlbXNcIjogXCJjZW50ZXJcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjJweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiM2NjdlZWFcIlxuICB9LFxuICBcIi5yZXN1bHQtaGVhZGVyXCI6IHtcbiAgICBcIm1hcmdpbkJvdHRvbVwiOiBcIjMwcHhcIlxuICB9LFxuICBcIi5yZXMtc2NvcmVcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIxMDBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2N2VlYVwiXG4gIH0sXG4gIFwiLnJlcy10YWdcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNHB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiNhMGFlYzBcIixcbiAgICBcIm1hcmdpbkxlZnRcIjogXCIxMHB4XCJcbiAgfSxcbiAgXCIucmVzLXRpdGxlXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiNDBweFwiLFxuICAgIFwiZm9udFdlaWdodFwiOiBcImJvbGRcIixcbiAgICBcImNvbG9yXCI6IFwiIzJkMzc0OFwiLFxuICAgIFwibWFyZ2luQm90dG9tXCI6IFwiMjBweFwiXG4gIH0sXG4gIFwiLnJlcy1kZXNjXCI6IHtcbiAgICBcImZvbnRTaXplXCI6IFwiMjhweFwiLFxuICAgIFwiY29sb3JcIjogXCIjNzE4MDk2XCIsXG4gICAgXCJ0ZXh0QWxpZ25cIjogXCJjZW50ZXJcIixcbiAgICBcImxpbmVIZWlnaHRcIjogXCI0MnB4XCJcbiAgfSxcbiAgXCIucmVzLWFkdmljZVwiOiB7XG4gICAgXCJiYWNrZ3JvdW5kQ29sb3JcIjogXCIjZjBmNWZmXCIsXG4gICAgXCJwYWRkaW5nVG9wXCI6IFwiMjVweFwiLFxuICAgIFwicGFkZGluZ1JpZ2h0XCI6IFwiMjVweFwiLFxuICAgIFwicGFkZGluZ0JvdHRvbVwiOiBcIjI1cHhcIixcbiAgICBcInBhZGRpbmdMZWZ0XCI6IFwiMjVweFwiLFxuICAgIFwiYm9yZGVyUmFkaXVzXCI6IFwiMjBweFwiLFxuICAgIFwibWFyZ2luVG9wXCI6IFwiMzBweFwiLFxuICAgIFwid2lkdGhcIjogXCIxMDAlXCJcbiAgfSxcbiAgXCIuYWR2aWNlLXRcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNnB4XCIsXG4gICAgXCJmb250V2VpZ2h0XCI6IFwiYm9sZFwiLFxuICAgIFwiY29sb3JcIjogXCIjNWE2N2Q4XCJcbiAgfSxcbiAgXCIuYWR2aWNlLWNcIjoge1xuICAgIFwiZm9udFNpemVcIjogXCIyNnB4XCIsXG4gICAgXCJjb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcIm1hcmdpblRvcFwiOiBcIjVweFwiXG4gIH0sXG4gIFwiLnJlcy1idG5zXCI6IHtcbiAgICBcIm1hcmdpblRvcFwiOiBcIjQwcHhcIlxuICB9LFxuICBcIi5idG4tYmFja1wiOiB7XG4gICAgXCJmb250U2l6ZVwiOiBcIjMwcHhcIixcbiAgICBcImNvbG9yXCI6IFwiIzY2N2VlYVwiLFxuICAgIFwicGFkZGluZ1RvcFwiOiBcIjIwcHhcIixcbiAgICBcInBhZGRpbmdSaWdodFwiOiBcIjYwcHhcIixcbiAgICBcInBhZGRpbmdCb3R0b21cIjogXCIyMHB4XCIsXG4gICAgXCJwYWRkaW5nTGVmdFwiOiBcIjYwcHhcIixcbiAgICBcImJvcmRlclRvcFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJSaWdodFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJCb3R0b21XaWR0aFwiOiBcIjJweFwiLFxuICAgIFwiYm9yZGVyTGVmdFdpZHRoXCI6IFwiMnB4XCIsXG4gICAgXCJib3JkZXJTdHlsZVwiOiBcInNvbGlkXCIsXG4gICAgXCJib3JkZXJUb3BDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlclJpZ2h0Q29sb3JcIjogXCIjNjY3ZWVhXCIsXG4gICAgXCJib3JkZXJCb3R0b21Db2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlckxlZnRDb2xvclwiOiBcIiM2NjdlZWFcIixcbiAgICBcImJvcmRlclJhZGl1c1wiOiBcIjQwcHhcIlxuICB9XG59IiwibW9kdWxlLmV4cG9ydHMgPSB7XG4gIFwidHlwZVwiOiBcImRpdlwiLFxuICBcImF0dHJcIjoge30sXG4gIFwiY2xhc3NMaXN0XCI6IFtcbiAgICBcImVxLWFwcFwiXG4gIF0sXG4gIFwiY2hpbGRyZW5cIjogW1xuICAgIHtcbiAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICBcImxpc3QtcGFnZVwiXG4gICAgICBdLFxuICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuc3RhdGU9PT0nbGlzdCd9LFxuICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJoZWFkZXItc2VjdGlvblwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLmg4XllYbmtYvor4TkuK3lv4NcIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJtYWluLXRpdGxlXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLor7fpgInmi6nkuIDkuKrnu7Tluqbov5vooYzmt7Hluqblr7nor51cIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJzdWItdGl0bGVcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwicXVpei1tZW51XCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJtZW51LWl0ZW1cIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcInJlcGVhdFwiOiB7XG4gICAgICAgICAgICAgICAgXCJleHBcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnF1aXpMaXN0fSxcbiAgICAgICAgICAgICAgICBcImtleVwiOiBcImluZGV4XCIsXG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIml0ZW1cIlxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBcImV2ZW50c1wiOiB7XG4gICAgICAgICAgICAgICAgXCJjbGlja1wiOiBmdW5jdGlvbiAoZXZ0KSB7IHJldHVybiB0aGlzLnN0YXJ0UXVpeih0aGlzLmluZGV4LGV2dCl9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm1lbnUtaW5mb1wiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLml0ZW0uY2F0ZWdvcnl9XG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcIm1lbnUtbmFtZVwiXG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gJycgKyAodGhpcy5pdGVtLnF1ZXN0aW9ucy5sZW5ndGgpICsgJyDkuKrlnLrmma/lr7nor50nfVxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgXCJtZW51LWRlc2NcIlxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIui/m+WFpVwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcImVudGVyLWJ0blwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfSxcbiAgICB7XG4gICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgXCJjaGF0LXBhZ2VcIlxuICAgICAgXSxcbiAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnN0YXRlPT09J3F1aXonfSxcbiAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgIFwiY2hhdC1oZWFkZXJcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6L+U5ZueXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiYmFjay1saW5rXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogXCJnb0hvbWVcIlxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuYWN0aXZlUXVpei5jYXRlZ29yeX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiY2hhdC10aXRsZVwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi5a+56K+d5LitLi4uXCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwiY2hhdC1zdGF0dXNcIlxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgXCJ0eXBlXCI6IFwibGlzdFwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICBcImlkXCI6IFwiY2hhdExpc3RcIlxuICAgICAgICAgIH0sXG4gICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgXCJjaGF0LWxpc3RcIlxuICAgICAgICAgIF0sXG4gICAgICAgICAgXCJpZFwiOiBcImNoYXRMaXN0XCIsXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImxpc3QtaXRlbVwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcIm1zZ1wiXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwicmVwZWF0XCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5jaGF0SGlzdG9yeX0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcImNoYXQtaXRlbVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcIm1zZy1yb3dcIixcbiAgICAgICAgICAgICAgICAgICAgXCJib3RcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLnR5cGU9PT0nYm90J30sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImF2YXRhclwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJib3QtYXZ0XCJcbiAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBcIkFJXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImJ1YmJsZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJib3QtYnViYmxlXCJcbiAgICAgICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0uY29udGVudH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwibXNnLXRleHRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJtc2ctcm93XCIsXG4gICAgICAgICAgICAgICAgICAgIFwidXNlclwiXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgICAgXCJzaG93blwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMuJGl0ZW0udHlwZT09PSd1c2VyJ30sXG4gICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgICAgICBcImJ1YmJsZVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgXCJ1c2VyLWJ1YmJsZVwiXG4gICAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLiRpdGVtLmNvbnRlbnR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIm1zZy10ZXh0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcIm9wdGlvbnMtYXJlYVwiXG4gICAgICAgICAgXSxcbiAgICAgICAgICBcInNob3duXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gIXRoaXMuaXNGaW5pc2hlZH0sXG4gICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge30sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcIm9wdC1jYXJkXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJyZXBlYXRcIjoge1xuICAgICAgICAgICAgICAgIFwiZXhwXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5hY3RpdmVRdWl6LnF1ZXN0aW9uc1t0aGlzLmN1cnJlbnRJbmRleF0ub3B0aW9uc30sXG4gICAgICAgICAgICAgICAgXCJrZXlcIjogXCJpZHhcIixcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwib3B0XCJcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJldmVudHNcIjoge1xuICAgICAgICAgICAgICAgIFwiY2xpY2tcIjogZnVuY3Rpb24gKGV2dCkgeyByZXR1cm4gdGhpcy5oYW5kbGVBbnN3ZXIodGhpcy5vcHQsZXZ0KX1cbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMub3B0LmxhYmVsfVxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJvcHQtbGFiZWxcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfVxuICAgICAgICAgIF1cbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIFwidHlwZVwiOiBcImRpdlwiLFxuICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICBcInJlc3VsdC1jYXJkXCJcbiAgICAgICAgICBdLFxuICAgICAgICAgIFwic2hvd25cIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLmlzRmluaXNoZWR9LFxuICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICBcInR5cGVcIjogXCJkaXZcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHt9LFxuICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgXCJyZXN1bHQtaGVhZGVyXCJcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgXCJjaGlsZHJlblwiOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJ2YWx1ZVwiOiBmdW5jdGlvbiAoKSB7cmV0dXJuIHRoaXMudG90YWxTY29yZX1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwicmVzLXNjb3JlXCJcbiAgICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCJGaW5hbCBTY29yZVwiXG4gICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgICAgICBcInJlcy10YWdcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwidGV4dFwiLFxuICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogZnVuY3Rpb24gKCkge3JldHVybiB0aGlzLnJlc3VsdERhdGEudGl0bGV9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInJlcy10aXRsZVwiXG4gICAgICAgICAgICAgIF1cbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgXCJhdHRyXCI6IHtcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5yZXN1bHREYXRhLmRlc2N9XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICBcInJlcy1kZXNjXCJcbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicmVzLWFkdmljZVwiXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIFwiY2hpbGRyZW5cIjogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIFwidHlwZVwiOiBcInRleHRcIixcbiAgICAgICAgICAgICAgICAgIFwiYXR0clwiOiB7XG4gICAgICAgICAgICAgICAgICAgIFwidmFsdWVcIjogXCLlu7rorq7vvJpcIlxuICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIFwiY2xhc3NMaXN0XCI6IFtcbiAgICAgICAgICAgICAgICAgICAgXCJhZHZpY2UtdFwiXG4gICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IGZ1bmN0aW9uICgpIHtyZXR1cm4gdGhpcy5yZXN1bHREYXRhLmFkdmljZX1cbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiYWR2aWNlLWNcIlxuICAgICAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgXVxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgXCJ0eXBlXCI6IFwiZGl2XCIsXG4gICAgICAgICAgICAgIFwiYXR0clwiOiB7fSxcbiAgICAgICAgICAgICAgXCJjbGFzc0xpc3RcIjogW1xuICAgICAgICAgICAgICAgIFwicmVzLWJ0bnNcIlxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBcImNoaWxkcmVuXCI6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICBcInR5cGVcIjogXCJ0ZXh0XCIsXG4gICAgICAgICAgICAgICAgICBcImF0dHJcIjoge1xuICAgICAgICAgICAgICAgICAgICBcInZhbHVlXCI6IFwi6L+U5Zue6aaW6aG1XCJcbiAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBcImNsYXNzTGlzdFwiOiBbXG4gICAgICAgICAgICAgICAgICAgIFwiYnRuLWJhY2tcIlxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICAgIFwiZXZlbnRzXCI6IHtcbiAgICAgICAgICAgICAgICAgICAgXCJjbGlja1wiOiBcImdvSG9tZVwiXG4gICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICBdXG4gICAgICAgICAgICB9XG4gICAgICAgICAgXVxuICAgICAgICB9XG4gICAgICBdXG4gICAgfVxuICBdXG59IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIlxudmFyICRhcHBfc2NyaXB0JCA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc2NyaXB0LWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvcGFja2FnZXIvbGliL2xvYWRlcnMvbW9kdWxlLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzP2N3ZD0vVXNlcnMvd2pmL0Rlc2t0b3AvWUxUL3F1aWNrLWFwcC93ZWF0aGVyL3dlYXRoZXImY2FjaGVEaXJlY3RvcnkmcGx1Z2luc1tdPS9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9iYWJlbC1wbHVnaW4tanN4LmpzJmNvbW1lbnRzPWZhbHNlJmNvbmZpZ0ZpbGU9L0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9wYWNrYWdlci9iYWJlbC5jb25maWcuanMhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvYWNjZXNzLWxvYWRlci5qcyEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXNjcmlwdCEuL2luZGV4LnV4P3V4VHlwZT1wYWdlXCIpXG4kYXBwX2RlZmluZSQoJ0BhcHAtY29tcG9uZW50L2luZGV4JywgW10sIGZ1bmN0aW9uKCRhcHBfcmVxdWlyZSQsICRhcHBfZXhwb3J0cyQsICRhcHBfbW9kdWxlJCkge1xuICAgICAkYXBwX3NjcmlwdCQoJGFwcF9tb2R1bGUkLCAkYXBwX2V4cG9ydHMkLCAkYXBwX3JlcXVpcmUkKVxuICAgICAgICBpZiAoJGFwcF9leHBvcnRzJC5fX2VzTW9kdWxlICYmICRhcHBfZXhwb3J0cyQuZGVmYXVsdCkge1xuICAgICAgICAgICRhcHBfbW9kdWxlJC5leHBvcnRzID0gJGFwcF9leHBvcnRzJC5kZWZhdWx0XG4gICAgICAgIH1cbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy50ZW1wbGF0ZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvdGVtcGxhdGUtbG9hZGVyLmpzIS4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uLy4uL0FwcGxpY2F0aW9ucy/lv6vlupTnlKjlvIDlj5Hlt6XlhbcuYXBwL0NvbnRlbnRzL1Jlc291cmNlcy9hcHAvZXh0ZW5zaW9ucy9oYXAtZGVidWdnZXIvbm9kZV9tb2R1bGVzL0BoYXAtdG9vbGtpdC9kc2wteHZtL2xpYi9sb2FkZXJzL2ZyYWdtZW50LWxvYWRlci5qcz9pbmRleD0wJnR5cGU9dGVtcGxhdGUhLi9pbmRleC51eD91eFR5cGU9cGFnZSZcIilcbiAgICAkYXBwX21vZHVsZSQuZXhwb3J0cy5zdHlsZSA9IHJlcXVpcmUoXCIhLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vLi4vQXBwbGljYXRpb25zL+W/q+W6lOeUqOW8gOWPkeW3peWFty5hcHAvQ29udGVudHMvUmVzb3VyY2VzL2FwcC9leHRlbnNpb25zL2hhcC1kZWJ1Z2dlci9ub2RlX21vZHVsZXMvQGhhcC10b29sa2l0L2RzbC14dm0vbGliL2xvYWRlcnMvc3R5bGUtbG9hZGVyLmpzP2luZGV4PTAmdHlwZT1zdHlsZSEuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9BcHBsaWNhdGlvbnMv5b+r5bqU55So5byA5Y+R5bel5YW3LmFwcC9Db250ZW50cy9SZXNvdXJjZXMvYXBwL2V4dGVuc2lvbnMvaGFwLWRlYnVnZ2VyL25vZGVfbW9kdWxlcy9AaGFwLXRvb2xraXQvZHNsLXh2bS9saWIvbG9hZGVycy9mcmFnbWVudC1sb2FkZXIuanM/aW5kZXg9MCZ0eXBlPXN0eWxlIS4vaW5kZXgudXg/dXhUeXBlPXBhZ2VcIilcbn0pO1xuJGFwcF9ib290c3RyYXAkKCdAYXBwLWNvbXBvbmVudC9pbmRleCcseyBwYWNrYWdlclZlcnNpb246IFFVSUNLQVBQX1RPT0xLSVRfVkVSU0lPTiB9KTsiXSwibmFtZXMiOlsiZGF0YSIsInN0YXRlIiwiY3VycmVudEluZGV4IiwidG90YWxTY29yZSIsImlzRmluaXNoZWQiLCJhY3RpdmVRdWl6IiwiY2hhdEhpc3RvcnkiLCJyZXN1bHREYXRhIiwicXVpekxpc3QiLCJjYXRlZ29yeSIsInF1ZXN0aW9ucyIsInRleHQiLCJvcHRpb25zIiwibGFiZWwiLCJzY29yZSIsInJlc3VsdHMiLCJtaW4iLCJtYXgiLCJ0aXRsZSIsImRlc2MiLCJhZHZpY2UiLCJzdGFydFF1aXoiLCJpbmRleCIsInNlbmRCb3RNc2ciLCJjb250ZW50IiwicHVzaCIsInR5cGUiLCJzY3JvbGxUb0JvdHRvbSIsImhhbmRsZUFuc3dlciIsIm9wdCIsInNldFRpbWVvdXQiLCJsZW5ndGgiLCJmaW5pc2hRdWl6IiwicmVzIiwiZmluZCIsInIiLCJnb0hvbWUiLCIkZWxlbWVudCIsInNjcm9sbFRvIl0sInNvdXJjZVJvb3QiOiIifQ==