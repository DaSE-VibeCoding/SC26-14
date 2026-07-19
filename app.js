const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
let activeAiController = null;
let activeAiResume = null;
const initialProjects = [
  { id: "graphrag", title: "GraphRAG 系统学习", goal: "理解核心原理、论文演进和工程实践", status: "learning", progress: 42, topicsDone: 4, topicsTotal: 10, reviewCount: 3, updatedAt: "今天 10:24", tags: ["RAG", "知识图谱", "论文"], topics: ["RAG 基础", "Knowledge Graph", "Entity Extraction", "Graph Construction", "Community Detection", "Graph Retrieval"] },
  { id: "multimodal-agent", title: "多模态 Agent 研究", goal: "梳理多模态智能体的感知、规划与行动方法", status: "planning", progress: 18, topicsDone: 2, topicsTotal: 11, reviewCount: 1, updatedAt: "昨天 18:40", tags: ["Agent", "多模态", "VLA"], topics: ["视觉语言模型", "多模态感知", "Agent Planning", "工具使用"] },
  { id: "agent-memory", title: "Agent Memory 论文脉络", goal: "建立智能体记忆方法的论文演进与分类体系", status: "learning", progress: 63, topicsDone: 7, topicsTotal: 12, reviewCount: 5, updatedAt: "6 月 30 日", tags: ["Agent", "Memory", "论文"], topics: ["Working Memory", "Long-term Memory", "Memory Retrieval", "Memory Consolidation"] },
  { id: "rl-foundations", title: "强化学习基础", goal: "从零理解价值函数、策略优化和经典算法", status: "paused", progress: 27, topicsDone: 3, topicsTotal: 9, reviewCount: 0, updatedAt: "6 月 24 日", tags: ["强化学习", "基础"], topics: ["MDP", "Value Function", "Q-Learning", "Policy Gradient"] },
];

const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M4 19.5V5.5"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.6 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.6a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.4 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.14.38.35.72.64 1 .29.28.68.42 1.08.4H21v4h-.1A1.7 1.7 0 0 0 19.4 15Z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m8 5 11 7-11 7V5Z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4L12 3Z"/><path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/></svg>',
  graph: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="m7 7 4 9M17 7l-4 9M7 6h10"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
};

