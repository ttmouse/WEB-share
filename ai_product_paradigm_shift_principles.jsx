export default function AIProductParadigmShiftPage() {
  const paradigmShifts = [
    {
      old: '界面流程',
      next: '上下文与状态推进',
      why: '过去的核心是把表单、入口、步骤设计清楚，让用户沿着预设路径完成操作。现在的核心是：系统先判断用户处于什么状态、真正想完成什么任务、下一步最值得推进什么动作。',
      implication: '设计对象不再只是页面和表单，而是“状态 + 意图 + 缺口 + 下一动作”的组合。'
    },
    {
      old: '用户主动填写',
      next: '系统主动理解与驱动',
      why: '传统系统默认用户自己负责把问题说清楚、把信息填完整、把流程走下去。AI 产品把一部分理解责任、组织责任、推进责任转移到了系统。',
      implication: '优化目标从“操作效率”转向“委托效率”。用户不是想更快点按钮，而是想更放心把事交出去。'
    },
    {
      old: '静态入口',
      next: '动态承接',
      why: '传统首页把功能模块平铺出来，默认每个用户都从同一个入口系统进入。AI 产品应当根据来源、上下文、参数、历史状态、阶段信息，动态判断最合适的承接方式。',
      implication: '首页不再是导航页，而是识别页、承接页、推进页。'
    },
    {
      old: '功能容器',
      next: '任务代理',
      why: '旧产品本质是工具箱：你来发指令，我来执行。新产品更像代理人：判断你是谁、现在在哪个阶段、真正要做什么、该先推进什么。',
      implication: '产品必须持续维护“用户态、任务态、风险态、阶段态”，否则只能做一个会聊天的壳。'
    },
    {
      old: '确定输入后再处理',
      next: '吸收不确定性并逐步澄清',
      why: '用户在真实业务里通常并不清楚自己需要什么，也不会按系统希望的结构来表达。AI 产品的价值不是要求用户先结构化，而是把模糊问题一步步压缩成可执行状态。',
      implication: '真正重要的不是表单字段，而是“澄清回路”的设计质量。'
    },
    {
      old: '一次性交互',
      next: '持续关系经营',
      why: '传统页面往往围绕单次任务组织。AI 产品必须记住用户、企业、阶段、历史操作和风险演化，形成连续的任务推进关系。',
      implication: '系统要按阶段组织，不是按功能菜单组织。'
    },
    {
      old: '信息系统',
      next: '决策系统',
      why: '传统系统提供信息和操作面板。AI 系统不仅要展示信息，还要给判断、建议、优先级、下一步动作和风险提示。',
      implication: '界面设计需要考虑证据展示、建议依据、责任边界、人工确认等机制。'
    },
    {
      old: '界面主导流程',
      next: '界面负责状态呈现、信任建立、纠偏控制',
      why: 'AI 时代界面不会消失，但它不再负责承载全部流程编排。界面更像仪表盘、协商台和证据面板。',
      implication: '好的界面不是堆功能，而是让用户知道系统在做什么、为什么这么做、哪里可以纠正。'
    }
  ];

  const corePrinciples = [
    {
      title: '一、理解责任前移给系统',
      desc: '不要把结构化表达、字段映射、流程理解全部甩给用户。系统要先吸收自然语言、历史记录、来源参数和上下文，再决定如何承接。'
    },
    {
      title: '二、围绕状态设计，而不是围绕页面设计',
      desc: '页面只是结果层。真正要设计的是：用户现在处于什么状态、任务推进到哪一步、缺什么信息、下一步怎么最合理。'
    },
    {
      title: '三、核心目标是压缩不确定性',
      desc: 'AI 产品不是把已知流程做快，而是把模糊、跳跃、不完整的问题逐步转化为可执行行动。'
    },
    {
      title: '四、交互的本质从输入变成委托',
      desc: '用户不是来“填表”的，而是来“把一件事交给系统推进”的。设计要围绕放心感、掌控感、纠偏能力来构建。'
    },
    {
      title: '五、先推进任务，再展示功能',
      desc: '不要先让用户理解系统功能树。先帮助用户完成眼前任务，再在推进过程中逐步暴露能力。'
    },
    {
      title: '六、系统主动，但必须可解释、可撤销、可确认',
      desc: '主动不是黑箱乱跑。系统每一次建议、判断、自动化动作，都要考虑依据、边界、撤销与关键节点确认。'
    },
    {
      title: '七、界面的角色从操作台变成仪表盘 + 协商台',
      desc: '界面要承接三件事：呈现状态、暴露依据、允许纠偏。不是把所有步骤硬塞进页面。'
    },
    {
      title: '八、评价指标从点击效率升级到任务完成质量',
      desc: '不要只看漏斗和点击率。更该看任务完成率、补充提问次数、意图识别准确率、建议采纳率、风险拦截率、用户是否敢继续委托。'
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
      phase: 'P1 先统一语言',
      desc: '让全团队停止用“入口、表单、页面流程”作为唯一中心语言，转为“状态、意图、任务、缺口、推进、确认、记忆”的语言体系。'
    },
    {
      phase: 'P2 先建状态模型',
      desc: '先不要急着画页面。先把用户态、企业态、任务态、风险态梳理出来，形成统一状态机。'
    },
    {
      phase: 'P3 再定义承接策略',
      desc: '针对不同来源、不同参数、不同阶段，定义系统如何识别、如何分诊、何时追问、何时直接推进、何时调用人工。'
    },
    {
      phase: 'P4 最后再反推界面',
      desc: '界面只负责把状态、建议、证据、确认和进度表达清楚，而不是重新承担整个业务流程。'
    },
    {
      phase: 'P5 用真实任务验证',
      desc: '不要只做演示原型。拿真实场景验证：注册、工商、零申报、资料补齐、风险提醒等，看看系统是否真的能推进任务，而不是只会说话。'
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
      points: ['新增记忆分层与写入策略', '新增主动任务引擎与 quiet hours', '新增代理组织结构与权限边界', '新增升级/学习/纠偏/审计机制']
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

  const communicationGaps = [
    {
      title: '现在这版已经讲明白的',
      points: ['为什么旧范式不够用了', 'AI 产品的目标不只是“聊天化”', '产品、设计、研发各自的思维变化', '底层要补的系统骨架']
    },
    {
      title: '现在这版还没讲透的',
      points: ['状态机到底长什么样', '一次真实任务如何从进入到完成', '哪些节点由 AI 判断，哪些节点由规则兜底', '技术架构如何拆层，避免所有逻辑都堆进大模型', '产品经理交付 PRD 时新增哪些产物']
    }
  ];

  const SectionTitle = ({ title, desc }: { title: string; desc?: string }) => (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
      {desc ? <p className="mt-3 max-w-5xl leading-8 text-stone-600">{desc}</p> : null}
    </div>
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
            这不是一份首页改版说明，而是一份帮助产品经理、设计师和研发团队统一判断框架的原则文档：讲清楚产品为什么要从“功能导向”转向“任务导向”，以及这会如何改变交互方式、页面角色和底层系统结构。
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

        <section className="mb-14">
          <SectionTitle
            title="一、AI 时代，产品到底变了什么"
            desc="这里讲的不是文案怎么改、界面怎么美化，而是产品职责、系统结构、设计对象和优化目标一起变了。先把这些变化看清，后面的设计和技术讨论才不会继续跑偏。"
          />
          <div className="space-y-5">
            {paradigmShifts.map((item) => (
              <div key={item.old} className="rounded-3xl border border-stone-200 bg-white p-6">
                <div className="grid gap-5 md:grid-cols-3 md:items-start">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">Old</div>
                    <div className="mt-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-lg font-medium text-red-800">
                      {item.old}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-stone-400">New</div>
                    <div className="mt-2 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-lg font-medium text-sky-800">
                      {item.next}
                    </div>
                  </div>
                  <div>
                    <p className="leading-8 text-stone-700">{item.why}</p>
                    <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-800">
                      对团队的含义：{item.implication}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="二、后续所有方案都要先对齐这组原则"
            desc="这组原则不是给设计师单独看的，也不是写给 AI 的提示词，而是产品、设计、研发共用的判断基线。后面无论做首页、承接页、小程序、AI 助手还是中台能力，都应该回到这里校验。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {corePrinciples.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-stone-900">{item.title}</h3>
                <p className="mt-3 leading-8 text-stone-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="三、产品、设计、研发，各自到底要怎么改做事方式"
            desc="这不是让设计师换一套界面语言，也不是让技术接一个模型接口就结束。真正变化的是整个产品研发链条的工作对象和拆解方式。"
          />
          <div className="space-y-5">
            {roleChanges.map((group) => (
              <div key={group.area} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-xl font-semibold text-stone-900">{group.area}</h3>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
                    <div className="mb-3 text-sm font-medium text-red-700">过去主要在做什么</div>
                    <ul className="space-y-2 text-stone-700">
                      {group.oldWay.map((item) => (
                        <li key={item} className="leading-7">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5">
                    <div className="mb-3 text-sm font-medium text-sky-700">以后更应该做什么</div>
                    <ul className="space-y-2 text-stone-900">
                      {group.newWay.map((item) => (
                        <li key={item} className="leading-7">• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="四、真正要重构的不是页面，而是底层系统骨架"
            desc="如果底层没有这些能力，前面做再多 AI 交互也只是表演。真正决定产品上限的，不是首页长什么样，而是状态系统、分诊机制、记忆系统、规则边界和审计能力有没有建立起来。"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {bottomLayer.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-stone-900">{item.title}</h3>
                <ul className="mt-4 space-y-2 text-stone-600">
                  {item.points.map((point) => (
                    <li key={point} className="leading-7">• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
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
            desc="这些问题不是为了讨论气氛，而是为了快速识别：当前方案到底是在升级范式，还是只是在旧架构上做表面包装。"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {designQuestions.map((question) => (
              <div key={question} className="rounded-2xl border border-stone-200 bg-white p-5 leading-8 text-stone-700">
                {question}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14 rounded-3xl border border-stone-200 bg-white p-8">
          <div className="mb-3 inline-flex rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-stone-600">
            发送给产品和技术之前，先看这一段
          </div>
          <SectionTitle
            title="七、这份文档能不能直接拿去给产品和技术用？"
            desc="实话说，这份内容足够让大家知道方向变了，但还不够支撑团队直接进入稳定落地。它更像一份认知对齐文档，还不是一份执行文档。"
          />
          <div className="grid gap-5 md:grid-cols-2">
            {communicationGaps.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
                <h3 className="text-xl font-semibold text-stone-900">{item.title}</h3>
                <ul className="mt-4 space-y-2 text-stone-700">
                  {item.points.map((point) => (
                    <li key={point} className="leading-7">• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <SectionTitle
            title="八、正确的推进顺序，不是先改首页"
            desc="别一上来就做首页改版，那样大概率还是在用旧习惯解决新问题。更合理的顺序是先统一认知，再建立状态和规则骨架，最后才让界面来表达这些骨架。"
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
            title="九、如果引入记忆、代理、主动任务和自我进化，页面该怎么继续改"
            desc="这一步很关键。产品就不只是任务推进系统，而开始接近一个持续运行、可主动、可升级的任务运营系统。页面也不能再只讲‘AI 更懂你’，而要讲清楚系统是如何持续工作、如何协作、如何升级、如何被约束的。"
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
            title="十、这些能力加进来后，对产品和设计方向会带来什么改变"
            desc="这里不是在加功能点，而是在改设计对象。真正要被设计的，从页面和表单，变成记忆系统、主动机制、代理协作、信任边界和升级治理。"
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
            title="十一、如果要真正进入执行，至少还要补这几份新增产物"
            desc="原来那几份产物还不够。只要系统开始有主动任务、代理协作和能力升级，就必须补上进化治理和跨渠道连续性的设计文档。"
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
            这句话可以作为后续所有产品、设计、研发讨论的总纲。只要某个方案无法回答“系统是如何识别状态、吸收不确定性、给出建议、推进任务、允许纠偏、建立信任、承担边界，以及如何被持续校准和升级”的问题，那它本质上就还停留在旧范式。
          </p>
        </section>
      </div>
    </div>
  );
}
