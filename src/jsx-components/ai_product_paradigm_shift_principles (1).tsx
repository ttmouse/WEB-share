import { useMemo, useState } from 'react';

type FlowNode = {
  label: string;
  note?: string;
  kind?: string;
};

type CaseItem = {
  title: string;
  scene: string;
  oldWay: string[];
  newWay: string[];
  takeaway: string;
  category?: string;
  oldFlow?: FlowNode[];
  newFlow?: FlowNode[];
};

type ConfusionItem = {
  term: string;
  plain: string;
  doubt: string;
  example: string;
};

export default function AIProductParadigmShiftPage() {
  const [selectedCase, setSelectedCase] = useState<null | CaseItem>(null);
  const [selectedConfusion, setSelectedConfusion] = useState<null | ConfusionItem>(null);
  const [activeScenario, setActiveScenario] = useState<'注册开户' | '资料补齐' | '风险提醒'>('注册开户');
  const [caseCategory, setCaseCategory] = useState<
    '全部' | '入口承接' | '任务推进' | '风险判断' | '主动运行' | '多渠道协同' | '进化升级'
  >('全部');
  const [activeRole, setActiveRole] = useState<'产品经理' | '设计师' | '研发 / 架构'>('产品经理');
  const [activeBottomLayer, setActiveBottomLayer] = useState('1. 用户态模型');

  const paradigmShifts = [
    {
      old: '界面流程',
      next: '上下文与状态推进',
      why: '过去的核心是把表单、入口、步骤设计清楚，让用户沿着预设路径完成操作。现在的核心是：系统先判断用户处于什么状态、真正想完成什么任务、下一步最值得推进什么动作。',
      implication: '设计对象不再只是页面和表单，而是“状态 + 意图 + 缺口 + 下一动作”的组合。',
      example: {
        title: '案例：企业注册入口',
        scene: '用户从微信群里的注册链接进入小程序。',
        oldWay: ['先到通用首页', '用户自己判断点“工商注册”', '进入长表单后再逐步填写'],
        newWay: ['系统先识别渠道参数与场景标签', '直接进入“注册承接态”', '优先呈现当前缺口与下一步动作'],
        takeaway: '入口不再是导航起点，而是任务承接起点。',
        category: '入口承接',
        oldFlow: [
          { label: '通用首页', note: '用户先看模块', kind: 'screen' },
          { label: '选择工商注册', note: '自己判断入口', kind: 'decision' },
          { label: '注册表单页', note: '开始逐项填写', kind: 'screen' },
          { label: '提交资料', note: '完成后继续下一页', kind: 'action' }
        ],
        newFlow: [
          { label: '带参数进入', note: '系统识别来源', kind: 'state' },
          { label: '注册承接态', note: '直接进入当前任务', kind: 'screen' },
          { label: '展示当前缺口', note: '例如缺法人信息', kind: 'state' },
          { label: '下一步动作', note: '上传 / 稍后提醒 / 转人工', kind: 'action' }
        ]
      }
    },
    {
      old: '用户主动填写',
      next: '系统主动理解与驱动',
      why: '传统系统默认用户自己负责把问题说清楚、把信息填完整、把流程走下去。AI 产品把一部分理解责任、组织责任、推进责任转移到了系统。',
      implication: '优化目标从“操作效率”转向“委托效率”。用户不是想更快点按钮，而是想更放心把事交出去。',
      example: {
        title: '案例：资料补齐',
        scene: '用户只发了一句“还差什么资料，你帮我看下”。',
        oldWay: ['要求用户自己进入资料中心', '逐个查看缺失字段', '再自己回忆下一步要做什么'],
        newWay: ['系统先识别当前任务状态', '直接列出缺失资料及原因', '给出“现在上传 / 稍后提醒 / 转人工确认”三个动作'],
        takeaway: '交互重点从填写字段，转为降低判断负担。',
        category: '任务推进',
        oldFlow: [
          { label: '资料中心', note: '自己进入对应页面', kind: 'screen' },
          { label: '逐项检查字段', note: '用户自己判断缺什么', kind: 'decision' },
          { label: '返回上传页', note: '重新找对应入口', kind: 'screen' },
          { label: '继续补资料', note: '靠用户记忆推进', kind: 'action' }
        ],
        newFlow: [
          { label: '用户一句话提问', note: '自然语言进入', kind: 'state' },
          { label: '识别任务状态', note: '系统先判断卡点', kind: 'decision' },
          { label: '缺口清单卡片', note: '直接列出缺失项', kind: 'screen' },
          { label: '推荐动作', note: '上传 / 稍后 / 转人工', kind: 'action' }
        ]
      }
    },
    {
      old: '静态入口',
      next: '动态承接',
      why: '传统首页把功能模块平铺出来，默认每个用户都从同一个入口系统进入。AI 产品应当根据来源、上下文、参数、历史状态、阶段信息，动态判断最合适的承接方式。',
      implication: '首页不再是导航页，而是识别页、承接页、推进页。',
      example: {
        title: '案例：不同来源进入',
        scene: '同样是进入首页，一个来自广告，一个来自运营群，一个来自历史任务续办。',
        oldWay: ['看到同一套首页模块', '都要自己重新选择需求', '历史上下文难以延续'],
        newWay: ['广告流量进入轻分诊', '运营群流量进入专题承接', '历史续办用户直接回到未完成任务'],
        takeaway: '同一个“首页”不再服务同一种起点。',
        category: '入口承接'
      }
    },
    {
      old: '功能容器',
      next: '任务代理',
      why: '旧产品本质是工具箱：你来发指令，我来执行。新产品更像代理人：判断你是谁、现在在哪个阶段、真正要做什么、该先推进什么。',
      implication: '产品必须持续维护“用户态、任务态、风险态、阶段态”，否则只能做一个会聊天的壳。',
      example: {
        title: '案例：零申报企业',
        scene: '企业当前没有复杂业务，只想确认是否需要继续操作。',
        oldWay: ['用户自己翻菜单找财税服务', '自己判断是否适用', '系统只提供功能入口'],
        newWay: ['系统先识别企业阶段与业务复杂度', '主动给出“当前无需处理 / 建议巡检 / 需补信息”的判断', '必要时再进入深操作页'],
        takeaway: '系统不只是提供工具，而是在承担阶段判断。',
        category: '任务推进'
      }
    },
    {
      old: '确定输入后再处理',
      next: '吸收不确定性并逐步澄清',
      why: '用户在真实业务里通常并不清楚自己需要什么，也不会按系统希望的结构来表达。AI 产品的价值不是要求用户先结构化，而是把模糊问题一步步压缩成可执行状态。',
      implication: '真正重要的不是表单字段，而是“澄清回路”的设计质量。',
      example: {
        title: '案例：模糊表达',
        scene: '用户说：“我这个公司现在是不是有问题？”',
        oldWay: ['系统无法处理模糊表达', '要求用户去具体模块里自己查', '问题被拆散'],
        newWay: ['系统先回收上下文', '判断可能涉及异常、申报、资料缺失等路径', '只追问最必要的问题后给出临时结论'],
        takeaway: 'AI 产品要设计澄清回路，而不是要求用户一次说清。',
        category: '任务推进'
      }
    },
    {
      old: '一次性交互',
      next: '持续关系经营',
      why: '传统页面往往围绕单次任务组织。AI 产品必须记住用户、企业、阶段、历史操作和风险演化，形成连续的任务推进关系。',
      implication: '系统要按阶段组织，不是按功能菜单组织。',
      example: {
        title: '案例：任务续办',
        scene: '用户隔了三天再次进入系统。',
        oldWay: ['像第一次访问一样重新开始', '用户要自己回忆上次做到哪里', '页面不区分新用户与续办用户'],
        newWay: ['系统直接恢复到上次任务节点', '显示最近进度、缺口和下一步', '并同步展示已确认信息'],
        takeaway: '连续性不是体验优化，而是产品核心能力。',
        category: '任务推进'
      }
    },
    {
      old: '信息系统',
      next: '决策系统',
      why: '传统系统提供信息和操作面板。AI 系统不仅要展示信息，还要给判断、建议、优先级、下一步动作和风险提示。',
      implication: '界面设计需要考虑证据展示、建议依据、责任边界、人工确认等机制。',
      example: {
        title: '案例：风险提醒',
        scene: '系统发现企业可能存在税务或资料异常。',
        oldWay: ['只展示状态结果', '用户自己判断严重程度', '缺少建议和依据'],
        newWay: ['系统展示风险等级、判断依据、建议动作', '区分可自动处理与必须确认事项', '保留人工介入入口'],
        takeaway: '决策系统要同时提供建议与证据。',
        category: '风险判断',
        oldFlow: [
          { label: '风险结果页', note: '只显示异常状态', kind: 'screen' },
          { label: '用户自己判断', note: '严重程度不明确', kind: 'decision' },
          { label: '自己找处理入口', note: '路径分散', kind: 'screen' },
          { label: '人工跟进', note: '效率不稳定', kind: 'action' }
        ],
        newFlow: [
          { label: '识别风险信号', note: '系统后台判断', kind: 'state' },
          { label: '风险卡片', note: '等级 + 依据 + 建议', kind: 'screen' },
          { label: '动作分流', note: '自动处理 or 人工确认', kind: 'decision' },
          { label: '进入下一步', note: '确认 / 转人工 / 稍后处理', kind: 'action' }
        ]
      }
    },
    {
      old: '界面主导流程',
      next: '界面负责状态呈现、信任建立、纠偏控制',
      why: 'AI 时代界面不会消失，但它不再负责承载全部流程编排。界面更像仪表盘、协商台和证据面板。',
      implication: '好的界面不是堆功能，而是让用户知道系统在做什么、为什么这么做、哪里可以纠正。',
      example: {
        title: '案例：自动动作确认',
        scene: '系统准备替用户执行一个低风险动作。',
        oldWay: ['页面只是按钮集合', '缺少系统动作说明', '用户不清楚发生了什么'],
        newWay: ['界面明确展示“系统准备做什么”', '说明依据与影响范围', '提供确认、撤销、改人工处理三个动作'],
        takeaway: '界面的价值从操作承载转向信任承载。',
        category: '风险判断'
      }
    }
  ];

  const businessConfusions: ConfusionItem[] = [
    {
      term: '状态',
      plain: '就是“这个客户 / 企业现在处于哪一步”',
      doubt: '业务人员容易问：为什么老说状态，不就是一个用户吗？',
      example: '同一个企业可能处于“刚注册”“待补资料”“零申报巡检中”“存在风险提醒”中的某一种。不同状态，页面和话术都不一样。'
    },
    {
      term: '任务推进',
      plain: '就是“系统不是只回答问题，而是在推动事情往下走”',
      doubt: '业务人员容易问：推进和普通客服回复有什么区别？',
      example: '普通回复是告诉你缺资料；任务推进是直接告诉你缺什么、现在上传还是稍后提醒、下一步会发生什么。'
    },
    {
      term: '动态承接',
      plain: '就是“不同来源的人，进来后看到的第一步不一样”',
      doubt: '业务人员容易问：首页不就应该大家都一样吗？',
      example: '广告来的用户要先分诊，运营群来的用户可能直接进入注册专题页，续办用户直接回到上次任务。'
    },
    {
      term: '上下文',
      plain: '就是“系统已经知道的背景信息”',
      doubt: '业务人员容易问：上下文和聊天记录有什么区别？',
      example: '聊天记录只是说过的话；上下文还包括来源渠道、企业状态、最近一次动作、已确认资料。'
    },
    {
      term: '记忆',
      plain: '就是“系统下次还能接着上次继续，不用重新问一遍”',
      doubt: '业务人员容易问：记忆是不是就是把所有聊天都存下来？',
      example: '不是所有话都要记。真正要记的是：企业阶段、已确认信息、未完成任务、长期偏好。'
    },
    {
      term: '主动任务',
      plain: '就是“用户不来找系统，系统也会在合适的时候提醒或检查”',
      doubt: '业务人员容易问：这会不会变成骚扰？',
      example: '只有在明确规则和边界下才主动，比如资料拖了 3 天未补、风险状态升级、预约时间临近。'
    },
    {
      term: '代理 / agent',
      plain: '就是“一个有明确职责边界的数字岗位”',
      doubt: '业务人员容易问：这和一个 AI 助手有什么区别？',
      example: '前台接待代理负责承接和分诊，巡检代理负责定期检查，提醒代理负责跟进催办，它们不是一个万能机器人。'
    },
    {
      term: '自我进化',
      plain: '就是“系统的记忆、技能和判断策略可以逐步升级”',
      doubt: '业务人员容易问：进化是不是意味着它会自己乱改？',
      example: '真正的进化不是随便变聪明，而是可校准、可验证、可回滚的升级。'
    }
  ];

  const corePrinciples = [
    {
      title: '一、理解责任前移给系统',
      desc: '不要把结构化表达、字段映射、流程理解全部甩给用户。系统要先吸收自然语言、历史记录、来源参数和上下文，再决定如何承接。',
      caseHint: '查看“资料补齐”的轻量案例'
    },
    {
      title: '二、围绕状态设计，而不是围绕页面设计',
      desc: '页面只是结果层。真正要设计的是：用户现在处于什么状态、任务推进到哪一步、缺什么信息、下一步怎么最合理。',
      caseHint: '查看“注册开户”的状态切换'
    },
    {
      title: '三、核心目标是压缩不确定性',
      desc: 'AI 产品不是把已知流程做快，而是把模糊、跳跃、不完整的问题逐步转化为可执行行动。',
      caseHint: '查看“模糊表达”的澄清回路'
    },
    {
      title: '四、交互的本质从输入变成委托',
      desc: '用户不是来“填表”的，而是来“把一件事交给系统推进”的。设计要围绕放心感、掌控感、纠偏能力来构建。',
      caseHint: '查看“风险提醒”的动作分配'
    },
    {
      title: '五、先推进任务，再展示功能',
      desc: '不要先让用户理解系统功能树。先帮助用户完成眼前任务，再在推进过程中逐步暴露能力。',
      caseHint: '查看“动态承接”的首页变化'
    },
    {
      title: '六、系统主动，但必须可解释、可撤销、可确认',
      desc: '主动不是黑箱乱跑。系统每一次建议、判断、自动化动作，都要考虑依据、边界、撤销与关键节点确认。',
      caseHint: '查看“自动动作确认”的界面形式'
    },
    {
      title: '七、界面的角色从操作台变成仪表盘 + 协商台',
      desc: '界面要承接三件事：呈现状态、暴露依据、允许纠偏。不是把所有步骤硬塞进页面。',
      caseHint: '查看“风险提醒”的证据展示'
    },
    {
      title: '八、评价指标从点击效率升级到任务完成质量',
      desc: '不要只看漏斗和点击率。更该看任务完成率、补充提问次数、意图识别准确率、建议采纳率、风险拦截率、用户是否敢继续委托。',
      caseHint: '查看场景面板中的“衡量点”'
    }
  ];

  const roleChanges = [
    {
      area: '产品经理',
      oldWay: ['定义页面结构', '定义表单字段', '定义固定流程', '围绕功能模块拆需求'],
      newWay: ['定义状态机', '定义意图识别与分诊逻辑', '定义信息缺口和追问策略', '定义自动推进与人工确认边界', '定义记忆与阶段经营逻辑']
    },
    {
      area: '设计师',
      oldWay: ['优化导航', '梳理信息层级', '降低填写负担', '提升页面可用性'],
      newWay: ['设计动态承接模式', '设计状态可视化', '设计系统信任感', '设计建议与证据表达', '设计纠偏、确认、撤销与异常处理界面']
    },
    {
      area: '研发 / 架构',
      oldWay: ['页面接口联调', '表单校验', '流程节点串联', '按模块开发功能'],
      newWay: ['建设上下文引擎', '建设用户/企业/任务状态模型', '建设规则 + AI 的协同决策层', '建设记忆系统、任务队列、触发器与日志审计', '建设低风险默认与可追溯机制']
    }
  ];

  const bottomLayer = [
    {
      title: '1. 用户态模型',
      points: ['用户是谁', '来自哪里', '当前扮演什么角色', '是否已有历史会话/历史任务', '当前信任程度和可接受动作级别']
    },
    {
      title: '2. 企业态模型',
      points: ['有公司 / 没公司', '注册中 / 已成立 / 异常 / 税务处理中', '业务复杂度', '是否零申报 / 简单申报 / 常规申报 / 高风险状态', '当前服务包和权限边界']
    },
    {
      title: '3. 任务态模型',
      points: ['用户当前真正想完成什么', '任务拆成哪些阶段', '当前推进到哪一步', '还缺什么信息', '哪些动作系统可自动做，哪些必须人工确认']
    },
    {
      title: '4. 意图识别与分诊层',
      points: ['识别显性意图', '推测隐性任务', '处理模糊表达', '决定直接推进、追问澄清、还是切换为专题承接页']
    },
    {
      title: '5. 决策与规则协同层',
      points: ['不是所有事情都交给大模型自由发挥', '高风险业务必须规则兜底', '低风险高频动作可以自动推进', '关键节点必须具备确认和日志']
    },
    {
      title: '6. 记忆与持续经营层',
      points: ['记录用户阶段', '记录关键资料', '记录已确认信息', '记录未完成任务', '允许下一次进入时从阶段继续，而不是重头再来']
    },
    {
      title: '7. 证据与审计层',
      points: ['系统为什么这样判断', '基于哪些资料建议', '做过哪些动作', '是否可回滚', '谁在何时确认过关键动作']
    }
  ];

  const designQuestions = [
    '当前设计的是页面，还是任务推进机制？',
    '我们现在展示的是功能菜单，还是用户下一步最该做的动作？',
    '如果用户什么都说不清，系统是否还能接得住？',
    '系统做出的建议，用户看得懂依据吗？',
    '系统理解错了，用户能快速纠正吗？',
    '用户第二次再来时，系统是继续推进，还是又像第一次一样从头问起？',
    '关键风险动作是否设置了确认边界？',
    '这个页面是否真的需要存在，还是只是在替后端状态机缺失擦屁股？'
  ];

  const roadmap = [
    {
      phase: 'P1 统一语言',
      desc: '把讨论中心从入口、表单、页面流程，切换为状态、意图、任务、缺口、推进、确认和记忆。'
    },
    {
      phase: 'P2 建立状态模型',
      desc: '明确用户态、企业态、任务态、风险态及状态切换条件。'
    },
    {
      phase: 'P3 定义承接策略',
      desc: '针对不同来源、不同参数、不同阶段，明确如何识别、分诊、追问和推进。'
    },
    {
      phase: 'P4 反推界面表达',
      desc: '让界面表达状态、证据、建议、确认与纠偏，而不是重新承担业务流程。'
    },
    {
      phase: 'P5 用真实任务验证',
      desc: '用注册、资料补齐、风险提醒等真实场景验证任务推进是否成立。'
    }
  ];

  const executionArtifacts = [
    '状态机图：用户态 / 企业态 / 任务态 / 风险态',
    '分诊流程图：输入后如何判断直接推进、追问、切专题、转人工',
    '责任边界表：AI 可自动做 / 必须确认 / 必须人工处理',
    '证据与审计表：每一种建议要暴露什么依据',
    '页面映射表：哪些页面保留，哪些页面弱化，哪些页面被状态卡片替代',
    '技术模块图：记忆层、规则层、模型层、任务编排层、审计层分别负责什么',
    '进化治理表：哪些能力可自我学习，哪些必须人工审核后升级'
  ];

  const runtimeUpgradeShifts = [
    {
      title: '从一次性任务推进，升级为持续运行的任务运营系统',
      desc: '系统不再只在用户发起时响应，而是基于记忆、heartbeat、cron、standing orders 和多渠道事件持续运行。产品设计对象从单次旅程，变成持续任务生命周期。'
    },
    {
      title: '从单个助手，升级为有分工的代理组织',
      desc: '真正需要设计的不是一个万能聊天体，而是主代理、专职代理、巡检代理、提醒代理之间的边界、协作和升级机制。'
    },
    {
      title: '从聊天记录，升级为分层记忆系统',
      desc: '偏好、身份、企业事实、任务状态、长期规则、短期上下文不能混成一个桶。记忆一旦不分层，系统就会逐渐失真。'
    },
    {
      title: '从“用户来找系统”，升级为“系统在合适时机主动工作”',
      desc: '被动任务会越来越少，系统会基于规则和信号在后台主动巡检、提醒、补齐、跟进和升级。但主动不等于骚扰，必须有 quiet hours、确认边界和例外处理。'
    },
    {
      title: '从固定能力，升级为可进化能力',
      desc: '记忆会升级，技能会升级，代理的判断和协作能力也会升级。产品不能只设计“现在能做什么”，还要设计“如何被校准、如何被学习、如何被升级、如何防止越学越偏”。'
    }
  ];

  const evolutionDesignDirections = [
    {
      area: '产品定义',
      points: ['从功能列表转向运行体设计', '从单次转化转向持续运营', '从页面漏斗转向任务闭环率、主动发现率、自动完成率']
    },
    {
      area: '交互设计',
      points: ['首页进一步弱化为状态入口', '消息卡片、确认卡片、例外卡片会比完整页面更重要', '复杂任务进入深操作页，简单任务留在 IM 场景中完成']
    },
    {
      area: '系统设计',
      points: ['新增记忆分层与写入策略', '新增主动任务引擎与 quiet hours', '新增代理组织结构与权限边界', '新增升级 / 学习 / 纠偏 / 审计机制']
    },
    {
      area: '风险控制',
      points: ['不是越主动越好，而是越稳越好', '不是记得越多越好，而是记得对、记得准、记得可纠偏', '不是能力升级越快越好，而是升级可回滚、可解释、可验证']
    }
  ];

  const evolutionArtifacts = [
    '记忆分层图：偏好 / 身份 / 企业事实 / 任务状态 / 长期规则 / 短期上下文',
    '主动任务矩阵：哪些适合 heartbeat，哪些适合 cron，哪些只能用户触发',
    '代理组织图：主代理、专职代理、巡检代理、提醒代理如何协作',
    '进化机制图：技能如何升级、记忆如何校准、策略如何学习、错误如何回滚',
    '信任控制面板：授权、撤销、例外升级、quiet hours、审计记录',
    '跨渠道任务流：群聊触发、私聊澄清、网页补资料、后台继续推进如何衔接'
  ];

  const caseLibrary: CaseItem[] = [
    {
      title: '案例库：广告流量进入后先分诊',
      scene: '用户通过广告进入，不清楚自己到底该注册、咨询还是试用。',
      oldWay: ['统一落到首页', '自己看模块', '自己猜入口'],
      newWay: ['先问 1-2 个关键问题', '快速识别意图', '进入对应承接态'],
      takeaway: '业务看的是线索，系统要先把线索变成明确任务。',
      category: '入口承接'
    },
    {
      title: '案例库：运营群里发来的注册链接',
      scene: '用户已经被运营预热，点进来就是为了注册。',
      oldWay: ['还要先看首页', '再自己找注册入口'],
      newWay: ['直接进入注册承接页', '展示注册进度、所需资料和下一步'],
      takeaway: '有前置沟通的场景，不该再回到通用首页。',
      category: '入口承接'
    },
    {
      title: '案例库：用户只问“我现在该做什么”',
      scene: '用户表达模糊，不知道自己下一步动作。',
      oldWay: ['给一堆功能入口', '让用户自己判断'],
      newWay: ['系统结合状态给出 1 个主动作 + 2 个备选动作'],
      takeaway: '任务推进的本质是缩小决策面。',
      category: '任务推进'
    },
    {
      title: '案例库：资料上传一半后中断',
      scene: '用户昨天上传了营业执照，今天回来忘了还差什么。',
      oldWay: ['重新从头找资料页', '自己回忆流程'],
      newWay: ['系统直接恢复到“待补法人身份证”节点'],
      takeaway: '记忆的价值是续办，不是存聊天记录。',
      category: '任务推进'
    },
    {
      title: '案例库：企业疑似异常但不确定',
      scene: '业务人员只知道客户状态“不太对劲”。',
      oldWay: ['把状态甩给业务自己理解'],
      newWay: ['系统给出风险等级、判断依据、建议动作和需确认事项'],
      takeaway: '决策系统的职责是降低误判，不是只展示结果。',
      category: '风险判断'
    },
    {
      title: '案例库：系统准备自动发提醒',
      scene: '资料缺失超过 48 小时，系统考虑自动催办。',
      oldWay: ['没人跟进就容易丢失'],
      newWay: ['系统按规则触发提醒，并允许设置 quiet hours 和撤销'],
      takeaway: '主动任务不是骚扰，而是按边界运行的运营动作。',
      category: '主动运行'
    },
    {
      title: '案例库：群聊里先问，私聊里补资料',
      scene: '客户在群里问问题，随后被引导到私聊上传资料，最后再回到网页确认。',
      oldWay: ['不同渠道断裂，进度无法连续'],
      newWay: ['系统把群聊、私聊、网页视作同一任务链路的不同触点'],
      takeaway: '多渠道不是多入口，而是同一任务在不同触点上的延续。',
      category: '多渠道协同'
    },
    {
      title: '案例库：前台代理与巡检代理分工',
      scene: '一个代理负责承接客户，一个代理负责每天巡检资料和风险。',
      oldWay: ['所有事情都堆给一个机器人'],
      newWay: ['不同代理有不同职责边界和升级路径'],
      takeaway: '代理不是越万能越好，而是越分工清晰越稳。',
      category: '主动运行'
    },
    {
      title: '案例库：系统逐步学会更准确提醒',
      scene: '系统发现某类客户更容易在某一步卡住，于是调整提醒策略。',
      oldWay: ['所有客户都用同一套提醒策略'],
      newWay: ['策略升级，但需可验证、可回滚、可人工审核'],
      takeaway: '自我进化不是自由生长，而是被治理的升级。',
      category: '进化升级'
    },
    {
      title: '案例库：低风险动作自动做，高风险动作先确认',
      scene: '系统可以自动发提醒，但不能自动替客户确认关键申报。',
      oldWay: ['人工全做，效率低'],
      newWay: ['低风险动作自动执行，高风险动作进入确认面板'],
      takeaway: '自动化的价值来自边界清晰，不来自盲目放权。',
      category: '风险判断'
    }
  ];

  const scenarioPanel = useMemo(() => {
    const map = {
      注册开户: {
        trigger: '用户从广告或运营群进入注册场景。',
        traditional: '先到统一首页，再让用户自行判断并进入工商注册流程。',
        aiWay: '系统识别来源与阶段后，直接进入注册承接态，只展示当前缺口、下一步动作与必要确认。',
        metrics: ['进入后首次动作率', '追问次数', '资料补齐完成率']
      },
      资料补齐: {
        trigger: '用户上传一半资料后中断，隔天再次进入。',
        traditional: '重新从资料页开始找缺失项，用户自己回忆上次进度。',
        aiWay: '系统恢复任务上下文，直接提示上次卡点、当前缺口和推荐动作。',
        metrics: ['续办完成率', '重复填写减少率', '纠偏成功率']
      },
      风险提醒: {
        trigger: '系统识别到可能异常或高风险状态。',
        traditional: '只展示风险结果，由用户自己判断严重程度和下一步。',
        aiWay: '系统展示风险等级、判断依据、建议动作，并区分可自动处理与必须确认事项。',
        metrics: ['风险确认率', '建议采纳率', '人工介入准确率']
      }
    } as const;
    return map[activeScenario];
  }, [activeScenario]);

  const filteredCaseLibrary = useMemo(() => {
    if (caseCategory === '全部') return caseLibrary;
    return caseLibrary.filter((item) => item.category === caseCategory);
  }, [caseCategory]);

  const activeRoleData = useMemo(() => roleChanges.find((item) => item.area === activeRole)!, [activeRole]);
  const activeLayerData = useMemo(() => bottomLayer.find((item) => item.title === activeBottomLayer)!, [activeBottomLayer]);

  const SectionTitle = ({
    title,
    desc,
    rightSlot
  }: {
    title: string;
    desc?: string;
    rightSlot?: React.ReactNode;
  }) => {
    return (
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
          {desc ? <p className="mt-3 max-w-5xl leading-8 text-stone-600">{desc}</p> : null}
        </div>
        {rightSlot ? <div>{rightSlot}</div> : null}
      </div>
    );
  };

  const FlowChip = ({ node }: { node: FlowNode }) => {
    const styles: Record<string, string> = {
      screen: 'border-stone-300 bg-white text-stone-800',
      decision: 'border-amber-300 bg-amber-50 text-amber-800',
      state: 'border-sky-300 bg-sky-50 text-sky-800',
      action: 'border-emerald-300 bg-emerald-50 text-emerald-800'
    };
    const style = styles[node.kind || 'screen'];

    return (
      <div className={`rounded-2xl border p-4 ${style}`}>
        <div className="text-sm font-medium">{node.label}</div>
        {node.note ? <div className="mt-1 text-xs leading-5 opacity-80">{node.note}</div> : null}
      </div>
    );
  };

  const FlowColumn = ({
    title,
    subtitle,
    nodes,
    tone
  }: {
    title: string;
    subtitle: string;
    nodes?: FlowNode[];
    tone: 'old' | 'new';
  }) => {
    const toneClass = tone === 'old' ? 'border-red-200 bg-red-50' : 'border-sky-200 bg-sky-50';
    const textClass = tone === 'old' ? 'text-red-700' : 'text-sky-700';

    return (
      <div className={`rounded-2xl border p-5 ${toneClass}`}>
        <div className={`text-sm ${textClass}`}>{title}</div>
        <div className="mt-1 text-sm leading-6 text-stone-600">{subtitle}</div>
        <div className="mt-4 space-y-3">
          {nodes && nodes.length > 0 ? (
            nodes.map((node, index) => (
              <div key={`${node.label}-${index}`}>
                <FlowChip node={node} />
                {index < nodes.length - 1 ? <div className="py-2 text-center text-stone-400">↓</div> : null}
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 p-4 text-sm text-stone-500">
              这个案例暂未配置线框流程示意。
            </div>
          )}
        </div>
      </div>
    );
  };

  const CaseButton = ({ example }: { example: CaseItem }) => (
    <button
      type="button"
      onClick={() => setSelectedCase(example)}
      className="mt-4 inline-flex items-center rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
    >
      查看案例
    </button>
  );

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14">
        <header className="mb-10 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <div className="mb-4 inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-sm text-sky-700">
            产品 / 设计 / 研发共识文档
          </div>
          <h1 className="max-w-5xl text-3xl font-semibold leading-tight md:text-5xl">
            AI 时代的产品设计，
            <br className="hidden md:block" />
            不再围绕页面流程，而要围绕任务推进
          </h1>
          <p className="mt-5 max-w-4xl text-base leading-8 text-stone-600 md:text-lg">
            这是一份面向产品经理、设计师和研发团队的原则文档，用来说明产品为什么要从“功能导向”转向“任务导向”，以及这会如何改变交互方式、页面角色和底层系统结构。
          </p>
        </header>

        <section className="mb-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
            <div className="text-sm text-red-700">旧范式的核心问题</div>
            <div className="mt-3 text-2xl font-semibold">用户怎么操作系统</div>
            <p className="mt-3 leading-7 text-stone-600">
              重点是入口、导航、表单、步骤、点击效率。系统默认用户要自己看懂、自己填写、自己推进。
            </p>
          </div>
          <div className="rounded-3xl border border-sky-200 bg-sky-50 p-6">
            <div className="text-sm text-sky-700">新范式的核心问题</div>
            <div className="mt-3 text-2xl font-semibold">系统怎么接住用户并把事推进下去</div>
            <p className="mt-3 leading-7 text-stone-600">
              重点是状态识别、意图判断、信息缺口、建议生成、任务推进、风险确认、持续记忆。
            </p>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6">
            <div className="text-sm text-amber-700">最容易出现的误判</div>
            <div className="mt-3 text-2xl font-semibold">把 AI 当成聊天皮肤</div>
            <p className="mt-3 leading-7 text-stone-600">
              如果底层还是旧的功能树和旧的流程编排，只是在前面加一个聊天框，那不叫范式转变，只是旧系统贴了一层 AI 外壳。
            </p>
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <SectionTitle
            title="先看一个最小场景面板"
            desc="用一个短场景先把抽象原则压实。点击不同场景，查看传统方式与新方式的差别。"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                {(['注册开户', '资料补齐', '风险提醒'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveScenario(item)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      activeScenario === item
                        ? 'border-sky-300 bg-sky-50 text-sky-800'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            }
          />
          <div className="grid gap-4 lg:grid-cols-[220px_1fr_1fr]">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              <div className="text-sm text-stone-500">场景触发</div>
              <div className="mt-2 leading-7 text-stone-800">{scenarioPanel.trigger}</div>
              <div className="mt-5 text-sm text-stone-500">推荐衡量点</div>
              <ul className="mt-2 space-y-2 text-stone-700">
                {scenarioPanel.metrics.map((item) => (
                  <li key={item} className="leading-7">• {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
              <div className="text-sm text-red-700">传统方式</div>
              <div className="mt-2 leading-8 text-stone-800">{scenarioPanel.traditional}</div>
            </div>
            <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
              <div className="text-sm text-sky-700">新方式</div>
              <div className="mt-2 leading-8 text-stone-800">{scenarioPanel.aiWay}</div>
            </div>
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <SectionTitle
            title="如果你是业务人员，最容易在哪些地方看不懂"
            desc="主页面只保留概念卡片，具体解释放到浮层里，避免整段解释平摊占用空间。"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {businessConfusions.map((item) => (
              <button
                key={item.term}
                type="button"
                onClick={() => setSelectedConfusion(item)}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-left transition hover:border-sky-300 hover:bg-sky-50"
              >
                <div className="text-sm text-stone-500">业务理解卡</div>
                <div className="mt-2 text-lg font-semibold text-stone-900">{item.term}</div>
                <div className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{item.plain}</div>
                <div className="mt-4 text-sm text-sky-700">点击查看解释</div>
              </button>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="一、AI 时代，产品到底变了什么"
            desc="这里讨论的不是文案优化或界面美化，而是产品职责、系统结构、设计对象和优化目标的整体变化。每一条都配了一个可展开的小案例。"
          />
          <div className="space-y-5">
            {paradigmShifts.map((item) => (
              <div key={item.old} className="rounded-3xl border border-stone-200 bg-white p-6">
                <div className="grid gap-5 md:grid-cols-3 md:items-start">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">传统范式</div>
                    <div className="mt-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-lg font-medium text-red-800">
                      {item.old}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">新范式</div>
                    <div className="mt-2 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-lg font-medium text-sky-800">
                      {item.next}
                    </div>
                  </div>
                  <div>
                    <p className="leading-8 text-stone-700">{item.why}</p>
                    <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-800">
                      对团队的含义：{item.implication}
                    </div>
                    <CaseButton example={item.example} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="二、后续所有方案都要先对齐这组原则"
            desc="这组原则是产品、设计、研发共用的判断基线。用轻提示关联案例，避免文档变成长篇说明。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {corePrinciples.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-3 leading-8 text-stone-600">{item.desc}</p>
                <div className="mt-4 inline-flex rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-600">
                  {item.caseHint}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <SectionTitle
            title="案例库：按业务场景理解这些原则"
            desc="这里只展示案例摘要，详细说明通过浮层查看，避免案例全部平铺展开。"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                {(['全部', '入口承接', '任务推进', '风险判断', '主动运行', '多渠道协同', '进化升级'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCaseCategory(item)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      caseCategory === item
                        ? 'border-sky-300 bg-sky-50 text-sky-800'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            }
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredCaseLibrary.map((item) => (
              <div key={item.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
                <div className="text-sm text-stone-500">{item.category}</div>
                <h3 className="mt-2 text-lg font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-3 line-clamp-3 leading-7 text-stone-700">{item.scene}</p>
                <button
                  type="button"
                  onClick={() => setSelectedCase(item)}
                  className="mt-4 inline-flex items-center rounded-full border border-stone-300 bg-white px-3 py-1.5 text-sm text-stone-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  查看案例
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <SectionTitle
            title="三、产品、设计、研发，各自到底要怎么改做事方式"
            desc="用标签切换代替三组内容同时展开，减少页面纵向长度。"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                {(['产品经理', '设计师', '研发 / 架构'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveRole(item)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      activeRole === item
                        ? 'border-sky-300 bg-sky-50 text-sky-800'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            }
          />
          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
            <h3 className="text-xl font-semibold text-stone-900">{activeRoleData.area}</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <div className="mb-3 text-sm font-medium text-red-700">过去主要在做什么</div>
                <ul className="space-y-2 text-stone-700">
                  {activeRoleData.oldWay.map((item) => (
                    <li key={item} className="leading-7">• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
                <div className="mb-3 text-sm font-medium text-sky-700">以后更应该做什么</div>
                <ul className="space-y-2 text-stone-900">
                  {activeRoleData.newWay.map((item) => (
                    <li key={item} className="leading-7">• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-6 md:p-8">
          <SectionTitle
            title="四、真正要重构的不是页面，而是底层系统骨架"
            desc="用交互方式查看不同层级，避免 7 组骨架信息同时平铺。"
            rightSlot={
              <div className="flex flex-wrap gap-2">
                {bottomLayer.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveBottomLayer(item.title)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${
                      activeBottomLayer === item.title
                        ? 'border-sky-300 bg-sky-50 text-sky-800'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-sky-300 hover:bg-sky-50'
                    }`}
                  >
                    {item.title.replace(/^\d+\.\s*/, '')}
                  </button>
                ))}
              </div>
            }
          />
          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
            <h3 className="text-lg font-semibold text-stone-900">{activeLayerData.title}</h3>
            <ul className="mt-4 space-y-2 text-stone-600">
              {activeLayerData.points.map((point) => (
                <li key={point} className="leading-7">• {point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-amber-200 bg-amber-50 p-7">
          <h2 className="text-2xl font-semibold md:text-3xl">五、最危险的误判：把 AI 产品理解成“多了一个聊天框”</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              <div className="text-lg font-semibold text-red-800">错误理解</div>
              <p className="mt-3 leading-8 text-stone-700">
                把原来的网站功能和流程都保留，只是在前面加一个输入框、加一个对话助手、加几个推荐问题，然后就说自己完成了 AI 化。
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5">
              <div className="text-lg font-semibold text-sky-800">正确理解</div>
              <p className="mt-3 leading-8 text-stone-700">
                AI 不是新的 UI 组件，而是新的任务组织逻辑。真正的变化是：系统开始承担部分理解、判断、组织、推进与提醒的责任，同时也必须承担解释、确认与可追溯的责任。
              </p>
            </div>
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="六、以后评审方案，先问这几个问题"
            desc="这些问题用于识别：当前方案是在升级范式，还是仍停留在旧架构的表面包装。"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {designQuestions.map((question) => (
              <div key={question} className="rounded-2xl border border-stone-200 bg-white p-5 leading-8 text-stone-700">
                {question}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="七、正确的推进顺序，不是先改首页"
            desc="建议的推进顺序是：先统一认知，再建立状态和规则骨架，最后由界面表达这些骨架。"
          />
          <div className="space-y-4">
            {roadmap.map((item) => (
              <div key={item.phase} className="rounded-3xl border border-stone-200 bg-white p-6">
                <div className="text-xl font-semibold text-stone-900">{item.phase}</div>
                <p className="mt-3 leading-8 text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-sky-200 bg-sky-50 p-8">
          <SectionTitle
            title="八、如果引入记忆、代理、主动任务和自我进化，页面该怎么继续改"
            desc="引入记忆、代理、主动任务和自我进化后，产品不再只是任务推进系统，而接近一个持续运行、可主动、可升级的任务运营系统。页面需要说明系统如何持续工作、如何协作、如何升级，以及如何被约束。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {runtimeUpgradeShifts.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-3 leading-8 text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="九、这些能力加进来后，对产品和设计方向会带来什么改变"
            desc="这里变化的不是功能点数量，而是设计对象本身：重点从页面和表单转向记忆系统、主动机制、代理协作、信任边界和升级治理。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {evolutionDesignDirections.map((group) => (
              <div key={group.area} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-stone-900">{group.area}</h3>
                <ul className="mt-4 space-y-2 text-stone-700">
                  {group.points.map((point) => (
                    <li key={point} className="leading-7">• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="十、如果要真正进入执行，至少还要补这几份新增产物"
            desc="当系统具备主动任务、代理协作和能力升级能力时，执行文档还需要补充进化治理和跨渠道连续性的相关设计。"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {[...executionArtifacts, ...evolutionArtifacts].map((item) => (
              <div key={item} className="rounded-2xl border border-stone-200 bg-white p-5 leading-8 text-stone-700">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sky-200 bg-sky-50 p-8">
          <div className="text-sm uppercase tracking-[0.2em] text-sky-700">结论</div>
          <h2 className="mt-3 text-2xl font-semibold md:text-4xl">
            旧产品的核心问题是“用户怎么操作系统”。
            <br className="hidden md:block" />
            新产品的核心问题是“系统怎么接住用户，持续把事推进下去，并在合适的边界内主动运行与进化”。
          </h2>
          <p className="mt-5 max-w-5xl text-base leading-8 text-stone-900 md:text-lg">
            这句话可以作为后续产品、设计和研发讨论的总纲。凡是无法回答“系统如何识别状态、吸收不确定性、给出建议、推进任务、允许纠偏、建立信任、承担边界，以及如何被持续校准和升级”的方案，本质上仍停留在旧范式。
          </p>
        </section>
      </div>

      {selectedCase ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/30 p-4 md:items-center">
          <div className="w-full max-w-3xl rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-sky-700">案例解释</div>
                <h3 className="mt-2 text-2xl font-semibold text-stone-900">{selectedCase.title}</h3>
                <p className="mt-3 leading-8 text-stone-600">{selectedCase.scene}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-50"
              >
                关闭
              </button>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                <div className="text-sm text-red-700">传统方式</div>
                <ul className="mt-3 space-y-2 text-stone-700">
                  {selectedCase.oldWay.map((item) => (
                    <li key={item} className="leading-7">• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
                <div className="text-sm text-sky-700">新方式</div>
                <ul className="mt-3 space-y-2 text-stone-700">
                  {selectedCase.newWay.map((item) => (
                    <li key={item} className="leading-7">• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-5 rounded-3xl border border-stone-200 bg-stone-50 p-5">
              <div className="mb-4 text-sm text-stone-500">流程对比示意</div>
              <div className="grid gap-4 md:grid-cols-2">
                <FlowColumn
                  title="界面流程"
                  subtitle="以页面、入口、表单、步骤为主"
                  nodes={selectedCase.oldFlow}
                  tone="old"
                />
                <FlowColumn
                  title="上下文与状态推进"
                  subtitle="以状态、缺口、建议动作为主"
                  nodes={selectedCase.newFlow}
                  tone="new"
                />
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-stone-800">
              <div className="text-sm text-amber-700">案例结论</div>
              <div className="mt-2 leading-8">{selectedCase.takeaway}</div>
            </div>
          </div>
        </div>
      ) : null}

      {selectedConfusion ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{selectedConfusion.term}</h3>
              <button
                onClick={() => setSelectedConfusion(null)}
                className="rounded-full p-1 hover:bg-stone-100"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-stone-600 leading-relaxed">{selectedConfusion.doubt}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}