const state = {
  view: "projects",
  selectedTopic: "Community Detection",
  taskRunning: true,
  aiTask: { status: "idle", kind: "", label: "" },
  evidence: 1,
  reviewCount: 3,
  projects: initialProjects,
  projectsLoaded: false,
  projectsError: "",
  activeProjectId: "graphrag",
  workspaceMode: "research",
  mapMode: "path",
  projectSelection: [],
  projectFilter: "all",
  activityFilter: "all",
  dialog: null,
  reminderUpdating: "",
  cardGeneration: { status: "idle", topicTitle: "", error: "" },
  paperSearch: { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" },
  searchProfileGeneration: { status: "idle", topicTitle: "", error: "" },
  planExpansion: { status: "idle", error: "", result: null },
  replan: { status: "idle", error: "", result: null },
  selectedPaperId: "",
  paperSideView: "graph",
  paperGraphFilter: "all",
  paperGeneration: { status: "idle", paperId: "", error: "" },
  merge: { status: "idle", result: null, error: "", deleteOriginal: true },
  paperImport: { status: "idle", error: "" },
  settings: { status: "idle", data: null, error: "" },
  planner: {
    stage: "input",
    goal: "",
    currentLevel: "intermediate",
    depth: "systematic",
    timeBudget: "2 周",
    outputPreference: "topic_map_tasks_cards",
    result: null,
    error: "",
  },
};

const tabs = [
  ["overview", "项目概览"],
  ["map", "学习路径"],
  ["workspace", "Topic 学习"],
  ["papers", "论文库"],
  ["activity", "动态"],
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function shell(content, task = false, showProjectHeader = true) {
  const showTask = task || ["running", "paused"].includes(state.aiTask.status);
  return `
    <div class="app-shell">
      <main class="page">
        ${topbar()}
        ${showProjectHeader ? projectHeader() : ""}
        <div class="content">${content}</div>
      </main>
      ${showTask ? taskDrawer() : ""}
      ${dialogView()}
    </div>`;
}

function topbar() {
  const project = activeProject();
  const reminderCount = activeReminderCount(project);
  const projectViews = new Set(["overview", "workspace", "map", "research", "knowledge", "review", "papers", "activity"]);
  const topicViews = new Set(["workspace", "research", "knowledge"]);
  const crumbs = [
    state.view === "projects"
      ? `<span class="breadcrumb-item breadcrumb-root current" aria-current="page">${icons.layers}<span>学习项目</span></span>`
      : `<button class="breadcrumb-item breadcrumb-root" data-view="projects">${icons.layers}<span>学习项目</span></button>`,
  ];
  if (projectViews.has(state.view)) {
    crumbs.push(state.view === "workspace"
      ? `<span class="breadcrumb-item current" aria-current="page">${escapeHtml(project.title)}</span>`
      : `<button class="breadcrumb-item" data-view="overview">${escapeHtml(project.title)}</button>`);
  } else if (state.view === "create") {
    crumbs.push(`<span class="breadcrumb-item current" aria-current="page">新建学习项目</span>`);
  } else if (state.view === "settings") {
    crumbs.push(`<span class="breadcrumb-item current" aria-current="page">设置</span>`);
  }
  if (topicViews.has(state.view)) {
    crumbs.push(`<span class="breadcrumb-item current" aria-current="page">${escapeHtml(currentTopic(project).title)}</span>`);
  } else if (state.view === "map") {
    crumbs.push(`<span class="breadcrumb-item current" aria-current="page">学习路径</span>`);
  }
  return `<header class="topbar">
    <div class="brand-name" aria-label="品牌">知径</div>
    <nav class="breadcrumbs" aria-label="当前位置">
      ${crumbs.map((crumb, index) => `${index ? '<span class="breadcrumb-separator" aria-hidden="true">/</span>' : ""}${crumb}`).join("")}
    </nav>
    <div class="topbar-spacer"></div>
    <div class="topbar-actions">
      <button class="icon-btn ${state.dialog?.type === "notifications" ? "active" : ""}" data-action="notify" aria-label="通知" title="通知">
        ${icons.bell}${reminderCount ? `<span class="notification-count">${reminderCount > 9 ? "9+" : reminderCount}</span>` : ""}
      </button>
      <button class="icon-btn ${state.view === "settings" ? "active" : ""}" data-view="settings" aria-label="设置" title="设置">${icons.settings}</button>
      <button class="avatar" data-action="profile" aria-label="用户账户" title="用户账户">YJ</button>
    </div>
  </header>`;
}

function projectReminders(project = activeProject()) {
  const reminders = Array.isArray(project.reminders) ? project.reminders : buildClientReminders(project);
  return reminders.filter(item => item && item.id && item.status !== "done");
}

function activeReminderCount(project = activeProject()) {
  return projectReminders(project).filter(item => item.status !== "read" && !isReminderSnoozed(item)).length;
}

function isReminderSnoozed(item = {}) {
  if (item.status !== "snoozed" || !item.snoozedUntilISO) return false;
  const until = new Date(item.snoozedUntilISO);
  return !Number.isNaN(until.getTime()) && until.getTime() > Date.now();
}

function buildClientReminders(project = activeProject()) {
  const reminders = [];
  const topics = projectTopicDetails(project);
  const pendingCards = topics.filter(topic => topic.card && topic.card.status !== "accepted");
  pendingCards.forEach(topic => reminders.push({
    id: `topic-card:${topic.title}`,
    group: "knowledge",
    priority: "high",
    status: "unread",
    title: `审核 Topic Card：${topic.title}`,
    detail: topic.card?.summary || topic.learning_objective || "",
    actionLabel: "查看卡片",
    targetView: "workspace",
    targetMode: "card",
    targetTopic: topic.title,
    updatedAtISO: topic.card?.generatedAtISO || project.updatedAtISO,
  }));
  (project.tasks || []).filter(task => task.status !== "done").slice(0, 5).forEach(task => reminders.push({
    id: `task:${task.id || task.title}`,
    group: "task",
    priority: task.priority || "medium",
    status: "unread",
    title: task.title || task.deliverable || "推进学习任务",
    detail: task.deliverable || task.description || "",
    actionLabel: "打开工作台",
    targetView: "workspace",
    targetTopic: task.topic_id || task.topic || "",
    updatedAtISO: task.updatedAtISO || task.createdAtISO || project.updatedAtISO,
  }));
  return reminders;
}

function projectHeader() {
  const project = activeProject();
  const continueMode = currentTopic(project).card ? "card" : "research";
  return `<section class="project-head">
    <div class="project-head-main">
      <div class="project-title-wrap">
        <p class="eyebrow">Learning project</p>
        <h1>${escapeHtml(project.title)}</h1>
      </div>
      <div class="head-actions">
        <button class="btn btn-sm" data-view="projects">全部项目</button>
        <button class="btn btn-primary btn-sm" data-view="workspace" data-workspace-mode="${continueMode}">${icons.play}继续学习</button>
      </div>
    </div>
    <nav class="project-tabs">
      ${tabs.map(([id, label]) => `<button class="project-tab ${projectTabActive(id) ? "active" : ""}" data-view="${id}">${label}</button>`).join("")}
    </nav>
  </section>`;
}

function projectTabActive(id) {
  if (id === "workspace") return ["workspace", "research", "knowledge"].includes(state.view);
  return state.view === id;
}

function overview() {
  const project = activeProject();
  const topic = currentTopic(project);
  const topics = projectTopicDetails(project);
  const tasks = Array.isArray(project.tasks) ? project.tasks : [];
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const nextMinutes = Number(topic.estimated_minutes || 45);
  return shell(`
    <section class="overview-hero">
      <div>
        <p class="eyebrow" style="color:#efc67f">你的学习旅程</p>
        <h2>继续构建「${escapeHtml(project.title)}」</h2>
        <p>${escapeHtml(project.goal)}。知识不是清单，而是一张持续生长的地图。</p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-view="workspace" data-workspace-mode="research">${icons.play}继续研究</button>
          <button class="btn btn-soft" data-view="workspace" data-workspace-mode="map">${icons.graph}查看学习路径</button>
        </div>
      </div>
      <div class="hero-progress">
        <div class="progress-label"><span>总体进度</span><strong>${project.progress}%</strong></div>
        <div class="progress-track"><div class="progress-fill" style="width:${project.progress}%"></div></div>
        <div class="hero-meta">已完成 ${project.topicsDone} / ${project.topicsTotal} 个 Topic · 本周 +12%</div>
      </div>
    </section>
    <section class="metric-grid">
      ${metric("layers", project.topicsTotal, "全部 Topic", `${Math.max(1, project.topicsTotal - 4)} 个核心 Topic`)}
      ${metric("check", project.topicsDone, "已完成", "本周完成 2 个")}
      ${metric("spark", tasks.length || "—", "研究任务", tasks.length ? "来自 AI 规划" : "待生成任务")}
      ${metric("file", project.reviewCount, "待审核", project.reviewCount ? "含待处理内容" : "暂无待审核内容")}
    </section>
    <section class="overview-grid">
      <article class="panel">
        <div class="panel-head"><div><h3>推荐下一步</h3><small>基于前置知识与学习路径生成</small></div><button class="link-button" data-view="workspace" data-workspace-mode="map">查看路径 →</button></div>
        <div class="next-topic">
          <span class="topic-kicker">${icons.spark} AI 推荐</span>
          <h3>${escapeHtml(topic.title)}</h3>
          <p>${escapeHtml(topic.learning_objective || topic.description || project.goal || "从这个 Topic 开始推进当前学习项目。")}</p>
          <div class="prereq"><span class="chip done">${topicTypeLabel(topic.type)}</span><span class="chip">${sources.length} 个来源</span><span class="chip">约 ${nextMinutes} 分钟</span></div>
          <button class="btn btn-primary" data-view="workspace" data-workspace-mode="research">开始研究 ${icons.arrow}</button>
        </div>
      </article>
      <article class="panel">
        <div class="panel-head"><div><h3>最近动态</h3><small>过去 7 天</small></div><button class="link-button">查看全部</button></div>
        <div class="activity-list">
          ${activity("项目规划已保存", `${topics.length} 个 Topic · ${tasks.length} 个任务`, project.updatedAt || "刚刚")}
          ${activity("来源池已建立", `${sources.length} 个来源等待筛选`, "最近", sources.length > 0)}
          ${activity("AI 交流已归档", `${(project.aiInteractions || []).length} 条记录保存在项目文件夹`, "最近")}
          ${activity("下一步研究", `建议从「${topic.title}」开始`, "现在")}
        </div>
      </article>
    </section>
  `);
}

function activeProject() {
  return state.projects.find(project => project.id === state.activeProjectId) || state.projects[0] || initialProjects[0];
}

function projectTopicDetails(project = activeProject()) {
  const details = Array.isArray(project.topicDetails) && project.topicDetails.length
    ? project.topicDetails
    : (project.topics || []).map(title => ({ title, type: "core" }));
  return details.filter(topic => topic && topic.title);
}

function currentTopic(project = activeProject()) {
  const topics = projectTopicDetails(project);
  return topics.find(topic => topic.title === state.selectedTopic) || topics[0] || { title: project.title, type: "core", learning_objective: project.goal };
}

function firstTopicTitle(project = activeProject()) {
  return projectTopicDetails(project)[0]?.title || project.title || "";
}

function topicTypeLabel(type) {
  return ({ prerequisite: "前置 Topic", core: "核心 Topic", extension: "扩展 Topic" })[type] || "核心 Topic";
}

function topicGroupByType(project = activeProject()) {
  const topics = projectTopicDetails(project);
  return {
    prerequisite: topics.filter(topic => topic.type === "prerequisite"),
    core: topics.filter(topic => !topic.type || topic.type === "core"),
    extension: topics.filter(topic => topic.type === "extension"),
  };
}

function projectsView() {
  const selectedCount = state.projectSelection.length;
  const visibleProjects = state.projects.filter(project => state.projectFilter === "all" || project.status === state.projectFilter);
  const learningCount = state.projects.filter(project => project.status === "learning").length;
  const totalTopics = state.projects.reduce((sum, project) => sum + Number(project.topicsTotal || 0), 0);
  const totalDone = state.projects.reduce((sum, project) => sum + Number(project.topicsDone || 0), 0);
  return shell(`
    <section class="projects-page">
      <div class="projects-hero">
        <div><p class="eyebrow">Learning projects</p><h1>学习项目</h1><p>把不同领域分开推进，在真正重叠时再由 AI 帮你安全合并。</p></div>
        <button class="btn btn-primary" data-view="create">${icons.plus}新建学习项目</button>
      </div>
      ${state.projectsError ? `<div class="result-warning"><span>⚠ ${escapeHtml(state.projectsError)}</span></div>` : ""}
      ${!state.projectsLoaded ? `<div class="result-warning"><span>正在读取本地项目文件…</span></div>` : ""}
      <div class="project-stats">
        <div><strong>${state.projects.length}</strong><span>全部项目</span></div>
        <div><strong>${learningCount}</strong><span>学习中</span></div>
        <div><strong>${totalDone} / ${totalTopics}</strong><span>Topic 完成</span></div>
        <div><strong>${state.projects.reduce((sum, project) => sum + Number(project.reviewCount || 0), 0)}</strong><span>待审核内容</span></div>
      </div>
      <div class="project-toolbar">
        <div class="project-filters">
          ${projectFilterButton("all", "全部")}
          ${projectFilterButton("learning", "学习中")}
          ${projectFilterButton("planning", "规划中")}
          ${projectFilterButton("paused", "已暂停")}
        </div>
        <div class="selection-actions ${selectedCount ? "visible" : ""}">
          <span>已选择 ${selectedCount} 个项目</span>
          <button class="btn btn-sm btn-soft" data-action="merge-selected" ${selectedCount < 2 ? "disabled" : ""}>${icons.spark}AI 合并</button>
          <button class="btn btn-sm btn-danger" data-action="delete-selected">删除</button>
          <button class="link-button" data-action="clear-selection">取消选择</button>
        </div>
      </div>
      <div class="project-card-grid">
        ${visibleProjects.length ? visibleProjects.map(projectCard).join("") : `<div class="empty-projects"><span>${icons.layers}</span><strong>当前分类没有项目</strong><p>切换分类，或者新建一个学习项目。</p></div>`}
      </div>
    </section>
  `, false, false);
}

function projectFilterButton(id, label) {
  return `<button class="segment ${state.projectFilter === id ? "active" : ""}" data-project-filter="${id}">${label}</button>`;
}

function projectCard(project, index) {
  const selected = state.projectSelection.includes(project.id);
  const status = {
    learning: ["学习中", "green"],
    planning: ["规划中", "blue"],
    paused: ["已暂停", "amber"],
  }[project.status] || ["进行中", "green"];
  const palette = ["forest", "blue", "amber", "rose"][index % 4];
  return `<article class="project-manage-card ${selected ? "selected" : ""}">
    <div class="project-card-cover ${palette}">
      <label class="project-select" aria-label="选择 ${escapeHtml(project.title)}"><input type="checkbox" data-project-select="${project.id}" ${selected ? "checked" : ""}><span>✓</span></label>
      <select class="project-status-select" data-project-status="${project.id}" aria-label="设置 ${escapeHtml(project.title)} 的状态">
        ${projectStatusOption("planning", "规划中", project.status)}
        ${projectStatusOption("learning", "学习中", project.status)}
        ${projectStatusOption("paused", "已暂停", project.status)}
      </select>
      <div class="cover-graph">${icons.graph}<i></i><i></i><i></i></div>
    </div>
    <div class="project-card-body">
      <div class="project-card-title"><div><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.goal)}</p></div><button class="icon-btn project-delete-icon" data-project-delete="${project.id}" aria-label="删除 ${escapeHtml(project.title)}">${icons.trash}</button></div>
      <div class="project-tags">${(project.tags || []).slice(0, 3).map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="project-card-progress"><div><span>学习进度</span><b>${project.progress}%</b></div><div class="mini-progress"><i style="width:${project.progress}%"></i></div></div>
      <div class="project-card-foot"><span>${project.topicsDone} / ${project.topicsTotal} Topic · ${escapeHtml(project.updatedAt)}</span><button class="btn btn-sm" data-project-open="${project.id}">进入项目 ${icons.arrow}</button></div>
    </div>
  </article>`;
}

function projectStatusOption(value, label, selected) {
  return `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`;
}

function dialogView() {
  if (!state.dialog) return "";
  if (typeof state.dialog === "object" && state.dialog?.type === "notifications") {
    return notificationCenterDialog();
  }
  if (state.dialog === "delete") {
    const deleting = state.projectSelection.map(id => state.projects.find(project => project.id === id)).filter(Boolean);
    return `<div class="modal-backdrop"><section class="modal-card confirm-card">
      <button class="modal-close" data-action="close-dialog">×</button>
      <div class="danger-symbol">!</div>
      <h2>删除 ${deleting.length} 个学习项目？</h2>
      <p>将删除项目规划、进度和本地保存的数据。此操作无法撤销。</p>
      <div class="delete-project-list">${deleting.map(project => `<span>${escapeHtml(project.title)}</span>`).join("")}</div>
      <div class="modal-actions"><button class="btn" data-action="close-dialog">取消</button><button class="btn btn-danger" data-action="confirm-delete">确认删除</button></div>
    </section></div>`;
  }
  if (state.dialog === "merging") {
    return `<div class="modal-backdrop"><section class="modal-card merge-loading">
      <div class="planner-orbit"><span>${icons.spark}</span></div>
      <p class="eyebrow">DeepSeek merge analysis</p>
      <h2>正在分析项目重叠与冲突</h2>
      <p>AI 会保留每个项目的独有目标；生成方案后，你可以选择是否删除原项目。</p>
    </section></div>`;
  }
  if (state.dialog === "merge-error") {
    return `<div class="modal-backdrop"><section class="modal-card confirm-card">
      <button class="modal-close" data-action="close-dialog">×</button><div class="danger-symbol">!</div>
      <h2>AI 合并分析未完成</h2><p>${escapeHtml(state.merge.error)}</p>
      <div class="modal-actions"><button class="btn" data-action="close-dialog">返回</button><button class="btn btn-primary" data-action="merge-selected">重试</button></div>
    </section></div>`;
  }
  if (state.dialog === "merge-result" && state.merge.result) {
    const result = state.merge.result;
    const merged = result.merged_project || {};
    const deleteOriginal = state.merge.deleteOriginal !== false;
    return `<div class="modal-backdrop"><section class="modal-card merge-result-card">
      <button class="modal-close" data-action="close-dialog">×</button>
      <p class="eyebrow">AI merge proposal</p>
      <h2>${escapeHtml(merged.title || "合并学习项目")}</h2>
      <p class="merge-rationale">${escapeHtml(result.merge_rationale || merged.description || "")}</p>
      <div class="merge-summary-grid"><div><strong>${(merged.topics || []).length}</strong><span>合并后 Topic</span></div><div><strong>${(result.overlaps || []).length}</strong><span>重叠项</span></div><div><strong>${(result.conflicts || []).length}</strong><span>待确认冲突</span></div></div>
      <div class="merge-columns">
        <div><h3>合并后的核心结构</h3><div class="merged-topic-list">${(merged.topics || []).slice(0, 12).map(topic => `<span>${escapeHtml(topic)}</span>`).join("")}</div></div>
        <div><h3>AI 处理建议</h3><div class="merge-advice">${(result.overlaps || []).slice(0, 4).map(item => `<p><b>${escapeHtml(item.topic)}</b>${escapeHtml(item.resolution)}</p>`).join("") || "<p>未发现明显重复 Topic。</p>"}</div></div>
      </div>
      ${(result.warnings || []).length ? `<div class="result-warning">${result.warnings.map(warning => `<span>⚠ ${escapeHtml(warning)}</span>`).join("")}</div>` : ""}
      <label class="merge-delete-option">
        <input type="checkbox" data-merge-delete-original ${deleteOriginal ? "checked" : ""}>
        <span><strong>合并后删除原项目</strong><small>默认删除，避免项目列表里留下重复路径；取消勾选则保留原项目。</small></span>
      </label>
      <div class="modal-actions"><button class="btn" data-action="close-dialog">暂不合并</button><button class="btn btn-primary" data-action="save-merged">${deleteOriginal ? "创建合并项目并删除原项目" : "创建合并项目并保留原项目"}</button></div>
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "paper-import") {
    const importing = state.paperImport.status === "loading";
    return `<div class="modal-backdrop"><section class="modal-card paper-import-modal">
      <button class="modal-close" data-action="close-dialog" ${importing ? "disabled" : ""}>×</button>
      <p class="eyebrow">Add to paper library</p>
      <h2>添加论文</h2>
      <p class="subtle">通过 arXiv ID 获取标准元数据，或者上传本地 PDF。PDF 会保存在当前项目文件夹中。</p>
      <section class="paper-import-section">
        <div><strong>通过 arXiv ID</strong><small>支持 2401.12345、arXiv:2401.12345 或论文链接</small></div>
        <div class="paper-import-row"><input id="paper-arxiv-id" placeholder="例如 2401.12345"><button class="btn btn-primary btn-sm" data-action="import-arxiv-paper" ${importing ? "disabled" : ""}>从 arXiv 添加</button></div>
      </section>
      <div class="paper-import-divider"><span>或</span></div>
      <section class="paper-import-section">
        <div><strong>上传 PDF</strong><small>最大 50MB；文件保存在 data/projects/&lt;项目&gt;/paper-files/</small></div>
        <label class="paper-file-picker"><input id="paper-pdf-file" type="file" accept="application/pdf,.pdf" ${importing ? "disabled" : ""}><span>选择 PDF 文件</span></label>
        <label class="paper-title-field"><span>论文标题（可选）</span><input id="paper-upload-title" placeholder="留空时使用文件名"></label>
        <button class="btn btn-primary" data-action="upload-paper-pdf" ${importing ? "disabled" : ""}>${importing ? "正在添加…" : "上传并加入论文库"}</button>
      </section>
      ${state.paperImport.error ? `<p class="inline-error">${escapeHtml(state.paperImport.error)}</p>` : ""}
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "remove-paper") {
    const project = activeProject();
    const paper = (project.papers || []).find(item => item.id === state.dialog.paperId);
    return `<div class="modal-backdrop"><section class="modal-card confirm-card">
      <button class="modal-close" data-action="close-dialog">×</button><div class="danger-symbol">−</div>
      <h2>移出论文库？</h2>
      <p>将「${escapeHtml(paper?.title || "这篇论文")}」从当前学习项目的论文库中移出，并清理它在项目论文关系图中的引用。</p>
      <p class="subtle">如果这篇论文来自上传的 PDF，原 PDF 文件会保留在项目文件夹里，不会被自动删除。</p>
      <div class="modal-actions"><button class="btn" data-action="close-dialog">取消</button><button class="btn btn-danger" data-action="confirm-remove-paper">移出论文库</button></div>
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "search-profile") {
    const profile = state.dialog.profile || {};
    return `<div class="modal-backdrop"><section class="modal-card search-profile-modal">
      <button class="modal-close" data-action="close-dialog">×</button>
      <p class="eyebrow">Search profile</p>
      <h2>调整论文检索画像</h2>
      <p class="subtle">这些词会影响 Semantic Scholar / arXiv / Tavily 聚合结果的排序和推荐等级。</p>
      <div class="profile-form-grid">
        <label><span>主检索词</span><input id="profile-query" value="${escapeHtml(profile.query || "")}" placeholder="如 long-term memory for LLM agents"></label>
        <label><span>最低分</span><input id="profile-min-score" type="number" value="${escapeHtml(profile.minScore ?? 2)}"></label>
        <label><span>Top N</span><input id="profile-top-n" type="number" value="${escapeHtml(profile.topN ?? 30)}"></label>
        <label><span>arXiv 类别（一行一个）</span><textarea id="profile-arxiv">${escapeHtml((profile.arxivCategories || []).join("\n"))}</textarea></label>
        <label><span>正向关键词（一行一个）</span><textarea id="profile-keywords">${escapeHtml((profile.keywords || []).join("\n"))}</textarea></label>
        <label><span>负向关键词（一行一个）</span><textarea id="profile-negative">${escapeHtml((profile.negativeKeywords || []).join("\n"))}</textarea></label>
        <label><span>领域加权词（一行一个）</span><textarea id="profile-boost">${escapeHtml((profile.domainBoostKeywords || []).join("\n"))}</textarea></label>
        <label><span>画像说明</span><textarea id="profile-rationale">${escapeHtml(profile.rationale || "")}</textarea></label>
      </div>
      <div class="modal-actions"><button class="btn" data-action="close-dialog">取消</button><button class="btn btn-primary" data-action="save-search-profile">保存画像</button></div>
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "expand-path") {
    const project = activeProject();
    const topic = currentTopic(project);
    const scope = state.dialog.scope || "current_topic";
    const isLoading = state.planExpansion.status === "loading";
    return `<div class="modal-backdrop"><section class="modal-card expand-path-modal">
      <button class="modal-close" data-action="close-dialog" ${isLoading ? "disabled" : ""}>×</button>
      <p class="eyebrow">Incremental planning</p>
      <h2>${scope === "whole_path" ? "扩展整条学习路径" : `细化「${escapeHtml(topic.title)}」`}</h2>
      <p class="subtle">AI 只会追加新的 Topic、任务和关系，不会覆盖当前学习路径、知识卡片或论文库。</p>
      <div class="profile-form-grid expand-form-grid">
        <label><span>扩展范围</span>
          <select id="expand-scope" ${isLoading ? "disabled" : ""}>
            ${option("current_topic", "细化当前 Topic", scope)}
            ${option("whole_path", "扩展整条路径", scope)}
          </select>
        </label>
        <label><span>参考 Topic</span><input value="${escapeHtml(topic.title)}" disabled></label>
        <label class="full-row"><span>你希望补什么？</span><textarea id="expand-instruction" ${isLoading ? "disabled" : ""} placeholder="例如：把评估基准和代表论文单独拆出来；补充工程实现路线；继续扩展高级研究方向。">${escapeHtml(state.dialog.instruction || "")}</textarea></label>
      </div>
      ${state.planExpansion.error ? `<p class="inline-error">${escapeHtml(state.planExpansion.error)}</p>` : ""}
      ${isLoading ? `<div class="generation-steps compact">${generationStep("读取当前路径", "保留已有 Topic、卡片和论文库", "done")}${generationStep("生成增量节点", "只规划新增 Topic / 任务 / 关系", "current")}${generationStep("安全合并", "去重后追加到项目", "")}</div>` : ""}
      <div class="modal-actions"><button class="btn" data-action="close-dialog" ${isLoading ? "disabled" : ""}>取消</button><button class="btn btn-primary" data-action="confirm-expand-path" ${isLoading ? "disabled" : ""}>${isLoading ? "扩展中…" : "追加到学习路径"}</button></div>
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "replan") {
    const project = activeProject();
    const isLoading = state.replan.status === "loading";
    return `<div class="modal-backdrop"><section class="modal-card expand-path-modal">
      <button class="modal-close" data-action="close-dialog" ${isLoading ? "disabled" : ""}>×</button>
      <p class="eyebrow">Replanning</p>
      <h2>重新规划学习路径</h2>
      <p class="subtle">AI 会重新生成 Topic、任务、关系与来源；已生成的知识卡片、论文库和能匹配到的 Topic 设置会尽量保留。</p>
      <div class="profile-form-grid expand-form-grid">
        <label class="full-row"><span>新的学习目标</span><textarea id="replan-goal" ${isLoading ? "disabled" : ""} placeholder="描述你想调整后的学习目标、侧重点或时间安排。">${escapeHtml(state.dialog.goal || project.goal || project.title)}</textarea></label>
        <label><span>当前基础</span>
          <select id="replan-current-level" ${isLoading ? "disabled" : ""}>
            ${option("beginner", "零基础", state.dialog.currentLevel)}
            ${option("intermediate", "有相关基础", state.dialog.currentLevel)}
            ${option("advanced", "进阶研究", state.dialog.currentLevel)}
          </select>
        </label>
        <label><span>学习深度</span>
          <select id="replan-depth" ${isLoading ? "disabled" : ""}>
            ${option("quick_start", "快速入门", state.dialog.depth)}
            ${option("systematic", "系统学习", state.dialog.depth)}
            ${option("paper_research", "论文研究", state.dialog.depth)}
            ${option("engineering", "工程实践", state.dialog.depth)}
          </select>
        </label>
        <label><span>时间预算</span><input id="replan-time-budget" value="${escapeHtml(state.dialog.timeBudget || "")}" ${isLoading ? "disabled" : ""} placeholder="例如：1 周 / 20 小时"></label>
        <label><span>输出偏好</span>
          <select id="replan-output-preference" ${isLoading ? "disabled" : ""}>
            ${option("topic_map_tasks_cards", "Topic Map + 任务 + 卡片", state.dialog.outputPreference)}
            ${option("paper_reading", "论文阅读路线", state.dialog.outputPreference)}
            ${option("engineering_practice", "工程实践路线", state.dialog.outputPreference)}
            ${option("exam_review", "复习备考路线", state.dialog.outputPreference)}
          </select>
        </label>
      </div>
      ${state.replan.error ? `<p class="inline-error">${escapeHtml(state.replan.error)}</p>` : ""}
      ${isLoading ? `<div class="generation-steps compact">${generationStep("读取当前项目", "保留卡片、论文库和可匹配设置", "done")}${generationStep("重新生成路径", "按新目标生成 Topic / 任务 / 关系", "current")}${generationStep("写回本地项目", "替换规划并归档 AI 记录", "")}</div>` : ""}
      <div class="modal-actions"><button class="btn" data-action="close-dialog" ${isLoading ? "disabled" : ""}>取消</button><button class="btn btn-primary" data-action="confirm-replan" ${isLoading ? "disabled" : ""}>${isLoading ? "重新规划中…" : "确认重新规划"}</button></div>
    </section></div>`;
  }
  if (typeof state.dialog === "object" && state.dialog?.type === "replan-result") {
    const result = state.replan.result?.plan || {};
    const replan = state.replan.result?.replan || {};
    const project = result.project || {};
    const topics = Array.isArray(result.topics) ? result.topics : [];
    const tasks = Array.isArray(result.tasks) ? result.tasks : [];
    const grouped = {
      prerequisite: topics.filter(topic => topic.type === "prerequisite"),
      core: topics.filter(topic => topic.type === "core"),
      extension: topics.filter(topic => topic.type === "extension"),
    };
    const isSaving = state.replan.status === "saving";
    return `<div class="modal-backdrop"><section class="modal-card replan-review-modal">
      <button class="modal-close" data-action="close-dialog" ${isSaving ? "disabled" : ""}>×</button>
      <p class="eyebrow">Review before applying</p>
      <h2>${escapeHtml(project.title || "重新规划草案")}</h2>
      <p class="subtle">${escapeHtml(project.goal || state.dialog.goal || "")}</p>
      ${planRationaleBlock(result)}
      <div class="replan-review-stats">
        <div><span>Topic</span><b>${topics.length}</b></div>
        <div><span>任务</span><b>${tasks.length}</b></div>
        <div><span>关系</span><b>${Array.isArray(result.relations) ? result.relations.length : 0}</b></div>
        <div><span>保留产物</span><b>${replan.preservedTopicAssetCount || 0}</b></div>
      </div>
      ${(result.warnings || []).length ? `<div class="result-warning">${(result.warnings || []).map(item => `<span>⚠ ${escapeHtml(item)}</span>`).join("")}</div>` : ""}
      ${state.replan.error ? `<p class="inline-error">${escapeHtml(state.replan.error)}</p>` : ""}
      ${isSaving ? `<div class="generation-steps compact">${generationStep("确认草案", "使用当前预览中的 Topic / 任务 / 关系", "done")}${generationStep("写回项目", "保留可匹配的卡片、论文库与检索画像", "current")}${generationStep("刷新 Topic Map", "切换到新的学习路径", "")}</div>` : ""}
      <div class="replan-review-grid">
        ${topicGroup("01 · 前置知识", grouped.prerequisite)}
        ${topicGroup("02 · 核心研究", grouped.core)}
        ${topicGroup("03 · 扩展方向", grouped.extension)}
      </div>
      <div class="modal-actions"><button class="btn" data-action="close-dialog" ${isSaving ? "disabled" : ""}>暂不接受</button><button class="btn btn-primary" data-action="accept-replan" ${isSaving ? "disabled" : ""}>${isSaving ? "写入中…" : "接受重规划"}</button></div>
    </section></div>`;
  }
  return "";
}

function notificationCenterDialog() {
  const project = activeProject();
  const reminders = projectReminders(project);
  const activeCount = activeReminderCount(project);
  const visibleReminders = reminders.slice().sort((a, b) => {
    const aSnoozed = isReminderSnoozed(a) ? 1 : 0;
    const bSnoozed = isReminderSnoozed(b) ? 1 : 0;
    return aSnoozed - bSnoozed
      || reminderPriorityRank(a.priority) - reminderPriorityRank(b.priority)
      || timestampOf(b.updatedAtISO) - timestampOf(a.updatedAtISO);
  });
  return `<div class="modal-backdrop"><section class="modal-card notification-modal">
    <button class="modal-close" data-action="close-dialog">×</button>
    <div class="notification-head">
      <div>
        <p class="eyebrow">Reminder center</p>
        <h2>提醒</h2>
        <p>${escapeHtml(project.title)} · ${activeCount ? `${activeCount} 项需要处理` : "当前没有紧急提醒"}</p>
      </div>
      ${visibleReminders.length ? `<button class="btn btn-sm" data-action="mark-all-reminders-read">全部标为已读</button>` : ""}
    </div>
    ${visibleReminders.length
      ? `<div class="notification-list">${visibleReminders.map(renderReminderItem).join("")}</div>`
      : `<div class="notification-empty"><div class="metric-icon">${icons.bell}</div><h3>提醒已清空</h3><p>新的候选卡片、待推进任务和论文笔记会自动出现在这里。</p></div>`}
  </section></div>`;
}

function renderReminderItem(item) {
  const snoozed = isReminderSnoozed(item);
  const updating = state.reminderUpdating === item.id;
  return `<article class="notification-item ${item.status || "unread"} ${snoozed ? "snoozed" : ""}">
    <div class="notification-item-main">
      <div class="notification-item-top">
        <span class="badge ${reminderBadgeColor(item)}">${reminderGroupLabel(item.group)}</span>
        <time>${snoozed ? `稍后：${formatDateTime(item.snoozedUntilISO)}` : formatRelativeTime(item.updatedAtISO)}</time>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(trimText(item.detail, 150))}</p>
    </div>
    <div class="notification-actions">
      <button class="btn btn-sm btn-primary" data-reminder-open="${escapeHtml(item.id)}" ${updating ? "disabled" : ""}>${escapeHtml(item.actionLabel || "查看")}</button>
      <button class="btn btn-sm" data-reminder-status="read" data-reminder-id="${escapeHtml(item.id)}" ${item.status === "read" || updating ? "disabled" : ""}>已读</button>
      <button class="btn btn-sm" data-reminder-status="snoozed" data-reminder-id="${escapeHtml(item.id)}" ${updating ? "disabled" : ""}>稍后</button>
      <button class="btn btn-sm btn-soft" data-reminder-status="done" data-reminder-id="${escapeHtml(item.id)}" ${updating ? "disabled" : ""}>完成</button>
    </div>
  </article>`;
}

function reminderBadgeColor(item) {
  if (item.priority === "high") return "red";
  return ({ knowledge: "amber", resource: "blue", task: "green" })[item.group] || "blue";
}

function reminderGroupLabel(group) {
  return ({ knowledge: "知识审核", resource: "资源处理", task: "学习任务" })[group] || "提醒";
}

function reminderPriorityRank(value) {
  return ({ high: 0, medium: 1, low: 2 })[value] ?? 1;
}

function createProjectView() {
  if (state.planner.stage === "loading" || state.planner.stage === "saving") return shell(`
    <section class="planner-shell">
      <div class="planner-loading panel">
        <div class="planner-orbit"><span>${icons.spark}</span></div>
        <p class="eyebrow">Research planning agent</p>
        <h2>${state.planner.stage === "saving" ? "正在把学习项目写入本地" : "正在把领域变成一条可研究的路径"}</h2>
        <p>${state.planner.stage === "saving" ? "正在创建项目文件夹，并保存 Topic、任务、来源与规划草案。" : "AI 正在理解目标、生成检索式，并将领域拆解为可执行 Topic。"}</p>
        <div class="generation-steps">
          ${state.planner.stage === "saving"
            ? `${generationStep("确认规划草案", "使用你审核过的 AI 规划结果", "done")}
               ${generationStep("创建本地项目文件夹", "写入 data/projects/<project-id>/", "current")}
               ${generationStep("保存结构化数据", "Topic、任务、来源和关系会分文件保存", "")}`
            : `${generationStep("分析研究目标", "识别领域、基础与期望深度", "done")}
               ${generationStep("生成检索策略", "覆盖综述、经典工作与近期进展", "current")}
               ${generationStep("检索可靠来源", "优先论文、综述与官方资料", "")}
               ${generationStep("拆解 Topic 与任务", "建立前置关系和学习顺序", "")}`}
        </div>
      </div>
    </section>
  `, false, false);

  if (state.planner.stage === "result" && state.planner.result) {
    return shell(plannerResult(state.planner.result), false, false);
  }

  return shell(`
    <section class="planner-shell">
      <div class="planner-intro">
        <span class="planner-mark">${icons.spark}</span>
        <p class="eyebrow">Start a new learning project</p>
        <h1>你想研究什么？</h1>
        <p>说清楚你的领域、已有基础和关注方向。AI 会先检索，再把它整理成一条可以审核的研究路径。</p>
      </div>
      <form class="planner-form panel" id="planner-form">
        <label for="research-goal">研究目标</label>
        <textarea id="research-goal" rows="5" placeholder="例如：我有深度学习基础，想系统研究多模态 Agent，重点关注近两年的代表论文和工程实现。">${escapeHtml(state.planner.goal)}</textarea>
        <div class="planner-controls">
          <label>当前基础
            <select id="planner-current-level">
              ${option("beginner", "零基础", state.planner.currentLevel)}
              ${option("intermediate", "有相关基础", state.planner.currentLevel)}
              ${option("advanced", "进阶研究", state.planner.currentLevel)}
            </select>
          </label>
          <label>目标深度
            <select id="planner-depth">
              ${option("quick_start", "快速入门", state.planner.depth)}
              ${option("systematic", "系统学习", state.planner.depth)}
              ${option("paper_research", "论文研究", state.planner.depth)}
              ${option("engineering", "工程实践", state.planner.depth)}
            </select>
          </label>
          <label>时间预算
            <input id="planner-time-budget" value="${escapeHtml(state.planner.timeBudget)}" placeholder="例如：1 周 / 20 小时" />
          </label>
          <label>产出偏好
            <select id="planner-output-preference">
              ${option("topic_map_tasks_cards", "Topic Map + 任务 + 卡片", state.planner.outputPreference)}
              ${option("paper_reading", "论文阅读路线", state.planner.outputPreference)}
              ${option("engineering_practice", "工程实践路线", state.planner.outputPreference)}
              ${option("exam_review", "复习备考路线", state.planner.outputPreference)}
            </select>
          </label>
        </div>
        <div class="prompt-examples">
          <button type="button" class="chip prompt-chip" data-prompt="我想从零开始系统学习强化学习，重点理解基本原理和经典算法。">从零学习一个领域</button>
          <button type="button" class="chip prompt-chip" data-prompt="我有 RAG 基础，想系统研究 GraphRAG，重点关注代表论文和工程实践。">基于已有基础进阶</button>
          <button type="button" class="chip prompt-chip" data-prompt="我想梳理多模态 Agent 最近两年的研究进展，以论文研究和方法对比为主。">以论文研究为主</button>
        </div>
        ${state.planner.error ? `<div class="planner-error">${escapeHtml(state.planner.error)}</div>` : ""}
        <div class="planner-form-foot">
          <div class="privacy-note"><span>✦</span><span>规划结果会先交给你审核，不会直接启动全部研究任务。</span></div>
          <button type="submit" class="btn btn-primary">开始检索与规划 ${icons.arrow}</button>
        </div>
      </form>
      <div class="planner-features">
        <div><b>01</b><strong>理解研究意图</strong><span>自动推断基础、目标和关注方向</span></div>
        <div><b>02</b><strong>生成并执行检索</strong><span>区分真实来源与模型已有知识</span></div>
        <div><b>03</b><strong>拆成可执行任务</strong><span>建立 Topic、前置关系与交付物</span></div>
      </div>
    </section>
  `, false, false);
}

function generationStep(title, desc, status) {
  return `<div class="generation-step ${status}"><i>${status === "done" ? "✓" : status === "current" ? "↻" : ""}</i><div><strong>${title}</strong><span>${desc}</span></div></div>`;
}

function option(value, label, selected) {
  return `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(label)}</option>`;
}

function plannerResult(result) {
  const project = result.project || {};
  const topics = Array.isArray(result.topics) ? result.topics : [];
  const queries = Array.isArray(result.search_queries) ? result.search_queries : [];
  const tasks = Array.isArray(result.tasks) ? result.tasks : [];
  const retrievalExecuted = project.retrieval_status === "executed";
  const grouped = {
    prerequisite: topics.filter(topic => topic.type === "prerequisite"),
    core: topics.filter(topic => topic.type === "core"),
    extension: topics.filter(topic => topic.type === "extension"),
  };
  return `
    <section class="planner-result">
      <div class="result-header">
        <button class="link-button" data-action="edit-goal">← 修改研究目标</button>
        <div class="result-title-row">
          <div><p class="eyebrow">AI generated plan</p><h1>${escapeHtml(project.title || "新的研究项目")}</h1><p>${escapeHtml(project.goal || state.planner.goal)}</p></div>
          <button class="btn btn-primary" data-action="use-plan">接受规划并创建项目</button>
        </div>
        <div class="intent-pills">
          <span class="badge green">${escapeHtml(project.current_level || "intermediate")} → ${escapeHtml(project.target_level || "advanced")}</span>
          ${(project.focus || []).map(item => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
          <span class="badge ${retrievalExecuted ? "green" : "amber"}">${retrievalExecuted ? "✓ 已执行联网检索" : "⚠ 尚未执行联网检索"}</span>
        </div>
      </div>
      ${(result.warnings || []).length ? `<div class="result-warning">${(result.warnings || []).map(item => `<span>⚠ ${escapeHtml(item)}</span>`).join("")}</div>` : ""}
      ${state.planner.error ? `<div class="planner-error">${escapeHtml(state.planner.error)}</div>` : ""}
      <div class="result-grid">
        <aside class="panel">
          ${planRationaleBlock(result)}
          <div class="side-section"><div class="side-title">检索策略 <span>${queries.length} 组</span></div>
            <div class="query-list">${queries.map((item, index) => `<div class="query-item"><b>${String(index + 1).padStart(2, "0")}</b><div><strong>${escapeHtml(item.query)}</strong><span>${purposeLabel(item.purpose)}</span></div></div>`).join("")}</div>
          </div>
          <div class="side-section"><div class="side-title">规划摘要</div>
            <div class="summary-row"><span>Topic 数量</span><b>${topics.length}</b></div>
            <div class="summary-row"><span>研究任务</span><b>${tasks.length}</b></div>
            <div class="summary-row"><span>预计时间</span><b>${project.estimated_hours || "—"} 小时</b></div>
            <div class="summary-row"><span>检索来源</span><b>${(result.sources || []).length}</b></div>
          </div>
        </aside>
        <main class="panel plan-preview">
          <div class="panel-head"><div><h3>Topic Map 预览</h3><small>按依赖关系生成，可在下一步继续编辑</small></div><span class="badge blue">${topics.length} Topics</span></div>
          ${topicGroup("01 · 前置知识", grouped.prerequisite)}
          ${topicGroup("02 · 核心研究", grouped.core)}
          ${topicGroup("03 · 扩展方向", grouped.extension)}
        </main>
        <aside class="panel task-preview">
          <div class="panel-head"><div><h3>首轮研究任务</h3><small>按优先级排序</small></div></div>
          <div class="task-preview-list">${tasks.slice(0, 7).map((task, index) => `<div class="task-preview-item"><i>${index + 1}</i><div><strong>${escapeHtml(task.title)}</strong><span>${escapeHtml(task.deliverable || "")}</span></div><em class="${task.priority || "medium"}">${priorityLabel(task.priority)}</em></div>`).join("")}</div>
        </aside>
      </div>
    </section>`;
}

function planRationaleBlock(result = {}) {
  const rationale = result.path_design_rationale || result.design_rationale || result.rationale || "";
  const bullets = normalizeDisplayList(result.path_design_points || result.design_points || result.assumptions).slice(0, 4);
  if (!rationale && !bullets.length) return "";
  return `<div class="side-section rationale-section"><div class="side-title">路径设计理由</div>
    ${rationale ? `<p>${escapeHtml(rationale)}</p>` : ""}
    ${bullets.length ? `<div class="rationale-list">${bullets.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>` : ""}
  </div>`;
}

function normalizeDisplayList(value) {
  if (Array.isArray(value)) return value.map(item => typeof item === "string" ? item : item?.content || item?.text || item?.rationale || "").filter(Boolean);
  return String(value || "").trim() ? [String(value).trim()] : [];
}

function topicGroup(label, topics) {
  if (!topics.length) return "";
  return `<div class="plan-topic-group"><div class="lane-label">${label}</div><div class="plan-topic-list">${topics.map(topic => `<article><span>${escapeHtml(topic.type || "core")}</span><strong>${escapeHtml(topic.title)}</strong><p>${escapeHtml(topic.learning_objective || topic.description || "")}</p><small>${escapeHtml(topic.difficulty || "intermediate")} · ${topic.estimated_minutes || 45} 分钟</small></article>`).join("")}</div></div>`;
}

function purposeLabel(value) {
  return ({ overview: "领域综述", foundations: "经典基础", recent: "近期进展", methods: "方法体系", applications: "应用实践" })[value] || "研究检索";
}
function priorityLabel(value) { return ({ high: "高", medium: "中", low: "低" })[value] || "中"; }
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function metric(icon, value, label, delta) {
  return `<article class="metric-card"><div class="metric-top"><span class="metric-icon">${icons[icon]}</span><span class="metric-delta">${delta}</span></div><div class="metric-value">${value}</div><div class="metric-label">${label}</div></article>`;
}
function activity(title, desc, time, warn = false) {
  return `<div class="activity ${warn ? "warn" : ""}"><i class="activity-dot"></i><div class="activity-text"><strong>${title}</strong>${desc}</div><time>${time}</time></div>`;
}

function workspaceView() {
  const project = activeProject();
  const topic = currentTopic(project);
  const topics = projectTopicDetails(project);
  const hasCard = Boolean(topic.card);
  const mode = state.workspaceMode === "research" || !hasCard ? "research" : "card";
  return shell(`
    <div class="section-head topic-workspace-head">
      <div>
        <p class="eyebrow">Focused learning</p>
        <h2>${escapeHtml(topic.title)}</h2>
        <p>${escapeHtml(topic.learning_objective || topic.description || project.goal)} · ${topics.length} 个 Topic</p>
      </div>
      <div class="topic-mode-switch" aria-label="Topic 学习模式">
        <button class="${mode === "card" ? "active" : ""}" data-workspace-mode="card" ${hasCard ? "" : "disabled"}>知识卡片</button>
        <button class="${mode === "research" ? "active" : ""}" data-workspace-mode="research">研究与补充</button>
        <button data-view="map">查看路径图</button>
      </div>
    </div>
    <section class="topic-workspace-grid">
      ${workspaceTopicRail(project)}
      <main class="panel topic-learning-main">
        ${mode === "card" ? workspaceFullCard(project) : workspaceResearchPanel(project)}
      </main>
      ${workspaceKnowledgeOutline(project, mode)}
    </section>
  `, state.cardGeneration.status === "loading" || state.paperSearch.status === "loading");
}

function workspaceTopicRail(project) {
  const topics = projectTopicDetails(project);
  const total = topics.length || Number(project.topicsTotal || 0);
  const completed = Number(project.topicsDone || 0);
  return `<aside class="panel topic-tree-panel">
    <div class="side-section">
      <div class="side-title">学习路径 <button class="link-button" data-view="map">编辑图</button></div>
      <div class="summary-row"><span>Topic 进度</span><b>${completed} / ${total}</b></div>
      <div class="mini-progress"><i style="width:${Math.min(100, Number(project.progress || 0))}%"></i></div>
    </div>
    <div class="topic-hierarchy">
      <div class="side-title">Topic 层级 <span>${topics.length}</span></div>
      <div class="hierarchy-tree">
        ${hierarchicalTopicList(project)}
      </div>
    </div>
  </aside>`;
}

function hierarchicalTopicList(project) {
  const topics = projectTopicDetails(project);
  const childrenByTopic = topicChildrenMap(project);
  const incoming = new Set();
  for (const children of childrenByTopic.values()) {
    children.forEach(topic => incoming.add(topic.title));
  }
  const roots = topics.filter(topic => !incoming.has(topic.title));
  const displayRoots = roots.length ? roots : topics;
  return displayRoots.map(topic => hierarchyTopicNode(topic, childrenByTopic, new Set(), 0)).join("");
}

function hierarchyTopicNode(topic, childrenByTopic, seen, depth) {
  if (!topic || seen.has(topic.title) || depth > 7) return "";
  const nextSeen = new Set([...seen, topic.title]);
  const children = (childrenByTopic.get(topic.title) || []).filter(child => !nextSeen.has(child.title));
  const active = topic.title === state.selectedTopic;
  return `<div class="hierarchy-branch depth-${Math.min(depth, 4)}">
    <button class="hierarchy-topic ${active ? "active" : ""} ${topic.completed || topic.card?.status === "accepted" ? "completed" : ""}" data-topic="${escapeHtml(topic.title)}">
      <span class="hierarchy-marker">${topic.completed || topic.card?.status === "accepted" ? "✓" : depth + 1}</span>
      <span><strong>${escapeHtml(topic.title)}</strong><small>${escapeHtml(topic.stage || topicTypeLabel(topic.type))}</small></span>
    </button>
    ${children.length ? `<div class="hierarchy-children">${children.map(child => hierarchyTopicNode(child, childrenByTopic, nextSeen, depth + 1)).join("")}</div>` : ""}
  </div>`;
}

function workspaceFullCard(project) {
  const topic = currentTopic(project);
  const card = topic.card;
  const isGenerating = state.cardGeneration.status === "loading" && state.cardGeneration.topicTitle === topic.title;
  if (!card) {
    return `<section class="workbench-empty-card">
      <div class="metric-icon">${icons.spark}</div>
      <p class="eyebrow">Knowledge card</p>
      <h2>这个 Topic 还没有知识卡片</h2>
      <p>先进入研究区检索和选择证据，再生成第一版深度知识卡片。</p>
      <button class="btn btn-primary" data-workspace-mode="research">${icons.search} 开始研究</button>
    </section>`;
  }
  return `<div class="topic-card-reader">
    <div class="card-toolbar">
      <div class="status-line"><span class="badge ${card.status === "accepted" ? "green" : "amber"}">${card.status === "accepted" ? "正式知识" : "候选知识"}</span><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge blue">${card.sourceCount || 0} 个引用来源</span></div>
      <div><button class="btn btn-sm" data-workspace-mode="research">补充研究</button> <button class="btn btn-sm" data-action="generate-card" ${isGenerating ? "disabled" : ""}>${isGenerating ? "重新生成中…" : "AI 重新生成"}</button> <button class="btn btn-primary btn-sm" data-action="accept-card" ${card.status === "accepted" ? "disabled" : ""}>${card.status === "accepted" ? "已完成" : "接受并完成"}</button></div>
    </div>
    <article class="document topic-document">
      <header class="doc-head"><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(project.title)} · ${escapeHtml(topic.difficulty || "intermediate")} · AI 生成于 ${formatDateTime(card.generatedAtISO)}</p></header>
      <section class="doc-section" id="overview"><h3>定义与边界</h3><p>${escapeHtml(card.definition_boundary || card.summary)}</p><div class="knowledge-callout"><strong>为什么重要</strong><p>${escapeHtml(card.importance)}</p></div></section>
      ${renderCardItems("prerequisite", "理解前检查", card.prerequisite_check, "question", "answer")}
      ${card.mental_model ? `<section class="doc-section" id="mental-model"><h3>核心心智模型</h3><p>${escapeHtml(card.mental_model)}</p></section>` : ""}
      ${renderCardItems("idea", "核心概念与原理", card.core_ideas, "title", "content")}
      ${renderCardItems("mechanism", "机制推演", card.mechanism, "step", "description", true)}
      ${renderCardItems("examples", "逐步示例", card.worked_examples, "title", "walkthrough", true)}
      ${renderCardItems("comparison", "方法辨析", card.comparisons, "dimension", "analysis")}
      ${renderCardItems("application", "典型应用", card.applications, "scenario", "description")}
      ${renderCardItems("limits", "局限、假设与失效条件", card.limitations, "title", "description")}
      ${renderCardItems("misconceptions", "常见误区", card.common_misconceptions, "misconception", "correction")}
      ${renderCardItems("relations", "相关概念", card.related_concepts, "title", "relation")}
      ${renderLearningPath(card.learning_path)}
      ${renderTakeaways(card.key_takeaways)}
      ${renderPracticeQuestions(card.practice_questions)}
      ${renderRepresentativeWorks(card.representative_works)}
      <section class="doc-section evidence-note" id="evidence"><h3>证据边界</h3><p>${escapeHtml(card.evidence_note)}</p></section>
    </article>
  </div>`;
}

function workspaceKnowledgeOutline(project, mode) {
  const topic = currentTopic(project);
  const card = topic.card;
  const sections = card ? [
    ["overview", "定义与边界"],
    ["prerequisite", "理解前检查"],
    ["mental-model", "核心心智模型"],
    ["idea", "核心概念与原理"],
    ["mechanism", "机制推演"],
    ["examples", "逐步示例"],
    ["comparison", "方法辨析"],
    ["limits", "局限与失效条件"],
    ["misconceptions", "常见误区"],
    ["practice", "练习与迁移"],
    ["evidence", "证据边界"],
  ] : [];
  const available = sections.filter(([id]) => documentSectionAvailable(card, id));
  return `<aside class="panel knowledge-outline-panel">
    <div class="side-section">
      <div class="side-title">知识目录 <span>${available.length}</span></div>
      ${card ? `<nav class="knowledge-outline">${available.map(([id, label], index) => `<button data-scroll-section="${id}"><span>${String(index + 1).padStart(2, "0")}</span>${label}</button>`).join("")}</nav>` : `<div class="outline-empty">生成卡片后，这里会形成可导航的知识目录。</div>`}
    </div>
    <div class="side-section">
      <div class="side-title">当前学习动作</div>
      <div class="learning-action-list">
        <button class="${mode === "card" ? "active" : ""}" data-workspace-mode="card" ${card ? "" : "disabled"}><b>阅读与理解</b><small>沿知识结构深入当前 Topic</small></button>
        <button class="${mode === "research" ? "active" : ""}" data-workspace-mode="research"><b>研究与补证</b><small>检索论文、修正或扩展卡片</small></button>
        <button data-action="expand-current-topic"><b>拆分 Topic</b><small>补充前置、方法分支或应用节点</small></button>
      </div>
    </div>
    ${card ? evidencePanel(card, true) : ""}
  </aside>`;
}

function documentSectionAvailable(card, id) {
  if (!card) return false;
  const mapping = {
    overview: card.definition_boundary || card.summary,
    prerequisite: card.prerequisite_check,
    "mental-model": card.mental_model,
    idea: card.core_ideas,
    mechanism: card.mechanism,
    examples: card.worked_examples,
    comparison: card.comparisons,
    limits: card.limitations,
    misconceptions: card.common_misconceptions,
    practice: card.practice_questions,
    evidence: card.evidence_note,
  };
  const value = mapping[id];
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

function workspaceMapPanel(project, grouped) {
  const topic = currentTopic(project);
  return `<div class="workbench-map-head">
    <div>
      <p class="eyebrow">Topic Map</p>
      <h3>${escapeHtml(topic.title)}</h3>
      <small>${escapeHtml(topic.learning_objective || topic.description || project.goal || "从地图中选择 Topic 后，在右侧继续研究。")}</small>
    </div>
    <div class="status-line"><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge amber">${escapeHtml(topic.difficulty || "intermediate")}</span></div>
  </div>
  <div class="embedded-map">
      <div class="map-toolbar"><div class="segmented">${mapModeButton("path", "学习路径")}${mapModeButton("tree", "树形结构")}${mapModeButton("graph", "关系图")}</div><div class="zoom-controls"><button>−</button><button>100%</button><button>＋</button></div></div>
      ${mapCanvas(project, grouped)}
    </div>`;
}

function workspaceResearchPanel(project, options = {}) {
  const topic = currentTopic(project);
  const card = topic.card;
  const isGenerating = state.cardGeneration.status === "loading" && state.cardGeneration.topicTitle === topic.title;
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const searchForTopic = state.paperSearch.topicTitle === topic.title;
  const searchResults = searchForTopic ? state.paperSearch.results : [];
  const selectedIds = searchForTopic ? state.paperSearch.selectedIds : [];
  const isSearching = searchForTopic && state.paperSearch.status === "loading";
  const profile = topic.searchProfile || null;
  const profileGenerating = state.searchProfileGeneration.status === "loading" && state.searchProfileGeneration.topicTitle === topic.title;
  const autoEvidence = autoSelectedTopicEvidence(topic);
  const canGenerate = autoEvidence.length > 0 || (Array.isArray(card?.sourceRefs) && card.sourceRefs.length > 0);
  return `<div class="workbench-research">
    <div class="research-intro compact">
      <div class="research-intro-head"><span class="badge ${card ? "blue" : "green"}">${icons.spark} ${card ? "基于已有卡片继续研究" : "AI 可开始研究"}</span></div>
      <h2>${escapeHtml(options.title || topic.title)}</h2>
      <p>${escapeHtml(options.description || `研究范围：${topic.learning_objective || project.goal || "围绕当前 Topic 建立来源、结论与卡片。"}`)}</p>
      <div class="scope"><span class="chip">项目来源 ${sources.length}</span><span class="chip">检索结果 ${searchResults.length}</span><span class="chip">${autoEvidence.length ? `自动证据 ${autoEvidence.length}` : card?.sourceRefs?.length ? `复用证据 ${card.sourceRefs.length}` : "等待检索"}</span><span class="chip">${card ? "卡片已生成" : "卡片待生成"}</span></div>
      <button class="btn btn-primary generate-card-btn" data-action="generate-card" ${isGenerating || !canGenerate ? "disabled" : ""}>${icons.spark}${isGenerating ? "AI 正在生成完整卡片…" : card ? "AI 重新生成完整知识卡片" : "AI 生成完整知识卡片"}</button>
      ${state.cardGeneration.error && state.cardGeneration.topicTitle === topic.title ? `<p class="inline-error">${escapeHtml(state.cardGeneration.error)}</p>` : ""}
      ${!canGenerate ? `<p class="evidence-warning">请先在下方完成论文检索；系统会自动挑选相关且重要的结果作为 Topic Card 证据，不需要手动勾选。</p>` : ""}
    </div>
    <section class="paper-search-panel">
      <div class="paper-search-head"><div><p class="eyebrow">Evidence first</p><h3>先检索论文，再生成卡片</h3><small>Tavily · Semantic Scholar · arXiv · daily-papers 评分</small></div>${searchResults.length ? `<span class="badge blue">${searchResults.length} 篇结果</span>` : ""}</div>
      ${renderSearchProfilePanel(profile, profileGenerating, topic)}
      <div class="paper-search-bar"><input id="paper-search-input" value="${escapeHtml(searchForTopic ? state.paperSearch.query : (profile?.query || topic.title))}" placeholder="输入论文检索词"/><button class="btn btn-sm" data-action="search-papers" ${isSearching ? "disabled" : ""}>${isSearching ? "检索中…" : `${icons.search} 聚合检索`}</button></div>
      ${state.searchProfileGeneration.error && state.searchProfileGeneration.topicTitle === topic.title ? `<p class="inline-error">${escapeHtml(state.searchProfileGeneration.error)}</p>` : ""}
      ${state.paperSearch.error && searchForTopic ? `<p class="inline-error">${escapeHtml(state.paperSearch.error)}</p>` : ""}
      ${renderProviderStatus(searchForTopic ? state.paperSearch.providerStatus : {})}
      ${searchResults.length ? `<div class="paper-result-list">${searchResults.slice(0, 12).map(paper => renderPaperSearchResult(paper, selectedIds.includes(paper.id), (project.papers || []).some(item => item.id === paper.id))).join("")}</div>
      <div class="paper-search-actions"><span>系统将自动用 <b>${autoEvidence.length}</b> 篇推荐论文生成 Topic Card；勾选仅用于加入论文库精读。</span><button class="btn btn-sm" data-action="add-selected-papers" ${selectedIds.length ? "" : "disabled"}>添加已勾选 ${selectedIds.length} 篇到论文库</button><button class="btn btn-primary btn-sm" data-action="generate-card" ${autoEvidence.length && !isGenerating ? "" : "disabled"}>${icons.spark} 自动选证据生成卡片</button></div>` : `<div class="paper-search-empty">${icons.search}<p>输入检索词后，将同时查询三个来源。系统会自动选择高相关、高价值论文生成 Topic Card；勾选框只用于把论文加入论文库。</p></div>`}
    </section>
    <div class="chat-box"><input id="research-input" placeholder="可选：补充卡片要求，例如“侧重工程实践与常见误区”…" ${isGenerating ? "disabled" : ""}/><button class="btn btn-primary" data-action="send" ${isGenerating ? "disabled" : ""}>${isGenerating ? "生成中…" : "带要求生成"}</button></div>
  </div>`;
}

function workspaceCardPreview(project) {
  const topic = currentTopic(project);
  const card = topic.card;
  const isGenerating = state.cardGeneration.status === "loading" && state.cardGeneration.topicTitle === topic.title;
  return `<div class="workbench-card">
    <div class="card-toolbar">
      <div class="status-line"><span class="badge ${card.status === "accepted" ? "green" : "amber"}">${card.status === "accepted" ? "正式知识" : "候选知识"}</span><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge blue">${card.sourceCount || 0} 个引用来源</span></div>
      <div><button class="btn btn-sm" data-action="generate-card" ${isGenerating ? "disabled" : ""}>${isGenerating ? "重新生成中…" : "AI 重新生成"}</button> <button class="btn btn-primary btn-sm" data-action="accept-card" ${card.status === "accepted" ? "disabled" : ""}>${card.status === "accepted" ? "已进入知识库" : "接受 Topic Card"}</button></div>
    </div>
    <article class="embedded-card-preview">
      <header class="doc-head"><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(project.title)} · ${escapeHtml(topic.difficulty || "intermediate")} · AI 生成于 ${formatDateTime(card.generatedAtISO)}</p></header>
      <section class="doc-section" id="overview"><h3>一句话说明</h3><p>${escapeHtml(card.summary)}</p><div class="knowledge-callout"><strong>为什么重要</strong><p>${escapeHtml(card.importance)}</p></div></section>
      ${renderCardItems("idea", "核心思想", Array.isArray(card.core_ideas) ? card.core_ideas.slice(0, 2) : [], "title", "content")}
      <section class="doc-section evidence-note"><h3>证据说明</h3><p>${escapeHtml(card.evidence_note || "继续研究时会在已有卡片的证据基础上追加或替换来源。")}</p></section>
    </article>
  </div>`;
}

function workspaceTopicDesk(project) {
  const topic = currentTopic(project);
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const related = projectTopicDetails(project).filter(item => item.title !== topic.title).slice(0, 4);
  const visibleSources = sources.slice(0, 3);
  return `<aside class="panel workbench-topic-desk">
    <div class="side-section property-panel">
      <div class="side-title">当前 Topic <button class="link-button" data-action="more">${icons.more}</button></div>
      <h3>${escapeHtml(topic.title)}</h3>
      <p class="subtle">${escapeHtml(topic.learning_objective || topic.description || project.goal || "该 Topic 来自当前学习项目规划。")}</p>
      <div class="status-line"><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge amber">${escapeHtml(topic.difficulty || "intermediate")}</span></div>
      <div class="field"><label>学习深度</label><div class="depth-options"><button>概览</button><button class="active">标准</button><button>深入</button></div></div>
      <div class="field"><label>推荐理由</label><div class="field-value">${escapeHtml(topic.rationale || topic.learning_objective || "这是 AI 为当前学习目标规划的关键学习单元。")}</div></div>
      <div class="panel-actions"><button class="btn btn-sm" data-action="expand-current-topic">细化</button><button class="btn btn-primary btn-sm" data-action="generate-card" ${topic.card ? "" : "disabled"}>${topic.card ? "更新卡片" : "先检索"}</button></div>
    </div>
    ${topic.card ? workspaceCardPreview(project) : ""}
    ${workspaceResearchPanel(project, topic.card ? {
      title: "继续研究",
      description: "在已有卡片基础上补充新证据、修正结论，或重新生成更聚焦的 Topic Card。"
    } : {
      title: "开始研究",
      description: "还没有 Topic Card。先检索论文和来源，系统会自动选择证据生成第一版卡片。"
    })}
    ${topic.card ? evidencePanel(topic.card, true) : `<div class="side-section"><div class="side-title">来源与证据 <span>${sources.length}</span></div>${visibleSources.length ? visibleSources.map(item => sourceFromData(item)).join("") : `<div class="source-card"><h4>暂无来源</h4><p>可先在当前 Topic 的研究区检索论文、网页与官方文档。</p></div>`}</div>`}
    <div class="side-section">
      <div class="side-title">相关 Topic <span>${related.length}</span></div>
      <div class="topic-tree-list">${related.length ? related.map(item => `<button class="tree-item" data-topic="${escapeHtml(item.title)}">↔ ${escapeHtml(item.title)}</button>`).join("") : `<button class="tree-item">暂无相关 Topic</button>`}</div>
    </div>
    <div class="review-queue">
      <div class="panel-head"><div><h3>审核队列</h3><small>研究完成后进入知识库</small></div><span class="badge amber">待处理</span></div>
      ${reviewQueueItem("Topic Card", topic.title, topic.card?.status === "accepted" ? "已接受" : "低风险", topic.card?.status === "accepted" ? "blue" : "green")}
      ${project.relations?.[0] ? reviewQueueItem("关系", `${project.relations[0].from || "Topic"} → ${project.relations[0].to || topic.title}`, "低风险", "green") : ""}
      ${visibleSources[0] ? reviewQueueItem("Source Card", visibleSources[0].title || "来源卡片", "中风险", "amber") : ""}
      <div class="review-queue-actions"><button class="btn btn-sm btn-soft" data-action="select-safe">选择低风险</button><button class="btn btn-primary btn-sm" data-action="commit">合并</button></div>
    </div>
  </aside>`;
}

function mapView() {
  const project = activeProject();
  const topics = projectTopicDetails(project);
  const grouped = topicGroupByType(project);
  const total = topics.length || Number(project.topicsTotal || 0);
  const completed = Number(project.topicsDone || 0);
  return shell(`
    <div class="section-head"><div><h2>规划你的学习路径</h2><p>${escapeHtml(project.title)} · ${topics.length} 个 Topic · 核心 ${grouped.core.length} · 前置 ${grouped.prerequisite.length} · 扩展 ${grouped.extension.length}</p></div><div><button class="btn btn-sm" data-action="expand-current-topic">细化当前 Topic</button> <button class="btn btn-sm" data-action="expand-whole-path">扩展路径</button> <button class="btn btn-sm" data-action="replan">重新规划</button></div></div>
    <section class="workspace-grid">
      <aside class="panel side-panel">
        <div class="side-section">
          <div class="side-title">规划摘要 <span>${escapeHtml(project.retrievalStatus || "draft")}</span></div>
          <div class="summary-row"><span>预计总时长</span><b>${escapeHtml(project.estimatedHours || "—")} 小时</b></div>
          <div class="summary-row"><span>完成进度</span><b>${completed} / ${total}</b></div>
          <div class="mini-progress"><i style="width:${Math.min(100, Number(project.progress || 0))}%"></i></div>
          <div class="legend"><div><i class="pre"></i>前置知识 · ${grouped.prerequisite.length}</div><div><i class="core"></i>核心机制 · ${grouped.core.length}</div><div><i class="expand"></i>应用与扩展 · ${grouped.extension.length}</div></div>
        </div>
        <div class="side-section">
          <div class="side-title">Topic 列表 <span>${topics.length}</span></div>
          <div class="topic-tree-list">
            ${topics.map(topic => `<button class="tree-item ${topic.title === currentTopic(project).title ? "active" : ""}" data-topic="${escapeHtml(topic.title)}"><i></i>${escapeHtml(topic.title)}</button>`).join("")}
          </div>
        </div>
      </aside>
      <article class="panel map-panel">
        <div class="map-toolbar"><div class="segmented">${mapModeButton("path", "学习路径")}${mapModeButton("tree", "树形结构")}${mapModeButton("graph", "关系图")}</div><div class="zoom-controls"><button>−</button><button>100%</button><button>＋</button></div></div>
        ${mapCanvas(project, grouped)}
      </article>
      ${propertyPanel()}
    </section>
  `);
}

function mapModeButton(mode, label) {
  return `<button class="segment ${state.mapMode === mode ? "active" : ""}" data-map-mode="${mode}">${label}</button>`;
}

function mapCanvas(project, grouped) {
  if (state.mapMode === "tree") return treeMap(project);
  if (state.mapMode === "graph") return relationshipGraph(project);
  const stages = topicStageGroups(project, grouped);
  return `<div class="learning-map staged-learning-path">
    ${stages.map((stage, index) => stageLane(stage, index)).join("")}
  </div>`;
}

function lane(label, content) { return `<div class="lane"><div class="lane-label">${label}</div>${content}</div>`; }
function stageLane(stage, index) {
  if (!stage.topics.length) return "";
  return `<section class="path-stage">
    <header><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(stage.title)}</strong><p>${escapeHtml(stage.purpose || "")}</p></div>${stage.milestone ? `<em>里程碑 · ${escapeHtml(stage.milestone)}</em>` : ""}</header>
    <div class="node-row">${stage.topics.map((topic, topicIndex) => `${topicIndex ? '<span class="arrow">→</span>' : ""}${node(topic)}`).join("")}</div>
  </section>`;
}

function topicStageGroups(project, grouped = topicGroupByType(project)) {
  const topics = projectTopicDetails(project);
  const stages = Array.isArray(project.plan?.path_stages) ? project.plan.path_stages : [];
  if (stages.length) {
    const ordered = [...stages].sort((a, b) => Number(a.sequence || 0) - Number(b.sequence || 0));
    const used = new Set();
    const result = ordered.map(stage => ({
      ...stage,
      title: stage.title || stage.id || "学习阶段",
      topics: topics
        .filter(topic => topic.stage_id === stage.id || topic.stageId === stage.id)
        .sort((a, b) => Number(a.sequence || 0) - Number(b.sequence || 0))
        .map(topic => (used.add(topic.title), topic)),
    }));
    const remaining = topics.filter(topic => !used.has(topic.title));
    if (remaining.length) result.push({ title: "补充与分支", purpose: "尚未归入阶段的学习节点", topics: remaining });
    return result.filter(stage => stage.topics.length);
  }
  return [
    { title: "建立必要表征", purpose: "补齐理解核心机制所需的概念、符号与问题背景", topics: grouped.prerequisite },
    { title: "理解与推演机制", purpose: "沿主干掌握关键原理、方法与因果关系", topics: grouped.core },
    { title: "综合、应用与迁移", purpose: "比较方法、识别边界，并把知识迁移到真实问题", topics: grouped.extension },
  ].filter(stage => stage.topics.length);
}

function topicLane(label, topics) {
  if (!topics.length) return "";
  return lane(label, `<div class="node-row">${topics.map((topic, index) => `${index ? '<span class="arrow">→</span>' : ""}${node(topic)}`).join("")}</div>`);
}
function node(topic, done = false) {
  const title = typeof topic === "string" ? topic : topic.title;
  const type = typeof topic === "string" ? "core" : topic.type;
  const difficulty = typeof topic === "string" ? "intermediate" : (topic.difficulty || "intermediate");
  const minutes = typeof topic === "string" ? 45 : Number(topic.estimated_minutes || 45);
  return `<button class="topic-node ${title === state.selectedTopic ? "active" : ""} ${done ? "completed" : ""}" data-topic="${escapeHtml(title)}"><span class="node-type">${topicTypeLabel(type)}</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(difficulty)} · ${minutes} 分钟</small></button>`;
}

function treeMap(project) {
  const topics = projectTopicDetails(project);
  const relations = Array.isArray(project.relations) ? project.relations : [];
  const childrenByTopic = topicChildrenMap(project);
  const incoming = new Set(relations.map(rel => resolveTopicTitle(project, rel.to)).filter(Boolean));
  const roots = topics.filter(topic => !incoming.has(topic.title));
  const displayRoots = roots.length ? roots : topics.slice(0, 4);
  return `<div class="learning-map tree-map">
    ${displayRoots.map(topic => treeBranch(project, topic, childrenByTopic, new Set(), 0)).join("")}
  </div>`;
}

function treeBranch(project, topic, childrenByTopic, seen, depth) {
  if (!topic || seen.has(topic.title) || depth > 3) return "";
  const nextSeen = new Set([...seen, topic.title]);
  const children = (childrenByTopic.get(topic.title) || [])
    .filter(child => !nextSeen.has(child.title))
    .slice(0, 6);
  return `<article class="tree-branch depth-${depth}">
    <button class="tree-topic-card ${topic.title === state.selectedTopic ? "active" : ""}" data-topic="${escapeHtml(topic.title)}">
      <span>${topicTypeLabel(topic.type)}</span>
      <strong>${escapeHtml(topic.title)}</strong>
      <small>${escapeHtml(topic.learning_objective || topic.description || "")}</small>
    </button>
    ${children.length ? `<div class="tree-children">${children.map(child => treeBranch(project, child, childrenByTopic, nextSeen, depth + 1)).join("")}</div>` : ""}
  </article>`;
}

function topicChildrenMap(project) {
  const topics = projectTopicDetails(project);
  const byTitle = new Map(topics.map(topic => [topic.title, topic]));
  const children = new Map(topics.map(topic => [topic.title, []]));
  for (const relation of Array.isArray(project.relations) ? project.relations : []) {
    const from = resolveTopicTitle(project, relation.from);
    const to = resolveTopicTitle(project, relation.to);
    if (!from || !to || from === to || !byTitle.has(from) || !byTitle.has(to)) continue;
    const parent = relation.type === "prerequisite" ? from : from;
    const child = relation.type === "prerequisite" ? to : to;
    if (!children.get(parent).some(item => item.title === child)) children.get(parent).push(byTitle.get(child));
  }
  for (const topic of topics) {
    for (const prerequisite of Array.isArray(topic.prerequisite_ids) ? topic.prerequisite_ids : []) {
      const parent = resolveTopicTitle(project, prerequisite);
      if (!parent || parent === topic.title || !children.has(parent)) continue;
      if (!children.get(parent).some(item => item.title === topic.title)) children.get(parent).push(topic);
    }
  }
  return children;
}

function relationshipGraph(project) {
  const topics = projectTopicDetails(project);
  const grouped = topicGroupByType(project);
  const columns = [
    ["prerequisite", grouped.prerequisite, 16],
    ["core", grouped.core, 50],
    ["extension", grouped.extension, 84],
  ].filter(([, items]) => items.length);
  const positions = new Map();
  for (const [, items, x] of columns) {
    items.forEach((topic, index) => {
      const y = items.length === 1 ? 50 : 18 + (index * (64 / Math.max(1, items.length - 1)));
      positions.set(topic.title, { x, y });
    });
  }
  const lines = (project.relations || [])
    .map(relation => {
      const from = positions.get(resolveTopicTitle(project, relation.from));
      const to = positions.get(resolveTopicTitle(project, relation.to));
      if (!from || !to) return "";
      return `<line x1="${from.x}%" y1="${from.y}%" x2="${to.x}%" y2="${to.y}%" class="graph-edge ${escapeHtml(relation.type || "related")}"></line>`;
    })
    .join("");
  return `<div class="relationship-graph">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
    ${topics.map(topic => {
      const pos = positions.get(topic.title) || { x: 50, y: 50 };
      return `<button class="graph-topic ${topic.title === state.selectedTopic ? "active" : ""} ${escapeHtml(topic.type || "core")}" style="left:${pos.x}%;top:${pos.y}%;" data-topic="${escapeHtml(topic.title)}">
        <span>${topicTypeLabel(topic.type)}</span><strong>${escapeHtml(topic.title)}</strong>
      </button>`;
    }).join("")}
  </div>`;
}

function resolveTopicTitle(project, ref) {
  const value = String(ref || "").trim();
  if (!value) return "";
  const topics = projectTopicDetails(project);
  return topics.find(topic => topic.id === value || topic.title === value)?.title || "";
}
function propertyPanel() {
  const project = activeProject();
  const topic = currentTopic(project);
  const relations = Array.isArray(project.relations) ? project.relations : [];
  const prerequisites = relations
    .filter(rel => (rel.to === topic.id || rel.to === topic.title) && String(rel.type || "").includes("prerequisite"))
    .map(rel => rel.from)
    .slice(0, 3);
  return `<aside class="panel side-panel property-panel">
    <div class="side-section">
      <div class="side-title">Topic 属性 <button class="link-button" data-action="more">${icons.more}</button></div>
      <h3>${escapeHtml(topic.title)}</h3>
      <p class="subtle">${escapeHtml(topic.learning_objective || topic.description || project.goal || "该 Topic 来自当前学习项目规划。")}</p>
      <div class="status-line"><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge amber">${escapeHtml(topic.difficulty || "intermediate")}</span></div>
      <div class="field"><label>学习深度</label><div class="depth-options"><button>概览</button><button class="active">标准</button><button>深入</button></div></div>
      <div class="field"><label>前置 TOPIC</label><div>${prerequisites.length ? prerequisites.map(item => `<span class="chip done">${escapeHtml(item)}</span>`).join("") : `<span class="chip">暂无显式前置</span>`}</div></div>
      <div class="field"><label>推荐理由</label><div class="field-value">${escapeHtml(topic.rationale || topic.learning_objective || "这是 AI 为当前学习目标规划的关键学习单元。")}</div></div>
      <div class="field"><label>来源关联</label><div class="field-value">${(project.sources || []).length ? `当前项目保存了 ${(project.sources || []).length} 个检索来源，可在研究工作台继续筛选。` : "当前项目还没有保存来源。"}</div></div>
      <div class="panel-actions"><button class="btn btn-sm" data-action="expand-current-topic">细化此 Topic</button><button class="btn btn-primary btn-sm" data-view="workspace" data-workspace-mode="research">开始研究</button></div>
    </div>
  </aside>`;
}

function researchView() {
  const project = activeProject();
  const topic = currentTopic(project);
  const card = topic.card;
  const isGenerating = state.cardGeneration.status === "loading" && state.cardGeneration.topicTitle === topic.title;
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const related = projectTopicDetails(project).filter(item => item.title !== topic.title).slice(0, 3);
  const visibleSources = sources.slice(0, 4);
  const searchForTopic = state.paperSearch.topicTitle === topic.title;
  const searchResults = searchForTopic ? state.paperSearch.results : [];
  const selectedIds = searchForTopic ? state.paperSearch.selectedIds : [];
  const isSearching = searchForTopic && state.paperSearch.status === "loading";
  const profile = topic.searchProfile || null;
  const profileGenerating = state.searchProfileGeneration.status === "loading" && state.searchProfileGeneration.topicTitle === topic.title;
  const autoEvidence = autoSelectedTopicEvidence(topic);
  const canGenerate = autoEvidence.length > 0 || (Array.isArray(card?.sourceRefs) && card.sourceRefs.length > 0);
  return shell(`
    <div class="section-head"><div><h2>Topic 研究工作台</h2><p>${escapeHtml(project.title)} · 过程透明、来源可控、结论可追溯</p></div><button class="btn btn-sm" data-action="scope">修改研究范围</button></div>
    <section class="research-grid">
      <aside class="panel side-panel">
        <div class="side-section"><p class="eyebrow">Current topic</p><h3 style="margin:7px 0">${escapeHtml(topic.title)}</h3><p class="subtle">${topicTypeLabel(topic.type)} · ${escapeHtml(topic.difficulty || "标准深度")}</p><div class="mini-progress"><i style="width:${Math.min(100, Number(project.progress || 0))}%"></i></div><div class="summary-row"><span>项目进度</span><b>${project.progress || 0}%</b></div></div>
        <div class="side-section"><div class="side-title">学习目标</div><p class="subtle">${escapeHtml(topic.learning_objective || topic.description || project.goal)}</p></div>
        <div class="side-section"><div class="side-title">相关 Topic</div><div class="topic-tree-list">${related.length ? related.map(item => `<button class="tree-item" data-topic="${escapeHtml(item.title)}">↔ ${escapeHtml(item.title)}</button>`).join("") : `<button class="tree-item">暂无相关 Topic</button>`}</div></div>
      </aside>
      <article class="panel">
        <div class="research-intro">
          <div class="research-intro-head"><span class="badge ${card ? "blue" : "green"}">${icons.spark} ${card ? "已有 AI 知识卡片" : "AI 可开始研究"}</span>${card ? `<button class="link-button" data-view="workspace" data-workspace-mode="card">查看卡片 →</button>` : ""}</div>
          <h2>${escapeHtml(topic.title)}</h2>
          <p>研究范围：${escapeHtml(topic.learning_objective || project.goal || "围绕当前 Topic 建立来源、结论与卡片。")}</p>
          <div class="scope"><span class="chip">项目来源 ${sources.length}</span><span class="chip">检索结果 ${searchResults.length}</span><span class="chip">${autoEvidence.length ? `自动证据 ${autoEvidence.length}` : card?.sourceRefs?.length ? `复用证据 ${card.sourceRefs.length}` : "等待检索"}</span><span class="chip">${card ? "卡片已生成" : "卡片待生成"}</span></div>
          <button class="btn btn-primary generate-card-btn" data-action="generate-card" ${isGenerating || !canGenerate ? "disabled" : ""}>${icons.spark}${isGenerating ? "AI 正在生成完整卡片…" : card ? "AI 重新生成完整知识卡片" : "AI 生成完整知识卡片"}</button>
          ${state.cardGeneration.error && state.cardGeneration.topicTitle === topic.title ? `<p class="inline-error">${escapeHtml(state.cardGeneration.error)}</p>` : ""}
          ${!canGenerate ? `<p class="evidence-warning">请先在下方完成论文检索；系统会自动挑选相关且重要的结果作为 Topic Card 证据，不需要手动勾选。</p>` : ""}
        </div>
        <section class="paper-search-panel">
          <div class="paper-search-head"><div><p class="eyebrow">Evidence first</p><h3>先检索论文，再生成卡片</h3><small>Tavily · Semantic Scholar · arXiv · daily-papers 评分</small></div>${searchResults.length ? `<span class="badge blue">${searchResults.length} 篇结果</span>` : ""}</div>
          ${renderSearchProfilePanel(profile, profileGenerating, topic)}
          <div class="paper-search-bar"><input id="paper-search-input" value="${escapeHtml(searchForTopic ? state.paperSearch.query : (profile?.query || topic.title))}" placeholder="输入论文检索词"/><button class="btn btn-sm" data-action="search-papers" ${isSearching ? "disabled" : ""}>${isSearching ? "检索中…" : `${icons.search} 聚合检索`}</button></div>
          ${state.searchProfileGeneration.error && state.searchProfileGeneration.topicTitle === topic.title ? `<p class="inline-error">${escapeHtml(state.searchProfileGeneration.error)}</p>` : ""}
          ${state.paperSearch.error && searchForTopic ? `<p class="inline-error">${escapeHtml(state.paperSearch.error)}</p>` : ""}
          ${renderProviderStatus(searchForTopic ? state.paperSearch.providerStatus : {})}
          ${searchResults.length ? `<div class="paper-result-list">${searchResults.slice(0, 12).map(paper => renderPaperSearchResult(paper, selectedIds.includes(paper.id), (project.papers || []).some(item => item.id === paper.id))).join("")}</div>
          <div class="paper-search-actions"><span>系统将自动用 <b>${autoEvidence.length}</b> 篇推荐论文生成 Topic Card；勾选仅用于加入论文库精读。</span><button class="btn btn-sm" data-action="add-selected-papers" ${selectedIds.length ? "" : "disabled"}>添加已勾选 ${selectedIds.length} 篇到论文库</button><button class="btn btn-primary btn-sm" data-action="generate-card" ${autoEvidence.length && !isGenerating ? "" : "disabled"}>${icons.spark} 自动选证据生成卡片</button></div>` : `<div class="paper-search-empty">${icons.search}<p>输入检索词后，将同时查询三个来源。系统会自动选择高相关、高价值论文生成 Topic Card；勾选框只用于把论文加入论文库。</p></div>`}
        </section>
        <div class="chat-box"><input id="research-input" placeholder="可选：补充卡片要求，例如“侧重工程实践与常见误区”…" ${isGenerating ? "disabled" : ""}/><button class="btn btn-primary" data-action="send" ${isGenerating ? "disabled" : ""}>${isGenerating ? "生成中…" : "带要求生成"}</button></div>
      </article>
      <aside class="panel side-panel">
        <div class="panel-head"><div><h3>来源与证据</h3><small>已保存 ${sources.length} 个来源</small></div><button class="link-button" data-action="add-source">＋ 添加</button></div>
        ${visibleSources.length ? visibleSources.map(item => sourceFromData(item)).join("") : `<div class="source-card"><h4>暂无来源</h4><p>可先在新建项目时执行检索，或手动添加论文、网页与官方文档。</p></div>`}
        <div style="padding:5px 14px 16px"><button class="btn btn-sm" style="width:100%">查看全部 ${sources.length} 个来源</button></div>
        <div class="review-queue">
          <div class="panel-head"><div><h3>审核队列</h3><small>研究完成后进入知识库</small></div><span class="badge amber">待处理</span></div>
          ${reviewQueueItem("Topic Card", topic.title, "低风险", "green")}
          ${project.relations?.[0] ? reviewQueueItem("关系", `${project.relations[0].from || "Topic"} → ${project.relations[0].to || topic.title}`, "低风险", "green") : ""}
          ${visibleSources[0] ? reviewQueueItem("Source Card", visibleSources[0].title || "来源卡片", "中风险", "amber") : ""}
          <div class="review-queue-actions"><button class="btn btn-sm btn-soft" data-action="select-safe">选择低风险</button><button class="btn btn-primary btn-sm" data-action="commit">合并</button></div>
        </div>
      </aside>
    </section>
  `, true);
}
function source(meta,title,author,tags) { return `<article class="source-card"><div class="source-meta"><span>${escapeHtml(meta)}</span><span>•••</span></div><h4>${escapeHtml(title)}</h4><p>${escapeHtml(author)}</p><div class="source-tags">${tags.split(" · ").map(x=>`<span>${escapeHtml(x)}</span>`).join("")}</div></article>`; }
function sourceFromData(item) {
  const meta = item.query || item.url || "检索来源";
  const title = item.title || "Untitled Source";
  const summary = item.summary || item.content || item.url || "";
  const tags = [item.score ? `相关度 ${Math.round(item.score * 100)}%` : "待阅读", item.url ? "可追溯" : "需补充"].join(" · ");
  return source(meta, title, summary, tags);
}

function renderSearchProfilePanel(profile, generating, topic) {
  if (!profile) {
    return `<div class="search-profile-box empty">
      <div><strong>还没有 Topic 检索画像</strong><p>可以让 AI 先生成关键词、负向词、领域加权词和 arXiv 类别；你再按研究偏好微调。</p></div>
      <button class="btn btn-sm" data-action="generate-search-profile" ${generating ? "disabled" : ""}>${generating ? "AI 生成中…" : `${icons.spark} AI 生成画像`}</button>
    </div>`;
  }
  const keywordPreview = (profile.keywords || []).slice(0, 6);
  const boostPreview = (profile.domainBoostKeywords || []).slice(0, 4);
  const negativePreview = (profile.negativeKeywords || []).slice(0, 4);
  return `<div class="search-profile-box">
    <div class="search-profile-main">
      <div class="search-profile-title"><strong>Topic 检索画像</strong><span>${escapeHtml(profile.source === "user_adjusted" ? "用户已调整" : profile.source === "ai_generated" ? "AI 生成" : "默认")}</span></div>
      <p>${escapeHtml(profile.rationale || `用于 ${topic.title} 的论文检索排序。`)}</p>
      <div class="profile-chip-row">
        ${(profile.arxivCategories || []).slice(0, 5).map(item => `<span>arXiv ${escapeHtml(item)}</span>`).join("")}
        ${keywordPreview.map(item => `<span>+ ${escapeHtml(item)}</span>`).join("")}
        ${boostPreview.map(item => `<span>↑ ${escapeHtml(item)}</span>`).join("")}
        ${negativePreview.map(item => `<span class="negative">− ${escapeHtml(item)}</span>`).join("")}
      </div>
    </div>
    <div class="search-profile-actions">
      <button class="btn btn-sm" data-action="generate-search-profile" ${generating ? "disabled" : ""}>${generating ? "生成中…" : "AI 重生成"}</button>
      <button class="btn btn-sm btn-soft" data-action="edit-search-profile">编辑</button>
    </div>
  </div>`;
}

function renderPaperSearchResult(paper, selected, saved) {
  const providers = (paper.providers || [paper.provider]).map(providerLabel).join(" + ");
  const tier = recommendationTierMeta(paper.recommendationTier);
  const evidence = evidenceQualityMeta(paper.evidenceQuality);
  const reasons = Array.isArray(paper.scoreReasons) ? paper.scoreReasons.slice(0, 4) : [];
  const score = Number.isFinite(paper.dailyPaperScore) ? paper.dailyPaperScore : null;
  return `<label class="paper-result ${selected ? "selected" : ""}">
    <input class="check" type="checkbox" data-search-paper-id="${escapeHtml(paper.id)}" ${selected ? "checked" : ""}>
    <div>
      <div class="paper-result-meta"><span>${escapeHtml(providers)}</span><span>${paper.year || "年份未知"}${paper.citationCount ? ` · ${paper.citationCount} 引用` : ""}</span></div>
      <div class="paper-score-row"><span class="badge ${tier.color}">${tier.label}</span>${score !== null ? `<span class="score-pill">score ${escapeHtml(score)}</span>` : ""}<span class="score-pill">${evidence.label}</span>${saved ? `<span class="score-pill saved">已入库</span>` : ""}</div>
      <h4>${escapeHtml(paper.title)}</h4>
      <p>${escapeHtml(paper.abstract || "暂无摘要")}</p>
      ${reasons.length ? `<div class="score-reasons">${reasons.map(reason => `<span>${escapeHtml(reason)}</span>`).join("")}</div>` : ""}
      <small>${escapeHtml((paper.authors || []).slice(0, 4).join("、") || paper.venue || "作者信息暂缺")}</small>
    </div>
  </label>`;
}

function recommendationTierMeta(tier) {
  return ({
    must_read: { label: "必读", color: "green" },
    worth_reading: { label: "值得看", color: "blue" },
    skim: { label: "可略读", color: "amber" },
    skip: { label: "可跳过", color: "red" },
  })[tier] || { label: "待判断", color: "amber" };
}

function evidenceQualityMeta(value) {
  return ({
    ar5iv_ready: { label: "ar5iv 可全文" },
    pdf_ready: { label: "PDF 可解析" },
    abstract_ready: { label: "摘要级" },
    metadata_only: { label: "仅元数据" },
  })[value] || { label: "证据待查" };
}

function renderProviderStatus(status = {}) {
  const entries = Object.entries(status);
  if (!entries.length) return "";
  return `<div class="provider-status">${entries.map(([provider, value]) => `<span class="${value.ok ? "ok" : "failed"}">${providerLabel(provider)} ${value.ok ? `${value.count} 篇${value.mode === "domain_fallback" ? " · 域名降级" : ""}` : "暂不可用"}</span>`).join("")}</div>`;
}

function providerLabel(provider) {
  return ({ tavily: "Tavily", semantic_scholar: "Semantic Scholar", arxiv: "arXiv", upload: "本地 PDF" })[provider] || provider || "来源";
}
function reviewQueueItem(type, title, risk, color) {
  return `<div class="review-queue-item"><div><span>${escapeHtml(type)}</span><strong>${escapeHtml(title)}</strong></div><span class="badge ${color}">${escapeHtml(risk)}</span></div>`;
}

function taskDrawer() {
  const project = activeProject();
  const paused = state.aiTask.status === "paused";
  return `<div class="task-drawer ${paused ? "paused" : ""}"><i class="task-pulse"></i><div class="task-info"><strong>${paused ? "已暂停" : "AI 正在运行"} · ${escapeHtml(state.aiTask.label || "处理当前任务")}</strong><small>${escapeHtml(project.title)} · ${paused ? "继续后会从当前步骤重新发起请求" : "可以暂停或取消本次请求"}</small></div><div class="task-progress"><i></i></div><div class="task-actions"><button class="btn btn-sm" data-action="pause">${paused ? "继续" : "暂停"}</button><button class="btn btn-sm btn-danger" data-action="cancel">取消</button></div></div>`;
}

function beginAiTask(kind, label, resume) {
  if (activeAiController) activeAiController.abort();
  const controller = new AbortController();
  activeAiController = controller;
  activeAiResume = resume;
  state.taskRunning = true;
  state.aiTask = { status: "running", kind, label };
  return controller;
}

function finishAiTask(controller) {
  if (activeAiController !== controller) return;
  activeAiController = null;
  activeAiResume = null;
  state.taskRunning = false;
  state.aiTask = { status: "idle", kind: "", label: "" };
}

function isCancelledAiRequest(error) {
  return error?.name === "AbortError" || /abort/i.test(String(error?.message || ""));
}

function markAiOperationStatus(status) {
  const kind = state.aiTask.kind;
  if (kind === "planner") state.planner.stage = status === "paused" ? "paused" : "input";
  if (kind === "card") state.cardGeneration.status = status;
  if (kind === "paper-search") state.paperSearch.status = status;
  if (kind === "search-profile") state.searchProfileGeneration.status = status;
  if (kind === "paper-card") state.paperGeneration.status = status;
  if (kind === "replan") state.replan.status = status;
  if (kind === "expand") state.planExpansion.status = status;
  if (kind === "merge") state.merge.status = status;
}

function pauseOrResumeAiTask() {
  if (state.aiTask.status === "running") {
    if (activeAiController) activeAiController.abort();
    activeAiController = null;
    state.taskRunning = false;
    state.aiTask = { ...state.aiTask, status: "paused" };
    markAiOperationStatus("paused");
    showToast("AI 请求已停止；点击“继续”会重新执行当前步骤");
    render();
    return;
  }
  if (state.aiTask.status === "paused" && activeAiResume) {
    const resume = activeAiResume;
    resume();
  }
}

function cancelAiTask() {
  if (activeAiController) activeAiController.abort();
  activeAiController = null;
  activeAiResume = null;
  markAiOperationStatus("idle");
  state.taskRunning = false;
  state.aiTask = { status: "idle", kind: "", label: "" };
  if (state.dialog === "merging") state.dialog = null;
  showToast("本次 AI 任务已取消，未完成的结果不会写入");
  render();
}

function knowledgeView() {
  const project = activeProject();
  const topic = currentTopic(project);
  const card = topic.card;
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const isGenerating = state.cardGeneration.status === "loading" && state.cardGeneration.topicTitle === topic.title;
  if (!card) {
    return shell(`
      <div class="section-head"><div><h2>Topic Card</h2><p>一页理解一个 Topic，所有结论都有据可查</p></div></div>
      <section class="panel empty-card-state">
        <div class="metric-icon">${icons.spark}</div>
        <p class="eyebrow">AI knowledge card</p>
        <h2>为「${escapeHtml(topic.title)}」生成完整知识卡片</h2>
        <p>请先在研究工作台聚合检索 Semantic Scholar、arXiv 和 Tavily，勾选论文证据后再生成卡片。</p>
        <button class="btn btn-primary" data-view="workspace" data-workspace-mode="research">${icons.search} 去检索论文</button>
        ${state.cardGeneration.error && state.cardGeneration.topicTitle === topic.title ? `<p class="inline-error">${escapeHtml(state.cardGeneration.error)}</p>` : ""}
      </section>
    `);
  }
  return shell(`
    <div class="section-head"><div><h2>Topic Card</h2><p>一页理解一个 Topic，所有结论都有据可查</p></div><div><button class="btn btn-sm" data-action="generate-card" ${isGenerating ? "disabled" : ""}>${isGenerating ? "重新生成中…" : "AI 重新生成"}</button> <button class="btn btn-primary btn-sm" data-action="accept-card" ${card.status === "accepted" ? "disabled" : ""}>${card.status === "accepted" ? "已进入知识库" : "接受 Topic Card"}</button></div></div>
    <section class="document-layout">
      <article class="panel document">
        <header class="doc-head"><div class="status-line"><span class="badge ${card.status === "accepted" ? "green" : "amber"}">${card.status === "accepted" ? "正式知识" : "候选知识"}</span><span class="badge green">${topicTypeLabel(topic.type)}</span><span class="badge blue">${card.sourceCount || 0} 个引用来源</span></div><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(project.title)} · ${escapeHtml(topic.difficulty || "intermediate")} · AI 生成于 ${formatDateTime(card.generatedAtISO)}</p></header>
        <nav class="doc-nav"><a href="#overview">概述</a><a href="#idea">核心思想</a><a href="#mechanism">工作机制</a><a href="#application">应用</a><a href="#limits">局限</a><a href="#path">学习路径</a><a href="#takeaways">要点</a></nav>
        <section class="doc-section" id="overview"><h3>一句话说明</h3><p>${escapeHtml(card.summary)}</p><div class="knowledge-callout"><strong>为什么重要</strong><p>${escapeHtml(card.importance)}</p></div></section>
        ${renderCardItems("idea", "核心思想", card.core_ideas, "title", "content")}
        ${renderCardItems("mechanism", "工作机制", card.mechanism, "step", "description", true)}
        ${renderCardItems("application", "典型应用", card.applications, "scenario", "description")}
        ${renderCardItems("limits", "局限与权衡", card.limitations, "title", "description")}
        ${renderCardItems("relations", "相关概念", card.related_concepts, "title", "relation")}
        ${renderLearningPath(card.learning_path)}
        ${renderTakeaways(card.key_takeaways)}
        ${renderRepresentativeWorks(card.representative_works)}
        <section class="doc-section evidence-note"><h3>证据说明</h3><p>${escapeHtml(card.evidence_note)}</p></section>
      </article>
      ${evidencePanel(card)}
    </section>
  `);
}

function evidencePanel(card = currentTopic(activeProject()).card, embedded = false) {
  const project = activeProject();
  const sources = Array.isArray(card?.sourceRefs) && card.sourceRefs.length
    ? card.sourceRefs
    : (Array.isArray(project.sources) ? project.sources : []);
  const citations = Array.isArray(card?.citations) ? card.citations : [];
  const sourceIndex = Math.max(1, Number(state.evidence || citations[0]?.source_index || 1));
  const item = sources[sourceIndex - 1] || sources[0] || {};
  const topic = currentTopic(project);
  const tag = embedded ? "div" : "aside";
  const className = embedded ? "side-section evidence embedded-evidence" : "panel side-panel evidence";
  return `<${tag} class="${className}">
    <div class="side-title">来源证据 ${String(sourceIndex).padStart(2, "0")} <span>${item.score ? "高相关" : sources.length ? "已保存" : "待补充"}</span></div>
    <div class="evidence-source"><div class="source-icon">SRC</div><div><strong>${escapeHtml(item.title || "暂无来源")}</strong><small>${escapeHtml(item.url || item.query || "可在研究工作台补充来源")}</small></div></div>
    <blockquote>${escapeHtml(item.summary || "当前 Topic 还没有可展示的证据摘录。")}</blockquote>
    <div class="field"><label>支持的结论</label><div class="field-value">${escapeHtml(citations.find(citation => citation.source_index === sourceIndex)?.claim || topic.learning_objective || topic.description || project.goal || "待补充")}</div></div>
    <div class="field"><label>来源质量</label><div class="status-line"><span class="badge ${item.score ? "green" : "amber"}">${item.score ? `相关度 ${Math.round(item.score * 100)}%` : "待评估"}</span><span class="badge green">可追溯</span></div></div>
    ${citations.length > 1 ? `<div class="citation-switcher">${citations.map(citation => `<button class="citation ${citation.source_index === sourceIndex ? "active" : ""}" data-evidence="${citation.source_index}">${citation.source_index}</button>`).join("")}</div>` : ""}
    <button class="btn btn-primary" style="width:100%;margin-top:18px" data-action="open-source" ${item.url ? "" : "disabled"}>定位原文 ${icons.arrow}</button>
  </${tag}>`;
}

function renderCardItems(id, heading, items, titleKey, contentKey, numbered = false) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section class="doc-section" id="${id}"><h3>${heading}</h3><div class="card-item-grid">${items.map((item, index) => `<article class="knowledge-item">${numbered ? `<span class="knowledge-index">${index + 1}</span>` : ""}<div><h4>${escapeHtml(item[titleKey])}</h4><p>${escapeHtml(item[contentKey])}</p></div></article>`).join("")}</div></section>`;
}

