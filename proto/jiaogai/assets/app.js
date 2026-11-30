(function(){var m={};try{var t="__t";window.localStorage.setItem(t,t);window.localStorage.removeItem(t);}catch(e){try{Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}}}});}catch(_){}}try{var b=document.body,U={student:"小明",teacher:"教师A",leader:"小红",assistant:"小刚",admin:"教务管理员"};if(b&&b.dataset.allowedRoles){var al=b.dataset.allowedRoles.split(","),r=localStorage.getItem("currentRole");if(!r||al.indexOf(r)<0){localStorage.setItem("currentRole",al[0]);localStorage.setItem("currentUser",U[al[0]]||"");}}}catch(_){}})();
(function () {
  const rolePages = {
    student: "student.html",
    teacher: "teacher.html",
    leader: "leader.html",
    assistant: "assistant.html",
    admin: "admin.html"
  };

  const roleLabels = {
    student: "学生",
    teacher: "普通教师",
    leader: "课程负责人",
    assistant: "助教",
    admin: "管理员"
  };

  const detailTemplates = {
    "student-submit": ["作业提交详情", "作业要求、附件、SQL在线练习记录、诚信确认、提交时间线。"],
    "student-review": ["批阅结果详情", "AI 初评、教师确认、扣分点、错题解析和推荐练习。"],
    "student-exam": ["考试成绩详情", "考试记录、小题得分、知识点得分、CO 得分和教师确认状态。"],
    "student-material": ["课程资料详情", "预习资料、复习资料、思维导图和学习进度。"],
    "coding-run": ["SQL在线练习测试结果", "测试用例、错误分析、AI 引导式调试提示和提交记录。"],
    "teacher-publish": ["作业发布配置", "题目、CO、思政元素、截止时间、评分规则和发布状态。"],
    "teacher-export": ["提交与检测详情", "学生提交、附件、异常检测、复核状态和导出字段。"],
    "teacher-ocr": ["Kimi OCR 识别结果", "纸面试卷、识别文本、小题定位、置信度和低置信标注。"],
    "teacher-exam": ["考试测评详情", "考试安排、考试范围、试卷处理、评阅进度和成绩发布状态。"],
    "teacher-exam-publish": ["考试发布配置", "考试名称、时间、范围、CO 映射、反馈规则和发布状态。"],
    "teacher-exam-result": ["考试成绩发布", "考试成绩、小题得分、知识点掌握、教师确认和学生端反馈状态。"],
    "teacher-exam-score": ["考试小题复核", "OCR 结果、AI 初评分、小题得分、教师复核和修正理由。"],
    "teacher-student": ["学生学情详情", "作业、练习、SQL在线练习、知识雷达和风险标记。"],
    "teacher-score": ["教师复核评分", "AI 初评仅供参考，最终成绩由教师确认。"],
    "leader-confirm": ["负责人确认", "大纲、CO 映射、OBE 报告、认证归档和改进方案确认。"],
    "assistant-pack": ["复核准备包", "助教整理异常、附件、OCR 低置信项后提交给教师。"],
    "admin-config": ["后台配置详情", "账号导入、权限矩阵、课程配置、模型服务、日志和备份。"],
    "obe-export": ["OBE 材料导出", "小题得分、知识点得分、CO 达成、证据清单和负责人确认状态。"],
    "common-profile": ["个人中心", "头像、昵称、基础信息、邮箱、手机号和密码修改。"],
    "common-message": ["消息通知", "作业通知、测评通知、批阅结果通知和系统通知。"],
    "common-feedback": ["帮助与反馈", "使用帮助、问题反馈工单和 AI 客服。"]
  };

  const detailBodies = {
    "student-submit": `<div class="detail-section"><h4>作业提交</h4><p class="muted">保存草稿或最终提交后，系统记录附件、诚信确认和 SQL 在线练习记录。</p><div class="audit-line"><span>本次处理</span><strong>学生提交 → AI 初评</strong></div><div class="audit-line"><span>下一步</span><strong>等待批阅反馈</strong></div></div>`,
    "student-review": `<div class="detail-section"><h4>批阅反馈</h4><p class="muted">展示系统反馈、教师确认分、扣分点和推荐练习；有疑问可进入复核申请。</p><div class="audit-line"><span>成绩来源</span><strong>AI 初评 + 教师复核</strong></div><div class="audit-line"><span>下一步</span><strong>查看结果 / 申请复核 / 进入练习</strong></div></div>`,
    "student-exam": `<div class="detail-section"><h4>考试概览</h4><p class="muted">期中模拟测评 · 10-15 14:00 · 已反馈</p><div class="audit-line"><span>本次成绩</span><strong>82 / 100</strong></div><div class="audit-line"><span>班级均分</span><strong>78 / 100</strong></div><div class="audit-line"><span>班级排名</span><strong>前 30%</strong></div><div class="audit-line"><span>教师确认</span><strong>已确认</strong></div><div class="audit-line"><span>反馈状态</span><strong>已发布</strong></div></div><div class="detail-section"><h4>知识点得分</h4><div class="ability-list"><div class="ability-row"><div><strong>SQL 应用</strong><span>聚合与子查询</span></div><b>70%</b><div class="bar" data-bar="70"></div></div><div class="ability-row"><div><strong>查询设计</strong><span>连接与条件过滤</span></div><b>66%</b><div class="bar" data-bar="66"></div></div><div class="ability-row"><div><strong>事务与并发</strong><span>隔离级别判断</span></div><b>74%</b><div class="bar" data-bar="74"></div></div><div class="ability-row"><div><strong>数据库设计</strong><span>E-R 与规范化</span></div><b>78%</b><div class="bar" data-bar="78"></div></div></div></div><div class="detail-section"><h4>小题得分</h4><div class="table-wrap compact"><table><thead><tr><th>题号</th><th>知识点</th><th>得分</th><th>结论</th></tr></thead><tbody><tr><td>第 2 题</td><td>SQL 应用</td><td>9 / 12</td><td><span class="risk mid">建议练习</span></td></tr><tr><td>第 5 题</td><td>事务隔离</td><td>10 / 12</td><td><span class="risk low">掌握</span></td></tr><tr><td>第 7 题</td><td>查询设计</td><td>6 / 12</td><td><span class="risk high">薄弱</span></td></tr></tbody></table></div></div><div class="detail-section"><h4>CO 达成</h4><div class="table-wrap compact"><table><thead><tr><th>CO</th><th>达成度</th><th>状态</th></tr></thead><tbody><tr><td>CO2 查询设计</td><td>66%</td><td><span class="risk mid">待加强</span></td></tr><tr><td>CO4 工程调试</td><td>76%</td><td><span class="risk low">达成</span></td></tr></tbody></table></div></div><div class="detail-section"><h4>下一步建议</h4><p class="muted">先完成聚合查询专项练习，再复盘第 7 题错因；对成绩有疑问可提交复核申请。</p><div class="action-bar"><button class="btn" data-close-drawer>知道了</button><button class="btn ghost" data-panel-group="student-exam" data-panel-target="exam-appeal" data-close-drawer>申请复核</button></div></div>`,
    "teacher-publish": `<div class="detail-section"><h4>作业发布</h4><p class="muted">配置题目、CO、思政元素、截止时间和评分规则，发布后学生端收到作业通知。</p><div class="audit-line"><span>本次处理</span><strong>教师发布 → 学生提交</strong></div><div class="audit-line"><span>流转结果</span><strong>进入提交跟踪和 AI 初评</strong></div></div>`,
    "teacher-export": `<div class="detail-section"><h4>提交与检测</h4><p class="muted">汇总本课程班级提交、附件、异常检测和复核状态，用于进入作业复核或导出课程数据。</p><div class="audit-line"><span>本次处理</span><strong>查看明细 / 导出 / 作业复核</strong></div><div class="audit-line"><span>下一步</span><strong>AI 初评与教师复核</strong></div></div>`,
    "teacher-ocr": `<div class="detail-section"><h4>OCR 核对</h4><p class="muted">纸面试卷低置信项由教师最终核对，助教只负责整理低置信材料和证据。</p><div class="audit-line"><span>当前状态</span><strong>6 题待核对</strong></div><div class="audit-line"><span>处理人</span><strong>普通教师</strong></div></div>`,
    "teacher-exam": `<div class="detail-section"><h4>考试测评</h4><p class="muted">教师可查看考试安排、试卷处理、OCR 核对、考试复核进度和成绩发布状态。</p><div class="audit-line"><span>当前考试</span><strong>期中试卷 A</strong></div><div class="audit-line"><span>处理状态</span><strong>6 道 OCR 低置信题待核对</strong></div><div class="audit-line"><span>下一步</span><strong>考试复核 / 确认成绩 / 发布反馈</strong></div></div>`,
    "teacher-exam-publish": `<div class="detail-section"><h4>考试内容详情</h4><p class="muted">事务章节随堂测 · 2026-10-08 19:30 · 待发布</p><div class="detail-section"><h4>已上传文件</h4><div class="audit-line"><span>试卷模板</span><strong>exam-template-事务随堂测.pdf</strong></div><div class="audit-line"><span>评分细则</span><strong>rubric-CO2-CO3.docx</strong></div><div class="audit-line"><span>答题卡</span><strong>answer-sheet-A.pdf</strong></div></div><div class="detail-section"><h4>内容分布</h4><div class="table-wrap compact"><table><thead><tr><th>模块</th><th>题量</th><th>分值</th><th>占比</th></tr></thead><tbody><tr><td>并发控制</td><td>6 题</td><td>36 分</td><td>36%</td></tr><tr><td>隔离级别</td><td>8 题</td><td>44 分</td><td>44%</td></tr><tr><td>异常场景分析</td><td>4 题</td><td>20 分</td><td>20%</td></tr></tbody></table></div></div><div class="detail-section"><h4>难度分布</h4><div class="ability-list"><div class="ability-row"><div><strong>基础</strong><span>概念与判断</span></div><b>40%</b><div class="bar" data-bar="40"></div></div><div class="ability-row"><div><strong>中等</strong><span>场景应用</span></div><b>40%</b><div class="bar" data-bar="40"></div></div><div class="ability-row"><div><strong>提高</strong><span>综合设计</span></div><b>20%</b><div class="bar" data-bar="20"></div></div></div></div><div class="action-bar"><button class="btn" data-confirm="#teacherExamPublishDetailStatus" data-done-text="考试已发布">确认发布</button></div><p id="teacherExamPublishDetailStatus" class="muted">等待发布。</p></div>`,
    "teacher-exam-result": `<div class="detail-section"><h4>考试成绩发布</h4><p class="muted">确认考试成绩后，同步学生端成绩详情、知识诊断和 OBE 汇总。</p><div class="audit-line"><span>考试</span><strong>第 4 章测评</strong></div><div class="audit-line"><span>均分</span><strong>78</strong></div><div class="audit-line"><span>待确认</span><strong>6 份</strong></div><div class="action-bar"><button class="btn" data-confirm="#teacherExamResultDetailStatus" data-done-text="成绩已发布">发布成绩</button></div><p id="teacherExamResultDetailStatus" class="muted">等待教师确认。</p></div>`,
    "teacher-exam-score": `<div class="detail-section"><h4>考试小题复核</h4><p class="muted">结合 OCR 识别结果、AI 初评分和评分细则，教师逐题确认最终得分。</p><div class="field-list"><div class="field-row"><span class="field-label">题号</span><span class="field-box outline">第 2 题</span></div><div class="field-row"><span class="field-label">AI 初评分</span><span class="field-box outline">8 / 12</span></div><div class="field-row"><span class="field-label">教师复核分</span><span class="field-box outline">9 / 12</span></div><div class="field-row"><span class="field-label">修正理由</span><span class="field-box outline">过程步骤补充有效</span></div><div class="field-row"><span class="field-label">复核状态</span><span class="field-box outline" id="teacherExamScoreDetailStatus">待确认</span></div></div><div class="action-bar center"><button class="btn" data-confirm="#teacherExamScoreDetailStatus" data-done-text="考试小题已确认">确认复核</button></div></div>`,
    "teacher-student": `<div class="detail-section"><h4>班级学情</h4><p class="muted">汇总任课班级的学习画像、风险标签和干预记录，用于反馈与备课调整。</p><div class="audit-line"><span>数据范围</span><strong>任课班级</strong></div><div class="audit-line"><span>下一步</span><strong>发布反馈或调整备课</strong></div></div>`,
    "teacher-score": `<div class="detail-section"><h4>人工复核</h4><p class="muted">AI 初评仅作建议，教师逐题确认分数并填写修正理由，确认后生成学生反馈和 OBE 汇总。</p><div class="form-grid"><label>教师复核分<input value="12 / 15"></label><label>修正理由<input value="过程说明补充有效"></label><label>复核状态<input id="teacherScoreDetailStatus" value="待确认"></label></div><div class="action-bar"><button class="btn" data-confirm="#teacherScoreDetailStatus" data-done-text="教师已确认">确认复核</button></div></div>`,
    "assistant-pack": `<div class="detail-section"><h4>复核准备包</h4><p class="muted">核对附件、标注异常、整理低置信项和相似片段，形成教师复核材料。</p><div class="audit-line"><span>本次处理</span><strong>提交跟踪 → 异常整理</strong></div><div class="audit-line"><span>流转结果</span><strong>提交给普通教师</strong></div></div>`,
    "leader-confirm": `<div class="detail-section"><h4>负责人确认</h4><p class="muted">确认课程大纲、CO 映射、OBE 达成和持续改进结论。</p><div class="audit-line"><span>证据来源</span><strong>教师确认成绩与课程汇总</strong></div><div class="audit-line"><span>流转结果</span><strong>OBE 结论 / 改进方案</strong></div></div>`,
    "obe-export": `<div class="detail-section"><h4>OBE 材料</h4><p class="muted">材料包包含成绩快照、CO 达成表、试卷分析和持续改进方案，由负责人确认、管理员归档审计。</p><div class="audit-line"><span>证据完整性</span><strong>5 / 7</strong></div><div class="audit-line"><span>下一步</span><strong>补齐后归档</strong></div></div>`,
    "admin-config": `<div class="detail-section"><h4>后台配置详情</h4><p class="muted">维护账号、权限矩阵、课程配置、模型策略、日志和备份记录。</p><div class="audit-line"><span>本次处理</span><strong>配置 / 排查 / 归档 / 审计</strong></div><div class="audit-line"><span>流转结果</span><strong>策略生效并写入操作日志</strong></div></div>`
  };

  function currentRole() {
    return localStorage.getItem("currentRole");
  }

  function activateView(group, target, clicked) {
    if (!group || !target) return;
    document.querySelectorAll(`[data-view-group="${group}"]`).forEach((view) => {
      if (view.hasAttribute("data-view")) {
        view.classList.toggle("active", view.dataset.view === target);
      }
    });
    document.querySelectorAll(`[data-view-target][data-view-group="${group}"]`).forEach((item) => {
      item.classList.toggle("active", item === clicked || item.dataset.viewTarget === target);
    });
  }

  function activateHashView() {
    const target = location.hash.replace("#", "");
    if (!target) return;
    const view = document.querySelector(`[data-view="${target}"]`);
    if (view) activateView(view.dataset.viewGroup, target);
  }

  function setupAuthState() {
    const allowed = document.body.dataset.allowedRoles;
    const role = currentRole();
    if (allowed && (!role || !allowed.split(",").includes(role))) {
      const main = document.querySelector(".main") || document.body;
      main.innerHTML = `<section class="content"><div class="card auth-card"><span class="risk mid">未登录或角色不匹配</span><h1>请使用对应角色登录</h1><p>当前页面允许角色：${allowed.split(",").map((item) => roleLabels[item] || item).join(" / ")}</p><a class="btn" href="login.html">返回登录</a></div></section>`;
      return false;
    }
    document.querySelectorAll("[data-current-user]").forEach((node) => {
      node.textContent = localStorage.getItem("currentUser") || node.textContent || "未登录";
    });
    document.querySelectorAll("[data-current-role]").forEach((node) => {
      node.textContent = roleLabels[role] || node.textContent || "访客";
    });
    return true;
  }

  function setupLogin() {
    const roleInput = document.querySelector("[data-role-input]");
    const accountInput = document.querySelector("[data-login-account]");
    if (!roleInput) return;
    const sync = () => {
      const option = roleInput.selectedOptions[0];
      localStorage.setItem("currentRole", option.value);
      localStorage.setItem("currentUser", option.dataset.user || roleLabels[option.value] || "");
      if (accountInput && option.dataset.account) accountInput.value = option.dataset.account;
    };
    roleInput.addEventListener("change", sync);
    document.querySelectorAll("[data-login]").forEach((button) => {
      button.addEventListener("click", () => {
        sync();
        location.href = rolePages[roleInput.value] || "student.html";
      });
    });
    sync();
  }

  function setupLogout() {
    document.querySelectorAll("[data-logout]").forEach((button) => {
      button.addEventListener("click", () => {
        localStorage.removeItem("currentRole");
        localStorage.removeItem("currentUser");
        location.href = "login.html";
      });
    });
  }

  function setupWorkbenchLinks() {
    document.querySelectorAll("[data-return-workbench]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const role = currentRole();
        if (role && rolePages[role]) {
          event.preventDefault();
          location.href = rolePages[role];
        }
      });
    });
  }

  function setupNavigation(scope = document) {
    scope.querySelectorAll("[data-nav-parent]").forEach((button) => {
      button.addEventListener("click", () => {
        button.closest(".nav-group")?.classList.toggle("collapsed");
      });
    });
    scope.querySelectorAll("[data-view-target]").forEach((button) => {
      if (button.dataset.boundView) return;
      button.dataset.boundView = "1";
      button.addEventListener("click", () => activateView(button.dataset.viewGroup || document.body.dataset.page, button.dataset.viewTarget, button));
    });
  }

  function activatePanel(group, target, clicked) {
    if (!group || !target) return;
    document.querySelectorAll(`[data-panel-group="${group}"][data-panel]`).forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
    document.querySelectorAll(`[data-panel-group="${group}"][data-panel-target]`).forEach((item) => {
      item.classList.toggle("active", item === clicked || item.dataset.panelTarget === target);
    });
    const activePanel = document.querySelector(`[data-panel-group="${group}"][data-panel="${target}"]`);
    activePanel?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setupPanels(scope = document) {
    scope.querySelectorAll("[data-panel-target]").forEach((button) => {
      if (button.dataset.boundPanel) return;
      button.dataset.boundPanel = "1";
    button.addEventListener("click", () => {
      activatePanel(button.dataset.panelGroup || document.body.dataset.page || "default", button.dataset.panelTarget, button);
      if (button.closest("[data-detail-drawer]")) closeDetailDrawer();
    });
  });
}

  function ensureDetailDrawer() {
    let drawer = document.querySelector("[data-detail-drawer]");
    if (drawer) return drawer;
    drawer = document.createElement("aside");
    drawer.className = "drawer drawer-wide";
    drawer.setAttribute("data-detail-drawer", "");
    drawer.innerHTML = `<div class="section-head"><div><h2 data-detail-title>详情</h2><p data-detail-subtitle></p></div><button class="btn secondary" data-close-drawer>关闭</button></div><div data-detail-body></div>`;
    document.body.appendChild(drawer);
    drawer.querySelector("[data-close-drawer]").addEventListener("click", closeDetailDrawer);
    return drawer;
  }

  function closeDetailDrawer() {
    document.querySelector("[data-detail-drawer]")?.classList.remove("open");
    document.body.classList.remove("drawer-open");
  }

  function openDetail(key) {
    const drawer = ensureDetailDrawer();
    const [title, subtitle] = detailTemplates[key] || ["业务详情", "当前操作的详情、表单、状态和处理记录。"];
    drawer.querySelector("[data-detail-title]").textContent = title;
    drawer.querySelector("[data-detail-subtitle]").textContent = subtitle;
    drawer.querySelector("[data-detail-body]").innerHTML = detailBodies[key] || `<div class="detail-section"><h4>${title}</h4><p class="muted">${subtitle}</p><div class="action-bar"><button class="btn" data-confirm="#detailStatus" data-done-text="已完成">确认</button><button class="btn secondary" data-status-cycle="待处理|处理中|已完成">待处理</button></div><p id="detailStatus" class="muted">等待操作。</p></div>`;
    document.body.classList.add("drawer-open");
    drawer.classList.add("open");
    bindDynamic(drawer);
  }

  function setupDetails(scope = document) {
    scope.querySelectorAll("[data-detail]:not([data-open-view])").forEach((button) => {
      if (button.dataset.boundDetail) return;
      button.dataset.boundDetail = "1";
      button.addEventListener("click", () => openDetail(button.dataset.detail));
    });
    scope.querySelectorAll("[data-open-view]").forEach((button) => {
      if (button.dataset.boundOpenView) return;
      button.dataset.boundOpenView = "1";
      button.addEventListener("click", () => {
        const [group, target] = button.dataset.openView.split(":");
        activateView(group, target, button);
      });
    });
  }

  function setupActions(scope = document) {
    scope.querySelectorAll("[data-confirm]").forEach((button) => {
      if (button.dataset.boundConfirm) return;
      button.dataset.boundConfirm = "1";
      button.addEventListener("click", () => {
        const target = document.querySelector(button.dataset.confirm);
        const done = button.dataset.doneText || "已完成";
        if (target) {
          if ("value" in target) target.value = done;
          else target.textContent = button.dataset.message || done;
        }
        button.textContent = done;
        button.classList.add("is-done");
      });
    });
    scope.querySelectorAll("[data-status-cycle]").forEach((button) => {
      if (button.dataset.boundStatus) return;
      button.dataset.boundStatus = "1";
      const states = button.dataset.statusCycle.split("|");
      button.addEventListener("click", () => {
        const index = states.indexOf(button.textContent.trim());
        button.textContent = states[(index + 1) % states.length] || states[0];
      });
    });
  }

  function setupAssistant() {
    const panel = document.querySelector(".assistant-panel");
    document.querySelectorAll("[data-ai-toggle]").forEach((button) => {
      button.addEventListener("click", () => panel?.classList.toggle("open"));
    });
    document.querySelectorAll("[data-ai-send]").forEach((button) => {
      button.addEventListener("click", () => {
        const input = document.querySelector("[data-ai-input]");
        const log = document.querySelector("[data-ai-log]");
        if (!input || !log) return;
        log.insertAdjacentHTML("beforeend", `<div class="chat-line user">${input.value}</div><div class="chat-line ai">AI学习助手已生成学习提示，可用于概念解释、错题定位和练习建议，最终评价以课程发布结果为准。</div>`);
        log.scrollTop = log.scrollHeight;
      });
    });
  }

  function setupSupportService() {
    const roleAnswers = {
      student: {
        default: "我可以处理账号、作业提交、批阅结果、消息通知等学习端常见问题；复杂问题建议转为反馈工单。",
        rules: [
          [["账号", "登录", "邮箱", "手机"], "账号类问题可先检查个人中心的手机号、邮箱和登录状态；仍异常时提交反馈工单。"],
          [["提交", "作业", "附件"], "作业提交请确认附件、诚信声明、截止时间和提交状态，最终提交后可查看批阅结果。"],
          [["批阅", "成绩", "复核"], "作业批阅结果在我的作业页查看；考试成绩有疑问时，可进入考试结果页提交复核申请。"],
          [["通知", "消息"], "消息通知会展示作业、测评、批阅和系统提醒，可在侧边栏消息通知中查看。"]
        ]
      },
      teacher: {
        default: "我可以协助排查作业发布、AI 初评、人工复核、成绩确认和通知问题。",
        rules: [
          [["账号", "登录", "邮箱", "手机"], "教师账号问题可先在个人中心确认邮箱、手机号和密码状态，仍异常时提交反馈工单。"],
          [["发布", "作业", "截止", "评分"], "作业发布请检查题目、CO、思政元素、截止时间和评分规则，发布后学生端会收到通知。"],
          [["批阅", "复核", "成绩"], "作业批阅请在作业管理中查看提交检测、AI 初评和教师复核；考试评分请在考试测评中完成 OCR 核对、逐题复核和成绩发布。"],
          [["OCR", "试卷"], "纸面试卷 OCR 低置信题需要教师核对，可在考试测评页查看详情。"],
          [["通知", "消息"], "教师通知按作业、测评、批阅结果和系统分类，可直接跳转到对应业务页。"]
        ]
      },
      assistant: {
        default: "我可以协助排查提交跟踪、附件核对、异常标注、学生沟通和复核包问题。",
        rules: [
          [["账号", "权限", "登录"], "助教账号或权限异常时，先确认个人中心信息和系统通知，再提交反馈工单。"],
          [["附件", "提交", "缺交"], "提交跟踪页可核对附件完整性和 iCoding 同步情况，异常项可加入复核包。"],
          [["复核包", "复核", "标注"], "复核准备包用于整理异常、低置信项和相似片段，提交后由普通教师最终处理。"],
          [["沟通", "提醒", "补交"], "学生沟通页可发送补交提醒并记录回执，助教不做最终成绩判断。"],
          [["通知", "消息"], "助教通知聚合缺交、OCR、复核包和系统权限提醒。"]
        ]
      },
      leader: {
        default: "我可以协助排查大纲确认、CO 达成、OBE 归档、持续改进和通知问题。",
        rules: [
          [["账号", "登录", "邮箱", "手机"], "负责人账号问题可在个人中心检查绑定信息，认证提醒依赖邮箱和手机号。"],
          [["大纲", "映射", "CO"], "课程大纲页用于确认 AI 解析后的 CO、知识点和思政映射，确认后进入教学执行。"],
          [["OBE", "达成", "报告", "归档"], "OBE 认证页可查看 CO 达成、试卷分析和证据归档，负责人确认后写入材料包。"],
          [["改进", "未达成", "修订"], "持续改进页用于确认未达成原因、改进方案和下一轮大纲修订。"],
          [["通知", "消息"], "负责人通知包含课程执行、测评、批阅汇总和归档状态。"]
        ]
      },
      admin: {
        default: "我可以协助排查账号导入、权限配置、模型服务、备份审计和系统通知问题。",
        rules: [
          [["账号", "导入", "权限"], "用户权限页可查看导入批次、账号来源、激活状态和权限矩阵。"],
          [["模型", "接口", "失败", "降级"], "模型服务页可检查 OCR、评分阈值、失败重试、降级策略和调用日志。"],
          [["备份", "审计", "安全", "日志"], "数据安全页可查看操作日志、每日备份、成绩修改留痕和复核记录。"],
          [["课程", "配置", "规则"], "课程配置页维护课程模板、知识点、题型、评分规则和评测环境。"],
          [["通知", "消息"], "管理员通知覆盖全局进度、模型队列、审计记录和系统状态。"]
        ]
      }
    };
    const pageRole = document.body.dataset.page || currentRole() || "student";
    const config = roleAnswers[pageRole] || roleAnswers.student;
    const reply = (question, log) => {
      if (!log || !question) return;
      const normalized = question.trim();
      const matched = config.rules.find(([keys]) => keys.some((key) => normalized.includes(key)));
      const answer = matched ? matched[1] : config.default;
      log.insertAdjacentHTML("beforeend", `<div class="chat-line user">${normalized}</div><div class="chat-line ai">${answer}</div>`);
      log.scrollTop = log.scrollHeight;
    };
    document.querySelectorAll("[data-support-question]").forEach((button) => {
      button.addEventListener("click", () => {
        const panel = button.closest(".support-chat") || document;
        reply(button.dataset.supportQuestion, panel.querySelector("[data-support-log]"));
      });
    });
    document.querySelectorAll("[data-support-send]").forEach((button) => {
      button.addEventListener("click", () => {
        const panel = button.closest(".support-chat") || document;
        reply(panel.querySelector("[data-support-input]")?.value.trim(), panel.querySelector("[data-support-log]"));
      });
    });
  }
  function renderBars() {
    document.querySelectorAll("[data-bar]").forEach((bar) => {
      bar.style.setProperty("--bar-width", `${bar.dataset.bar}%`);
    });
    document.querySelectorAll("[data-ring]").forEach((ring) => {
      ring.style.setProperty("--value", `${parseFloat(ring.dataset.ring) * 100}%`);
    });
  }

  function setupModals() {
    document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
      const modal = document.querySelector(trigger.dataset.modalOpen);
      if (!modal) return;
      trigger.addEventListener("click", () => modal.classList.add("open"));
    });
    document.querySelectorAll("[data-modal-close]").forEach((button) => {
      const modal = button.closest(".modal");
      if (!modal) return;
      button.addEventListener("click", () => modal.classList.remove("open"));
    });
    // Close modal on backdrop click
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });
    });
    // Close modal on ESC
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal.open").forEach((m) => m.classList.remove("open"));
        document.querySelectorAll(".avatar-lightbox").forEach((lightbox) => lightbox.remove());
        closeDetailDrawer();
      }
    });
  }

  function setupDrawerBackdrop() {
    document.querySelector(".drawer-backdrop")?.addEventListener("click", closeDetailDrawer);
  }

  function setupDrawerBackdrop() {
    document.querySelector(".drawer-backdrop")?.addEventListener("click", closeDetailDrawer);
  }

  function setupAvatarMenu() {
    document.querySelectorAll("[data-avatar-toggle]").forEach((btn) => {
      const menu = btn.closest(".profile-avatar-wrap")?.querySelector("[data-avatar-menu]");
      if (!menu) return;
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const open = !menu.hidden;
        document.querySelectorAll("[data-avatar-menu]").forEach((item) => { item.hidden = true; });
        menu.hidden = open;
      });
      menu.querySelectorAll("[data-avatar-action]").forEach((action) => {
        action.addEventListener("click", () => {
          menu.hidden = true;
          const type = action.dataset.avatarAction;
          if (type === "view") {
            openAvatarLightbox(action);
          } else if (type === "edit") {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.click();
          }
        });
      });
    });
    document.addEventListener("click", () => {
      document.querySelectorAll("[data-avatar-menu]").forEach((menu) => { menu.hidden = true; });
    });
  }

  function openAvatarLightbox(trigger) {
    const wrap = trigger.closest(".profile-avatar-wrap");
    const avatar = wrap?.querySelector(".brand-mark.profile-avatar");
    const label = avatar?.textContent?.trim() || "头";
    document.querySelectorAll(".avatar-lightbox").forEach((lightbox) => lightbox.remove());
    const lightbox = document.createElement("div");
    lightbox.className = "avatar-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-label", "头像大图");
    lightbox.innerHTML = `<div class="avatar-lightbox-card"><span class="brand-mark avatar-lightbox-img">${label}</span><p>当前头像 · 点击空白处或按 Esc 关闭</p><button class="btn secondary" data-avatar-lightbox-close type="button">关闭</button></div>`;
    document.body.appendChild(lightbox);
    const close = () => lightbox.remove();
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });
    lightbox.querySelector("[data-avatar-lightbox-close]").addEventListener("click", close);
  }

  function setupNicknameEdit() {
    document.querySelectorAll("[data-nickname-edit]").forEach((button) => {
      if (button.dataset.boundNickname) return;
      button.dataset.boundNickname = "1";
      button.addEventListener("click", () => {
        if (button.querySelector("input")) return;
        const current = button.dataset.nickname || button.textContent.replace(/^昵称：/, "");
        button.textContent = "";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "profile-nickname-input";
        input.value = current;
        input.maxLength = 20;
        button.appendChild(input);
        input.focus();
        input.select();
        const restore = () => {
          button.textContent = `昵称：${current}`;
        };
        const save = () => {
          if (input.dataset.saved) return;
          input.dataset.saved = "1";
          const value = input.value.trim() || current;
          button.textContent = `昵称：${value}`;
          button.dataset.nickname = value;
          button.parentElement?.querySelectorAll(".nickname-saved").forEach((chip) => chip.remove());
          const saved = document.createElement("span");
          saved.className = "nickname-saved";
          saved.textContent = "已修改";
          button.insertAdjacentElement("afterend", saved);
          setTimeout(() => saved.remove(), 1400);
        };
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            save();
            input.blur();
          } else if (event.key === "Escape") {
            restore();
            input.remove();
          }
        });
        input.addEventListener("blur", () => {
          if (button.contains(input)) save();
        });
        input.addEventListener("click", (event) => event.stopPropagation());
      });
    });
  }

  function getUnreadRows(noticeMain) {
    const allPanel = noticeMain.querySelector('[data-panel="notice-all"]') || noticeMain;
    return Array.from(allPanel.querySelectorAll(".notice-row")).filter((row) => {
      const text = row.querySelector(".notice-meta span")?.textContent?.trim();
      return text === "未读";
    });
  }

  function buildUnreadSummary(rows) {
    const counts = {};
    rows.forEach((row) => {
      const type = row.querySelector(".status-pill")?.textContent?.trim() || "其他";
      counts[type] = (counts[type] || 0) + 1;
    });
    const parts = Object.entries(counts).map(([type, count]) => `${count} 条${type}通知`);
    return parts.length ? parts.join(" · ") : "暂无未读消息";
  }

  function refreshFilterDots(noticeMain) {
    const filter = noticeMain.closest(".notice-layout")?.querySelector(".notice-filter");
    if (!filter) return;
    const rows = getUnreadRows(noticeMain);
    const counts = {};
    rows.forEach((row) => {
      const type = row.querySelector(".status-pill")?.textContent?.trim() || "其他";
      counts[type] = (counts[type] || 0) + 1;
    });
    const typeMap = { "作业": "notice-homework", "测评": "notice-test", "批阅": "notice-review", "系统": "notice-system" };
    filter.querySelectorAll("[data-panel-target]").forEach((btn) => {
      const target = btn.dataset.panelTarget;
      const count = target === "notice-all"
        ? rows.length
        : Object.entries(typeMap).reduce((sum, [type, panel]) => sum + (panel === target ? counts[type] || 0 : 0), 0);
      let dot = btn.querySelector(".filter-dot");
      if (count > 0) {
        if (!dot) {
          dot = document.createElement("span");
          dot.className = "filter-dot";
          btn.appendChild(dot);
        }
        dot.hidden = false;
      } else if (dot) {
        dot.hidden = true;
      }
    });
  }

  function refreshUnreadState(noticeMain) {
    const unreadRows = getUnreadRows(noticeMain);
    const dot = noticeMain.querySelector("[data-unread-dot]");
    const detail = noticeMain.querySelector("[data-unread-detail]");
    const panel = noticeMain.querySelector("[data-unread-panel]");
    const topBtn = document.querySelector(".notification-btn.has-unread");
    if (detail) detail.textContent = buildUnreadSummary(unreadRows);
    if (dot) dot.classList.toggle("hidden", unreadRows.length === 0);
    if (topBtn) topBtn.classList.toggle("has-unread", unreadRows.length > 0);
    if (panel && !panel.hidden) {
      panel.innerHTML = unreadRows.length ? `<div class="notice-list">${unreadRows.map((row) => row.outerHTML).join("")}</div>` : "";
      bindDynamic(panel);
    }
    refreshFilterDots(noticeMain);
  }

  function markRowRead(row) {
    const title = row.querySelector("strong")?.textContent?.trim();
    row.classList.remove("is-unread");
    const meta = row.querySelector(".notice-meta span");
    if (meta && meta.textContent.trim() === "未读") {
      meta.textContent = "已读";
      meta.className = "tag";
    }
    const main = row.closest(".notice-main");
    if (!main) return;
    const allPanel = main.querySelector('[data-panel="notice-all"]') || main;
    allPanel.querySelectorAll(".notice-row").forEach((orig) => {
      if (orig === row) return;
      const origTitle = orig.querySelector("strong")?.textContent?.trim();
      if (title && origTitle === title) {
        orig.classList.remove("is-unread");
        const origMeta = orig.querySelector(".notice-meta span");
        if (origMeta && origMeta.textContent.trim() === "未读") {
          origMeta.textContent = "已读";
          origMeta.className = "tag";
        }
      }
    });
    refreshUnreadState(main);
  }

  function markAllRead(noticeMain) {
    const allPanel = noticeMain.querySelector('[data-panel="notice-all"]') || noticeMain;
    allPanel.querySelectorAll(".notice-row").forEach((row) => {
      row.classList.remove("is-unread");
      const meta = row.querySelector(".notice-meta span");
      if (meta && meta.textContent.trim() === "未读") {
        meta.textContent = "已读";
        meta.className = "tag";
      }
    });
    const panel = noticeMain.querySelector("[data-unread-panel]");
    if (panel) {
      panel.hidden = true;
      panel.innerHTML = "";
    }
    noticeMain.classList.remove("is-filtering");
    const markAllBtn = noticeMain.querySelector("[data-mark-all-read]");
    if (markAllBtn) {
      markAllBtn.textContent = "已全部读完";
      markAllBtn.classList.add("is-done");
    }
    refreshUnreadState(noticeMain);
  }

  function setupNoticeUnread() {
    document.querySelectorAll(".notice-main").forEach((noticeMain) => {
      getUnreadRows(noticeMain).forEach((row) => row.classList.add("is-unread"));

      const panel = noticeMain.querySelector("[data-unread-panel]");
      const toggle = noticeMain.querySelector("[data-unread-toggle]");
      const markAllBtn = noticeMain.querySelector("[data-mark-all-read]");

      refreshUnreadState(noticeMain);

      toggle?.addEventListener("click", () => {
        if (!panel) return;
        if (panel.hidden) {
          panel.hidden = false;
          noticeMain.classList.add("is-filtering");
          const unreadRows = getUnreadRows(noticeMain);
          panel.innerHTML = unreadRows.length ? `<div class="notice-list">${unreadRows.map((row) => row.outerHTML).join("")}</div>` : "";
          bindDynamic(panel);
        } else {
          panel.hidden = true;
          noticeMain.classList.remove("is-filtering");
        }
      });

      markAllBtn?.addEventListener("click", () => markAllRead(noticeMain));

      noticeMain.addEventListener("click", (event) => {
        const row = event.target.closest(".notice-row");
        if (!row) return;
        if (row.classList.contains("is-unread") || row.querySelector(".notice-meta span")?.textContent?.trim() === "未读") {
          markRowRead(row);
        }
      });

      const filter = noticeMain.closest(".notice-layout")?.querySelector(".notice-filter");
      filter?.querySelectorAll("[data-panel-target]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (panel) panel.hidden = true;
          noticeMain.classList.remove("is-filtering");
        });
      });
    });
  }

  function setupNoticeBar() {
    document.querySelectorAll("[data-notice-bar]").forEach((bar) => {
      if (bar.dataset.boundNoticeBar) return;
      bar.dataset.boundNoticeBar = "1";
      const track = bar.querySelector("[data-notice-bar-track]");
      if (!track || track.dataset.cloned) return;
      track.dataset.cloned = "1";
      track.innerHTML += track.innerHTML;
    });
  }

  function setupAccountModal() {
    document.querySelectorAll("[data-account-modal]").forEach((card) => {
      if (card.dataset.boundAccountModal) return;
      card.dataset.boundAccountModal = "1";
      card.addEventListener("click", () => {
        const type = card.dataset.accountModal;
        document.querySelectorAll(".account-modal").forEach((modal) => modal.remove());
        const titles = {
          email: ["邮箱绑定与修改", "修改绑定邮箱，需要邮箱验证码确认。"],
          phone: ["电话号码绑定与修改", "修改绑定手机号，需要短信验证码确认。"],
          password: ["密码修改", "设置新密码，无需验证码。"]
        };
        const [title, subtitle] = titles[type] || titles.password;
        let rows = "";
        if (type === "email" || type === "phone") {
          const boundLabel = type === "email" ? "已绑定邮箱" : "已绑定手机号";
          const newLabel = type === "email" ? "新邮箱" : "新手机号";
          const codeLabel = type === "email" ? "邮箱验证码" : "短信验证码";
          rows = `<div class="form-row"><span class="form-label">${boundLabel}</span><span class="box-gray">${card.dataset.current || ""}</span></div>`
            + `<div class="form-row"><span class="form-label">${newLabel}</span><input type="text" value="${card.dataset.new || ""}"></div>`
            + `<div class="form-row with-action"><span class="form-label">${codeLabel}</span><input type="text" value="${card.dataset.code || ""}"><button class="btn secondary" type="button" data-status-cycle="获取验证码|60s|重新获取">获取验证码</button></div>`;
        } else {
          rows = `<div class="form-row"><span class="form-label">当前密码</span><input type="password" value=""></div>`
            + `<div class="form-row"><span class="form-label">新密码</span><input type="password" value=""></div>`
            + `<div class="form-row"><span class="form-label">再次确认新密码</span><input type="password" value=""></div>`;
        }
        rows += `<div class="form-row"><span class="form-label">提交状态</span><span class="form-status" data-account-status>未提交</span></div>`;
        const modal = document.createElement("div");
        modal.className = "modal account-modal";
        modal.innerHTML = `<div class="modal-card"><div class="section-head"><div><h3>${title}</h3><p>${subtitle}</p></div><button class="btn secondary" type="button" data-account-modal-close>关闭</button></div><div class="account-modal-body">${rows}</div><div class="account-modal-actions"><button class="btn" type="button" data-account-submit>提交</button></div></div>`;
        document.body.appendChild(modal);
        modal.classList.add("open");
        const close = () => modal.remove();
        modal.querySelector("[data-account-modal-close]").addEventListener("click", close);
        modal.addEventListener("click", (event) => {
          if (event.target === modal) close();
        });
        modal.querySelector("[data-account-submit]").addEventListener("click", () => {
          const status = modal.querySelector("[data-account-status]");
          const submitBtn = modal.querySelector("[data-account-submit]");
          status.textContent = "已提交";
          status.classList.add("submitted");
          submitBtn.textContent = "已提交";
          submitBtn.classList.add("is-done");
        });
        bindDynamic(modal);
      });
    });
  }

  function setupStatusFilters() {
    document.querySelectorAll("[data-status-filter]").forEach((box) => {
      if (box.dataset.boundStatusFilter) return;
      box.dataset.boundStatusFilter = "1";
      const table = box.closest(".inline-panel")?.querySelector("table");
      const rows = table ? Array.from(table.querySelectorAll("tbody tr[data-status]")) : [];
      box.querySelectorAll("[data-filter-status]").forEach((btn) => {
        btn.addEventListener("click", () => {
          box.querySelectorAll("[data-filter-status]").forEach((item) => item.classList.toggle("active", item === btn));
          const value = btn.dataset.filterStatus;
          rows.forEach((row) => {
            row.hidden = value !== "all" && row.dataset.status !== value;
          });
        });
      });
    });
  }

  function setupUploadPicker() {
    document.querySelectorAll("[data-upload-picker]").forEach((btn) => {
      if (btn.dataset.boundUploadPicker) return;
      btn.dataset.boundUploadPicker = "1";
      btn.addEventListener("click", () => {
        const input = document.createElement("input");
        input.type = "file";
        input.click();
      });
    });
  }

  function setupSelectBoxes() {
    document.querySelectorAll("[data-select-box]").forEach((box) => {
      if (box.dataset.boundSelect) return;
      box.dataset.boundSelect = "1";
      const trigger = box.querySelector("[data-select-trigger]");
      trigger?.addEventListener("click", (event) => {
        event.stopPropagation();
        document.querySelectorAll("[data-select-box].open").forEach((other) => {
          if (other !== box) other.classList.remove("open");
        });
        box.classList.toggle("open");
      });
      box.querySelectorAll("[data-select-option]").forEach((option) => {
        option.addEventListener("click", (event) => {
          event.stopPropagation();
          const text = option.textContent.trim();
          trigger.textContent = text;
          box.classList.remove("open");
        });
      });
    });
    document.addEventListener("click", () => {
      document.querySelectorAll("[data-select-box].open").forEach((box) => box.classList.remove("open"));
    });
  }

  function setupDownloads() {
    document.querySelectorAll("[data-download]").forEach((btn) => {
      if (btn.dataset.boundDownload) return;
      btn.dataset.boundDownload = "1";
      btn.addEventListener("click", () => {
        const module = btn.closest(".module-block") || btn.closest(".inline-panel") || document;
        const lines = [];
        module.querySelectorAll(".field-row").forEach((row) => {
          const label = row.querySelector(".field-label")?.textContent.trim();
          const trigger = row.querySelector(".select-trigger");
          const value = trigger
            ? trigger.textContent.replace("▾", "").trim()
            : row.querySelector(".field-box")?.textContent.trim();
          if (label && value) lines.push(`${label}：${value}`);
        });
        const name = btn.dataset.download || "download.txt";
        const content = lines.length ? lines.join("\n") : "下载内容";
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = name;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
      });
    });
  }

  function setupExamFlow() {
    document.querySelectorAll("[data-exam-flow]").forEach((flow) => {
      if (flow.dataset.boundExamFlow) return;
      flow.dataset.boundExamFlow = "1";
      const refresh = () => {
        const ready = flow.dataset.ocrDone === "1" && flow.dataset.reviewDone === "1";
        flow.querySelectorAll("[data-exam-score-btn]").forEach((btn) => {
          btn.textContent = ready ? "发布成绩" : "成绩确认";
          btn.classList.toggle("btn-score-pending", !ready);
          btn.classList.toggle("btn-score-ready", ready);
        });
      };
      flow.querySelectorAll("[data-exam-confirm]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.examConfirm;
          flow.dataset[`${key}Done`] = "1";
          btn.textContent = btn.dataset.doneText || (key === "ocr" ? "OCR 已确认" : "复核已确认");
          btn.classList.add("is-done");
          refresh();
        });
      });
      refresh();
    });
  }

  function setupDrawerContent(scope = document) {
    scope.querySelectorAll("[data-close-drawer]").forEach((button) => {
      if (button.dataset.boundCloseDrawer) return;
      button.dataset.boundCloseDrawer = "1";
      button.addEventListener("click", closeDetailDrawer);
    });
  }

  function bindDynamic(scope = document) {
    setupNavigation(scope);
    setupPanels(scope);
    setupDetails(scope);
    setupActions(scope);
    setupDrawerContent(scope);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupAuthState();
    setupLogin();
    setupLogout();
    setupWorkbenchLinks();
    setupModals();
    setupDrawerBackdrop();
    bindDynamic();
    setupAssistant();
    setupSupportService();
    setupAvatarMenu();
    setupNicknameEdit();
    setupNoticeBar();
    setupAccountModal();
    setupStatusFilters();
    setupUploadPicker();
    setupSelectBoxes();
    setupDownloads();
    setupExamFlow();
    setupNoticeUnread();
    renderBars();
    activateHashView();
  });
})();
