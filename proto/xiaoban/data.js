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
  var volunteers = [
    { id: 1, name: "李志远", school: "电子科技大学 · 计算机学院", hours: 36, visits: 18, elders: 11, monthHours: [1, 2, 5, 4] },
    { id: 2, name: "王小萌", school: "电子科技大学 · 生命学院", hours: 28, visits: 14, elders: 8, monthHours: [3, 4, 2, 6] },
    { id: 3, name: "陈亮", school: "四川大学 · 华西护理", hours: 22, visits: 11, elders: 6, monthHours: [2, 2, 4, 3] }
  ];
  var records = [
    { id: 101, date: "2026-04-28", elder: 1, vol: 1, acts: ["文娱活动", "聊天"], dur: 60, barthel: 50, mmse: 22, note: "情绪很好，合唱了两首红歌；起身时需搀扶。" },
    { id: 102, date: "2026-04-27", elder: 2, vol: 2, acts: ["康复训练"], dur: 45, barthel: 55, mmse: 23, note: "表示最近睡眠质量差，夜里醒两三次。" },
    { id: 103, date: "2026-04-26", elder: 3, vol: 3, acts: ["聊天", "心理疏导"], dur: 40, barthel: 30, mmse: 13, note: "回忆起年轻时在纺织厂工作的经历。" },
    { id: 104, date: "2026-04-25", elder: 5, vol: 1, acts: ["散步"], dur: 30, barthel: 40, mmse: 18, note: "午饭只吃了半碗，比上周少。已告知护工。" },
    { id: 105, date: "2026-04-24", elder: 4, vol: 2, acts: ["体育活动", "散步"], dur: 50, barthel: 95, mmse: 29, note: "能独立走完一圈花园。" },
    { id: 106, date: "2026-04-22", elder: 6, vol: 3, acts: ["文娱活动"], dur: 60, barthel: 80, mmse: 27, note: "下象棋，反应比上次快。" }
  ];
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
    for (var k = 0; k <= 4; k++) {
      var v = (max / 4) * k;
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