function renderLearningPath(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section class="doc-section" id="path"><h3>建议学习路径</h3><div class="learning-path">${items.map((item, index) => `<article><span>${Number(item.order) || index + 1}</span><div><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.goal)}</p></div></article>`).join("")}</div></section>`;
}

function renderPracticeQuestions(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section class="doc-section" id="practice"><h3>练习与迁移</h3><div class="practice-list">${items.map((item, index) => `<article><span>${index + 1}</span><div><h4>${escapeHtml(item.question)}</h4><p>${escapeHtml(item.expected_answer || item.hint)}</p><small>${escapeHtml(item.level || "理解")}</small></div></article>`).join("")}</div></section>`;
}

function renderTakeaways(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section class="doc-section" id="takeaways"><h3>核心要点</h3><ul class="takeaway-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`;
}

function renderRepresentativeWorks(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section class="doc-section" id="works"><h3>代表来源</h3><div class="card-item-grid">${items.map(item => `<article class="knowledge-item"><div><h4>${escapeHtml(item.title)} <button class="citation" data-evidence="${item.source_index}">${item.source_index}</button></h4><p>${escapeHtml(item.contribution)}</p></div></article>`).join("")}</div></section>`;
}

function formatDateTime(value) {
  if (!value) return "刚刚";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "刚刚" : date.toLocaleString("zh-CN", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function activityView() {
  const project = activeProject();
  const events = buildActivityEvents(project);
  const visibleEvents = state.activityFilter === "all"
    ? events
    : events.filter(event => event.group === state.activityFilter);
  const stats = activityStats(project, events);
  const pendingCards = projectTopicDetails(project).filter(topic => topic.card && topic.card.status !== "accepted");
  const recentPapers = (Array.isArray(project.papers) ? project.papers : [])
    .slice()
    .sort((a, b) => timestampOf(b.card?.generatedAtISO || b.addedAtISO || b.updatedAtISO || b.year) - timestampOf(a.card?.generatedAtISO || a.addedAtISO || a.updatedAtISO || a.year))
    .slice(0, 4);
  const sources = Array.isArray(project.sources) ? project.sources : [];
  const tasks = Array.isArray(project.tasks) ? project.tasks : [];
  return shell(`
    <div class="section-head activity-head">
      <div>
        <h2>项目动态</h2>
        <p>${escapeHtml(project.title)} · ${events.length} 条记录 · 最近更新 ${formatRelativeTime(project.updatedAtISO || project.updatedAt)}</p>
      </div>
      <div class="segmented activity-filter">
        ${activityFilterButton("all", "全部", events.length)}
        ${activityFilterButton("agent", "Agent", stats.agent)}
        ${activityFilterButton("knowledge", "知识", stats.knowledge)}
        ${activityFilterButton("resource", "资源", stats.resource)}
        ${activityFilterButton("task", "任务", stats.task)}
      </div>
    </div>
    <section class="activity-summary">
      ${activityMetric("spark", stats.agent, "Agent 任务", "模型请求、规划与生成")}
      ${activityMetric("book", stats.knowledge, "知识变更", `${pendingCards.length} 张候选卡片`)}
      ${activityMetric("file", stats.resource, "资源更新", `${recentPapers.length || sources.length} 项最近资源`)}
      ${activityMetric("check", stats.task, "学习任务", `${tasks.length} 个任务在项目内`)}
    </section>
    <section class="activity-layout">
      <article class="panel activity-stream-panel">
        <div class="panel-head"><div><h3>时间线</h3><small>从本地项目文件实时汇总</small></div><span class="badge ${visibleEvents.length ? "green" : "amber"}">${visibleEvents.length} 条</span></div>
        ${visibleEvents.length ? `<div class="activity-timeline">${visibleEvents.map(renderActivityEvent).join("")}</div>` : activityEmptyState()}
      </article>
      <aside class="activity-side">
        <article class="panel">
          <div class="panel-head"><div><h3>待审核知识</h3><small>候选 Topic Card</small></div><span class="badge amber">${pendingCards.length}</span></div>
          <div class="activity-side-list">
            ${pendingCards.length ? pendingCards.slice(0, 5).map(topic => renderActivityKnowledgeItem(topic)).join("") : `<div class="activity-mini-empty">当前没有待审核卡片</div>`}
          </div>
        </article>
        <article class="panel">
          <div class="panel-head"><div><h3>最近资源</h3><small>论文与来源</small></div><button class="link-button" data-view="papers">论文库 →</button></div>
          <div class="activity-side-list">
            ${recentPapers.length
              ? recentPapers.map(renderActivityPaperItem).join("")
              : sources.slice(0, 4).map(renderActivitySourceItem).join("") || `<div class="activity-mini-empty">还没有保存论文或来源</div>`}
          </div>
        </article>
        <article class="panel">
          <div class="panel-head"><div><h3>任务状态</h3><small>来自学习规划</small></div><span class="badge blue">${tasks.length}</span></div>
          <div class="activity-side-list">
            ${tasks.slice(0, 5).map(renderActivityTaskItem).join("") || `<div class="activity-mini-empty">还没有拆解研究任务</div>`}
          </div>
        </article>
      </aside>
    </section>
  `);
}

function activityFilterButton(id, label, count) {
  return `<button class="segment ${state.activityFilter === id ? "active" : ""}" data-activity-filter="${id}">${label} ${count}</button>`;
}

function activityMetric(icon, value, label, delta) {
  return `<article class="metric-card activity-stat"><div class="metric-top"><span class="metric-icon">${icons[icon]}</span><span class="metric-delta">${escapeHtml(delta)}</span></div><div class="metric-value">${value}</div><div class="metric-label">${label}</div></article>`;
}

function buildActivityEvents(project) {
  const events = [];
  const push = event => {
    if (!event?.title) return;
    events.push({
      id: event.id || `${event.group || "event"}-${events.length}`,
      group: event.group || "agent",
      tone: event.tone || activityTone(event.group),
      timeISO: event.timeISO || project.updatedAtISO || project.createdAtISO || "",
      meta: event.meta || "",
      ...event,
    });
  };
  push({
    id: "project-created",
    group: "task",
    title: "学习项目已创建",
    detail: project.goal || "项目结构已写入本地知识库。",
    timeISO: project.createdAtISO || project.updatedAtISO,
    meta: `${projectTopicDetails(project).length || project.topicsTotal || 0} 个 Topic`,
  });
  if (project.updatedAtISO && project.updatedAtISO !== project.createdAtISO) {
    push({
      id: "project-updated",
      group: "task",
      title: "项目状态已更新",
      detail: `${project.topicsDone || 0} / ${project.topicsTotal || projectTopicDetails(project).length || 0} 个 Topic 已完成`,
      timeISO: project.updatedAtISO,
      meta: `${project.progress || 0}%`,
    });
  }
  for (const item of Array.isArray(project.aiInteractions) ? project.aiInteractions : []) {
    const content = item.content && typeof item.content === "object" ? item.content : {};
    const meta = content.topicTitle || content.paperTitle || content.goal || content.query || item.role || "";
    push({
      id: `ai-${item.stage || item.role}-${item.createdAtISO || events.length}`,
      group: activityGroupForStage(item.stage),
      title: activityTitleForInteraction(item),
      detail: activityDetailForInteraction(item),
      timeISO: item.createdAtISO,
      meta,
      tone: item.role === "user" ? "blue" : activityTone(activityGroupForStage(item.stage)),
    });
  }
  for (const topic of projectTopicDetails(project)) {
    if (topic.card?.generatedAtISO) {
      push({
        id: `topic-card-${topic.title}-${topic.card.generatedAtISO}`,
        group: "knowledge",
        title: topic.card.status === "accepted" ? "Topic Card 已进入知识库" : "生成候选 Topic Card",
        detail: topic.card.summary || topic.learning_objective || topic.description || "",
        timeISO: topic.card.acceptedAtISO || topic.card.generatedAtISO,
        meta: topic.title,
        tone: topic.card.status === "accepted" ? "green" : "amber",
      });
    }
    if (topic.searchProfile?.updatedAtISO) {
      push({
        id: `search-profile-${topic.title}-${topic.searchProfile.updatedAtISO}`,
        group: "resource",
        title: "论文检索画像已更新",
        detail: topic.searchProfile.rationale || topic.searchProfile.query || "",
        timeISO: topic.searchProfile.updatedAtISO,
        meta: topic.title,
        tone: "blue",
      });
    }
  }
  for (const paper of Array.isArray(project.papers) ? project.papers : []) {
    if (paper.card?.generatedAtISO) {
      push({
        id: `paper-card-${paper.id}-${paper.card.generatedAtISO}`,
        group: "resource",
        title: "生成论文卡片",
        detail: paper.card.summary || paper.abstract || "",
        timeISO: paper.card.generatedAtISO,
        meta: paper.title,
        tone: "green",
      });
    } else {
      push({
        id: `paper-${paper.id}`,
        group: "resource",
        title: "论文已加入项目库",
        detail: paper.abstract || paper.venue || "",
        timeISO: paper.addedAtISO || paper.updatedAtISO || project.updatedAtISO,
        meta: paper.title,
        tone: "blue",
      });
    }
  }
  for (const task of Array.isArray(project.tasks) ? project.tasks : []) {
    push({
      id: `task-${task.id || task.title || events.length}`,
      group: "task",
      title: task.title || task.deliverable || "研究任务",
      detail: task.description || task.deliverable || "",
      timeISO: task.updatedAtISO || task.createdAtISO || project.createdAtISO || project.updatedAtISO,
      meta: task.topic || priorityLabel(task.priority),
      tone: task.status === "done" ? "green" : "blue",
    });
  }
  const unique = new Map();
  for (const event of events) {
    const key = `${event.group}|${event.title}|${event.meta}|${event.timeISO}`;
    if (!unique.has(key)) unique.set(key, event);
  }
  return [...unique.values()].sort((a, b) => timestampOf(b.timeISO) - timestampOf(a.timeISO));
}

function activityStats(project, events) {
  const count = group => events.filter(event => event.group === group).length;
  return {
    agent: count("agent"),
    knowledge: count("knowledge"),
    resource: count("resource"),
    task: count("task"),
  };
}

function activityTone(group) {
  return ({ agent: "green", knowledge: "amber", resource: "blue", task: "green" })[group] || "green";
}

function activityGroupForStage(stage = "") {
  const value = String(stage || "").toLowerCase();
  if (value.includes("card") || value.includes("accept")) return "knowledge";
  if (value.includes("paper") || value.includes("search") || value.includes("source") || value.includes("profile")) return "resource";
  if (value.includes("plan") || value.includes("replan") || value.includes("expand") || value.includes("project")) return "agent";
  return "agent";
}

function activityTitleForInteraction(item = {}) {
  const stage = String(item.stage || "");
  const labels = {
    project_request: "提交学习目标",
    project_plan: "生成学习规划",
    learning_path_expand_request: "请求扩展学习路径",
    learning_path_expansion: "扩展学习路径",
    learning_path_replan_request: "请求重新规划",
    topic_card_request: "请求生成 Topic Card",
    topic_card: "生成 Topic Card",
    topic_card_accepted: "接受 Topic Card",
    search_profile_generated: "生成检索画像",
    search_profile_saved: "保存检索画像",
    paper_card_request: "请求生成论文卡片",
    paper_card: "生成论文卡片",
  };
  return labels[stage] || (item.role === "user" ? "用户指令" : "Agent 记录");
}

function activityDetailForInteraction(item = {}) {
  const content = item.content && typeof item.content === "object" ? item.content : {};
  if (content.card?.summary) return content.card.summary;
  if (content.generated?.rationale) return content.generated.rationale;
  if (content.profile?.rationale) return content.profile.rationale;
  if (content.goal) return content.goal;
  if (content.instruction) return content.instruction;
  if (content.sourceCount) return `使用 ${content.sourceCount} 个证据来源`;
  if (content.addedTopicCount || content.addedTaskCount) return `新增 ${content.addedTopicCount || 0} 个 Topic，${content.addedTaskCount || 0} 个任务`;
  if (typeof item.content === "string") return item.content;
  return "已记录到本地项目动态。";
}

function renderActivityEvent(event) {
  return `<article class="activity-event ${event.tone}">
    <div class="activity-event-mark">${activityIconText(event.group)}</div>
    <div class="activity-event-main">
      <div class="activity-event-top"><span>${activityGroupLabel(event.group)}</span><time>${formatRelativeTime(event.timeISO)}</time></div>
      <h3>${escapeHtml(event.title)}</h3>
      <p>${escapeHtml(trimText(event.detail, 180))}</p>
      ${event.meta ? `<small>${escapeHtml(trimText(event.meta, 90))}</small>` : ""}
    </div>
  </article>`;
}

function activityIconText(group) {
  return ({ agent: "AI", knowledge: "K", resource: "R", task: "T" })[group] || "•";
}

function activityGroupLabel(group) {
  return ({ agent: "Agent 任务", knowledge: "知识变更", resource: "资源更新", task: "学习任务" })[group] || "动态";
}

function activityEmptyState() {
  return `<div class="activity-empty"><div class="metric-icon">${icons.spark}</div><h3>暂无这类动态</h3><p>切换筛选或继续在工作台生成卡片、检索论文，动态会自动出现在这里。</p></div>`;
}

function renderActivityKnowledgeItem(topic) {
  return `<button class="activity-side-item" data-topic="${escapeHtml(topic.title)}" data-view="workspace" data-workspace-mode="card">
    <span class="badge ${topic.card?.status === "accepted" ? "green" : "amber"}">${topic.card?.status === "accepted" ? "正式" : "候选"}</span>
    <strong>${escapeHtml(topic.title)}</strong>
    <small>${escapeHtml(formatRelativeTime(topic.card?.acceptedAtISO || topic.card?.generatedAtISO))}</small>
  </button>`;
}

function renderActivityPaperItem(paper) {
  return `<button class="activity-side-item" data-paper-id="${escapeHtml(paper.id)}" data-view="papers">
    <span class="badge blue">${paper.card ? "Paper Card" : "论文"}</span>
    <strong>${escapeHtml(paper.title)}</strong>
    <small>${escapeHtml([paper.year, (paper.providers || [paper.provider]).filter(Boolean).join(" / ")].filter(Boolean).join(" · ") || "论文库")}</small>
  </button>`;
}

function renderActivitySourceItem(source) {
  return `<article class="activity-side-item static">
    <span class="badge blue">来源</span>
    <strong>${escapeHtml(source.title || source.query || "未命名来源")}</strong>
    <small>${escapeHtml(source.url || source.provider || "已保存")}</small>
  </article>`;
}

function renderActivityTaskItem(task) {
  return `<article class="activity-side-item static">
    <span class="badge ${task.status === "done" ? "green" : "blue"}">${escapeHtml(task.status || priorityLabel(task.priority))}</span>
    <strong>${escapeHtml(task.title || task.deliverable || "研究任务")}</strong>
    <small>${escapeHtml(task.deliverable || task.topic || "待推进")}</small>
  </article>`;
}

function formatRelativeTime(value) {
  if (!value) return "刚刚";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  const diff = Date.now() - date.getTime();
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  if (diff < minute) return "刚刚";
  if (diff < hour) return `${Math.floor(diff / minute)} 分钟前`;
  if (diff < day) return `${Math.floor(diff / hour)} 小时前`;
  if (diff < 7 * day) return `${Math.floor(diff / day)} 天前`;
  return formatDateTime(value);
}

function timestampOf(value) {
  if (!value) return 0;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function trimText(value, max = 120) {
  const text = String(value || "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function papersView() {
  const project = activeProject();
  const papers = Array.isArray(project.papers) ? project.papers : [];
  const selected = papers.find(paper => paper.id === state.selectedPaperId) || papers[0];
  if (!papers.length) {
    return shell(`
      <div class="section-head"><div><h2>项目论文库</h2><p>保存检索论文，并为单篇论文生成可复习的详细卡片</p></div><button class="btn btn-primary btn-sm" data-action="add-paper">${icons.plus}添加论文</button></div>
      <section class="panel empty-card-state"><div class="metric-icon">${icons.file}</div><p class="eyebrow">Paper library</p><h2>论文库还是空的</h2><p>可以通过 arXiv ID、上传 PDF，或者从 Topic 研究结果中添加论文。</p><div class="empty-paper-actions"><button class="btn btn-primary" data-action="add-paper">${icons.plus} 添加论文</button><button class="btn" data-view="workspace" data-workspace-mode="research">${icons.search} 去检索论文</button></div></section>
    `);
  }
  return shell(`
    <div class="section-head"><div><h2>项目论文库</h2><p>${papers.length} 篇论文 · 在同一项目内整理论文之间的证据关系</p></div><div class="paper-library-actions"><button class="btn btn-sm" data-view="workspace" data-workspace-mode="research">${icons.search} 继续检索</button><button class="btn btn-primary btn-sm" data-action="add-paper">${icons.plus}添加论文</button></div></div>
    <section class="paper-library-layout">
      ${renderPaperDetail(selected)}
      ${renderPaperSidePanel(project, papers, selected)}
    </section>
  `);
}

function renderPaperDetail(paper) {
  if (!paper) return "";
  const card = paper.card;
  const project = activeProject();
  const generating = state.paperGeneration.status === "loading" && state.paperGeneration.paperId === paper.id;
  const graphEdgeCount = paperGraphSlice(paper, project.paperGraph).edges.length;
  return `<article class="panel paper-detail">
    <header class="paper-detail-head">
      <div class="status-line"><span class="badge blue">${escapeHtml((paper.providers || [paper.provider]).map(providerLabel).join(" + "))}</span>${paper.arxivId ? `<span class="badge green">arXiv:${escapeHtml(paper.arxivId)}</span>` : ""}${paper.doi ? `<span class="badge amber">DOI</span>` : ""}${card?.evidenceLevel ? `<span class="badge ${card.evidenceLevel === "ar5iv_fulltext" ? "green" : card.evidenceLevel === "pdf_text" ? "blue" : "amber"}">${paperEvidenceLabel(card.evidenceLevel)}</span>` : ""}</div>
      <h2>${escapeHtml(paper.title)}</h2>
      <p>${escapeHtml((paper.authors || []).join("、") || "作者未知")} · ${paper.year || "年份未知"}${paper.venue ? ` · ${escapeHtml(paper.venue)}` : ""}</p>
      <div class="paper-detail-actions">${paper.url ? `<a class="btn btn-sm" href="${escapeHtml(paper.url)}" target="_blank" rel="noopener noreferrer">查看原文</a>` : ""}${paper.pdfUrl ? `<a class="btn btn-sm" href="${escapeHtml(paper.pdfUrl)}" target="_blank" rel="noopener noreferrer">PDF</a>` : ""}${paper.arxivId ? `<a class="btn btn-sm" href="https://ar5iv.labs.arxiv.org/html/${escapeHtml(paper.arxivId)}" target="_blank" rel="noopener noreferrer">ar5iv 全文</a>` : ""}${card?.noteFile ? `<a class="btn btn-sm" href="/api/projects/${encodeURIComponent(project.id)}/papers/${encodeURIComponent(paper.id)}/note" target="_blank" rel="noopener noreferrer">打开 Markdown</a>` : ""}<button class="btn btn-primary btn-sm" data-action="generate-paper-card" ${generating ? "disabled" : ""}>${icons.spark}${generating ? "正在读取全文并生成…" : card ? "重新生成全文笔记" : "生成详细论文笔记"}</button><button class="btn btn-danger btn-sm" data-action="remove-paper" ${generating ? "disabled" : ""}>移出论文库</button></div>
      ${state.paperGeneration.error && state.paperGeneration.paperId === paper.id ? `<p class="inline-error">${escapeHtml(state.paperGeneration.error)}</p>` : ""}
    </header>
    ${card ? renderPaperKnowledgeCard(card, graphEdgeCount) : `<section class="paper-abstract"><p class="eyebrow">Abstract</p><h3>论文摘要</h3><p>${escapeHtml(paper.abstract || "暂无摘要；生成时将尝试读取 ar5iv 或 PDF。")}</p><div class="evidence-warning">生成时优先读取 ar5iv HTML 全文；失败后尝试 PDF 文本解析，最后才退回摘要。</div></section>`}
  </article>`;
}

function renderPaperSidePanel(project, papers, selected) {
  return `<aside class="panel paper-side-panel">
    <div class="paper-side-head">
      <div><h3>${state.paperSideView === "list" ? "论文列表" : "项目论文关系图"}</h3><small>${papers.length} 篇论文 · ${projectPaperRelations(project).edges.length} 条论文间关系</small></div>
      <div class="paper-side-toggle">
        <button class="${state.paperSideView === "graph" ? "active" : ""}" data-paper-side-view="graph">关系图</button>
        <button class="${state.paperSideView === "list" ? "active" : ""}" data-paper-side-view="list">列表</button>
      </div>
    </div>
    ${state.paperSideView === "list" ? renderPaperListPanel(papers, selected) : renderProjectPaperRelationGraph(project, papers, selected)}
  </aside>`;
}

function renderPaperListPanel(papers, selected) {
  return `<div class="library-paper-items side-paper-items">${papers.map(paper => `<button class="library-paper-item ${paper.id === selected?.id ? "active" : ""}" data-paper-id="${escapeHtml(paper.id)}"><span class="paper-provider">${escapeHtml((paper.providers || [paper.provider]).map(providerLabel).join(" + "))}</span><strong>${escapeHtml(paper.title)}</strong><small>${paper.year || "年份未知"} · ${(paper.authors || []).slice(0, 2).map(escapeHtml).join("、") || "作者未知"}</small>${paper.card ? `<i>已有卡片</i>` : ""}</button>`).join("")}</div>`;
}

function renderProjectPaperRelationGraph(project, papers, selected) {
  const relationGraph = projectPaperRelations(project);
  const edgeTypes = [...new Set(relationGraph.edges.map(edge => edge.type))];
  const filter = edgeTypes.includes(state.paperGraphFilter) ? state.paperGraphFilter : "all";
  const visibleEdges = filter === "all" ? relationGraph.edges : relationGraph.edges.filter(edge => edge.type === filter);
  const selectedId = selected?.id || papers[0]?.id || "";
  const orderedPapers = [
    ...papers.filter(paper => paper.id === selectedId),
    ...papers.filter(paper => paper.id !== selectedId),
  ].slice(0, 18);
  const nodes = orderedPapers.map((paper, index) => {
    if (paper.id === selectedId) return { paper, x: 50, y: 50 };
    const count = Math.max(1, orderedPapers.length - 1);
    const ringIndex = index - 1;
    const angle = (-90 + (360 / count) * ringIndex) * Math.PI / 180;
    return {
      paper,
      x: 50 + Math.cos(angle) * 36,
      y: 50 + Math.sin(angle) * 34,
    };
  });
  const positions = new Map(nodes.map(node => [node.paper.id, node]));
  const drawnEdges = visibleEdges.filter(edge => positions.has(edge.sourcePaperId) && positions.has(edge.targetPaperId));
  const filters = ["all", ...edgeTypes].map(type =>
    `<button class="graph-filter ${filter === type ? "active" : ""}" data-paper-graph-filter="${escapeHtml(type)}">${escapeHtml(type === "all" ? "全部" : projectPaperEdgeTypeLabel(type))}</button>`
  ).join("");
  return `<div class="project-paper-graph">
    <div class="paper-graph-filters">${filters || `<span class="graph-filter-static">等待更多结构化关系</span>`}</div>
    <div class="project-paper-map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${drawnEdges.map(edge => {
          const source = positions.get(edge.sourcePaperId);
          const target = positions.get(edge.targetPaperId);
          return `<line class="project-paper-edge ${escapeHtml(edge.type)}" x1="${source.x}" y1="${source.y}" x2="${target.x}" y2="${target.y}"></line>`;
        }).join("")}
      </svg>
      ${nodes.map(({ paper, x, y }) => `<button class="project-paper-node ${paper.id === selectedId ? "active" : ""} ${paper.card ? "has-card" : ""}" style="left:${x}%;top:${y}%" data-paper-id="${escapeHtml(paper.id)}"><span>${paper.card ? "已读" : "待读"}</span><strong>${escapeHtml(shortPaperTitle(paper.title))}</strong></button>`).join("")}
    </div>
    ${drawnEdges.length ? `<div class="project-paper-edge-list">${drawnEdges.slice(0, 8).map(edge => renderProjectPaperEdge(edge, papers)).join("")}</div>` : `<div class="paper-relation-empty">至少两篇论文生成详细笔记后，系统会根据共同数据集、任务、方法和概念连出论文间关系。</div>`}
  </div>`;
}

function renderProjectPaperEdge(edge, papers) {
  const source = papers.find(paper => paper.id === edge.sourcePaperId);
  const target = papers.find(paper => paper.id === edge.targetPaperId);
  const shared = edge.sharedItems.slice(0, 3).map(item => `<span>${escapeHtml(item.label)}</span>`).join("");
  return `<article class="project-paper-edge-card">
    <div><b>${escapeHtml(projectPaperEdgeTypeLabel(edge.type))}</b><strong>${escapeHtml(shortPaperTitle(source?.title || edge.sourcePaperId))} ↔ ${escapeHtml(shortPaperTitle(target?.title || edge.targetPaperId))}</strong></div>
    <p>${shared || "共享结构化证据"}</p>
  </article>`;
}

function projectPaperRelations(project) {
  const papers = Array.isArray(project.papers) ? project.papers : [];
  const paperIds = new Set(papers.map(paper => paper.id));
  const graph = project.paperGraph || {};
  const nodes = Array.isArray(graph.nodes) ? graph.nodes : [];
  const edges = Array.isArray(graph.edges) ? graph.edges.filter(edge => edge.status !== "suppressed" && paperIds.has(edge.paperId)) : [];
  const nodeById = new Map(nodes.map(node => [node.id, node]));
  const targetGroups = new Map();
  edges.forEach(edge => {
    const target = nodeById.get(edge.target);
    if (!target || target.type === "paper" || target.type === "paper-ref") return;
    const key = target.id;
    const group = targetGroups.get(key) || { target, paperIds: new Set(), edges: [] };
    group.paperIds.add(edge.paperId);
    group.edges.push(edge);
    targetGroups.set(key, group);
  });
  const paperEdgeMap = new Map();
  targetGroups.forEach(group => {
    const ids = [...group.paperIds];
    if (ids.length < 2) return;
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        const [a, b] = [ids[i], ids[j]].sort();
        const type = sharedPaperEdgeType(group.target.type);
        const key = `${a}--${type}--${b}`;
        const existing = paperEdgeMap.get(key) || { id: key, sourcePaperId: a, targetPaperId: b, type, sharedItems: [] };
        existing.sharedItems.push({
          label: group.target.label,
          nodeType: group.target.type,
          evidence: group.edges.map(edge => edge.evidence).filter(Boolean).slice(0, 2),
        });
        paperEdgeMap.set(key, existing);
      }
    }
  });
  return {
    nodes: papers.map(paper => ({ id: paper.id, label: paper.title })),
    edges: [...paperEdgeMap.values()].sort((a, b) => b.sharedItems.length - a.sharedItems.length),
  };
}

function sharedPaperEdgeType(nodeType) {
  return ({ dataset: "shared_dataset", task: "shared_task", method: "shared_method", training: "shared_training", concept: "shared_concept" })[nodeType] || "shared_concept";
}

function projectPaperEdgeTypeLabel(type) {
  return ({
    shared_dataset: "同数据集",
    shared_task: "同任务",
    shared_method: "同方法",
    shared_training: "同训练目标",
    shared_concept: "同概念",
  })[type] || graphEdgeTypeLabel(type);
}

function shortPaperTitle(title) {
  const value = String(title || "Untitled paper").replace(/\s+/g, " ").trim();
  return value.length > 58 ? `${value.slice(0, 55)}...` : value;
}

function renderPaperRelationGraph(paper, graph) {
  const { nodes, edges } = paperGraphSlice(paper, graph);
  const edgeTypes = [...new Set(edges.map(edge => edge.type))];
  const filter = edgeTypes.includes(state.paperGraphFilter) ? state.paperGraphFilter : "all";
  const visibleEdges = filter === "all" ? edges : edges.filter(edge => edge.type === filter);
  const visibleNodeIds = new Set([paperGraphCenterId(paper), ...visibleEdges.flatMap(edge => [edge.source, edge.target])]);
  const visibleNodes = nodes.filter(node => visibleNodeIds.has(node.id));
  const center = visibleNodes.find(node => node.id === paperGraphCenterId(paper)) || visibleNodes.find(node => node.type === "paper");
  const neighbors = visibleNodes.filter(node => node.id !== center?.id).slice(0, 16);
  const positioned = [
    ...(center ? [{ node: center, x: 50, y: 50 }] : []),
    ...neighbors.map((node, index) => {
      const angle = (-90 + (360 / Math.max(1, neighbors.length)) * index) * Math.PI / 180;
      const radiusX = neighbors.length <= 6 ? 32 : 36;
      const radiusY = neighbors.length <= 6 ? 28 : 32;
      return { node, x: 50 + Math.cos(angle) * radiusX, y: 50 + Math.sin(angle) * radiusY };
    }),
  ];
  const positions = new Map(positioned.map(item => [item.node.id, item]));
  const drawnEdges = visibleEdges.filter(edge => positions.has(edge.source) && positions.has(edge.target));
  const filters = ["all", ...edgeTypes].map(type =>
    `<button class="graph-filter ${filter === type ? "active" : ""}" data-paper-graph-filter="${escapeHtml(type)}">${escapeHtml(type === "all" ? "全部" : graphEdgeTypeLabel(type))}</button>`
  ).join("");
  if (!edges.length) {
    return `<section class="paper-relation-section">
      <div class="paper-relation-head"><div><p class="eyebrow">Relation graph</p><h3>论文关系图</h3></div><span class="badge amber">待生成</span></div>
      <div class="paper-relation-empty">生成详细论文笔记后，这里会显示方法、概念、任务和数据集关系。</div>
    </section>`;
  }
  return `<section class="paper-relation-section">
    <div class="paper-relation-head"><div><p class="eyebrow">Relation graph</p><h3>论文关系图</h3></div><span class="badge blue">${visibleEdges.length} 条关系</span></div>
    <div class="paper-graph-filters">${filters}</div>
    <div class="paper-relation-map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${drawnEdges.map(edge => {
          const source = positions.get(edge.source);
          const target = positions.get(edge.target);
          return `<line class="paper-graph-edge ${escapeHtml(edge.type)}" x1="${source.x}" y1="${source.y}" x2="${target.x}" y2="${target.y}"></line>`;
        }).join("")}
      </svg>
      ${positioned.map(({ node, x, y }) => `<div class="paper-graph-node ${escapeHtml(node.type)} ${node.id === center?.id ? "center" : ""}" style="left:${x}%;top:${y}%"><span>${escapeHtml(graphNodeTypeLabel(node.type))}</span><strong>${escapeHtml(node.label)}</strong></div>`).join("")}
    </div>
    <div class="paper-graph-evidence">
      ${visibleEdges.slice(0, 10).map(edge => {
        const target = nodes.find(node => node.id === edge.target);
        return `<article><div><b>${escapeHtml(graphEdgeTypeLabel(edge.type))}</b><strong>${escapeHtml(target?.label || edge.target)}</strong></div><p>${escapeHtml(edge.evidence || "这条关系来自论文证据抽取。")}</p><small>${escapeHtml(edge.sourceSection || "论文证据")} · 置信度 ${Math.round((edge.confidence || 0) * 100)}%</small></article>`;
      }).join("")}
    </div>
  </section>`;
}

function paperGraphSlice(paper, graph = {}) {
  const normalized = {
    nodes: Array.isArray(graph?.nodes) ? graph.nodes : [],
    edges: Array.isArray(graph?.edges) ? graph.edges : [],
  };
  const centerId = paperGraphCenterId(paper);
  const edges = normalized.edges.filter(edge => edge.paperId === paper.id && edge.status !== "suppressed");
  const nodeIds = new Set([centerId, ...edges.flatMap(edge => [edge.source, edge.target])]);
  const nodes = normalized.nodes.filter(node => nodeIds.has(node.id));
  if (!nodes.some(node => node.id === centerId)) {
    nodes.unshift({ id: centerId, type: "paper", label: paper.title, paperId: paper.id });
  }
  return { nodes, edges };
}

function paperGraphCenterId(paper) {
  return `paper:${slugKey(paper.id)}`;
}

function slugKey(value) {
  return String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90) || "item";
}

function graphNodeTypeLabel(type) {
  return ({ paper: "论文", "paper-ref": "论文", method: "方法", dataset: "数据集", task: "任务", training: "训练", concept: "概念" })[type] || "概念";
}

function graphEdgeTypeLabel(type) {
  return ({
    introduces: "提出",
    addresses: "解决",
    uses_dataset: "使用数据集",
    trains_on: "训练",
    related_concept: "关联概念",
    builds_on: "基于",
    compares_with: "比较",
  })[type] || "关联";
}

function renderPaperKnowledgeCard(card, graphEdgeCount = 0) {
  if (card.markdown) {
    return `<div class="paper-note-toolbar"><div><strong>${escapeHtml(card.methodName || "Markdown 论文笔记")}</strong><small>${paperEvidenceLabel(card.evidenceLevel)} · ${card.evidenceStats?.textCharacters || 0} 字符证据${card.evidenceStats?.figures ? ` · ${card.evidenceStats.figures} 图` : ""}${card.evidenceStats?.equations ? ` · ${card.evidenceStats.equations} 公式` : ""}${card.evidenceStats?.tables ? ` · ${card.evidenceStats.tables} 表` : ""}${graphEdgeCount ? ` · ${graphEdgeCount} 条关系` : ""}</small></div></div><article class="markdown-note">${renderMarkdownNote(card.markdown)}</article>`;
  }
  return `<div class="paper-card-content">
    <section><p class="eyebrow">Paper card</p><h3>一句话总结</h3><p>${escapeHtml(card.summary)}</p></section>
    <section class="knowledge-callout"><strong>研究问题</strong><p>${escapeHtml(card.research_question)}</p></section>
    <section><h3>背景与动机</h3><p>${escapeHtml(card.background)}</p></section>
    ${renderCardItems("paper-method", "方法概览", card.methodology, "title", "description", true)}
    ${renderPaperBulletSection("主要发现", card.key_findings)}
    ${renderPaperBulletSection("核心贡献", card.contributions)}
    ${renderCardItems("paper-concepts", "关键概念", card.concepts, "title", "explanation")}
    ${renderPaperReadingGuide(card.reading_guide)}
    ${renderPaperBulletSection("局限与核验点", card.limitations)}
    <section class="knowledge-callout"><strong>与当前项目的关系</strong><p>${escapeHtml(card.relation_to_project)}</p></section>
    <section class="evidence-note"><h3>证据范围</h3><p>${escapeHtml(card.evidence_scope)}</p></section>
  </div>`;
}

function paperEvidenceLabel(level) {
  return ({ ar5iv_fulltext: "ar5iv 全文", pdf_text: "PDF 全文文本", abstract_only: "摘要级" })[level] || "摘要级";
}

function renderMarkdownNote(markdown) {
  const rawLines = String(markdown || "").replace(/\r/g, "").split("\n");
  let lines = rawLines;
  if (lines[0]?.trim() === "---") {
    const end = lines.slice(1).findIndex(line => line.trim() === "---");
    if (end >= 0) lines = lines.slice(end + 2);
  }
  const output = [];
  for (let index = 0; index < lines.length;) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    if (line.trim() === "$$") {
      const formula = [];
      index += 1;
      while (index < lines.length && lines[index].trim() !== "$$") formula.push(lines[index++]);
      index += 1;
      output.push(`<pre class="markdown-formula">${escapeHtml(formula.join("\n"))}</pre>`);
      continue;
    }
    if (/^\|.+\|$/.test(line.trim()) && /^\|(?:\s*:?-+:?\s*\|)+$/.test((lines[index + 1] || "").trim())) {
      const rows = [];
      while (index < lines.length && /^\|.+\|$/.test(lines[index].trim())) {
        rows.push(lines[index].trim().slice(1, -1).split("|").map(cell => cell.trim()));
        index += 1;
      }
      const bodyRows = rows.slice(2);
      output.push(`<div class="markdown-table-wrap"><table><thead><tr>${rows[0].map(cell => `<th>${renderMarkdownInline(cell)}</th>`).join("")}</tr></thead><tbody>${bodyRows.map(row => `<tr>${row.map(cell => `<td>${renderMarkdownInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = Math.min(4, heading[1].length + 1);
      output.push(`<h${level}>${renderMarkdownInline(heading[2])}</h${level}>`);
      index += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index])) quote.push(lines[index++].replace(/^>\s?/, ""));
      output.push(`<blockquote>${quote.map(renderMarkdownInline).join("<br>")}</blockquote>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) items.push(lines[index++].replace(/^[-*]\s+/, ""));
      output.push(`<ul>${items.map(item => `<li>${renderMarkdownInline(item)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) items.push(lines[index++].replace(/^\d+\.\s+/, ""));
      output.push(`<ol>${items.map(item => `<li>${renderMarkdownInline(item)}</li>`).join("")}</ol>`);
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      output.push("<hr>");
      index += 1;
      continue;
    }
    const paragraph = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !/^(#{1,4})\s+|^>\s?|^[-*]\s+|^\d+\.\s+|^\$\$$|^\|.+\|$/.test(lines[index])) paragraph.push(lines[index++]);
    output.push(`<p>${paragraph.map(renderMarkdownInline).join("<br>")}</p>`);
  }
  return output.join("");
}

function renderMarkdownInline(value) {
  let text = escapeHtml(value);
  text = text.replace(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g, '<img class="markdown-image" src="$2" alt="$1" loading="lazy">');
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  text = text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, label) => `<span class="wikilink">${label || target}</span>`);
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/`([^`]+)`/g, "<code>$1</code>");
  return text;
}

function renderPaperBulletSection(title, items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section><h3>${title}</h3><ul class="takeaway-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`;
}

function renderPaperReadingGuide(items) {
  if (!Array.isArray(items) || !items.length) return "";
  return `<section><h3>阅读指南</h3><div class="learning-path">${items.map((item, index) => `<article><span>${Number(item.order) || index + 1}</span><div><h4>${escapeHtml(item.focus)}</h4><p>${escapeHtml(item.question)}</p></div></article>`).join("")}</div></section>`;
}

function reviewView() {
  return shell(`
    <div class="section-head"><div><h2>审核与合并</h2><p>按风险处理变更，让高置信内容快速进入你的知识库</p></div><div><button class="btn btn-sm" data-action="select-safe">选择全部低风险</button> <button class="btn btn-primary btn-sm" data-action="commit">合并所选变更</button></div></div>
    <section class="review-summary">
      <div class="review-stat"><b>12</b><span>全部变更</span></div><div class="review-stat"><b style="color:var(--brand)">8</b><span>低风险 · 可批量接受</span></div><div class="review-stat"><b style="color:var(--accent)">3</b><span>中风险 · 建议查看</span></div><div class="review-stat"><b style="color:var(--danger)">1</b><span>高风险 · 需要决策</span></div>
    </section>
    <section class="panel review-list">
      ${reviewRow("Topic Card","Community Detection","新增完整知识卡片","低风险","green",true)}
      ${reviewRow("关系","Community Detection → Graph Retrieval","新增「前置知识」关系","低风险","green",true)}
      ${reviewRow("Paper Card","From Local to Global: A Graph RAG Approach","新增论文卡片与 5 条 Claim","中风险","amber",false)}
      ${reviewRow("疑似重复","Graph Clustering ↔ Community Detection","与已有 Topic 存在 78% 语义重合","高风险","red",false)}
      ${reviewRow("关系","Leiden → Community Detection","新增「实现方法」关系","低风险","green",true)}
    </section>
  `);
}
function reviewRow(type,title,desc,risk,color,checked) {
  return `<div class="review-row"><input class="check review-check" type="checkbox" ${checked ? "checked" : ""}><div class="review-main"><strong>${title}</strong><small>${type} · ${desc}</small></div><span class="badge ${color}">${risk}</span><div class="review-actions"><button class="btn btn-sm" data-action="review-detail">查看差异</button><button class="btn btn-sm btn-soft" data-action="accept-one">接受</button></div></div>`;
}

const promptTemplateFields = [
  ["intentAnalysis", "意图解析", "把用户目标解析为领域、基础、深度和检索式"],
  ["projectPlan", "项目规划", "把意图和检索结果整理成 Topic、关系、任务和来源"],
  ["searchProfile", "检索画像", "为 Topic 生成论文检索关键词、负向词和 arXiv 类别"],
  ["topicCard", "Topic Card", "基于论文证据生成完整知识卡片"],
  ["paperCard", "论文笔记", "基于论文全文或摘要生成 Markdown 笔记"],
  ["expandPath", "路径扩展", "增量补充学习路径中的 Topic 和任务"],
  ["mergeProjects", "项目合并", "分析多个学习项目的重叠、冲突和合并方案"],
];

function defaultClientSettings() {
  return {
    provider: "deepseek",
    baseUrl: "https://api.deepseek.com",
    model: "deepseek-chat",
    maxTokens: 16000,
    searchBaseUrl: "https://api.tavily.com/search",
    promptTemplates: Object.fromEntries(promptTemplateFields.map(([key]) => [key, ""])),
    defaultPromptTemplates: Object.fromEntries(promptTemplateFields.map(([key]) => [key, ""])),
    hasApiKey: false,
    hasSearchApiKey: false,
    apiKeySource: "",
    searchApiKeySource: "",
  };
}

function currentSettings() {
  const defaults = defaultClientSettings();
  return {
    ...defaults,
    ...(state.settings.data || {}),
    promptTemplates: {
      ...defaults.promptTemplates,
      ...(state.settings.data?.promptTemplates || {}),
    },
    defaultPromptTemplates: {
      ...defaults.defaultPromptTemplates,
      ...(state.settings.data?.defaultPromptTemplates || {}),
    },
  };
}

function settingsView() {
  const settings = currentSettings();
  const loading = state.settings.status === "loading";
  const saving = state.settings.status === "saving";
  const modelStatus = settings.hasApiKey
    ? `已配置${settings.apiKeySource === "env" ? "（来自 .env）" : "（来自设置）"}`
    : "未配置";
  const searchStatus = settings.hasSearchApiKey
    ? `已配置${settings.searchApiKeySource === "env" ? "（来自 .env）" : "（来自设置）"}`
    : "未配置";
  return shell(`
    <section class="settings-page">
      <div class="settings-hero">
        <div><p class="eyebrow">Settings</p><h1>设置</h1><p>管理模型 API、检索 API 和生成提示词模板。保存后会立即用于下一次 AI 调用。</p></div>
        <button class="btn btn-primary" form="settings-form" type="submit" ${loading || saving ? "disabled" : ""}>${saving ? "保存中…" : "保存设置"}</button>
      </div>
      ${state.settings.error ? `<div class="planner-error">${escapeHtml(state.settings.error)}</div>` : ""}
      ${loading ? `<div class="result-warning"><span>正在读取本地设置…</span></div>` : ""}
      <form id="settings-form" class="settings-form">
        <section class="settings-grid">
          <article class="panel settings-panel">
            <div class="panel-head"><div><h3>模型 API</h3><small>兼容 OpenAI Chat Completions 的接口</small></div><span class="badge ${settings.hasApiKey ? "green" : "amber"}">${modelStatus}</span></div>
            <div class="settings-fields">
              <label><span>服务商</span><select id="settings-provider">
                ${option("deepseek", "DeepSeek / OpenAI-compatible", settings.provider)}
                ${option("openai-compatible", "自定义 OpenAI-compatible", settings.provider)}
              </select></label>
              <label><span>Base URL</span><input id="settings-base-url" value="${escapeHtml(settings.baseUrl)}" placeholder="https://api.deepseek.com"></label>
              <label><span>模型</span><input id="settings-model" value="${escapeHtml(settings.model)}" placeholder="deepseek-chat"></label>
              <label><span>Max tokens</span><input id="settings-max-tokens" type="number" min="1000" max="64000" step="500" value="${escapeHtml(settings.maxTokens)}"></label>
              <label class="settings-wide"><span>API Key</span><input id="settings-api-key" type="password" autocomplete="off" placeholder="${settings.hasApiKey ? "留空则保留当前密钥" : "sk-..."}"></label>
            </div>
          </article>
          <article class="panel settings-panel">
            <div class="panel-head"><div><h3>论文检索 API</h3><small>Tavily 用于联网检索；未配置时仍可生成检索策略</small></div><span class="badge ${settings.hasSearchApiKey ? "green" : "amber"}">${searchStatus}</span></div>
            <div class="settings-fields">
              <label class="settings-wide"><span>Tavily API Key</span><input id="settings-search-api-key" type="password" autocomplete="off" placeholder="${settings.hasSearchApiKey ? "留空则保留当前密钥" : "tvly-..."}"></label>
              <label class="settings-wide"><span>Search API URL</span><input id="settings-search-base-url" value="${escapeHtml(settings.searchBaseUrl)}" placeholder="https://api.tavily.com/search"></label>
            </div>
          </article>
        </section>
        <section class="panel settings-panel prompt-template-panel">
          <div class="panel-head"><div><h3>提示词模板</h3><small>当前使用的默认提示词已放在下方；保存后会按文本框中的版本执行，可用 {{project}}、{{topic}}、{{sources}} 等占位符</small></div><button type="button" class="btn btn-sm" data-action="restore-prompt-templates">复原默认</button></div>
          <div class="prompt-template-list">
            ${promptTemplateFields.map(([key, label, help]) => `<label class="prompt-template-field"><span><strong>${label}</strong><small>${help}</small></span><textarea id="settings-template-${key}" rows="7" placeholder="这里会显示当前使用的提示词模板">${escapeHtml(settings.promptTemplates[key] || "")}</textarea></label>`).join("")}
          </div>
        </section>
      </form>
    </section>
  `, false, false);
}

function placeholderView(title, description, showProjectHeader = true) {
  return shell(`<div class="section-head"><div><h2>${title}</h2><p>${description}</p></div></div>
  <div class="panel" style="min-height:430px;display:grid;place-items:center;text-align:center"><div><div class="metric-icon" style="margin:auto;width:52px;height:52px">${icons.spark}</div><h3>这里正在生长</h3><p style="color:var(--muted);font-size:12px">当前原型优先实现了设计方案中的四个核心工作界面。</p><button class="btn btn-primary" data-view="${showProjectHeader ? "workspace" : "projects"}" ${showProjectHeader ? 'data-workspace-mode="map"' : ""}>${showProjectHeader ? "返回学习工作台" : "返回学习项目"}</button></div></div>`, false, showProjectHeader);
}

function render() {
  if (state.view === "overview") app.innerHTML = overview();
  else if (state.view === "projects") app.innerHTML = projectsView();
  else if (state.view === "create") app.innerHTML = createProjectView();
  else if (state.view === "map") app.innerHTML = mapView();
  else if (["workspace", "research", "knowledge"].includes(state.view)) app.innerHTML = workspaceView();
  else if (state.view === "review") app.innerHTML = reviewView();
  else if (state.view === "papers") app.innerHTML = papersView();
  else if (state.view === "activity") app.innerHTML = activityView();
  else if (state.view === "settings") app.innerHTML = settingsView();
  else app.innerHTML = placeholderView("全局搜索","搜索你的学习项目、Topic、论文与知识");
  bindEvents();
  if (state.view === "settings" && state.settings.status === "idle") loadSettingsFromServer();
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach(el => el.addEventListener("click", () => {
    const requestedView = el.dataset.view;
    const requestedMode = el.dataset.workspaceMode;
    if (requestedMode) state.workspaceMode = requestedMode;
    if (requestedView === "workspace" && !requestedMode) {
      state.workspaceMode = currentTopic().card ? "card" : "research";
    }
    if (["research", "knowledge"].includes(requestedView)) {
      state.workspaceMode = requestedView === "knowledge" ? "card" : requestedView;
      state.view = "workspace";
    } else {
      state.view = requestedView;
    }
    render();
    window.scrollTo(0,0);
  }));
  document.querySelectorAll("[data-workspace-mode]").forEach(el => {
    if (el.dataset.view) return;
    el.addEventListener("click", () => {
      state.workspaceMode = el.dataset.workspaceMode || "research";
      state.view = "workspace";
      render();
    });
  });
  document.querySelectorAll("[data-project-select]").forEach(el => el.addEventListener("change", () => {
    const id = el.dataset.projectSelect;
    state.projectSelection = el.checked
      ? [...new Set([...state.projectSelection, id])]
      : state.projectSelection.filter(projectId => projectId !== id);
    render();
  }));
  document.querySelectorAll("[data-project-filter]").forEach(el => el.addEventListener("click", () => {
    state.projectFilter = el.dataset.projectFilter;
    state.projectSelection = [];
    render();
  }));
  document.querySelectorAll("[data-project-status]").forEach(el => el.addEventListener("change", () => {
    updateProjectStatus(el.dataset.projectStatus, el.value);
  }));
  document.querySelectorAll("[data-merge-delete-original]").forEach(el => el.addEventListener("change", () => {
    state.merge.deleteOriginal = el.checked;
    render();
  }));
  document.querySelectorAll("[data-activity-filter]").forEach(el => el.addEventListener("click", () => {
    state.activityFilter = el.dataset.activityFilter || "all";
    render();
  }));
  document.querySelectorAll("[data-map-mode]").forEach(el => el.addEventListener("click", () => {
    state.mapMode = el.dataset.mapMode || "path";
    render();
  }));
  document.querySelectorAll("[data-project-open]").forEach(el => el.addEventListener("click", () => {
    state.activeProjectId = el.dataset.projectOpen;
    state.selectedTopic = firstTopicTitle(activeProject());
    state.selectedPaperId = activeProject().papers?.[0]?.id || "";
    state.paperSideView = "graph";
    state.paperGraphFilter = "all";
    state.cardGeneration = { status: "idle", topicTitle: "", error: "" };
    state.paperSearch = { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
    state.searchProfileGeneration = { status: "idle", topicTitle: "", error: "" };
    state.workspaceMode = currentTopic().card ? "card" : "research";
    state.view = "overview";
    state.projectSelection = [];
    render();
    window.scrollTo(0, 0);
  }));
  document.querySelectorAll("[data-project-delete]").forEach(el => el.addEventListener("click", () => {
    state.projectSelection = [el.dataset.projectDelete];
    state.dialog = "delete";
    render();
  }));
  document.querySelectorAll("[data-topic]").forEach(el => el.addEventListener("click", () => {
    state.selectedTopic = el.dataset.topic;
    state.workspaceMode = currentTopic().card ? "card" : "research";
    state.cardGeneration = { status: "idle", topicTitle: "", error: "" };
    state.paperSearch = { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
    state.searchProfileGeneration = { status: "idle", topicTitle: "", error: "" };
    render();
  }));
  document.querySelectorAll("[data-scroll-section]").forEach(el => el.addEventListener("click", () => {
    document.querySelector(`#${CSS.escape(el.dataset.scrollSection)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  document.querySelectorAll("[data-search-paper-id]").forEach(el => el.addEventListener("change", () => {
    const id = el.dataset.searchPaperId;
    state.paperSearch.selectedIds = el.checked
      ? [...new Set([...state.paperSearch.selectedIds, id])]
      : state.paperSearch.selectedIds.filter(paperId => paperId !== id);
    render();
  }));
  document.querySelectorAll("[data-paper-id]").forEach(el => el.addEventListener("click", () => {
    state.selectedPaperId = el.dataset.paperId;
    state.paperGraphFilter = "all";
    state.paperGeneration = { status: "idle", paperId: "", error: "" };
    render();
  }));
  document.querySelectorAll("[data-paper-side-view]").forEach(el => el.addEventListener("click", () => {
    state.paperSideView = el.dataset.paperSideView || "graph";
    state.paperGraphFilter = "all";
    render();
  }));
  document.querySelectorAll("[data-paper-graph-filter]").forEach(el => el.addEventListener("click", () => {
    state.paperGraphFilter = el.dataset.paperGraphFilter || "all";
    render();
  }));
  document.querySelectorAll("[data-reminder-open]").forEach(el => el.addEventListener("click", () => {
    openReminderTarget(el.dataset.reminderOpen);
  }));
  document.querySelectorAll("[data-reminder-status]").forEach(el => el.addEventListener("click", () => {
    updateReminderStatus(el.dataset.reminderId, el.dataset.reminderStatus);
  }));
  document.querySelector("#paper-pdf-file")?.addEventListener("change", event => {
    const fileName = event.currentTarget.files?.[0]?.name;
    const label = event.currentTarget.closest(".paper-file-picker")?.querySelector("span");
    if (label) label.textContent = fileName || "选择 PDF 文件";
  });
  document.querySelectorAll("[data-evidence]").forEach(el => el.addEventListener("click", () => { state.evidence = Number(el.dataset.evidence); render(); }));
  document.querySelectorAll("[data-action]").forEach(el => el.addEventListener("click", () => handleAction(el.dataset.action)));
  document.querySelector("#research-input")?.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.currentTarget.value.trim()) {
      e.preventDefault();
      generateCurrentTopicCard(e.currentTarget.value.trim());
    }
  });
  document.querySelector("#paper-search-input")?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      searchPapersForCurrentTopic();
    }
  });
  document.querySelectorAll("[data-prompt]").forEach(el => el.addEventListener("click", () => {
    const input = document.querySelector("#research-goal");
    if (input) {
      input.value = el.dataset.prompt;
      input.focus();
    }
  }));
  document.querySelector("#planner-form")?.addEventListener("submit", submitResearchGoal);
  document.querySelector("#settings-form")?.addEventListener("submit", saveSettingsFromForm);
}

async function loadSettingsFromServer() {
  state.settings = { ...state.settings, status: "loading", error: "" };
  render();
  try {
    const response = await fetch("/api/settings");
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `读取设置失败（${response.status}）`);
    state.settings = { status: "ready", data: payload.settings || defaultClientSettings(), error: "" };
  } catch (error) {
    state.settings = { status: "error", data: state.settings.data, error: error.message || "读取设置失败。" };
  }
  render();
}

async function saveSettingsFromForm(event) {
  event.preventDefault();
  const promptTemplates = Object.fromEntries(promptTemplateFields.map(([key]) => [
    key,
    document.querySelector(`#settings-template-${key}`)?.value || "",
  ]));
  const payload = {
    provider: document.querySelector("#settings-provider")?.value || "deepseek",
    baseUrl: document.querySelector("#settings-base-url")?.value.trim() || "https://api.deepseek.com",
    model: document.querySelector("#settings-model")?.value.trim() || "deepseek-chat",
    maxTokens: Number(document.querySelector("#settings-max-tokens")?.value || 16000),
    apiKey: document.querySelector("#settings-api-key")?.value.trim() || "",
    searchApiKey: document.querySelector("#settings-search-api-key")?.value.trim() || "",
    searchBaseUrl: document.querySelector("#settings-search-base-url")?.value.trim() || "https://api.tavily.com/search",
    promptTemplates,
  };
  state.settings = { ...state.settings, status: "saving", error: "" };
  render();
  try {
    const response = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `保存设置失败（${response.status}）`);
    state.settings = { status: "ready", data: result.settings || defaultClientSettings(), error: "" };
    showToast("设置已保存，下一次 AI 调用会使用新配置");
  } catch (error) {
    state.settings = { ...state.settings, status: "error", error: error.message || "保存设置失败。" };
  }
  render();
}

async function submitResearchGoal(event) {
  event?.preventDefault();
  const input = document.querySelector("#research-goal");
  const goal = input?.value.trim() || "";
  const currentLevel = document.querySelector("#planner-current-level")?.value || "intermediate";
  const depth = document.querySelector("#planner-depth")?.value || "systematic";
  const timeBudget = document.querySelector("#planner-time-budget")?.value.trim() || "";
  const outputPreference = document.querySelector("#planner-output-preference")?.value || "topic_map_tasks_cards";
  if (goal.length < 3) {
    state.planner.error = "请先写下你想研究的领域或目标。";
    state.planner.goal = goal;
    state.planner.currentLevel = currentLevel;
    state.planner.depth = depth;
    state.planner.timeBudget = timeBudget;
    state.planner.outputPreference = outputPreference;
    render();
    return;
  }
  state.planner = { stage: "loading", goal, currentLevel, depth, timeBudget, outputPreference, result: null, error: "" };
  const controller = beginAiTask("planner", "生成学习项目规划", () => submitResearchGoal(null));
  render();
  try {
    const response = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal, currentLevel, depth, timeBudget, outputPreference }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `请求失败（${response.status}）`);
    state.planner = { stage: "result", goal, currentLevel, depth, timeBudget, outputPreference, result: payload, error: "" };
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.planner = { stage: "input", goal, currentLevel, depth, timeBudget, outputPreference, result: null, error: error.message || "规划失败，请稍后重试。" };
  }
  finishAiTask(controller);
  render();
}

async function loadProjectsFromServer() {
  try {
    const response = await fetch("/api/projects");
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `读取项目失败（${response.status}）`);
    state.projects = Array.isArray(payload.projects) ? payload.projects : [];
    state.projectsLoaded = true;
    state.projectsError = "";
    if (!state.projects.some(project => project.id === state.activeProjectId)) {
      state.activeProjectId = state.projects[0]?.id || "";
    }
    state.selectedTopic = firstTopicTitle(activeProject());
    state.selectedPaperId = activeProject().papers?.[0]?.id || "";
  } catch (error) {
    state.projectsLoaded = true;
    state.projectsError = error.message || "读取本地项目失败，当前显示内置示例。";
  }
  render();
}

async function updateProjectStatus(projectId, status) {
  const previous = state.projects.find(project => project.id === projectId)?.status;
  state.projects = state.projects.map(project => project.id === projectId ? { ...project, status } : project);
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(projectId)}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `状态更新失败（${response.status}）`);
    state.projects = state.projects.map(project => project.id === projectId ? payload.project : project);
    showToast(`项目状态已设为${({ planning: "“规划中”", learning: "“学习中”", paused: "“已暂停”" })[status]}`);
  } catch (error) {
    state.projects = state.projects.map(project => project.id === projectId ? { ...project, status: previous } : project);
    showToast(error.message || "状态更新失败");
  }
  render();
}

