export default function EmergencyOpsMap() {
  const stakeholders = [
    {
      title: '老板 / 商务层',
      subtitle: '决定是否进入、拿下项目',
      bullets: [
        '基于政府关系进入局方体系',
        '与应急管理层、街道管理层沟通方向与合作',
        '把项目从“机会”变成“落地任务”',
      ],
    },
    {
      title: '市场部 / 渠道运营层',
      subtitle: '把上层关系转成可执行协同',
      bullets: [
        '对接各地政府下级工作人员',
        '承接需求、推动协同、维持关系',
        '更像 G 端渠道运营，不是传统获客市场',
      ],
    },
    {
      title: '街道主任 / 管理人员',
      subtitle: '原本靠人工筛选、分派、跟进',
      bullets: [
        '判断哪些企业要重点关注',
        '把名单分给专家',
        '用管理逻辑推动街道治理',
      ],
    },
    {
      title: '专家',
      subtitle: '原本靠线下跑企业',
      bullets: [
        '接收名单并执行走访/跟进',
        '现在需要在线判断优先级与催报路径',
        '不现实要求专家自己形成完整运营思路',
      ],
    },
    {
      title: '系统 / 产品 / 产研',
      subtitle: '把管理逻辑产品化、流程化',
      bullets: [
        '把原来的人工筛选逻辑沉淀成系统规则',
        '把数据转成行动建议',
        '让专家和街道人员按系统指引执行',
      ],
    },
  ]

  const oldVsNew = [
    {
      type: '原来的线下模式',
      items: [
        '街道主任靠经验筛企业',
        '名单分给专家',
        '专家自己线下跑',
        '过程靠人盯，信息分散',
        '管理逻辑在人脑里，不在系统里',
      ],
    },
    {
      type: '现在的线上模式',
      items: [
        '系统沉淀企业状态和风险数据',
        '街道通过系统判断重点对象',
        '专家在系统内查看优先级与待办',
        '流程变成持续在线跟进',
        '真正难点不是“上线系统”，而是“把工作逻辑迁移进系统”',
      ],
    },
  ]

  const keyPoint = [
    '这里的运营，不是活动运营，也不是单纯用户运营。',
    '它更接近业务运营 + 流程运营 + 角色运营 + 政务协同运营。',
    '运营要理解老板、局方、街道、专家、企业这几层角色的真实工作方式。',
    '只有先把这些角色的目标、动作、决策逻辑梳理清楚，产研才知道该开发什么。',
    '所以在这个业务里，运营不是产研下游，而是业务方。',
  ]

  const roleOps = [
    {
      title: '1. 政务侧运营',
      desc: '理解局方与街道的管理目标，把他们原本靠人工完成的筛选、分派、督办逻辑抽出来。',
    },
    {
      title: '2. 专家侧运营',
      desc: '理解专家如何接任务、看优先级、催材料、推进闭环，让系统替专家做前置判断。',
    },
    {
      title: '3. 流程侧运营',
      desc: '把“什么时候该找谁、做什么、优先顺序是什么”变成稳定流程，而不是靠个人经验。',
    },
    {
      title: '4. 数据侧运营',
      desc: '把数据从展示层提升到行动层，数据不是给人看热闹，而是直接指向下一步动作。',
    },
    {
      title: '5. 需求侧运营',
      desc: '从真实场景里抽出问题、边界、例外和优先级，然后驱动产研开发。',
    },
  ]

  const dispute = [
    {
      side: '窄运营理解',
      points: [
        '运营只是配合使用和沟通',
        '产研按自己的节奏做产品',
        '运营主要做推动和反馈',
      ],
    },
    {
      side: '你真正想表达的运营',
      points: [
        '运营本身就是业务理解者',
        '运营需要吃透局方、街道、专家的工作逻辑',
        '运营从场景里抽象出需求，再驱动产研',
        '运营是业务方，不只是执行方',
      ],
    },
  ]

  const developmentChain = [
    '老板拿下方向与项目入口',
    '市场/渠道承接地方沟通',
    '运营理解局方与专家如何真正工作',
    '把管理逻辑拆成规则、状态、动作、优先级',
    '形成明确场景与需求',
    '产研再做系统功能开发',
    '系统反过来指导街道与专家执行',
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-10 md:px-10">
        <div className="mb-10">
          <div className="inline-flex rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-600 shadow-sm">
            应急管理业务梳理页
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">公司内的层级关系、工作迁移与“运营到底是什么”</h1>
          <p className="mt-4 max-w-4xl text-base md:text-lg leading-8 text-slate-600">
            这不是一个单纯的软件交付问题。真正的问题是：原本在线下、靠人脑和经验运转的街道管理逻辑与专家执行逻辑，如何被运营理解、抽象，再驱动系统化表达。这里的运营，不是窄义运营，而是业务运营与场景运营的核心承接者。
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-5">一、公司内外的关系层级</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {stakeholders.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                <div className="text-lg font-semibold">{item.title}</div>
                <div className="mt-1 text-sm text-slate-500">{item.subtitle}</div>
                <div className="mt-4 space-y-2 text-sm leading-6 text-slate-700">
                  {item.bullets.map((b) => (
                    <div key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400 flex-none" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-semibold mb-6">二、真正发生的变化：不是“系统上线”，而是“工作方式迁移”</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {oldVsNew.map((col) => (
              <div key={col.type} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-lg font-semibold">{col.type}</div>
                <div className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
                  {col.items.map((item) => (
                    <div key={item} className="rounded-xl bg-white px-4 py-3 border border-slate-200">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-5">三、这里的运营到底是什么</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {roleOps.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200">
                <div className="text-base font-semibold leading-6">{item.title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl bg-slate-900 text-white p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">四、核心判断</h2>
          <div className="space-y-4 text-sm md:text-base leading-8 text-slate-200">
            {keyPoint.map((item) => (
              <div key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-white flex-none" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-5">五、公司内部争议，真正的分歧点在哪里</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {dispute.map((item) => (
              <div key={item.side} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="text-lg font-semibold">{item.side}</div>
                <div className="mt-4 space-y-3">
                  {item.points.map((p) => (
                    <div key={p} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-semibold mb-6">六、正确的业务驱动链路</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {developmentChain.map((item, index) => (
              <div key={item} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-5 min-h-[120px]">
                <div className="text-xs font-medium text-slate-400">STEP {index + 1}</div>
                <div className="mt-3 text-sm leading-7 text-slate-800">{item}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-amber-50 border border-amber-200 p-5 text-sm leading-7 text-amber-900">
            关键不是“运营去不去驱动产研”，而是：谁最先理解真实业务，谁就应该成为需求定义者。在这个业务里，如果运营真正吃透了局方、街道、专家三层工作逻辑，它就天然应该成为产研的业务方。
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-semibold mb-6">七、最终一句话</h2>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-base md:text-lg leading-8 text-slate-800">
            这类应急管理业务里，真正难的不是把流程搬到线上，而是先有人把“管理逻辑、执行逻辑、催办逻辑、优先级逻辑”理解清楚。谁能把这些逻辑抽出来，谁就不是普通运营，而是在承担业务系统设计者的角色。
          </div>
        </section>
      </div>
    </div>
  )
}
