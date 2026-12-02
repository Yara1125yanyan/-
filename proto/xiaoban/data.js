// 孝伴 · 示例数据（均为虚构）
window.XB = (function () {
  var BARTHEL = [
    { k: "eat", n: "进食", opts: [0, 5, 10] },
    { k: "bath", n: "洗澡", opts: [0, 5] },
    { k: "groom", n: "修饰（洗漱）", opts: [0, 5] },
    { k: "dress", n: "穿衣", opts: [0, 5, 10] },
    { k: "bowel", n: "大便控制", opts: [0, 5, 10] },
    { k: "bladder", n: "小便控制", opts: [0, 5, 10] },
    { k: "toilet", n: "如厕", opts: [0, 5, 10] },
    { k: "transfer", n: "床椅转移", opts: [0, 5, 10, 15] },
    { k: "walk", n: "平地行走", opts: [0, 5, 10, 15] },
    { k: "stairs", n: "上下楼梯", opts: [0, 5, 10] }
  ];
  var MMSE = [
    { n: "定向力", max: 10, qs: ["今年是哪一年？", "现在是什么季节？", "现在是几月份？", "今天是几号？", "今天是星期几？", "我们现在在哪个省？", "在哪个城市？", "在哪个区 / 县？", "这是什么地方？", "这里是几楼？"] },
    { n: "即刻记忆", max: 3, tip: "“我说三样东西，请您记住并重复：皮球、国旗、树木”", qs: ["皮球", "国旗", "树木"] },
    { n: "注意力与计算", max: 5, tip: "“100 减 7 等于多少？再减 7 呢？”（连续 5 次）", qs: ["93", "86", "79", "72", "65"] },
    { n: "回忆", max: 3, tip: "“刚才让您记住的三样东西，还记得吗？”", qs: ["皮球", "国旗", "树木"] },
    { n: "语言", max: 9, qs: ["（指手表）这是什么？", "（指铅笔）这是什么？", "跟我说：四十四只石狮子", "（出示卡片）请闭上您的眼睛", "三步指令：右手拿纸", "三步指令：对折", "三步指令：放在腿上", "请写一句完整的话", "照样画出两个交叉五边形"] }
  ];
  function barthelLevel(s) {
    if (s >= 100) return { t: "自理", c: "ok" };
    if (s > 60) return { t: "轻度依赖", c: "low" };
    if (s > 40) return { t: "中度依赖", c: "mid" };
    return { t: "重度依赖", c: "high" };
  }
  function mmseLevel(s) {
    if (s >= 27) return { t: "认知正常", c: "ok" };
    if (s >= 21) return { t: "轻度认知障碍", c: "low" };
    if (s >= 10) return { t: "中度认知障碍", c: "mid" };
    return { t: "重度认知障碍", c: "high" };
  }
  var elders = [
    { id: 1, name: "张淑芳", sex: "女", age: 84, room: "202", since: 2024, edu: "初中", barthel: [38, 40, 42, 45, 50], mmse: [18, 19, 20, 21, 22], visits: 12, month: 4, alert: false, note: "左侧肢体活动受限，高血压病史。喜欢唱歌。" },
    { id: 2, name: "李国华", sex: "男", age: 78, room: "105", since: 2023, edu: "高中", barthel: [62, 63, 60, 58, 55], mmse: [25, 24, 24, 23, 23], visits: 9, month: 3, alert: true, note: "糖尿病，近期睡眠较差。" },
    { id: 3, name: "王秀兰", sex: "女", age: 88, room: "310", since: 2022, edu: "小学", barthel: [20, 20, 25, 25, 30], mmse: [12, 12, 13, 12, 13], visits: 15, month: 5, alert: false, note: "长期卧床，需协助翻身。" },
    { id: 4, name: "刘建国", sex: "男", age: 72, room: "118", since: 2025, edu: "大专", barthel: [85, 85, 90, 90, 95], mmse: [28, 28, 29, 28, 29], visits: 6, month: 2, alert: false, note: "术后康复期，恢复良好。" },
    { id: 5, name: "陈桂英", sex: "女", age: 81, room: "207", since: 2024, edu: "初中", barthel: [55, 52, 50, 45, 40], mmse: [22, 21, 20, 19, 18], visits: 10, month: 4, alert: true, note: "近一月饮食减少，需关注。" },
    { id: 6, name: "赵德明", sex: "男", age: 76, room: "112", since: 2025, edu: "高中", barthel: [70, 72, 75, 75, 80], mmse: [26, 26, 27, 27, 27], visits: 7, month: 3, alert: false, note: "轻度帕金森，步态缓慢。" }
  ];

  // 补充示例老人（虚构）
  [["周玉珍","女",86,"215",2023,"小学",[30,32,30,28,28],[15,15,14,14,13],false,"脑卒中后遗症，右侧偏瘫，需轮椅。"],
   ["吴永福","男",80,"121",2024,"初中",[65,66,68,70,70],[24,24,25,25,25],false,"喜欢听川剧，听力稍差，说话需大声。"],
   ["郑秀珍","女",90,"302",2021,"文盲",[15,15,15,10,10],[9,9,8,8,8],true,"长期卧床，近期压疮风险升高。"],
   ["孙立群","男",74,"109",2025,"大专",[90,90,95,95,95],[29,29,29,30,29],false,"髋关节置换术后，恢复较快。"],
   ["钱桂兰","女",83,"209",2023,"小学",[48,50,50,52,55],[19,20,20,21,21],false,"糖尿病，饮食需控糖。爱聊家常。"],
   ["冯国强","男",79,"116",2024,"高中",[72,70,68,65,62],[26,25,25,24,23],true,"近两月步态变差，跌倒一次。"],
   ["何淑英","女",85,"218",2022,"初中",[40,42,45,45,48],[17,18,18,19,19],false,"白内障术后，视力有改善。"],
   ["许建华","男",77,"123",2025,"中专",[80,80,82,85,85],[27,27,28,28,28],false,"爱下象棋，常主动找志愿者对弈。"],
   ["曹凤英","女",87,"305",2022,"小学",[25,25,28,30,30],[14,14,15,15,16],false,"阿尔茨海默病早期，有时记不清家人。"],
   ["彭德胜","男",82,"128",2023,"初中",[58,58,60,60,62],[22,22,22,23,23],false,"慢阻肺，活动后易气喘。"]
  ].forEach(function(a,i){elders.push({id:7+i,name:a[0],sex:a[1],age:a[2],room:a[3],since:a[4],edu:a[5],barthel:a[6],mmse:a[7],visits:5+(i*3)%11,month:1+i%4,alert:a[8],note:a[9]});});
  var volunteers = [
    { id: 1, name: "李志远", school: "电子科技大学 · 计算机学院", hours: 36, visits: 18, elders: 11, monthHours: [1, 2, 5, 4] },
    { id: 2, name: "王小萌", school: "电子科技大学 · 生命学院", hours: 28, visits: 14, elders: 8, monthHours: [3, 4, 2, 6] },
    { id: 3, name: "陈亮", school: "四川大学 · 华西护理", hours: 22, visits: 11, elders: 6, monthHours: [2, 2, 4, 3] }
  ];

  [["赵雨桐","电子科技大学 · 外国语学院"],["刘思远","四川大学 · 公共管理学院"],["黄嘉怡","西南交通大学 · 心理学系"],["周子航","电子科技大学 · 自动化学院"],["林晓","成都中医药大学 · 护理学院"]]
   .forEach(function(a,i){volunteers.push({id:4+i,name:a[0],school:a[1],hours:8+i*5,visits:4+i*2,elders:3+i,monthHours:[i%3,1+i%2,2+i%3,1+i]});});
  var records = [
    { id: 101, date: "2026-04-28", elder: 1, vol: 1, acts: ["文娱活动", "聊天"], dur: 60, barthel: 50, mmse: 22, note: "情绪很好，合唱了两首红歌；起身时需搀扶。" },
    { id: 102, date: "2026-04-27", elder: 2, vol: 2, acts: ["康复训练"], dur: 45, barthel: 55, mmse: 23, note: "表示最近睡眠质量差，夜里醒两三次。" },
    { id: 103, date: "2026-04-26", elder: 3, vol: 3, acts: ["聊天", "心理疏导"], dur: 40, barthel: 30, mmse: 13, note: "回忆起年轻时在纺织厂工作的经历。" },
    { id: 104, date: "2026-04-25", elder: 5, vol: 1, acts: ["散步"], dur: 30, barthel: 40, mmse: 18, note: "午饭只吃了半碗，比上周少。已告知护工。" },
    { id: 105, date: "2026-04-24", elder: 4, vol: 2, acts: ["体育活动", "散步"], dur: 50, barthel: 95, mmse: 29, note: "能独立走完一圈花园。" },
    { id: 106, date: "2026-04-22", elder: 6, vol: 3, acts: ["文娱活动"], dur: 60, barthel: 80, mmse: 27, note: "下象棋，反应比上次快。" }
  ];

  (function(){
    var acts=["聊天","文娱活动","体育活动","散步","康复训练","心理疏导"];
    var notes=["精神状态不错，主动聊起孙子的近况。","午睡后有些烦躁，陪着散步后平静下来。","康复操能完成大部分动作，右手抓握仍较弱。","今天食欲一般，只喝了半碗粥，已告知护工。","下棋时反应快，连赢两盘，很开心。","说腰有点疼，翻身时需协助。","一起唱了《南泥湾》，跟着打拍子。","对新来的志愿者有点拘谨，聊了半小时后放松。","认出了上次来的志愿者，叫得出名字。","午饭后血糖偏高，护工已记录。"];
    var id=107, seed=7;
    function rnd(n){seed=(seed*9301+49297)%233280;return Math.floor(seed/233280*n);}
    for(var d=21;d>=1;d--){
      var cnt=1+rnd(2);
      for(var k=0;k<cnt;k++){
        var e=elders[rnd(elders.length)], v=volunteers[rnd(volunteers.length)];
        var a1=acts[rnd(acts.length)], a2=acts[rnd(acts.length)];
        records.push({id:id++,date:"2026-04-"+(d<10?"0"+d:d),elder:e.id,vol:v.id,acts:a1===a2?[a1]:[a1,a2],dur:[30,40,45,60,90][rnd(5)],barthel:e.barthel[4],mmse:e.mmse[4],note:notes[rnd(notes.length)]});
      }
    }
    for(var m=1;m<=3;m++){for(var j=0;j<6;j++){var e2=elders[rnd(elders.length)],v2=volunteers[rnd(volunteers.length)];records.push({id:id++,date:"2026-0"+m+"-"+(10+rnd(18)),elder:e2.id,vol:v2.id,acts:[acts[rnd(acts.length)]],dur:[30,45,60][rnd(3)],barthel:e2.barthel[m],mmse:e2.mmse[m],note:notes[rnd(notes.length)]});}}
    elders.forEach(function(e,i){var n=records.filter(function(r){return r.elder===e.id;}).length;for(var k=n;k<3;k++){var v=volunteers[rnd(volunteers.length)];records.push({id:id++,date:"2026-0"+(4-k)+"-"+(12+(i*3+k*5)%16),elder:e.id,vol:v.id,acts:[acts[rnd(acts.length)]],dur:[30,45,60][rnd(3)],barthel:e.barthel[4-k],mmse:e.mmse[4-k],note:notes[rnd(notes.length)]});}});
    records.sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:a.id-b.id;});
  })();
  function last(a) { return a[a.length - 1]; }
  function elder(id) { return elders.filter(function (e) { return e.id === id; })[0]; }
  function vol(id) { return volunteers.filter(function (v) { return v.id === id; })[0]; }
  function lineChart(series, opts) {
    opts = opts || {};
    var W = opts.w || 520, H = opts.h || 200, P = { l: 34, r: 12, t: 14, b: 26 };
    var max = opts.max || 100, labels = opts.labels || ["12月", "1月", "2月", "3月", "4月"];
    var iw = W - P.l - P.r, ih = H - P.t - P.b, n = labels.length;
    var x = function (i) { return P.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1)); };
    var y = function (v) { return P.t + ih - (ih * v) / max; };
    var g = "";
    var dv = opts.div || 4;
    for (var k = 0; k <= dv; k++) {
      var v = (max / dv) * k;
      g += '<line x1="' + P.l + '" x2="' + (W - P.r) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#E6EBE6"/>';
      g += '<text x="' + (P.l - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#8A968F">' + Math.round(v) + "</text>";
    }
    labels.forEach(function (l, i) { g += '<text x="' + x(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="#8A968F">' + l + "</text>"; });
    series.forEach(function (s) {
      var pts = s.data.map(function (v, i) { return x(i) + "," + y(v); }).join(" ");
      if (s.area) g += '<polygon points="' + P.l + "," + y(0) + " " + pts + " " + x(n - 1) + "," + y(0) + '" fill="' + s.color + '" opacity=".10"/>';
      g += '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.2" stroke-linejoin="round"/>';
      s.data.forEach(function (v, i) {
        var lastPt = i === s.data.length - 1;
        g += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="' + (lastPt ? 4 : 2.5) + '" fill="' + (lastPt ? s.color : "#fff") + '" stroke="' + s.color + '" stroke-width="1.6"/>';
      });
    });
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img">' + g + "</svg>";
  }
  return { BARTHEL: BARTHEL, MMSE: MMSE, barthelLevel: barthelLevel, mmseLevel: mmseLevel, elders: elders, volunteers: volunteers, records: records, last: last, elder: elder, vol: vol, lineChart: lineChart };
})();