async function updateReminderStatus(reminderId, status) {
  const project = activeProject();
  if (!reminderId || !project?.id) return;
  state.reminderUpdating = reminderId;
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/reminders/${encodeURIComponent(reminderId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `更新提醒失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? payload.project : item);
    const label = ({ read: "已标为已读", snoozed: "已设为稍后处理", done: "已完成并从提醒中移除" })[status] || "提醒已更新";
    showToast(label);
  } catch (error) {
    showToast(error.message || "更新提醒失败");
  }
  state.reminderUpdating = "";
  render();
}

async function markAllRemindersRead() {
  const reminders = projectReminders(activeProject()).filter(item => item.status !== "read" && !isReminderSnoozed(item));
  for (const item of reminders) {
    await updateReminderStatus(item.id, "read");
  }
}

async function openReminderTarget(reminderId) {
  const project = activeProject();
  const reminder = projectReminders(project).find(item => item.id === reminderId);
  if (!reminder) return;
  if (reminder.status === "unread") {
    await updateReminderStatus(reminder.id, "read");
  }
  if (reminder.targetTopic) {
    const topics = projectTopicDetails(activeProject());
    const topic = topics.find(item =>
      item.title === reminder.targetTopic
      || item.id === reminder.targetTopic
      || item.topic_id === reminder.targetTopic
    );
    if (topic?.title) state.selectedTopic = topic.title;
  }
  if (reminder.targetPaperId) {
    state.selectedPaperId = reminder.targetPaperId;
    state.paperSideView = "detail";
  }
  state.workspaceMode = reminder.targetMode || (reminder.targetView === "workspace" ? "research" : state.workspaceMode);
  state.view = reminder.targetView || "activity";
  state.dialog = null;
  render();
  window.scrollTo(0, 0);
}

async function createProjectFromPlan() {
  const result = state.planner.result;
  if (!result) return;
  state.planner.stage = "saving";
  render();
  try {
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: result, goal: state.planner.goal }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `创建项目失败（${response.status}）`);
    const newProject = payload.project;
    state.projects = [newProject, ...state.projects.filter(project => project.id !== newProject.id)];
    state.activeProjectId = newProject.id;
    state.projectSelection = [];
    state.planner = {
      stage: "input",
      goal: "",
      currentLevel: "intermediate",
      depth: "systematic",
      timeBudget: "2 周",
      outputPreference: "topic_map_tasks_cards",
      result: null,
      error: "",
    };
    if (result?.topics?.length) {
      state.selectedTopic = result.topics.find(topic => topic.type === "core")?.title || result.topics[0].title;
    }
    state.view = "map";
    state.workspaceMode = "research";
    showToast("学习项目已写入本地文件夹");
  } catch (error) {
    state.planner = { ...state.planner, stage: "result", error: error.message || "创建项目失败。" };
    showToast(state.planner.error);
  }
  render();
}

function openExpandPathDialog(scope = "current_topic") {
  state.planExpansion = { status: "idle", error: "", result: null };
  state.dialog = { type: "expand-path", scope, instruction: "" };
  render();
}

function openReplanDialog() {
  const project = activeProject();
  state.replan = { status: "idle", error: "" };
  state.dialog = {
    type: "replan",
    goal: project.goal || project.title || "",
    currentLevel: project.currentLevel || "intermediate",
    depth: project.plan?.project?.target_depth || "systematic",
    timeBudget: project.plan?.project?.time_budget || (project.estimatedHours ? `${project.estimatedHours} 小时` : "2 周"),
    outputPreference: "topic_map_tasks_cards",
  };
  render();
}

async function confirmReplan() {
  const project = activeProject();
  const goal = document.querySelector("#replan-goal")?.value.trim() || "";
  const currentLevel = document.querySelector("#replan-current-level")?.value || "intermediate";
  const depth = document.querySelector("#replan-depth")?.value || "systematic";
  const timeBudget = document.querySelector("#replan-time-budget")?.value.trim() || "";
  const outputPreference = document.querySelector("#replan-output-preference")?.value || "topic_map_tasks_cards";
  if (!project?.id) return;
  if (goal.length < 3) {
    state.dialog = { type: "replan", goal, currentLevel, depth, timeBudget, outputPreference };
    state.replan = { status: "error", error: "请先写下新的学习目标。" };
    render();
    return;
  }
  state.dialog = { type: "replan", goal, currentLevel, depth, timeBudget, outputPreference };
  state.replan = { status: "loading", error: "", result: null };
  const controller = beginAiTask("replan", "重新规划学习路径", () => confirmReplan());
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/plan/replan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal, currentLevel, depth, timeBudget, outputPreference }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `重新规划草案生成失败（${response.status}）`);
    state.replan = { status: "ready", error: "", result: payload };
    state.dialog = { type: "replan-result", goal, currentLevel, depth, timeBudget, outputPreference };
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.replan = { status: "error", error: error.message || "重新规划草案生成失败。", result: null };
  }
  finishAiTask(controller);
  render();
}

async function acceptReplan() {
  const project = activeProject();
  const draft = state.replan.result?.plan;
  const input = state.replan.result?.input || {};
  if (!project?.id || !draft) return;
  state.replan = { ...state.replan, status: "saving", error: "" };
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/plan/replan/accept`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: draft, input }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `接受重规划失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? payload.project : item);
    state.selectedTopic = firstTopicTitle(payload.project);
    state.cardGeneration = { status: "idle", topicTitle: "", error: "" };
    state.paperSearch = { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
    state.searchProfileGeneration = { status: "idle", topicTitle: "", error: "" };
    state.replan = { status: "idle", error: "", result: null };
    state.dialog = null;
    showToast(`已接受重规划：${payload.replan?.topicCount || payload.project?.topicDetails?.length || 0} 个 Topic`);
  } catch (error) {
    state.replan = { ...state.replan, status: "ready", error: error.message || "接受重规划失败。" };
  }
  render();
}

async function confirmExpandPath() {
  const project = activeProject();
  const topic = currentTopic(project);
  const scope = document.querySelector("#expand-scope")?.value || state.dialog?.scope || "current_topic";
  const instruction = document.querySelector("#expand-instruction")?.value.trim() || "";
  if (!project?.id) return;
  state.dialog = { type: "expand-path", scope, instruction };
  state.planExpansion = { status: "loading", error: "", result: null };
  const controller = beginAiTask("expand", "扩展学习路径", () => confirmExpandPath());
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/plan/expand`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scope, topicTitle: topic.title, instruction }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `学习路径扩展失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? payload.project : item);
    const addedTopics = payload.expansion?.addedTopics || [];
    if (addedTopics[0]?.title) state.selectedTopic = addedTopics[0].title;
    state.planExpansion = { status: "ready", error: "", result: payload.expansion || null };
    state.dialog = null;
    showToast(`已追加 ${addedTopics.length || 0} 个 Topic 到学习路径`);
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.planExpansion = { status: "error", error: error.message || "学习路径扩展失败。", result: null };
  }
  finishAiTask(controller);
  render();
}

async function mergeSelectedProjects() {
  const projects = state.projects.filter(project => state.projectSelection.includes(project.id));
  if (projects.length < 2) {
    showToast("请至少选择两个学习项目");
    return;
  }
  state.dialog = "merging";
  state.merge = { status: "loading", result: null, error: "", deleteOriginal: true };
  const controller = beginAiTask("merge", "分析并合并学习项目", () => mergeSelectedProjects());
  render();
  try {
    const response = await fetch("/api/projects/merge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projects }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `合并分析失败（${response.status}）`);
    state.merge = { status: "ready", result: payload, error: "", deleteOriginal: true };
    state.dialog = "merge-result";
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.merge = { status: "error", result: null, error: error.message || "AI 合并分析失败，请稍后重试。", deleteOriginal: true };
    state.dialog = "merge-error";
  }
  finishAiTask(controller);
  render();
}

async function searchPapersForCurrentTopic() {
  const project = activeProject();
  const topic = currentTopic(project);
  const query = document.querySelector("#paper-search-input")?.value.trim() || topic.title;
  if (query.length < 2) {
    state.paperSearch = { status: "error", topicTitle: topic.title, query, results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "请输入至少 2 个字符的检索词。" };
    render();
    return;
  }
  state.paperSearch = { status: "loading", topicTitle: topic.title, query, results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
  const controller = beginAiTask("paper-search", `检索「${topic.title}」相关论文`, () => searchPapersForCurrentTopic());
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/topics/search-papers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicTitle: topic.title, query }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `论文检索失败（${response.status}）`);
    state.paperSearch = {
      status: "ready",
      topicTitle: topic.title,
      query: payload.query || query,
      results: Array.isArray(payload.papers) ? payload.papers : [],
      selectedIds: [],
      providerStatus: payload.providerStatus || {},
      searchProfile: payload.searchProfile || null,
      error: "",
    };
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.paperSearch = { status: "error", topicTitle: topic.title, query, results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: error.message || "论文检索失败。" };
  }
  finishAiTask(controller);
  render();
}

async function generateSearchProfileForCurrentTopic() {
  const project = activeProject();
  const topic = currentTopic(project);
  const query = document.querySelector("#paper-search-input")?.value.trim() || topic.searchProfile?.query || topic.title;
  if (!project?.id || !topic?.title || state.searchProfileGeneration.status === "loading") return;
  state.searchProfileGeneration = { status: "loading", topicTitle: topic.title, error: "" };
  const controller = beginAiTask("search-profile", `生成「${topic.title}」检索画像`, () => generateSearchProfileForCurrentTopic());
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/topics/search-profile/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicTitle: topic.title, query }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `检索画像生成失败（${response.status}）`);
    updateTopicInState(project.id, payload.topic);
    state.searchProfileGeneration = { status: "ready", topicTitle: topic.title, error: "" };
    state.paperSearch = { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
    showToast("AI 已生成检索画像，可以直接检索或继续编辑");
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.searchProfileGeneration = { status: "error", topicTitle: topic.title, error: error.message || "检索画像生成失败。" };
  }
  finishAiTask(controller);
  render();
}

function openSearchProfileDialog() {
  const topic = currentTopic(activeProject());
  state.dialog = {
    type: "search-profile",
    topicTitle: topic.title,
    profile: normalizeClientSearchProfile(topic.searchProfile || {
      query: topic.title,
      keywords: [],
      negativeKeywords: [],
      domainBoostKeywords: [],
      arxivCategories: ["cs.AI", "cs.LG", "cs.CL"],
      minScore: 2,
      topN: 30,
      rationale: "",
    }),
  };
  render();
}

async function saveSearchProfileFromDialog() {
  const project = activeProject();
  const topic = currentTopic(project);
  const profile = {
    query: document.querySelector("#profile-query")?.value.trim() || topic.title,
    minScore: Number(document.querySelector("#profile-min-score")?.value || 2),
    topN: Number(document.querySelector("#profile-top-n")?.value || 30),
    arxivCategories: splitTextareaLines("#profile-arxiv"),
    keywords: splitTextareaLines("#profile-keywords"),
    negativeKeywords: splitTextareaLines("#profile-negative"),
    domainBoostKeywords: splitTextareaLines("#profile-boost"),
    rationale: document.querySelector("#profile-rationale")?.value.trim() || "",
  };
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/topics/search-profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicTitle: topic.title, profile }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `检索画像保存失败（${response.status}）`);
    updateTopicInState(project.id, payload.topic);
    state.dialog = null;
    state.paperSearch = { status: "idle", topicTitle: "", query: "", results: [], selectedIds: [], providerStatus: {}, searchProfile: null, error: "" };
    showToast("检索画像已保存");
  } catch (error) {
    showToast(error.message || "检索画像保存失败");
  }
  render();
}

function splitTextareaLines(selector) {
  return (document.querySelector(selector)?.value || "")
    .split(/\r?\n|[,，;；]/)
    .map(item => item.trim())
    .filter(Boolean);
}

function normalizeClientSearchProfile(profile = {}) {
  return {
    query: profile.query || "",
    keywords: Array.isArray(profile.keywords) ? profile.keywords : [],
    negativeKeywords: Array.isArray(profile.negativeKeywords) ? profile.negativeKeywords : [],
    domainBoostKeywords: Array.isArray(profile.domainBoostKeywords) ? profile.domainBoostKeywords : [],
    arxivCategories: Array.isArray(profile.arxivCategories) ? profile.arxivCategories : [],
    minScore: Number(profile.minScore || 2),
    topN: Number(profile.topN || 30),
    rationale: profile.rationale || "",
    source: profile.source || "",
  };
}

function updateTopicInState(projectId, updatedTopic) {
  if (!updatedTopic?.title) return;
  state.projects = state.projects.map(project => project.id === projectId
    ? {
        ...project,
        updatedAt: "刚刚",
        topicDetails: projectTopicDetails(project).map(topic =>
          topic.title === updatedTopic.title ? updatedTopic : topic
        ),
      }
    : project
  );
}

function selectedSearchPapers() {
  const selected = new Set(state.paperSearch.selectedIds || []);
  return (state.paperSearch.results || []).filter(paper => selected.has(paper.id));
}

function autoSelectedTopicEvidence(topic) {
  if (state.paperSearch.topicTitle !== topic.title || !Array.isArray(state.paperSearch.results)) return [];
  const rankValue = paper =>
    ({ must_read: 4, worth_reading: 3, skim: 2, skip: 0 })[paper.recommendationTier] || 1;
  const evidenceValue = paper =>
    ({ ar5iv_ready: 4, pdf_ready: 3, abstract_ready: 2, metadata_only: 1 })[paper.evidenceQuality] || 1;
  const sorted = [...state.paperSearch.results].sort((a, b) =>
    rankValue(b) - rankValue(a)
    || (Number(b.dailyPaperScore ?? -999) - Number(a.dailyPaperScore ?? -999))
    || evidenceValue(b) - evidenceValue(a)
    || (Number(b.citationCount || 0) - Number(a.citationCount || 0))
  );
  const preferred = sorted.filter(paper => paper.recommendationTier !== "skip").slice(0, 8);
  return (preferred.length ? preferred : sorted.slice(0, 5)).filter(Boolean);
}

async function addSelectedPapersToLibrary() {
  const project = activeProject();
  const papers = selectedSearchPapers();
  if (!papers.length) return;
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/papers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ papers }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `添加论文失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? { ...item, papers: payload.papers } : item);
    state.selectedPaperId = papers[0]?.id || state.selectedPaperId;
    showToast(payload.addedCount ? `已添加 ${payload.addedCount} 篇论文到论文库` : "所选论文已在论文库中");
  } catch (error) {
    showToast(error.message || "添加论文失败");
  }
  render();
}

