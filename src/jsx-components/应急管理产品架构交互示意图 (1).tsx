import React, { useMemo, useState } from "react";

const iconPaths: Record<string, React.ReactNode> = {
  shield: (
    <path d="M12 3l7 3v5c0 4.6-2.9 8.5-7 9.8C7.9 19.5 5 15.6 5 11V6l7-3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  building: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 8h.01M12 8h.01M15 8h.01M9 12h.01M12 12h.01M15 12h.01M11 20v-3h2v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4l8 15H4L12 4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 9v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16.2" r="1" fill="currentColor" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="5" width="12" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="9" y="3" width="6" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 10h6M9 14h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  wrench: (
    <path d="M14.5 6.5a3.5 3.5 0 01-4.7 4.7L6 15l3 3 3.8-3.8a3.5 3.5 0 004.7-4.7l-2.1 2.1-2.9-2.9 2-2.2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  scan: (
    <>
      <path d="M8 4H6a2 2 0 00-2 2v2M16 4h2a2 2 0 012 2v2M8 20H6a2 2 0 01-2-2v-2M16 20h2a2 2 0 002-2v-2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="11" cy="11" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16l3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 18a4.5 4.5 0 019 0M13.5 18a3.5 3.5 0 016.5 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  chart: (
    <>
      <path d="M5 19V5M5 19h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8" y="11" width="2.8" height="5" rx="0.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="12.6" y="8" width="2.8" height="8" rx="0.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="17.2" y="6" width="2.8" height="10" rx="0.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 6v8c0 1.7 3.1 3 7 3s7-1.3 7-3V6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 10c0 1.7 3.1 3 7 3s7-1.3 7-3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </>
  ),
  layers: (
    <>
      <path d="M12 4l8 4-8 4-8-4 8-4zM4 12l8 4 8-4M4 16l8 4 8-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4L12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M18.5 15l.7 2 .8.3-.8.3-.7 2-.7-2-.8-.3.8-.3.7-2zM5.5 14l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </>
  ),
  message: (
    <>
      <path d="M5 6.5A2.5 2.5 0 017.5 4h9A2.5 2.5 0 0119 6.5v6a2.5 2.5 0 01-2.5 2.5H11l-4 3v-3H7.5A2.5 2.5 0 015 12.5v-6z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </>
  ),
  bell: (
    <>
      <path d="M8 18h8M10 18a2 2 0 004 0M6 15h12l-1.5-2.2V10a4.5 4.5 0 10-9 0v2.8L6 15z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  phone: (
    <>
      <path d="M8 5h3l1 3-1.8 1a14 14 0 005.6 5.6l1-1.8 3 1v3a2 2 0 01-2.2 2C10.6 18.8 5.2 13.4 5 6.2A2 2 0 018 5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </>
  ),
  file: (
    <>
      <path d="M8 4h6l4 4v11a1 1 0 01-1 1H8a1 1 0 01-1-1V5a1 1 0 011-1z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 4v4h4M10 13l1.5 1.5L15 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  archive: (
    <>
      <rect x="4" y="5" width="16" height="4" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 9v9a2 2 0 002 2h8a2 2 0 002-2V9M10 13h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  handshake: (
    <>
      <path d="M7 12l2.5-2.5a2 2 0 012.8 0l1.7 1.7a2 2 0 002.8 0L19 9M5 10l2-2 4 4m8-2l-2-2-3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 14.5l1 1a1.5 1.5 0 002.1 0l.4-.4M11.5 16.5l.5.5a1.5 1.5 0 002.1 0l.9-.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  chevronRight: (
    <path d="M10 7l4 5-4 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 12.2l2.3 2.3 4.7-4.9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

function Icon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

const businessBlocks = [
  { id: "base", name: "监管对象与底数治理", short: "底数治理", icon: "building", color: "from-orange-500/20 to-orange-100", border: "border-orange-300", text: "text-orange-700", desc: "先把谁在监管范围内、对象是否准确、档案是否动态更新讲清楚。", goals: ["底数准确", "对象清晰", "档案动态更新"] },
  { id: "risk", name: "风险分级与动态评估", short: "风险评估", icon: "alert", color: "from-amber-500/20 to-amber-100", border: "border-amber-300", text: "text-amber-700", desc: "不是做更多维度，而是让监管资源优先落到高风险对象。", goals: ["风险排序", "动态扣清", "专家确认"] },
  { id: "task", name: "检查任务管理", short: "任务管理", icon: "clipboard", color: "from-blue-500/20 to-blue-100", border: "border-blue-300", text: "text-blue-700", desc: "把日常监管、专项检查、抽查等任务如何发起、分派、执行讲透。", goals: ["任务发起", "对象筛选", "执行跟踪"] },
  { id: "closure", name: "隐患整改与复核闭环", short: "闭环整改", icon: "wrench", color: "from-rose-500/20 to-rose-100", border: "border-rose-300", text: "text-rose-700", desc: "真正的价值不在发现问题，而在能否持续整改、复核、销号。", goals: ["隐患下发", "整改跟踪", "验收复核"] },
  { id: "remote", name: "远程监管与辅助监管", short: "远程监管", icon: "scan", color: "from-violet-500/20 to-violet-100", border: "border-violet-300", text: "text-violet-700", desc: "AI看、视频看、现场看是手段，不是一级目标。", goals: ["远程识别", "视频核验", "现场兜底"] },
  { id: "expert", name: "机构 / 专家协同", short: "协同服务", icon: "users", color: "from-teal-500/20 to-teal-100", border: "border-teal-300", text: "text-teal-700", desc: "第三方机构、专家到底在哪些节点参与，必须明确。", goals: ["专家参与", "机构服务", "结果沉淀"] },
  { id: "decision", name: "决策分析与资源配置", short: "决策配置", icon: "chart", color: "from-slate-500/20 to-slate-100", border: "border-slate-300", text: "text-slate-700", desc: "有限监管资源下，谁优先被看见、被检查、被追踪。", goals: ["监管简报", "资源倾斜", "结果评估"] },
];

const layers = [
  { id: "app", name: "应用层", icon: "layers", desc: "直接给政府、企业、机构使用的业务工作台。" },
  { id: "data", name: "数据层", icon: "database", desc: "对象、档案、记录、标签、单据等核心数据资产。" },
  { id: "capability", name: "能力 / 服务层", icon: "sparkles", desc: "AI、规则、视频、消息触达、IoT 等能力与服务。" },
];

const features = [
  { id: "task-center", name: "任务", original: "镇街版", layer: "app", blocks: ["task", "closure"], type: "应用", note: "应该放在监管闭环的任务入口，而不是孤立模块。" },
  { id: "ai-watch", name: "AI看", original: "镇街版 / 机构版", layer: "capability", blocks: ["remote", "risk", "task"], type: "能力", note: "它是检查和识别的手段，不是业务目标。" },
  { id: "one-company", name: "一企一档看", original: "镇街版 / 机构版", layer: "data", blocks: ["base", "risk", "decision"], type: "数据", note: "一企一档是核心对象视图，应该成为多条路径的共同底座。" },
  { id: "video-watch", name: "视频看", original: "镇街版 / 机构版", layer: "capability", blocks: ["remote", "task", "closure"], type: "能力", note: "适合远程核验、跟踪整改，但必须挂在任务节点下。" },
  { id: "onsite-watch", name: "现场看", original: "镇街版 / 机构版", layer: "app", blocks: ["task", "closure", "remote"], type: "应用", note: "现场看是必要兜底动作，但不是单独的业务板块。" },
  { id: "hazard-sheet", name: "隐患单", original: "镇街版", layer: "data", blocks: ["closure", "task"], type: "单据", note: "更像过程单据和状态结果，不应与作业手段并列。" },
  { id: "review", name: "验收复核", original: "镇街版", layer: "app", blocks: ["closure", "expert"], type: "应用", note: "复核是闭环最后一步，价值高于单纯发现问题。" },
  { id: "service-record", name: "服务记录", original: "镇街版 / 机构版", layer: "data", blocks: ["expert", "decision"], type: "数据", note: "更适合作为协同沉淀数据，而不是一级功能。" },
  { id: "info-collect", name: "信息采集", original: "企业版", layer: "app", blocks: ["base"], type: "应用", note: "底数治理的起点，但需要与后续档案、风险评估打通。" },
  { id: "safety-file", name: "安全档案", original: "企业版", layer: "data", blocks: ["base", "risk"], type: "数据", note: "承接信息采集，不只是归档，还应该成为动态更新源。" },
  { id: "base-manage", name: "基础管理", original: "企业版", layer: "data", blocks: ["base", "decision"], type: "数据", note: "更像企业侧对象主数据，不是一个抽象筐。" },
  { id: "training", name: "智能教育培训", original: "企业版", layer: "capability", blocks: ["expert", "closure"], type: "服务", note: "适合作为整改和预防的支撑服务。" },
  { id: "nfc-check", name: "一物一码 / NFC安全检查", original: "企业版", layer: "capability", blocks: ["task", "closure", "base"], type: "能力", note: "适合把现场检查标准化、留痕化。" },
  { id: "aiot", name: "AIoT接入", original: "企业版", layer: "capability", blocks: ["base", "risk", "remote"], type: "能力", note: "如果数据质量和场景不清，它就是昂贵装饰品。" },
  { id: "crm", name: "CRM", original: "机构版", layer: "app", blocks: ["expert"], type: "应用", note: "这属于机构运营侧，不应混进政府监管主框架。" },
  { id: "ledger", name: "台账托管", original: "机构版", layer: "app", blocks: ["expert", "base"], type: "服务", note: "是机构服务能力，不是政府端主能力。" },
  { id: "consulting", name: "安全咨询", original: "机构版", layer: "app", blocks: ["expert", "closure"], type: "服务", note: "偏机构增值服务，需要单独算 ROI。" },
  { id: "maintenance", name: "设备维保", original: "机构版", layer: "app", blocks: ["expert", "closure", "base"], type: "服务", note: "属于后市场服务，不能跟监管核心价值混在一起。" },
  { id: "call-center", name: "呼叫中心 / 智能外呼 / 短信 / IM", original: "跨版本服务", layer: "capability", blocks: ["closure", "expert", "task"], type: "能力", note: "它是触达手段，价值取决于挂在哪个闭环节点。" },
  { id: "push-fix", name: "推送企业整改", original: "跨版本流程", layer: "app", blocks: ["closure"], type: "动作", note: "这是闭环动作，不是独立模块。" },
  { id: "expert-submit", name: "提交验收复查", original: "跨版本流程", layer: "app", blocks: ["closure", "expert"], type: "动作", note: "这里最适合体现专家协同的真实价值。" },
  { id: "auto-tag", name: "自动打标 / 目标筛选", original: "你提出的关键能力", layer: "capability", blocks: ["risk", "task", "decision"], type: "能力", note: "这是政府端高价值能力，应该被提到更高优先级。" },
  { id: "briefing", name: "工作简报 / 驾驶舱", original: "你提出的关键能力", layer: "app", blocks: ["decision", "risk", "closure"], type: "应用", note: "必须体现目标、现状、差异和下一步，而不是只报现状。" },
];

const corePaths = [
  { id: "daily", name: "日常监管路径", goal: "持续掌握监管对象状态，优先盯住高风险对象。", icon: "clipboard", traditional: ["靠基层经验和名单做日常巡查安排", "对象状态更新滞后，容易继续按旧名单监管", "检查节奏更多依赖人工记忆和经验", "问题汇总后再上报，反馈慢、优先级不清"], upgraded: ["底数和档案动态更新，监管对象持续刷新", "规则 + 标签 + AI 辅助识别重点对象", "系统按风险排序生成日常监管关注清单", "简报和驾驶舱持续反馈目标、现状与差异"], value: ["减少漏管失管", "把有限资源优先投向高风险对象", "让日常监管从经验驱动转向数据驱动"] },
  { id: "special", name: "专项检查路径", goal: "围绕特定主题、特定对象快速发起集中检查。", icon: "alert", traditional: ["临时通知发起专项行动，靠人工筛选对象", "对象查找慢，标准不一致，容易漏筛", "检查重点和执行要求靠线下传达", "专项结束后沉淀不足，难形成下一轮依据"], upgraded: ["基于标签和条件快速筛选专项对象", "按专项主题自动生成任务和检查要点", "AI看 / 视频看 / 现场看协同支撑专项执行", "专项结果沉淀到对象档案和后续监管依据中"], value: ["提高专项行动发起效率", "提升对象筛选准确性", "把一次性行动沉淀为长期监管资产"] },
  { id: "closure-path", name: "隐患整改闭环路径", goal: "把发现问题真正推进到整改、复核、销号。", icon: "wrench", traditional: ["发现隐患后靠电话、纸面、微信群催整改", "整改过程不可见，责任和进度不透明", "复查依赖人工跟进，容易断档", "整改完成与否缺少统一销号口径"], upgraded: ["检查后自动生成隐患单和整改任务", "系统持续跟踪整改状态并自动提醒催办", "企业在线提交整改结果，专家或监管方复核", "复核通过后统一销号，并沉淀整改历史"], value: ["把发现问题变成真正闭环", "降低整改跟进的人力成本", "提高复核和销号的一致性"] },
  { id: "remote-path", name: "远程监管辅助路径", goal: "在不完全依赖现场到场的情况下提升监管覆盖和效率。", icon: "scan", traditional: ["大量场景必须线下到场才能确认", "抽查频率受人力限制，覆盖有限", "现场信息分散，复核效率低", "远程手段零散，难形成标准作业方式"], upgraded: ["AI看、视频看用于远程初筛和核验", "系统识别异常后触发进一步复核或现场任务", "远程监管结果与现场检查结果汇入同一档案", "把现场资源留给真正高风险和高不确定性对象"], value: ["扩大监管覆盖面", "减少低价值到场检查", "形成远程 + 现场协同机制"] },
  { id: "expert-path", name: "机构 / 专家协同路径", goal: "把第三方机构与专家参与纳入标准化协同闭环。", icon: "users", traditional: ["专家和机构更多靠临时协调介入", "服务过程、结果、责任边界不清晰", "专家意见难沉淀，后续复用弱", "协同过程和效果难评估"], upgraded: ["在检查、整改、复核节点明确机构 / 专家介入位置", "服务记录、复核记录、意见结果结构化沉淀", "系统支撑协同任务流转和过程留痕", "逐步形成专家参与和服务效果的评估基础"], value: ["减少协同混乱", "沉淀专家经验和服务结果", "为后续考核与资源配置提供依据"] },
];

const maturity = [
  { level: "L1", title: "记录数字化", desc: "系统主要承担采集、归档、留痕。人负责判断、人负责发起动作，系统几乎不主动。", focus: ["对象信息、档案、台账完成线上沉淀", "检查和整改过程可被记录与追溯", "系统不主动判断风险优先级", "系统不自动触发后续动作"], examples: ["信息采集", "安全档案", "基础管理", "一企一档看"] },
  { level: "L2", title: "流程线上化", desc: "系统能承接任务、检查、隐患、整改、复核等流转，但核心驱动者仍然是人。", focus: ["任务、隐患、整改、复核形成线上闭环", "状态流转、进度跟踪、留痕比线下更清楚", "提醒和推进依然主要依赖人工操作", "系统还不能独立做出关键判断"], examples: ["任务", "隐患单", "推送企业整改", "提交验收复查", "验收复核"] },
  { level: "L3", title: "规则辅助化", desc: "系统开始基于规则做筛选、提醒、排序和推荐，但关键判断仍需人工确认。", focus: ["系统可自动打标、初步筛选重点对象", "系统能基于规则做预警、催办、排序", "系统给出建议，但人仍是最终决策者", "适合替代大量重复性的判断前置工作"], examples: ["自动打标 / 目标筛选", "规则预警", "工作简报 / 驾驶舱"] },
  { level: "L4", title: "智能闭环化", desc: "系统可在明确边界内自动驱动闭环：自动识别对象、自动生成动作、自动跟踪执行，人工更多做审批和抽检。", focus: ["系统可自动识别重点对象并触发后续任务", "系统可自动催办、升级、分发部分动作", "多源数据联动驱动持续跟踪，而非一次性提醒", "人工主要处理例外、审批和兜底抽检"], examples: ["自动任务触发", "自动整改催办", "多源联动跟踪"] },
  { level: "L5", title: "自治监管化", desc: "系统具备持续感知、动态评估、自动决策与自动执行能力，人工只做极少量兜底。这是高度理想态。", focus: ["系统可持续感知现场与对象状态变化", "系统可动态评估风险并自动调整监管策略", "系统能在大部分场景下自动决策与执行", "人工只处理少量异常、申诉和制度兜底"], examples: ["动态风险评估", "远程自治监管", "自动决策执行"] },
];

function assertUniqueIds(label: string, list: { id: string }[]) {
  const ids = list.map((item) => item.id);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length > 0) {
    throw new Error(`${label} 存在重复 id: ${Array.from(new Set(duplicates)).join(", ")}`);
  }
}

function validateConfig() {
  assertUniqueIds("businessBlocks", businessBlocks);
  assertUniqueIds("layers", layers);
  assertUniqueIds("features", features);
  assertUniqueIds("corePaths", corePaths);

  const validLayerIds = new Set(layers.map((item) => item.id));
  const validBlockIds = new Set(businessBlocks.map((item) => item.id));
  const validIcons = new Set(Object.keys(iconPaths));

  businessBlocks.forEach((item) => {
    if (!validIcons.has(item.icon)) throw new Error(`businessBlocks ${item.id} 的 icon 无效: ${item.icon}`);
  });
  layers.forEach((item) => {
    if (!validIcons.has(item.icon)) throw new Error(`layers ${item.id} 的 icon 无效: ${item.icon}`);
  });
  corePaths.forEach((item) => {
    if (!validIcons.has(item.icon)) throw new Error(`corePaths ${item.id} 的 icon 无效: ${item.icon}`);
  });

  features.forEach((feature) => {
    if (!validLayerIds.has(feature.layer)) {
      throw new Error(`feature ${feature.id} 的 layer 无效: ${feature.layer}`);
    }
    feature.blocks.forEach((blockId) => {
      if (!validBlockIds.has(blockId)) {
        throw new Error(`feature ${feature.id} 引用了无效 block: ${blockId}`);
      }
    });
  });
}

validateConfig();

function classNames(...arr: (string | undefined | null | false)[]) {
  return arr.filter(Boolean).join(" ");
}

function Badge({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={classNames(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium transition",
        active ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600"
      )}
    >
      {children}
    </span>
  );
}

function SectionTitle({ icon, title, right }: { icon: string; title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <Icon name={icon} className="h-4 w-4 text-slate-700" />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      </div>
      {right}
    </div>
  );
}

export default function EmergencyArchitectureDemo() {
  const [selectedBlock, setSelectedBlock] = useState("risk");
  const [selectedFeature, setSelectedFeature] = useState("auto-tag");
  const [view, setView] = useState("mapping");

  const currentBlock = businessBlocks.find((b) => b.id === selectedBlock);

  const blockFeatures = useMemo(() => {
    return features.filter((f) => f.blocks.includes(selectedBlock));
  }, [selectedBlock]);

  const activeMappingFeature = useMemo(() => {
    if (!blockFeatures.length) return undefined;
    return blockFeatures.find((f) => f.id === selectedFeature) || blockFeatures[0];
  }, [blockFeatures, selectedFeature]);

  const getLayerName = (feature: { layer: string }) => layers.find((l) => l.id === feature.layer)?.name || "应用层";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                参考性网页架构图
              </div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">应急管理产品架构重构示意</h1>
              <p className="mt-3 text-sm leading-6 text-slate-600 md:text-base">
                这不是功能拼盘图，而是把现有模块重新挂到「业务板块 - 架构分层 - 多路径对照 - 自动化等级」四个视角下。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">业务板块</div>
                <div className="mt-1 text-xl font-semibold">{businessBlocks.length}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">架构层</div>
                <div className="mt-1 text-xl font-semibold">{layers.length}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">现有模块映射</div>
                <div className="mt-1 text-xl font-semibold">{features.length}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">自动化等级</div>
                <div className="mt-1 text-xl font-semibold">L1-L5</div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {[
              ["mapping", "业务板块映射"],
              ["layer", "架构分层"],
              ["path", "多路径：传统 vs 新路径"],
              ["maturity", "自动化 / 智能化成熟度"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => setView(id)}
                className={classNames(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  view === id ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {view === "mapping" && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <SectionTitle icon="shield" title="从政府视角重构后的业务板块" />
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  先按业务目标拆，再往下挂功能。不要继续把模块堆在下面让人自己猜关系。
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {businessBlocks.map((block) => {
                    const active = selectedBlock === block.id;
                    const count = features.filter((f) => f.blocks.includes(block.id)).length;
                    return (
                      <button
                        key={block.id}
                        onClick={() => {
                          setSelectedBlock(block.id);
                          const firstFeature = features.find((f) => f.blocks.includes(block.id));
                          if (firstFeature) setSelectedFeature(firstFeature.id);
                        }}
                        className={classNames(
                          "group rounded-3xl border p-4 text-left transition",
                          active ? `${block.border} bg-gradient-to-br ${block.color} shadow-sm ring-2 ring-slate-900/5` : "border-slate-200 bg-slate-50 hover:bg-white"
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className={classNames("rounded-2xl border bg-white p-3", active ? block.border : "border-slate-200")}>
                            <Icon name={block.icon} className={classNames("h-5 w-5", active ? block.text : "text-slate-600")} />
                          </div>
                          <Badge active={active}>{count} 个映射模块</Badge>
                        </div>
                        <div className="mt-4 font-semibold text-slate-900">{block.name}</div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{block.desc}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {block.goals.map((goal) => (
                            <Badge key={goal}>{goal}</Badge>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="sticky top-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <SectionTitle icon="file" title="板块下的模块详情与判断" />

                <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">
                  <div className="text-xs uppercase tracking-wide text-blue-700">当前板块</div>
                  <div className="mt-2 text-lg font-semibold text-slate-900">{currentBlock?.name}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{currentBlock?.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentBlock?.goals.map((goal) => (
                      <Badge key={goal}>{goal}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium text-slate-900">该板块下的现有模块</div>
                      <div className="mt-1 text-xs text-slate-500">点击模块，右侧详情会立即切换。</div>
                    </div>
                    <Badge active>{blockFeatures.length} 项</Badge>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {blockFeatures.map((feature) => {
                      const active = activeMappingFeature?.id === feature.id;
                      return (
                        <button
                          key={feature.id}
                          onClick={() => setSelectedFeature(feature.id)}
                          className={classNames(
                            "rounded-full border px-3 py-2 text-sm font-medium transition",
                            active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                          )}
                        >
                          {feature.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeMappingFeature && (
                  <>
                    <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                      <div className="text-xs uppercase tracking-wide text-slate-500">当前模块</div>
                      <div className="mt-2 text-xl font-semibold">{activeMappingFeature.name}</div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge active>{activeMappingFeature.type}</Badge>
                        <Badge>{activeMappingFeature.original}</Badge>
                        <Badge>{getLayerName(activeMappingFeature)}</Badge>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-600">{activeMappingFeature.note}</p>
                    </div>

                    <div className="mt-5 grid gap-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="text-sm font-medium text-slate-900">它服务的业务板块</div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {activeMappingFeature.blocks.map((bid) => {
                            const block = businessBlocks.find((b) => b.id === bid);
                            return (
                              <button
                                key={bid}
                                onClick={() => {
                                  setSelectedBlock(bid);
                                  const firstFeature = features.find((f) => f.blocks.includes(bid));
                                  if (firstFeature) setSelectedFeature(firstFeature.id);
                                }}
                                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                              >
                                {block?.short}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-white p-4">
                        <div className="text-sm font-medium text-slate-900">给团队的直白判断</div>
                        <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
                          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">先回答它服务哪条业务路径，再讨论它好不好用。</div>
                          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">单据、状态、能力、服务不要和一级业务板块并列。</div>
                          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">AI看、视频看、现场看是手段，不是主目标。</div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {view === "layer" && (
          <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <SectionTitle icon="layers" title="架构分层总览图" />
            <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
              这里不再让你先点层级再看内容，而是直接把全局铺开。先看清应用层、数据层、能力服务层分别装了什么，再通过悬停浮层查看模块细节。
            </p>

            <div className="mt-6 space-y-5">
              {layers.map((layer) => {
                const items = features.filter((f) => f.layer === layer.id);
                const tone = layer.id === "app" ? "border-blue-200 bg-blue-50/70" : layer.id === "data" ? "border-emerald-200 bg-emerald-50/70" : "border-violet-200 bg-violet-50/70";
                const chipTone = layer.id === "app" ? "border-blue-200 bg-blue-100 text-blue-700" : layer.id === "data" ? "border-emerald-200 bg-emerald-100 text-emerald-700" : "border-violet-200 bg-violet-100 text-violet-700";

                return (
                  <div key={layer.id} className={classNames("relative rounded-3xl border p-4 md:p-5", tone)}>
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl border border-white/70 bg-white p-3 shadow-sm">
                        <Icon name={layer.icon} className="h-5 w-5 text-slate-700" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
                          <div>
                            <div className="text-lg font-semibold text-slate-900">{layer.name}</div>
                            <div className="mt-1 text-sm text-slate-600">{layer.desc}</div>
                          </div>
                          <div className="inline-flex items-center self-start rounded-full border border-white/80 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                            {items.length} 个模块
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                      {items.map((feature) => (
                        <div
                          key={feature.id}
                          className="group relative min-h-[110px] rounded-2xl border border-white/70 bg-white p-4 text-left shadow-sm transition hover:z-40 hover:-translate-y-0.5 hover:shadow-md"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="font-medium text-slate-900">{feature.name}</div>
                            <span className={classNames("inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium", chipTone)}>{feature.type}</span>
                          </div>
                          <div className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{feature.original}</div>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {feature.blocks.slice(0, 2).map((bid) => {
                              const block = businessBlocks.find((b) => b.id === bid);
                              return (
                                <span key={bid} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600">
                                  {block?.short}
                                </span>
                              );
                            })}
                            {feature.blocks.length > 2 && (
                              <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600">+{feature.blocks.length - 2}</span>
                            )}
                          </div>

                          <div className="pointer-events-none absolute left-3 right-3 top-full z-[120] mt-2 hidden rounded-2xl border border-slate-200 bg-slate-900 p-4 text-left shadow-2xl group-hover:block">
                            <div className="text-xs uppercase tracking-wide text-slate-400">模块详情</div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-white">{feature.type}</span>
                              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200">{getLayerName(feature)}</span>
                              <span className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200">{feature.original}</span>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-slate-200">{feature.note}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {feature.blocks.map((bid) => {
                                const block = businessBlocks.find((b) => b.id === bid);
                                return (
                                  <span key={bid} className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-200">
                                    {block?.short}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              这个视图的重点不是让人点来点去，而是先建立全局视野：上层看到的是工作台，中层沉淀的是对象和记录，下层提供的是 AI、规则、视频、消息、IoT 等能力。
            </div>
          </div>
        )}

        {view === "path" && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <SectionTitle icon="archive" title="多条核心路径：传统路径 vs 新路径" />
              <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-600">
                应急管理不是一条单一路径，而是多条核心业务路径并存。真正有意义的对比，不是抽象地讲旧系统 vs 新系统，而是分别看每条路径在传统做法下怎么跑、在新系统下怎么被替换、增强或新增。
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3 xl:grid-cols-5">
                {corePaths.map((path) => (
                  <div key={path.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2">
                      <div className="rounded-xl border border-slate-200 bg-white p-2">
                        <Icon name={path.icon} className="h-4 w-4 text-slate-700" />
                      </div>
                      <div className="font-medium text-slate-900">{path.name}</div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{path.goal}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              {corePaths.map((path) => (
                <div key={path.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <Icon name={path.icon} className="h-5 w-5 text-slate-700" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-lg font-semibold text-slate-900">{path.name}</div>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{path.goal}</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 lg:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                      <div className="text-sm font-medium text-slate-900">传统路径</div>
                      <div className="mt-4 space-y-3">
                        {path.traditional.map((item, idx) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">{idx + 1}</div>
                            <div className="flex-1 text-sm leading-6 text-slate-700">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                      <div className="text-sm font-medium text-slate-900">新路径</div>
                      <div className="mt-4 space-y-3">
                        {path.upgraded.map((item, idx) => (
                          <div key={item} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">{idx + 1}</div>
                            <div className="flex-1 text-sm leading-6 text-slate-700">{item}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="text-sm font-medium text-emerald-900">这条路径带来的核心价值</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {path.value.map((item) => (
                        <span key={item} className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs text-emerald-800">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <SectionTitle icon="checkCircle" title="看多路径对照时，团队必须回答的三个问题" />
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {[
                  "你现在讲的到底是哪一条业务路径，而不是笼统讲整个产品？",
                  "这条路径上，新系统替换了什么、增强了什么、又新增了什么？",
                  "这条路径带来的价值，是效率提升、风险降低，还是资源配置优化？",
                ].map((q) => (
                  <div key={q} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-700">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === "maturity" && (
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <SectionTitle icon="chart" title="自动化 / 智能化成熟度" />
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              这里的 L1-L5 不表示建设先后顺序，而表示系统自动化、智能化、自主决策的等级。判断标准不是有没有这个模块，而是它在多大程度上替代了人的判断、执行和闭环控制。
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-5">
              {maturity.map((item, idx) => (
                <div key={item.level} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-xs font-semibold tracking-wide text-slate-500">{item.level}</div>
                    {idx < maturity.length - 1 && <Icon name="chevronRight" className="hidden h-4 w-4 text-slate-400 lg:block" />}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-slate-900">{item.title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                  <div className="mt-4 space-y-2">
                    {item.focus.map((f) => (
                      <div key={f} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 border-t border-slate-200 pt-4">
                    <div className="text-xs font-medium tracking-wide text-slate-500">典型形态（示意，不等于层级本身）</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.examples.map((example) => (
                        <span key={example} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5">
                <div className="font-semibold text-orange-900">现在最像什么阶段</div>
                <p className="mt-2 text-sm leading-6 text-orange-800">
                  从当前产品状态看，更接近 L1-L2，局部摸到一点 L3。也就是：已经有数字化和流程化基础，但大部分关键判断和关键动作仍然依赖人驱动。
                </p>
              </div>
              <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5">
                <div className="font-semibold text-blue-900">更合理的下一阶段</div>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  先把 L2 做扎实，再把 L3 做透。不要假装自己在冲 L5。现在真正缺的不是更炫的 AI，而是让规则筛选、风险排序、任务触发、整改催办真正替代人工重复劳动。
                </p>
              </div>
              <div className="rounded-3xl border border-violet-200 bg-violet-50 p-5">
                <div className="font-semibold text-violet-900">关于 L5 的硬判断</div>
                <p className="mt-2 text-sm leading-6 text-violet-800">
                  L5 应该接近自治监管：系统持续感知、自动判断、自动执行，人工只做极少兜底。按这个标准看，一企一档看这种底座能力绝不属于 L5，它更接近 L1 的数据基础设施。
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
