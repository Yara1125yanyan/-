window.prototypeData = {
  course: {
    name: "数据库原理及应用",
    project: "人工智能赋能软件工程核心课程“能效并举”高质量发展新范式",
    term: "2026-2027 学年第一学期",
    className: "软件工程 2024 级 3 班",
    students: 86,
    outlineVersion: "V4.0-2026.07",
    activePhase: "大纲已激活，任务发布中",
    coTargets: [
      { id: "CO1", name: "数据库基础概念与模型理解", target: 0.72, actual: 0.78 },
      { id: "CO2", name: "SQL 查询、约束与事务应用", target: 0.70, actual: 0.66 },
      { id: "CO3", name: "数据库设计与规范化能力", target: 0.68, actual: 0.71 },
      { id: "CO4", name: "工程实践、调试与综合应用", target: 0.70, actual: 0.63 }
    ],
    knowledge: ["关系模型", "SQL 查询", "事务并发", "索引优化", "E-R 建模", "范式分解", "触发器", "数据库安全"]
  },
  tasks: [
    {
      id: "T-0721",
      title: "第 4 周 SQL 多表查询与聚合分析",
      type: "理论作业 + SQL 实践",
      status: "评阅复核中",
      due: "2026-09-28 23:59",
      published: "2026-09-21 09:00",
      co: ["CO2", "CO4"],
      progress: 82,
      aiScore: 84,
      risk: "中",
      rules: "选择题 20%，SQL 编写 50%，解释题 20%，规范性 10%"
    },
    {
      id: "T-0803",
      title: "数据库设计综合任务：图书借阅系统",
      type: "项目报告 + 代码提交",
      status: "待发布",
      due: "2026-10-18 23:59",
      published: "草稿",
      co: ["CO3", "CO4"],
      progress: 36,
      aiScore: 0,
      risk: "低",
      rules: "E-R 模型 30%，关系模式 30%，SQL 脚本 25%，报告说明 15%"
    }
  ],
  submissions: [
    { name: "陈思雨", id: "2024210312", score: 88, ai: 86, final: 88, risk: "低", status: "已确认", weak: "事务隔离级别" },
    { name: "小明", id: "2024210348", score: 71, ai: 74, final: 72, risk: "中", status: "待复核", weak: "GROUP BY 与 HAVING" },
    { name: "小青", id: "2024210361", score: 93, ai: 91, final: 93, risk: "低", status: "优秀样本", weak: "索引代价估算" },
    { name: "小红", id: "2024210386", score: 59, ai: 63, final: 60, risk: "高", status: "申诉中", weak: "连接查询与子查询" }
  ],
  learningProfile: {
    student: "小明",
    mastery: [
      { label: "关系模型", value: 82 },
      { label: "SQL 查询", value: 61 },
      { label: "事务并发", value: 58 },
      { label: "数据库设计", value: 74 },
      { label: "工程实践", value: 66 }
    ],
    recommendations: [
      "完成 6 道多表聚合查询分层练习，先查看引导提示再提交。",
      "复盘错题本中 HAVING 条件位置错误，系统已生成相似题。",
      "观看事务隔离级别 12 分钟复习资料，并完成 1 次诊断测评。"
    ]
  },
  obeReport: {
    updated: "2026-10-21 18:30",
    overall: 0.695,
    weakCO: ["CO2", "CO4"],
    evidence: ["作业成绩快照", "SQL 在线练习记录", "AI 评阅证据", "教师复核记录", "课程改进纪要"],
    actions: [
      { owner: "课程负责人", action: "调整第 5-6 周 SQL 实践学时，增加聚合查询与事务实验。", status: "待审核" },
      { owner: "普通教师/助教", action: "对 CO2 未达成学生推送个性化测评与强化练习。", status: "执行中" },
      { owner: "AI 系统", action: "更新错题本、知识掌握度与能力画像，生成下轮备课重点。", status: "已生成" }
    ]
  }
};