function openPaperImportDialog() {
  state.paperImport = { status: "idle", error: "" };
  state.dialog = { type: "paper-import" };
  render();
}

async function importPaperFromArxiv() {
  const project = activeProject();
  const arxivId = document.querySelector("#paper-arxiv-id")?.value.trim() || "";
  if (!arxivId) {
    state.paperImport = { status: "error", error: "请输入 arXiv ID。" };
    render();
    return;
  }
  state.paperImport = { status: "loading", error: "" };
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/papers/import-arxiv`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ arxivId }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `arXiv 导入失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? { ...item, papers: payload.papers } : item);
    state.selectedPaperId = payload.paper?.id || state.selectedPaperId;
    state.paperSideView = "list";
    state.paperImport = { status: "ready", error: "" };
    state.dialog = null;
    showToast(payload.addedCount ? "论文已从 arXiv 加入论文库" : "这篇论文已在论文库中");
  } catch (error) {
    state.paperImport = { status: "error", error: error.message || "arXiv 导入失败。" };
  }
  render();
}

async function uploadPaperPdf() {
  const project = activeProject();
  const input = document.querySelector("#paper-pdf-file");
  const file = input?.files?.[0];
  const title = document.querySelector("#paper-upload-title")?.value.trim() || "";
  if (!file) {
    state.paperImport = { status: "error", error: "请先选择 PDF 文件。" };
    render();
    return;
  }
  if (file.size > 50 * 1024 * 1024) {
    state.paperImport = { status: "error", error: "PDF 不能超过 50MB。" };
    render();
    return;
  }
  state.paperImport = { status: "loading", error: "" };
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/papers/upload-pdf`, {
      method: "POST",
      headers: {
        "Content-Type": "application/pdf",
        "X-File-Name": encodeURIComponent(file.name),
        "X-Paper-Title": encodeURIComponent(title),
      },
      body: file,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `PDF 上传失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? { ...item, papers: payload.papers } : item);
    state.selectedPaperId = payload.paper?.id || state.selectedPaperId;
    state.paperSideView = "list";
    state.paperImport = { status: "ready", error: "" };
    state.dialog = null;
    showToast("PDF 已保存到当前项目并加入论文库");
  } catch (error) {
    state.paperImport = { status: "error", error: error.message || "PDF 上传失败。" };
  }
  render();
}

