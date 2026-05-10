import React, { useMemo, useState } from "react";

function Icon({ name, className = "h-5 w-5" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  const icons = {
    users: (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    database: (
      <svg {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
    wrench: (
      <svg {...common}>
        <path d="M14.7 6.3a4.5 4.5 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4.5 4.5 0 0 0 5.4-5.4l-3 3-3-3 3-3Z" />
      </svg>
    ),
    clipboard: (
      <svg {...common}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4a3 3 0 0 1 6 0" />
        <path d="M9 8h6" />
        <path d="M8 12h8" />
        <path d="M8 16h5" />
      </svg>
    ),
    file: (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
      </svg>
    ),
    network: (
      <svg {...common}>
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="12" cy="18" r="3" />
        <path d="M8.5 8.5 11 15" />
        <path d="M15.5 8.5 13 15" />
        <path d="M9 6h6" />
      </svg>
    ),
    expert: (
      <svg {...common}>
        <circle cx="12" cy="7" r="4" />
        <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        <path d="m9 14 3 3 3-3" />
      </svg>
    ),
    enterprise: (
      <svg {...common}>
        <path d="M3 21h18" />
        <path d="M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-6h6v6" />
        <path d="M9 10h.01" />
        <path d="M15 10h.01" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
    warning: (
      <svg {...common}>
        <path d="m12 3 10 18H2L12 3Z" />
        <path d="M12 9v5" />
        <path d="M12 18h.01" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m8.5 12.5 2.5 2.5 5-6" />
      </svg>
    ),
    arrow: (
      <svg {...common}>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    ),
    layers: (
      <svg {...common}>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </svg>
    ),
    chart: (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <rect x="7" y="11" width="3" height="5" rx="1" />
        <rect x="12" y="8" width="3" height="8" rx="1" />
        <rect x="17" y="6" width="3" height="10" rx="1" />
      </svg>
    ),
    target: (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  };

  return icons[name] || icons.target;
}

const businessObjects = [
  { name: "政府", point: "项目可验收、数据可汇报、风险可掌握" },
  { name: "专家", point: "任务可执行、过程可记录、服务可评价" },
  { name: "企业", point: "资料可补全、自查可完成、整改可跟进" },
  { name: "平台", point: "数据能沉淀、流程能闭环、能力能复用" },
];

const currentRisks = [
  {
    title: "实施只盯上线",
    desc: "上线完成后，项目运行、企业使用、专家履职和验收支撑容易断档。",
  },
  {
    title: "数据只做报表",
    desc: "底数、口径和异常没人真正负责，看板和月报会失去可信基础。",
  },
  {
    title: "诉求直达研发",
    desc: "政府、专家、企业的一线问题没有分层，产品会被碎片化定制拖死。",
  },
  {
    title: "专家服务不可管理",
    desc: "专家线下经验没有结构化，检查过程、隐患质量和复核销号无法评价。",
  },
  {
    title: "企业培训后没人跟",
    desc: "企业上线不等于持续使用，自查、整改、资料维护和低活跃唤醒容易缺位。",
  },
  {
    title: "AI客服变成中转站",
    desc: "如果AI服务独立成池子，各业务团队会把问题甩出去，结果没人负责闭环。",
  },
];

const dashboardAnalysis = [
  {
    signal: "项目进度异常",
    examples: ["企业上线率低", "培训覆盖不足", "政府端长期不查看", "验收材料缺失"],
    lead: "政务项目交付运营",
    support: "数据运营 / 运营中台",
    action: "定位项目阶段问题，输出项目风险清单和推进动作。",
  },
  {
    signal: "数据质量异常",
    examples: ["底数不完整", "企业分类混乱", "风险等级缺失", "隐患数据口径不一致"],
    lead: "数据底数与治理运营",
    support: "产品实施 / 专家运营 / 企业用户运营",
    action: "修正数据口径，明确维护责任，推动异常数据闭环。",
  },
  {
    signal: "专家履职异常",
    examples: ["任务完成率低", "服务记录缺失", "隐患发现率异常", "复核销号滞后"],
    lead: "专家服务履约运营",
    support: "数据运营 / 运营中台",
    action: "分析专家过程质量，推动任务调整、服务规范和履职复盘。",
  },
  {
    signal: "企业使用异常",
    examples: ["长期不登录", "资料未补全", "自查未完成", "整改响应慢"],
    lead: "企业客户成功运营",
    support: "产品实施 / 内容运营 / AI+人工服务",
    action: "分层唤醒企业，组织培训答疑，推动自查和整改动作。",
  },
  {
    signal: "产品使用异常",
    examples: ["核心功能使用率低", "同类问题反复出现", "流程中断", "需求集中在某一环节"],
    lead: "需求分层与产品应用运营",
    support: "产品经理 / 数据运营 / 实施团队",
    action: "判断是产品问题、培训问题、流程问题还是定制诉求，决定是否进入产品迭代。",
  },
  {
    signal: "复制能力不足",
    examples: ["同类问题反复靠人解决", "项目经验无法复用", "培训材料缺失", "月报反复重做"],
    lead: "知识、培训与案例运营",
    support: "运营中台 / 专家运营 / 数据运营",
    action: "沉淀SOP、案例、模板和培训材料，把单点经验转成组织资产。",
  },
];

const dashboardOwnership = [
  {
    role: "数据治理责任",
    job: "不一定是专职岗位，但必须有人对数据可信、口径统一、异常识别负责。",
  },
  {
    role: "对应业务运营",
    job: "解释数据背后的业务原因，并推动具体运营动作。",
  },
  {
    role: "运营中台",
    job: "把跨模块问题汇总成项目判断、风险清单和管理层决策议题。",
  },
];

const operatingLayers = [
  {
    order: "01",
    name: "交付层",
    plain: "先把一个街道跑起来",
    title: "解决：能不能跑起来",
    goal: "项目上线、运行、验收",
    why: "政府采购的是一套治理服务，不是一个登录地址。项目没有跑起来，后面的专家、企业、数据、AI都没有基础。",
    teams: ["政务交付", "数据治理", "企业上线", "专家协同"],
    output: ["启动方案", "上线计划", "培训记录", "运行问题清单", "验收材料"],
    risk: "只做上线，不管运行，项目会变成“系统上线成功，业务运行失败”。",
  },
  {
    order: "02",
    name: "运行层",
    plain: "让这个街道每天真的在用",
    title: "解决：能不能持续产生治理结果",
    goal: "专家服务、企业履责、隐患闭环、需求处理",
    why: "项目上线后，真正的价值来自专家是否检查、企业是否整改、数据是否更新、需求是否被正确处理。",
    teams: ["专家运营", "企业用户运营", "需求运营", "产品应用"],
    output: ["专家履职", "企业活跃", "隐患闭环", "需求分层", "功能验证"],
    risk: "没有运行层，平台会停留在“有账号、有数据、有页面”，但没有治理结果。",
  },
  {
    order: "03",
    name: "复制层",
    plain: "把经验变成下个街道也能用的方法",
    title: "解决：能不能从一个项目复制到多个项目",
    goal: "经验沉淀、模式复制、商业延展",
    why: "一个街道靠人能撑住，多个街道必须靠标准。复制层把经验变成SOP、案例、模板、合作模式和商业化入口。",
    teams: ["内容运营", "三方合作", "商业化运营", "运营中台"],
    output: ["SOP", "案例库", "培训体系", "月报模板", "合作方案"],
    risk: "没有复制层，每个新项目都要重新摸索，组织会长期依赖少数人救火。",
  },
];

const roleMap = [
  {
    old: "运营中台",
    wrong: "没有明确主责，各模块各自推进",
    right: "业务运营统筹",
    owner: "项目、数据、专家、企业、产品、内容、合作之间的整体闭环",
    result: "统一目标、统一节奏、统一风险、统一复盘",
    judge: "是否能让管理层看到项目状态、关键风险和下一步决策。",
  },
  {
    old: "产品实施",
    wrong: "系统上线、账号开通、培训支持",
    right: "政务项目交付运营",
    owner: "街道项目、政府端使用、上线节奏、验收支撑",
    result: "项目跑起来、政府用起来、验收有依据",
    judge: "不是看是否上线，而是看项目是否进入稳定运行。",
  },
  {
    old: "数据运营 / 数据治理责任",
    wrong: "做报表、补数据",
    right: "数据底数与治理责任",
    owner: "企业、场所、风险、隐患、检查、整改数据",
    result: "数据可信、口径统一、异常可追踪",
    judge: "不是看有没有专职岗位，也不是看有没有报表，而是看数据是否能支撑月报、看板和风险判断。",
  },
  {
    old: "专家运营",
    wrong: "专家线下检查，平台只做记录",
    right: "专家服务履约运营",
    owner: "专家任务、检查过程、隐患质量、复核销号、履职评价",
    result: "专家服务可管理、过程可追踪、结果可评价",
    judge: "不是看专家有没有去现场，而是看是否发现有效隐患并推动闭环。",
  },
  {
    old: "企业用户运营",
    wrong: "企业培训后自然会用",
    right: "企业客户成功运营",
    owner: "企业上线、资料补全、自查整改、培训答疑、低活跃唤醒",
    result: "企业用起来、整改跟得上、主体责任有动作",
    judge: "不是看有没有培训，而是看企业是否持续完成自查、整改和资料维护。",
  },
  {
    old: "需求、诉求运营",
    wrong: "收集意见、转交研发",
    right: "需求分层与产品应用运营",
    owner: "政府、专家、企业、一线团队提出的问题",
    result: "问题分层、优先级清晰、产品不被定制拖死",
    judge: "不是看收了多少需求，而是看问题是否被正确分层、无效开发是否减少。",
  },
  {
    old: "内容运营",
    wrong: "公众号、宣传稿、活动文案",
    right: "知识、培训与案例运营",
    owner: "SOP、培训、案例、月报、汇报材料、工具包",
    result: "经验可复制、培训可交付、案例可复用",
    judge: "不是看发了多少内容，而是看SOP、案例、培训材料是否被复用。",
  },
  {
    old: "三方平台合作",
    wrong: "商务合作、关系维护",
    right: "生态合作与外部能力运营",
    owner: "省市平台、专家机构、保险、硬件、服务商",
    result: "合作进入流程、边界清晰、责任可追踪",
    judge: "不是看签了多少合作，而是看外部能力是否进入项目流程。",
  },
];

const orgDirections = [
  {
    name: "项目交付方向",
    desc: "把街道项目跑起来，支撑验收和持续运行。",
    roles: ["政务项目交付运营", "数据治理责任", "企业上线协同"],
  },
  {
    name: "业务运行方向",
    desc: "让专家、企业、需求和产品持续产生治理结果。",
    roles: ["专家服务履约运营", "企业客户成功运营", "需求分层与产品应用运营"],
  },
  {
    name: "能力沉淀方向",
    desc: "把项目经验沉淀成SOP、案例、培训和材料模板。",
    roles: ["知识培训与案例运营", "月报模板", "专家经验库", "企业工具包"],
  },
  {
    name: "统筹扩展方向",
    desc: "统一目标、节奏、复盘，并接入外部能力和商业化机会。",
    roles: ["业务运营统筹", "生态合作运营", "商业化运营"],
  },
];

const roles = [
  {
    id: "ops-center",
    currentName: "运营负责人 / 运营中台",
    betterName: "业务运营统筹",
    icon: "users",
    level: "统筹层",
    line: "全局闭环",
    result: "整体业务结果",
    position: "统筹政府交付、专家服务、企业运行、产品迭代、数据质量与商业延展。",
    owns: ["定义运营目标、阶段和指标", "统一跨团队协作机制", "识别跨团队风险并推动关闭", "输出阶段判断和管理层决策议题", "沉淀可复制的运营机制"],
    outputs: ["运营总览", "项目阶段评估", "风险清单", "协作机制", "管理层议题"],
    metrics: ["项目达成率", "关键风险关闭率", "跨团队问题闭环率", "核心指标达成率"],
  },
  {
    id: "gov-delivery",
    currentName: "产品实施",
    betterName: "政务项目交付运营",
    icon: "wrench",
    level: "交付层",
    line: "项目落地",
    result: "项目上线、运行、验收",
    position: "负责街道项目从启动、部署、培训、上线到稳定运行。",
    owns: ["项目启动调研与上线计划", "政府端、专家端、企业端培训和配置", "跟进企业上线、专家使用、政府看板运行", "识别项目运行风险", "准备验收支撑材料"],
    outputs: ["项目启动方案", "上线推进表", "培训记录", "运行问题清单", "验收支撑材料"],
    metrics: ["上线达成率", "培训覆盖率", "企业激活率", "项目问题关闭率", "验收指标达成率"],
  },
  {
    id: "data-ops",
    currentName: "数据运营 / 数据治理责任",
    betterName: "数据底数与治理责任",
    icon: "database",
    level: "基础层",
    line: "数据可信",
    result: "底数准、口径清、异常可查",
    position: "负责企业、场所、风险、隐患、检查、整改等核心数据资产。这个责任可以先由现有人员兼任，但不能无人负责。",
    owns: ["企业与场所底数清洗、去重、补全、分类", "维护风险等级、场所类型、行业类别、重点对象口径", "建立字段标准和异常校验机制", "支撑月报、周报、看板、专项分析", "输出数据质量问题并推动修复"],
    outputs: ["底数清单", "数据质量报告", "风险对象清单", "异常数据清单", "统计口径说明"],
    metrics: ["底数完整率", "字段完整率", "重复数据率", "分类准确率", "异常修复时效"],
  },
  {
    id: "expert-ops",
    currentName: "专家运营",
    betterName: "专家服务履约运营",
    icon: "expert",
    level: "运行层",
    line: "服务履约",
    result: "专家服务可管理、过程可追踪、结果可评价",
    position: "负责专家任务、检查过程、隐患质量、复核销号和履职评价。",
    owns: ["专家任务分配与进度跟踪", "检查标准和服务记录规范", "隐患描述质量与重大隐患复核", "整改验收和销号过程管理", "专家履职数据统计与评价"],
    outputs: ["专家任务表", "服务记录规范", "隐患质量抽检", "复核销号清单", "专家履职报告"],
    metrics: ["任务完成率", "服务记录完整率", "隐患发现率", "复核完成率", "履职达标率"],
  },
  {
    id: "enterprise-ops",
    currentName: "企业用户运营",
    betterName: "企业客户成功运营",
    icon: "enterprise",
    level: "运行层",
    line: "企业使用",
    result: "企业用起来、整改跟得上、主体责任有动作",
    position: "负责企业上线、资料补全、自查整改、培训答疑和低活跃唤醒。",
    owns: ["企业账号激活与资料补全", "自查任务提醒和整改跟进", "企业培训和操作答疑", "长期不登录企业唤醒", "C类/低活跃企业清单输出"],
    outputs: ["企业上线清单", "资料补全清单", "自查整改跟进表", "培训记录", "低活跃企业清单"],
    metrics: ["企业激活率", "资料完整率", "自查完成率", "整改响应率", "低活跃企业下降率"],
  },
  {
    id: "demand-ops",
    currentName: "需求、诉求运营",
    betterName: "需求分层与产品应用运营",
    icon: "clipboard",
    level: "连接层",
    line: "业务到产品",
    result: "问题分层、优先级清晰、功能有效使用",
    position: "负责把一线诉求转译成业务问题、产品问题、流程问题或交付问题。",
    owns: ["收集政府、专家、企业、实施、客服问题", "区分bug、体验、规则、配置、定制、版本规划", "维护需求池和优先级", "推动功能试点和上线验证", "评估功能对项目运行和数据质量的贡献"],
    outputs: ["需求分层表", "优先级列表", "业务问题定义", "试点反馈", "功能使用分析"],
    metrics: ["需求分类准确率", "需求返工率", "核心功能使用率", "问题闭环率", "上线后指标改善"],
  },
  {
    id: "content-ops",
    currentName: "内容运营",
    betterName: "知识、培训与案例运营",
    icon: "file",
    level: "复制层",
    line: "能力沉淀",
    result: "经验可复制、培训可交付、案例可复用",
    position: "负责把项目经验、专家经验、培训材料、案例材料、汇报材料沉淀成资产。",
    owns: ["沉淀项目交付SOP、专家服务SOP、企业培训手册", "整理隐患案例、整改案例、专项治理案例", "制作政府汇报材料、月报模板、阶段复盘材料", "建设企业端安全知识、培训内容、工具表单", "支撑市场传播与B端转化"],
    outputs: ["SOP文档", "培训课件", "案例库", "月报模板", "政府汇报材料", "企业安全工具包"],
    metrics: ["材料复用率", "培训通过率", "案例沉淀数", "材料交付效率", "内容转化贡献"],
  },
  {
    id: "partner-ops",
    currentName: "三方平台合作",
    betterName: "生态合作与外部能力运营",
    icon: "network",
    level: "扩展层",
    line: "外部资源",
    result: "外部能力进入业务闭环",
    position: "负责外部平台、专家机构、保险、硬件、服务商等能力接入。",
    owns: ["梳理外部合作场景", "定义接口、数据、流程、责任边界", "协同产品技术完成对接需求与验收标准", "评估合作对政府交付、专家服务、企业服务的价值", "管理合作方服务质量和交付风险"],
    outputs: ["合作场景清单", "对接需求说明", "合作边界文件", "合作方评估", "联合解决方案"],
    metrics: ["合作落地数量", "接口稳定性", "响应时效", "联合项目贡献", "外部能力复用率"],
  },
];

const aiServiceMatrix = [
  { scene: "政府端", owner: "政务项目交付运营", jobs: ["项目进展查询", "日报周报生成", "指标口径解释", "会议材料初稿", "政府常见问题"], boundary: "不承诺功能、不解释政策、不替代项目负责人。" },
  { scene: "专家端", owner: "专家服务履约运营", jobs: ["检查标准查询", "隐患描述规范", "服务记录生成", "复核材料整理", "专家问题沉淀"], boundary: "不替代专家判断重大隐患。" },
  { scene: "企业端", owner: "企业客户成功运营", jobs: ["操作指引", "资料补全提醒", "自查任务提醒", "整改步骤提示", "培训问答"], boundary: "不代表政府认可或专家验收。" },
  { scene: "三方合作", owner: "生态合作与外部能力运营", jobs: ["接口说明查询", "对接问题归档", "联调问题整理", "合作边界说明", "响应跟进"], boundary: "不把联调完成等同于业务完成。" },
  { scene: "内部运营", owner: "运营中台 / 内容运营 / 需求运营", jobs: ["问题归类", "知识库更新", "需求初分层", "复盘材料整理", "SOP草稿"], boundary: "AI辅助整理，最终判断由负责人确认。" },
];

const flows = [
  { title: "项目运行链路", steps: ["政务交付", "数据治理", "企业上线", "专家服务", "产品应用", "运营统筹"] },
  { title: "诉求处理链路", steps: ["问题收集", "诉求分层", "优先级判断", "产品/流程处理", "试点验证", "结果复盘"] },
  { title: "能力复制链路", steps: ["项目经验", "专家经验", "数据分析", "内容沉淀", "案例包装", "复制推广"] },
];

const nextSteps = [
  {
    step: "第一步",
    title: "按这套框架重看现有人员分工",
    desc: "先不急着改组织架构，先把每个人实际承担的责任放到8类责任里重新归位。",
  },
  {
    step: "第二步",
    title: "选一个街道项目做样板",
    desc: "用一个真实项目跑通交付层、运行层、复制层，避免全公司同时调整。",
  },
  {
    step: "第三步",
    title: "沉淀项目运营标准件",
    desc: "形成项目阶段表、数据质量表、专家履职表、企业活跃表、诉求分层表、AI问题回流表、月报模板。",
  },
];

function PillList({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-slate-200">
          {item}
        </span>
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      <div className="mb-3 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white lg:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-4xl text-base leading-8 text-slate-300">{subtitle}</p>}
    </div>
  );
}

export default function EmergencyOpsRolePage() {
  const [activeId, setActiveId] = useState("data-ops");
  const active = useMemo(() => roles.find((r) => r.id === activeId) || roles[0], [activeId]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute top-72 -left-24 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
                <Icon name="shield" className="h-4 w-4" />
                应急管理业务运营组织方案
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-white lg:text-6xl">
                从职能分工到业务结果
              </h1>
              <p className="mt-6 max-w-4xl text-xl leading-9 text-slate-300">
                现在不是重新起一堆岗位名字，而是把每个运营模块从“负责做事”升级为“负责结果”。
              </p>
            </div>
            <div className="grid gap-3">
              <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
                <div className="text-sm text-cyan-100">管理层需要形成的共识</div>
                <div className="mt-3 text-2xl font-semibold leading-snug text-white">运营不是支撑业务的人，运营本身就是业务能不能跑起来的核心系统。</div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="text-3xl font-semibold text-white">8</div>
                  <div className="mt-1 text-sm text-slate-400">类责任，不等于8个岗位</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="text-3xl font-semibold text-white">3</div>
                  <div className="mt-1 text-sm text-slate-400">层运营逻辑</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="01 / 先定义这门业务"
            title="这不是软件交付，而是治理服务运行"
            subtitle="如果只按职能名称分工，团队会自然滑向“谁有问题谁接住”。真正需要先对齐的是：运营团队到底对哪些业务结果负责。"
          />
          <div className="grid gap-4 lg:grid-cols-4">
            {businessObjects.map((item) => (
              <div key={item.name} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <div className="text-2xl font-semibold text-white">{item.name}</div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.point}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {[
              ["项目运行", "项目不是上线完成，而是进入日常运转。"],
              ["服务有效", "专家和企业动作要能被管理、追踪、评价。"],
              ["数据可信", "底数、风险、隐患、整改数据要支撑判断。"],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
                <div className="text-sm text-cyan-100">运营结果</div>
                <div className="mt-2 text-2xl font-semibold text-white">{title}</div>
                <p className="mt-3 text-sm leading-6 text-cyan-50/90">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="02 / 先看继续按原分工的风险"
            title="问题不是岗位名称不够多，而是结果责任没有被定义清楚"
            subtitle="如果不先校准运营分工，业务规模一扩大，问题会集中爆在项目运行、数据可信、专家履约、企业使用、需求消化和AI服务上。"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {currentRisks.map((risk) => (
              <div key={risk.title} className="rounded-3xl border border-rose-200/15 bg-rose-200/10 p-6">
                <div className="flex items-center gap-2 text-rose-100">
                  <Icon name="warning" className="h-5 w-5" />
                  <h3 className="text-lg font-semibold text-white">{risk.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-rose-50/85">{risk.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="03 / 从数据看板到运营动作"
            title="数据看板不是结果，基于看板推动动作才是运营"
            subtitle="Quick BI这类看板只是表现层。真正需要建立的是：看板发现问题 → 归因到模块 → 形成动作 → 跟进结果 → 进入复盘。"
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {dashboardOwnership.map((item) => (
              <div key={item.role} className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
                <div className="text-xl font-semibold text-white">{item.role}</div>
                <p className="mt-4 text-sm leading-7 text-cyan-50/90">{item.job}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
            <div className="min-w-[1120px]">
              <div className="grid grid-cols-5 bg-white/[0.06] text-sm font-medium text-slate-300">
                <div className="p-4">看板信号</div>
                <div className="p-4">典型表现</div>
                <div className="p-4">主责模块</div>
                <div className="p-4">协同模块</div>
                <div className="p-4">下一步动作</div>
              </div>
              {dashboardAnalysis.map((item) => (
                <div key={item.signal} className="grid grid-cols-5 border-t border-white/10 bg-slate-900/60 text-sm leading-6">
                  <div className="p-4 font-semibold text-white">{item.signal}</div>
                  <div className="p-4 text-slate-300">{item.examples.join(" / ")}</div>
                  <div className="p-4 text-cyan-100">{item.lead}</div>
                  <div className="p-4 text-slate-300">{item.support}</div>
                  <div className="p-4 text-amber-50">{item.action}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="04 / 再解释三层结构"
            title="三层不是组织级别，而是项目从落地到复制的运行逻辑"
            subtitle="交付层：先把一个街道跑起来。运行层：让这个街道每天真的在用。复制层：把经验变成下个街道也能用的方法。"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {operatingLayers.map((block) => (
              <div key={block.name} className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">{block.order}</span>
                  <Icon name="layers" className="h-5 w-5 text-cyan-200" />
                </div>
                <h3 className="mt-5 text-3xl font-semibold text-white">{block.name}</h3>
                <div className="mt-2 text-xl font-medium text-cyan-100">{block.plain}</div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-200">{block.title}</div>
                <p className="mt-5 text-sm leading-7 text-slate-300">{block.why}</p>
                <div className="mt-5">
                  <div className="mb-2 text-xs text-slate-500">主责能力</div>
                  <PillList items={block.teams} />
                </div>
                <div className="mt-5">
                  <div className="mb-2 text-xs text-slate-500">典型产出</div>
                  <PillList items={block.output} />
                </div>
                <div className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-200/10 p-4 text-sm leading-6 text-amber-50">
                  {block.risk}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="05 / 纠正模块认知"
            title="现有模块要从职能名称对齐到业务结果"
            subtitle="这一页不是改名字，而是明确每个模块到底对什么对象、什么结果负责，以及管理层以后该看什么。"
          />
          <div className="overflow-x-auto rounded-3xl border border-white/10">
            <div className="min-w-[1320px]">
              <div className="grid grid-cols-6 bg-white/[0.06] text-sm font-medium text-slate-300">
                <div className="p-4">运营模块</div>
                <div className="p-4">常见误解</div>
                <div className="p-4">正确定位</div>
                <div className="p-4">负责对象</div>
                <div className="p-4">核心结果</div>
                <div className="p-4">管理层判断标准</div>
              </div>
              {roleMap.map((item) => (
                <div key={item.old} className="grid grid-cols-6 border-t border-white/10 bg-slate-900/60 text-sm leading-6">
                  <div className="p-4 font-semibold text-white">{item.old}</div>
                  <div className="p-4 text-rose-100">{item.wrong}</div>
                  <div className="p-4 text-cyan-100">{item.right}</div>
                  <div className="p-4 text-slate-300">{item.owner}</div>
                  <div className="p-4 text-slate-200">{item.result}</div>
                  <div className="p-4 text-amber-50">{item.judge}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl">
                <div className="text-sm text-cyan-100">横向能力</div>
                <h3 className="mt-2 text-2xl font-semibold text-white">AI + 人工服务嵌入各运营模块</h3>
                <p className="mt-3 text-sm leading-7 text-cyan-50/90">
                  AI不作为独立运营模块出现。谁服务对象，谁负责对应场景的知识库、人工兜底、边界控制和问题闭环。
                </p>
              </div>
              <div className="grid flex-1 gap-3 md:grid-cols-2">
                {aiServiceMatrix.map((item) => (
                  <div key={item.scene} className="rounded-2xl border border-cyan-100/15 bg-slate-950/40 p-4">
                    <div className="font-semibold text-white">{item.scene}</div>
                    <div className="mt-1 text-xs leading-5 text-cyan-100">主责：{item.owner}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="06 / 先给管理层一个简化组织视图"
            title="先看4个方向，再看8类责任"
            subtitle="管理层不需要先陷入岗位细节。先理解运营团队要覆盖项目交付、业务运行、能力沉淀、统筹扩展四个方向。"
          />
          <div className="grid gap-4 lg:grid-cols-4">
            {orgDirections.map((group) => (
              <div key={group.name} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <h3 className="text-xl font-semibold text-white">{group.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{group.desc}</p>
                <div className="mt-5">
                  <PillList items={group.roles} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="07 / 最后落到角色分工"
            title="8类运营角色承担不同业务结果"
            subtitle="这些不是必须立即配置成8个独立岗位，而是8类责任。比如数据治理可以先由现有人员兼任，但责任类型不能混在一起。"
          />
          <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 lg:sticky lg:top-6 lg:self-start">
              <div className="space-y-2">
                {roles.map((role) => {
                  const selected = activeId === role.id;
                  return (
                    <button
                      key={role.id}
                      onClick={() => setActiveId(role.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-cyan-300/40 bg-cyan-300/10 shadow-lg shadow-cyan-950/30"
                          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`rounded-xl p-2 ${selected ? "bg-cyan-300/15" : "bg-white/[0.06]"}`}>
                          <Icon name={role.icon} className={`h-5 w-5 ${selected ? "text-cyan-100" : "text-slate-300"}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-white">{role.currentName}</div>
                          <div className="mt-1 text-xs text-cyan-100">{role.betterName}</div>
                          <div className="mt-2 text-xs leading-5 text-slate-400">{role.result}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
              <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex gap-4">
                  <div className="rounded-2xl bg-cyan-300/10 p-4">
                    <Icon name={active.icon} className="h-8 w-8 text-cyan-100" />
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/[0.07] px-3 py-1 text-xs text-slate-200">{active.level}</span>
                      <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">{active.line}</span>
                    </div>
                    <h2 className="mt-3 text-3xl font-semibold text-white">{active.currentName}</h2>
                    <p className="mt-2 text-base text-cyan-100">{active.betterName}</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4 lg:max-w-sm">
                  <div className="text-sm text-cyan-100">负责结果</div>
                  <p className="mt-2 text-lg font-semibold leading-7 text-white">{active.result}</p>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Icon name="target" className="h-4 w-4 text-cyan-100" />
                  定位
                </div>
                <p className="mt-3 text-base leading-8 text-slate-200">{active.position}</p>
              </div>

              <div className="mt-6 grid gap-5 lg:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                    <Icon name="check" className="h-5 w-5 text-cyan-100" />
                    工作职责
                  </h3>
                  <div className="mt-5 space-y-3">
                    {active.owns.map((item) => (
                      <div key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                        <Icon name="arrow" className="mt-1 h-4 w-4 shrink-0 text-cyan-100" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                    <Icon name="file" className="h-5 w-5 text-cyan-100" />
                    交付物
                  </h3>
                  <div className="mt-5">
                    <PillList items={active.outputs} />
                  </div>

                  <h3 className="mt-8 flex items-center gap-2 text-lg font-semibold text-white">
                    <Icon name="chart" className="h-5 w-5 text-cyan-100" />
                    指标
                  </h3>
                  <div className="mt-5 grid gap-2 sm:grid-cols-2">
                    {active.metrics.map((item) => (
                      <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="08 / 形成协作方式"
            title="分工之后，仍要按链路协作"
            subtitle="运营分工不是把事情切碎，而是让每条关键链路都有主责、协作和结果闭环。"
          />
          <div className="space-y-4">
            {flows.map((flow) => (
              <div key={flow.title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <h3 className="text-lg font-semibold text-white">{flow.title}</h3>
                <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
                  {flow.steps.map((step, index) => (
                    <React.Fragment key={step}>
                      <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-slate-200">
                        {step}
                      </div>
                      {index < flow.steps.length - 1 && <Icon name="arrow" className="hidden h-4 w-4 text-slate-500 lg:block" />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
          <SectionHeader
            eyebrow="09 / 下一步推进"
            title="先试运行，不要一次性重构组织"
            subtitle="这份方案的下一步不是马上调组织，而是拿一个项目把责任分工、指标和协作机制跑出来。"
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {nextSteps.map((item) => (
              <div key={item.step} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <div className="text-sm text-cyan-100">{item.step}</div>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-cyan-300/20 bg-cyan-300/10 p-6 lg:p-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-cyan-100/20 bg-slate-950/40 p-6">
              <div className="text-sm text-cyan-100">组织原则</div>
              <div className="mt-3 text-2xl font-semibold text-white">按业务结果分工</div>
            </div>
            <div className="rounded-3xl border border-cyan-100/20 bg-slate-950/40 p-6">
              <div className="text-sm text-cyan-100">运行原则</div>
              <div className="mt-3 text-2xl font-semibold text-white">按项目闭环协作</div>
            </div>
            <div className="rounded-3xl border border-cyan-100/20 bg-slate-950/40 p-6">
              <div className="text-sm text-cyan-100">增长原则</div>
              <div className="mt-3 text-2xl font-semibold text-white">按经验复制扩展</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