function openRemovePaperDialog() {
  const project = activeProject();
  const paper = (project.papers || []).find(item => item.id === state.selectedPaperId) || project.papers?.[0];
  if (!paper) return;
  state.dialog = { type: "remove-paper", paperId: paper.id };
  render();
}

async function removeSelectedPaperFromLibrary() {
  const project = activeProject();
  const paperId = state.dialog?.paperId || state.selectedPaperId;
  if (!project?.id || !paperId) return;
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/papers/${encodeURIComponent(paperId)}`, {
      method: "DELETE",
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `移出论文失败（${response.status}）`);
    const nextProject = payload.project || {
      ...project,
      papers: (project.papers || []).filter(paper => paper.id !== paperId),
      paperGraph: project.paperGraph,
    };
    state.projects = state.projects.map(item => item.id === project.id ? nextProject : item);
    const nextPapers = Array.isArray(nextProject.papers) ? nextProject.papers : [];
    state.selectedPaperId = nextPapers[0]?.id || "";
    state.paperGraphFilter = "all";
    state.dialog = null;
    showToast(payload.keptLocalFile ? "论文已移出论文库；本地 PDF 文件已保留" : "论文已移出论文库");
  } catch (error) {
    showToast(error.message || "移出论文失败");
  }
  render();
}

async function generateCurrentTopicCard(instruction = "") {
  const project = activeProject();
  const topic = currentTopic(project);
  if (!project?.id || !topic?.title || state.cardGeneration.status === "loading") return;
  const input = document.querySelector("#research-input");
  const finalInstruction = String(instruction || input?.value || "").trim();
  const autoEvidence = autoSelectedTopicEvidence(topic);
  const evidence = autoEvidence.length
    ? autoEvidence
    : (Array.isArray(topic.card?.sourceRefs) ? topic.card.sourceRefs : []);
  if (!evidence.length) {
    state.cardGeneration = { status: "error", topicTitle: topic.title, error: "请先完成论文检索；系统会自动挑选相关且重要的论文作为证据。" };
    render();
    return;
  }
  state.cardGeneration = { status: "loading", topicTitle: topic.title, error: "" };
  const controller = beginAiTask("card", `生成「${topic.title}」知识卡片`, () => generateCurrentTopicCard(finalInstruction));
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/topics/generate-card`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topicTitle: topic.title,
        instruction: finalInstruction,
        evidence,
        evidenceSelection: autoEvidence.length ? "auto_ranked_search_results" : "reuse_previous_card_sources",
      }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `知识卡片生成失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id
      ? {
          ...item,
          updatedAt: "刚刚",
          topicDetails: projectTopicDetails(item).map(topicItem =>
            topicItem.title === topic.title ? payload.topic : topicItem
          ),
        }
      : item
    );
    state.cardGeneration = { status: "ready", topicTitle: topic.title, error: "" };
    state.view = "workspace";
    state.workspaceMode = "card";
    state.evidence = Number(payload.card?.citations?.[0]?.source_index || 1);
    showToast(`「${topic.title}」知识卡片已生成并保存`);
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.cardGeneration = { status: "error", topicTitle: topic.title, error: error.message || "知识卡片生成失败，请稍后重试。" };
  }
  finishAiTask(controller);
  render();
}

async function generateCurrentPaperCard() {
  const project = activeProject();
  const paper = (project.papers || []).find(item => item.id === state.selectedPaperId) || project.papers?.[0];
  if (!paper || state.paperGeneration.status === "loading") return;
  state.paperGeneration = { status: "loading", paperId: paper.id, error: "" };
  const controller = beginAiTask("paper-card", `生成「${paper.title}」论文笔记`, () => generateCurrentPaperCard());
  render();
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/papers/generate-card`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paperId: paper.id }),
      signal: controller.signal,
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `论文卡片生成失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id
      ? {
          ...item,
          papers: (item.papers || []).map(paperItem => paperItem.id === paper.id ? payload.paper : paperItem),
          paperGraph: payload.paperGraph || item.paperGraph,
        }
      : item
    );
    state.paperGeneration = { status: "ready", paperId: paper.id, error: "" };
    showToast("详细论文卡片已生成并保存");
  } catch (error) {
    if (isCancelledAiRequest(error)) return;
    state.paperGeneration = { status: "error", paperId: paper.id, error: error.message || "论文卡片生成失败。" };
  }
  finishAiTask(controller);
  render();
}

async function acceptCurrentTopicCard() {
  const project = activeProject();
  const topic = currentTopic(project);
  try {
    const response = await fetch(`/api/projects/${encodeURIComponent(project.id)}/topics/accept-card`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicTitle: topic.title }),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `接受卡片失败（${response.status}）`);
    state.projects = state.projects.map(item => item.id === project.id ? payload.project : item);
    showToast("Topic Card 已进入正式知识库");
  } catch (error) {
    showToast(error.message || "接受卡片失败");
  }
  render();
}

async function handleAction(action) {
  if (action === "restore-prompt-templates") {
    const defaults = currentSettings().defaultPromptTemplates || {};
    promptTemplateFields.forEach(([key]) => {
      const textarea = document.querySelector(`#settings-template-${key}`);
      if (textarea) textarea.value = defaults[key] || "";
    });
    showToast("已复原为默认提示词，保存后生效");
    return;
  }
  if (action === "notify") {
    state.dialog = { type: "notifications" };
    render();
    return;
  }
  if (action === "mark-all-reminders-read") {
    await markAllRemindersRead();
    return;
  }
  const messages = {
    profile: "账户中心即将开放",
    share: "项目分享链接已复制",
    "accept-plan": "学习规划已接受，已创建 10 个 Topic",
    more: "更多 Topic 操作",
    scope: "研究范围编辑器已打开",
    "add-source": "可粘贴论文或官方文档链接",
    "select-safe": "已选择全部 8 项低风险变更",
    commit: "所选知识变更已安全合并",
    "review-detail": "已展开候选内容与现有知识的差异",
    "accept-one": "该项变更已接受",
  };
  if (action === "edit-goal") {
    state.planner.stage = "input";
    state.planner.result = null;
    render();
    return;
  }
  if (action === "use-plan") {
    await createProjectFromPlan();
    return;
  }
  if (action === "expand-current-topic") {
    openExpandPathDialog("current_topic");
    return;
  }
  if (action === "expand-whole-path") {
    openExpandPathDialog("whole_path");
    return;
  }
  if (action === "replan") {
    openReplanDialog();
    return;
  }
  if (action === "confirm-replan") {
    await confirmReplan();
    return;
  }
  if (action === "accept-replan") {
    await acceptReplan();
    return;
  }
  if (action === "confirm-expand-path") {
    await confirmExpandPath();
    return;
  }
  if (action === "generate-card") {
    await generateCurrentTopicCard();
    return;
  }
  if (action === "search-papers") {
    await searchPapersForCurrentTopic();
    return;
  }
  if (action === "generate-search-profile") {
    await generateSearchProfileForCurrentTopic();
    return;
  }
  if (action === "edit-search-profile") {
    openSearchProfileDialog();
    return;
  }
  if (action === "save-search-profile") {
    await saveSearchProfileFromDialog();
    return;
  }
  if (action === "add-selected-papers") {
    await addSelectedPapersToLibrary();
    return;
  }
  if (action === "add-paper") {
    openPaperImportDialog();
    return;
  }
  if (action === "import-arxiv-paper") {
    await importPaperFromArxiv();
    return;
  }
  if (action === "upload-paper-pdf") {
    await uploadPaperPdf();
    return;
  }
  if (action === "remove-paper") {
    openRemovePaperDialog();
    return;
  }
  if (action === "confirm-remove-paper") {
    await removeSelectedPaperFromLibrary();
    return;
  }
  if (action === "generate-paper-card") {
    await generateCurrentPaperCard();
    return;
  }
  if (action === "send") {
    const instruction = document.querySelector("#research-input")?.value.trim() || "";
    await generateCurrentTopicCard(instruction);
    return;
  }
  if (action === "accept-card") {
    await acceptCurrentTopicCard();
    return;
  }
  if (action === "open-source") {
    const topic = currentTopic(activeProject());
    const sources = Array.isArray(topic.card?.sourceRefs) && topic.card.sourceRefs.length
      ? topic.card.sourceRefs
      : (activeProject().sources || []);
    const item = sources[Math.max(0, Number(state.evidence || 1) - 1)];
    if (item?.url) window.open(item.url, "_blank", "noopener,noreferrer");
    else showToast("当前证据没有可打开的原文链接");
    return;
  }
  if (action === "clear-selection") {
    state.projectSelection = [];
    render();
    return;
  }
  if (action === "delete-selected") {
    if (!state.projectSelection.length) return;
    state.dialog = "delete";
    render();
    return;
  }
  if (action === "confirm-delete") {
    const deleting = new Set(state.projectSelection);
    try {
      await Promise.all([...deleting].map(async id => {
        const response = await fetch(`/api/projects/${encodeURIComponent(id)}`, { method: "DELETE" });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || `删除项目失败（${response.status}）`);
      }));
      state.projects = state.projects.filter(project => !deleting.has(project.id));
      if (deleting.has(state.activeProjectId)) state.activeProjectId = state.projects[0]?.id || "";
      state.projectSelection = [];
      state.dialog = null;
      showToast("学习项目已从本地删除");
      render();
    } catch (error) {
      showToast(error.message || "删除失败");
    }
    return;
  }
  if (action === "close-dialog") {
    state.dialog = null;
    render();
    return;
  }
  if (action === "merge-selected") {
    mergeSelectedProjects();
    return;
  }
  if (action === "save-merged") {
    const merged = state.merge.result?.merged_project || {};
    const sourceProjects = state.projects.filter(project => state.projectSelection.includes(project.id));
    const deleteOriginal = state.merge.deleteOriginal !== false;
    const newProject = {
      id: `merged-${Date.now()}`,
      title: merged.title || "合并学习项目",
      goal: merged.goal || merged.description || "整合多个学习项目的知识结构",
      status: "planning",
      progress: 0,
      topicsDone: 0,
      topicsTotal: (merged.topics || []).length,
      reviewCount: (state.merge.result?.conflicts || []).length,
      updatedAt: "刚刚",
      tags: (merged.tags || []).slice(0, 3),
      topics: merged.topics || [],
      mergedFrom: sourceProjects.map(project => project.id),
    };
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: newProject,
          plan: {
            project: newProject,
            topics: (merged.topics || []).map(title => ({ title, type: "core" })),
            tasks: [],
            sources: [],
            relations: [],
            warnings: state.merge.result?.warnings || [],
          },
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || `创建合并项目失败（${response.status}）`);

      const deleteResults = deleteOriginal
        ? await Promise.all(sourceProjects.map(async project => {
            try {
              const deleteResponse = await fetch(`/api/projects/${encodeURIComponent(project.id)}`, { method: "DELETE" });
              const deletePayload = await deleteResponse.json().catch(() => ({}));
              if (!deleteResponse.ok) throw new Error(deletePayload.error || `删除「${project.title}」失败（${deleteResponse.status}）`);
              return { id: project.id, ok: true };
            } catch (error) {
              return { id: project.id, ok: false, error: error.message || "删除失败" };
            }
          }))
        : [];
      const deletedIds = new Set(deleteResults.filter(result => result.ok).map(result => result.id));
      const failedDeletes = deleteResults.filter(result => !result.ok);
      state.projects = [
        payload.project,
        ...state.projects.filter(project =>
          project.id !== payload.project.id
          && !deletedIds.has(project.id)
        ),
      ];
      state.activeProjectId = payload.project.id;
      state.projectSelection = [];
      state.dialog = null;
      state.merge = { status: "idle", result: null, error: "", deleteOriginal: true };
      if (deleteOriginal && failedDeletes.length) {
        showToast(`合并项目已创建；已删除 ${deletedIds.size} 个原项目，${failedDeletes.length} 个删除失败`);
      } else {
        showToast(deleteOriginal ? `合并项目已创建，已删除 ${deletedIds.size} 个原项目` : "合并项目已创建，原项目已保留");
      }
      render();
    } catch (error) {
      showToast(error.message || "保存合并项目失败");
    }
    return;
  }
  if (action === "pause") {
    pauseOrResumeAiTask();
    return;
  }
  if (action === "cancel") {
    cancelAiTask();
    return;
  }
  showToast(messages[action] || "操作已完成");
}

render();
loadProjectsFromServer();
