import React, { useMemo, useState } from "react";
import {
  ArrowDownTrayIcon,
  ArrowLeftIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftRightIcon,
  ChevronRightIcon,
  ClipboardDocumentListIcon,
  ClockIcon,
  CreditCardIcon,
  DocumentTextIcon,
  IdentificationIcon,
  LinkIcon,
  MagnifyingGlassIcon,
  PaperClipIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  Squares2X2Icon,
  UserCircleIcon,
  UserGroupIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

type Item = {
  id: string;
  name: string;
  meta: string;
  shareable?: boolean;
};

type Category = {
  id: string;
  title: string;
  count: string;
  desc: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  items: Item[];
};

type UpdateEvent = {
  title: string;
  meta: string;
  source: string;
  related?: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  tag: string;
  targetCustomerId?: string;
};

type CustomerDetail = {
  id: string;
  name: string;
  status: string;
  source: string;
  summary: string;
  contact: string;
  updatedAt: string;
  contracts: string[];
  invoices: string[];
  contacts: string[];
  timeline: string[];
};

const categories: Category[] = [
  {
    id: "base",
    title: "基础资料",
    count: "18 项",
    desc: "执照、抬头、地址、联系人",
    icon: IdentificationIcon,
    items: [
      { id: "license", name: "营业执照（最新版）", meta: "PDF · 2026-04-01 更新", shareable: true },
      { id: "invoice", name: "公司开票抬头", meta: "已确认 · 税号/开户地址" },
      { id: "contact", name: "企业联系人", meta: "4 人 · 法人/财务/对接人" },
      { id: "pack", name: "默认对外资料包", meta: "执照 + 抬头 + 银行信息" },
    ],
  },
  {
    id: "customer",
    title: "客户档案",
    count: "31 个",
    desc: "客户主体、联系人、合作状态",
    icon: BuildingOffice2Icon,
    items: [
      { id: "cu1", name: "杭州木川科技", meta: "由客户合同自动创建 · 1 份合同 / 2 张票据" },
      { id: "cu2", name: "宁波森禾贸易", meta: "已关联联系人与补充协议" },
      { id: "cu3", name: "义乌启凡供应链", meta: "已关联报价单与回款记录" },
      { id: "cu4", name: "杭州云帆电商", meta: "最近新增合作机会" },
    ],
  },
  {
    id: "employee",
    title: "员工档案",
    count: "34 份",
    desc: "劳动合同、入职文件、绩效材料",
    icon: UserGroupIcon,
    items: [
      { id: "e1", name: "张敏劳动合同", meta: "PDF · 2026-03-18 签署" },
      { id: "e2", name: "陈浩入职资料", meta: "3 份附件 · 身份证/简历/offer" },
      { id: "e3", name: "2026 Q1 绩效结果", meta: "XLSX · 2026-03-31 更新" },
      { id: "e4", name: "员工档案模板", meta: "DOCX · 最近常用" },
    ],
  },
  {
    id: "resume",
    title: "招聘简历",
    count: "19 份",
    desc: "候选人简历、面试记录、offer",
    icon: UsersIcon,
    items: [
      { id: "r1", name: "销售岗位简历合集", meta: "本周新增 4 份" },
      { id: "r2", name: "运营岗位面试记录", meta: "DOCX · 2026-03-30" },
      { id: "r3", name: "候选人 offer 模板", meta: "DOCX · 最近使用" },
      { id: "r4", name: "前端开发简历-李想", meta: "PDF · 2026-03-28" },
    ],
  },
  {
    id: "invoiceDoc",
    title: "财税票据",
    count: "42 份",
    desc: "发票、回单、报税相关票据",
    icon: DocumentTextIcon,
    items: [
      { id: "i1", name: "3 月进项发票汇总", meta: "12 张 · 2026-04-01 整理" },
      { id: "i2", name: "3 月销项发票汇总", meta: "9 张 · 2026-04-01 整理" },
      { id: "i3", name: "银行回单-招商银行", meta: "PDF · 2026-03-31" },
      { id: "i4", name: "报税回执", meta: "PDF · 2026-03-15" },
    ],
  },
  {
    id: "qualification",
    title: "资质证照",
    count: "9 份",
    desc: "许可证、资质证书、备案文件",
    icon: ShieldCheckIcon,
    items: [
      { id: "q1", name: "食品经营许可证", meta: "PDF · 2026-02-12 更新" },
      { id: "q2", name: "软件著作权证书", meta: "PDF · 2025-11-08" },
      { id: "q3", name: "商标注册证", meta: "PDF · 2025-09-18" },
      { id: "q4", name: "备案信息", meta: "PDF · 最近常发" },
    ],
  },
  {
    id: "bank",
    title: "银行账户",
    count: "6 项",
    desc: "开户信息、收款账户、回单",
    icon: CreditCardIcon,
    items: [
      { id: "b1", name: "招商银行基本户", meta: "开户地址/账号/联行号" },
      { id: "b2", name: "支付宝企业账户", meta: "收款信息已归档" },
      { id: "b3", name: "工商银行一般户", meta: "PDF · 2026-03-01 更新" },
      { id: "b4", name: "默认收款信息", meta: "最近发给客户 3 次" },
    ],
  },
  {
    id: "policy",
    title: "制度文档",
    count: "12 份",
    desc: "政策制度、流程文档、通知模板",
    icon: ClipboardDocumentListIcon,
    items: [
      { id: "p1", name: "绩效规则 2026 版", meta: "DOCX · 今日上传" },
      { id: "p2", name: "请假审批流程", meta: "PDF · 2026-03-27 更新" },
      { id: "p3", name: "员工手册", meta: "PDF · 2026-01-10" },
      { id: "p4", name: "通知模板合集", meta: "3 个模板 · 最近使用" },
    ],
  },
];

const customerDetails: Record<string, CustomerDetail> = {
  cu1: {
    id: "cu1",
    name: "杭州木川科技",
    status: "合作中",
    source: "由合作伙伴分享合同自动创建",
    summary: "AI 已沉淀客户主体、1 份合同、2 张票据和 1 位联系人。",
    contact: "王经理 · 138****6621",
    updatedAt: "今天 16:08",
    contracts: ["杭州木川科技合作合同"],
    invoices: ["3 月进项发票汇总", "3 月销项发票汇总"],
    contacts: ["王经理（采购）"],
    timeline: ["合作伙伴分享合同", "AI 创建客户档案", "AI 识别并关联票据"],
  },
  cu2: {
    id: "cu2",
    name: "宁波森禾贸易",
    status: "跟进中",
    source: "由补充协议与联系人资料整理生成",
    summary: "已沉淀 1 份补充协议和 2 位联系人。",
    contact: "陈总 · 137****8119",
    updatedAt: "昨天 14:22",
    contracts: ["宁波森禾贸易补充协议"],
    invoices: [],
    contacts: ["陈总", "财务-刘会计"],
    timeline: ["群内补充联系人资料", "AI 合并已有客户档案"],
  },
  cu3: {
    id: "cu3",
    name: "义乌启凡供应链",
    status: "合作中",
    source: "由报价单与回款记录整理生成",
    summary: "已沉淀报价单和 1 条回款记录。",
    contact: "李经理 · 136****3382",
    updatedAt: "3 月 30 日",
    contracts: ["义乌启凡供应链报价单"],
    invoices: ["回款记录 1 条"],
    contacts: ["李经理"],
    timeline: ["AI 识别报价单", "AI 归集回款记录"],
  },
  cu4: {
    id: "cu4",
    name: "杭州云帆电商",
    status: "潜在客户",
    source: "由最近新增合作机会整理生成",
    summary: "当前沉淀为合作机会，待补充正式资料。",
    contact: "赵女士 · 135****2901",
    updatedAt: "3 月 28 日",
    contracts: [],
    invoices: [],
    contacts: ["赵女士"],
    timeline: ["新增合作机会", "待补充正式资料"],
  },
};

const recentUpdates: UpdateEvent[] = [
  {
    title: "已创建客户档案：杭州木川科技",
    meta: "客户档案 · 刚刚创建",
    source: "来自合作伙伴分享合同",
    related: ["关联合同：杭州木川科技合作合同"],
    icon: BuildingOffice2Icon,
    tag: "新建客户",
    targetCustomerId: "cu1",
  },
  {
    title: "营业执照（最新版）",
    meta: "基础资料 · 今天更新",
    source: "来自企微群资料",
    related: ["更新主体信息"],
    icon: PaperClipIcon,
    tag: "资料更新",
  },
  {
    title: "3 月进项发票汇总",
    meta: "财税票据 · 今日整理",
    source: "来自客户分享票据图片",
    related: ["关联客户：杭州木川科技"],
    icon: DocumentTextIcon,
    tag: "已整理",
    targetCustomerId: "cu1",
  },
  {
    title: "销售岗位简历合集",
    meta: "招聘简历 · 本周新增 4 份",
    source: "来自群内文件",
    related: ["归入招聘简历"],
    icon: UsersIcon,
    tag: "已整理",
  },
  {
    title: "绩效规则 2026 版",
    meta: "制度文档 · 今日上传",
    source: "来自后台整理",
    related: ["归入制度文档"],
    icon: ClipboardDocumentListIcon,
    tag: "已整理",
  },
];

const addFlowSteps = ["拍摄/导入", "识别", "自动归档"];

const bottomNav = [
  { label: "对话", icon: ChatBubbleLeftRightIcon },
  { label: "智能体", icon: SparklesIcon },
  { label: "服务", icon: Squares2X2Icon },
  { label: "企业档案", icon: BuildingOffice2Icon },
  { label: "我的", icon: UserCircleIcon },
];

function SectionTitle({ title, right }: { title: string; right?: string }) {
  return (
    <div className="flex items-center justify-between mb-2.5">
      <div className="text-[17px] font-bold text-slate-900">{title}</div>
      {right ? <button className="text-[12px] text-[#2d7dff] font-medium">{right}</button> : null}
    </div>
  );
}

function LicenseImagePreview() {
  return (
    <div className="rounded-[16px] border border-[#dfd6b4] bg-[#f7f1dc] p-4 relative overflow-hidden">
      <div className="absolute right-4 top-4 w-14 h-14 rounded-full border-2 border-[#d9534f] text-[#d9534f] text-[10px] flex items-center justify-center rotate-[-18deg] opacity-80">
        已归档
      </div>
      <div className="text-center text-[16px] font-bold text-[#5b4d2d]">营业执照</div>
      <div className="text-center text-[11px] text-[#7a6b47] mt-1">企业法人营业执照</div>
      <div className="mt-4 space-y-2 text-[11px] text-[#5b4d2d]">
        <div className="grid grid-cols-[68px,1fr] gap-2"><span className="text-[#8a7d5c]">名称</span><span>杭州云起互动科技有限公司</span></div>
        <div className="grid grid-cols-[68px,1fr] gap-2"><span className="text-[#8a7d5c]">统一社会信用代码</span><span>9133010XXXXXXX21A</span></div>
        <div className="grid grid-cols-[68px,1fr] gap-2"><span className="text-[#8a7d5c]">法定代表人</span><span>王晨</span></div>
        <div className="grid grid-cols-[68px,1fr] gap-2"><span className="text-[#8a7d5c]">住所</span><span>杭州市滨江区江南大道 88 号</span></div>
        <div className="grid grid-cols-[68px,1fr] gap-2"><span className="text-[#8a7d5c]">成立日期</span><span>2019-06-18</span></div>
      </div>
      <div className="mt-4 h-[1px] bg-[#d9cfaa]" />
      <div className="mt-3 text-[10px] text-[#8a7d5c]">副本 · 模拟预览</div>
    </div>
  );
}

function CategoryGrid({ onOpenCategory }: { onOpenCategory: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {categories.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onOpenCategory(item.id)}
            className="rounded-[14px] border border-slate-200 bg-white p-3 text-left"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="w-8 h-8 rounded-[10px] bg-[#f5f8ff] text-[#2d7dff] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="rounded-full bg-[#eef4ff] px-2 py-0.5 text-[10px] font-medium text-[#2d7dff] shrink-0">
                {item.count}
              </div>
            </div>
            <div className="mt-2 text-[14px] font-semibold leading-5">{item.title}</div>
            <div className="mt-1 text-[11px] text-slate-500 leading-4 line-clamp-2">{item.desc}</div>
          </button>
        );
      })}
    </div>
  );
}

function UpdatedList({ limit, onOpenCustomer }: { limit?: number; onOpenCustomer?: (id: string) => void }) {
  const items = typeof limit === "number" ? recentUpdates.slice(0, limit) : recentUpdates;

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const Icon = item.icon;
        const tagClass =
          item.tag === "新建客户"
            ? "bg-[#fff4e8] text-[#f08c2e]"
            : item.tag === "资料更新"
              ? "bg-[#ecfdf3] text-[#16a34a]"
              : "bg-[#eef4ff] text-[#2d7dff]";

        return (
          <button
            key={item.title}
            onClick={() => item.targetCustomerId && onOpenCustomer ? onOpenCustomer(item.targetCustomerId) : undefined}
            className="w-full rounded-[14px] border border-slate-200 bg-white px-3 py-2.5 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-8 h-8 rounded-[10px] bg-[#f5f8ff] text-[#2d7dff] flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="text-[13px] font-semibold leading-5">{item.title}</div>
                  <div className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${tagClass}`}>{item.tag}</div>
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 leading-4">{item.meta}</div>
                <div className="mt-1 inline-flex rounded-full bg-[#f5f8ff] px-2 py-0.5 text-[10px] font-medium text-[#2d7dff]">
                  {item.source}
                </div>
                {item.related?.length ? (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {item.related.map((rel) => (
                      <div key={rel} className="rounded-full bg-[#f8fafc] px-2 py-0.5 text-[10px] font-medium text-slate-500">
                        {rel}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
            <ClockIcon className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        );
      })}
    </div>
  );
}

function SearchView({
  query,
  setQuery,
  results,
  onBack,
  onOpenCategory,
  onOpenLicense,
  onOpenCustomer,
}: {
  query: string;
  setQuery: (value: string) => void;
  results: Array<Item & { categoryId: string; categoryTitle: string; icon: Category["icon"] }>;
  onBack: () => void;
  onOpenCategory: (id: string) => void;
  onOpenLicense: () => void;
  onOpenCustomer: (id: string) => void;
}) {
  const grouped = useMemo(() => {
    return results.reduce<Record<string, typeof results>>((acc, item) => {
      if (!acc[item.categoryTitle]) acc[item.categoryTitle] = [];
      acc[item.categoryTitle].push(item);
      return acc;
    }, {});
  }, [results]);

  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div className="flex-1 flex items-center gap-2.5 rounded-[14px] bg-white border border-slate-200 px-3 h-10">
          <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent outline-none text-[14px]"
            placeholder="搜索客户、合同、资料"
          />
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
        <SectionTitle title="搜索结果" right={`${results.length} 条`} />
        {results.length === 0 ? (
          <div className="text-[12px] text-slate-400 py-8 text-center">没有找到相关内容</div>
        ) : (
          <div className="space-y-3">
            {Object.entries(grouped).map(([group, items]) => (
              <div key={group}>
                <div className="text-[12px] font-semibold text-slate-500 mb-2">{group}</div>
                <div className="space-y-2">
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => (item.shareable ? onOpenLicense() : item.categoryId === "customer" ? onOpenCustomer(item.id) : onOpenCategory(item.categoryId))}
                        className="w-full rounded-[14px] border border-slate-200 bg-white px-3 py-2.5 flex items-center justify-between gap-3 text-left"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-[10px] bg-[#f5f8ff] text-[#2d7dff] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13px] font-semibold leading-5">{item.name}</div>
                            <div className="mt-0.5 text-[11px] text-slate-500 leading-4">{item.meta}</div>
                          </div>
                        </div>
                        <div className="text-[12px] font-medium text-[#2d7dff] shrink-0">查看</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function AddMaterialFlow({
  step,
  setStep,
  onBack,
  onComplete,
}: {
  step: number;
  setStep: (step: number) => void;
  onBack: () => void;
  onComplete: () => void;
}) {
  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div>
          <div className="text-[22px] font-bold leading-6">新增资料</div>
          <div className="text-[12px] text-slate-500 mt-0.5">拍摄识别并自动归档</div>
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
        <div className="flex items-center gap-2">
          {addFlowSteps.map((item, index) => (
            <div key={item} className="flex-1 flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full text-[11px] flex items-center justify-center font-semibold ${step >= index + 1 ? "bg-[#2d7dff] text-white" : "bg-[#eef2f7] text-slate-500"}`}>
                {index + 1}
              </div>
              <div className={`text-[11px] ${step >= index + 1 ? "text-slate-900 font-medium" : "text-slate-400"}`}>{item}</div>
            </div>
          ))}
        </div>
      </section>

      {step === 1 ? (
        <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
          <SectionTitle title="拍摄/导入" />
          <div className="rounded-[16px] border border-dashed border-slate-300 bg-[#fafcff] h-[200px] flex flex-col items-center justify-center text-center px-6">
            <div className="w-12 h-12 rounded-full bg-[#eef4ff] text-[#2d7dff] flex items-center justify-center font-bold text-[11px]">扫描</div>
            <div className="mt-3 text-[14px] font-semibold">拍摄或导入资料</div>
            <div className="mt-1 text-[11px] text-slate-500 leading-4">支持合同、营业执照、票据等自动识别</div>
          </div>
          <button onClick={() => setStep(2)} className="mt-3 w-full h-11 rounded-[14px] bg-[#2d7dff] text-white font-semibold text-[14px]">
            开始识别
          </button>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
          <SectionTitle title="识别结果" />
          <div className="mb-2 rounded-[12px] bg-[#f5f8ff] px-3 py-2 text-[11px] text-[#2d7dff] font-medium">本次识别为：营业执照（AI 自动判断）</div>
          <div className="rounded-[14px] border border-slate-200 bg-[#fafcff] p-3 space-y-2 text-[12px]">
            <div className="grid grid-cols-[74px,1fr] gap-2"><span className="text-slate-400">企业名称</span><span>杭州云起互动科技有限公司</span></div>
            <div className="grid grid-cols-[74px,1fr] gap-2"><span className="text-slate-400">统一代码</span><span>9133010XXXXXXX21A</span></div>
            <div className="grid grid-cols-[74px,1fr] gap-2"><span className="text-slate-400">注册地址</span><span>杭州市滨江区江南大道 88 号</span></div>
            <div className="grid grid-cols-[74px,1fr] gap-2"><span className="text-slate-400">法定代表人</span><span>王晨</span></div>
          </div>
          <button onClick={() => setStep(3)} className="mt-3 w-full h-11 rounded-[14px] bg-[#2d7dff] text-white font-semibold text-[14px]">
            下一步
          </button>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
          <SectionTitle title="自动归档" />
          <div className="rounded-[14px] border border-slate-200 bg-[#fafcff] p-3">
            <div className="text-[14px] font-semibold">已自动归入：基础资料</div>
            <div className="mt-1 text-[11px] text-slate-500">AI 已完成识别分类，后续也可继续调整归档位置</div>
          </div>
          <button onClick={onComplete} className="mt-3 w-full h-11 rounded-[14px] bg-[#2d7dff] text-white font-semibold text-[14px]">
            完成入档
          </button>
        </section>
      ) : null}
    </>
  );
}

function ShareRecipientPreview({
  authorized,
  onAuthorize,
  onBack,
}: {
  authorized: boolean;
  onAuthorize: () => void;
  onBack: () => void;
}) {
  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div>
          <div className="text-[22px] font-bold leading-6">企业资料分享</div>
          <div className="text-[12px] text-slate-500 mt-0.5">小程序打开页</div>
        </div>
      </div>

      {!authorized ? (
        <section className="bg-white rounded-[18px] p-4 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
          <div className="text-[16px] font-semibold">微信授权后查看资料</div>
          <div className="mt-1 text-[12px] text-slate-500 leading-5">授权后可查看营业执照，并保存图片</div>
          <button onClick={onAuthorize} className="mt-4 w-full h-11 rounded-[14px] bg-[#2d7dff] text-white font-semibold text-[14px]">
            微信授权查看
          </button>
        </section>
      ) : (
        <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
          <div className="text-[18px] font-bold">杭州云起互动科技有限公司</div>
          <div className="text-[12px] text-slate-500 mt-0.5">营业执照</div>
          <div className="mt-3">
            <LicenseImagePreview />
          </div>
          <button className="mt-3 w-full h-11 rounded-[14px] border border-slate-200 bg-white text-slate-900 font-semibold text-[14px] flex items-center justify-center gap-2">
            <ArrowDownTrayIcon className="w-4 h-4" />
            保存图片
          </button>
        </section>
      )}
    </>
  );
}

function LicenseDetail({ onBack, onGenerateShare }: { onBack: () => void; onGenerateShare: () => void }) {
  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="text-[22px] font-bold leading-6">营业执照</div>
          <div className="text-[12px] text-slate-500 mt-0.5">基础资料 · 2026-04-01 更新</div>
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
        <SectionTitle title="资料内容" />
        <LicenseImagePreview />
      </section>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
        <button
          onClick={onGenerateShare}
          className="w-full h-[46px] rounded-[14px] bg-[#2d7dff] text-white font-semibold text-[14px] shadow-sm flex items-center justify-center gap-2"
        >
          <LinkIcon className="w-4 h-4" />
          生成小程序分享链接
        </button>
        <div className="mt-2 text-[11px] text-slate-400 px-1">保存图片</div>
      </section>
    </>
  );
}

function RecentUpdatesPage({ onBack, onOpenCustomer }: { onBack: () => void; onOpenCustomer: (id: string) => void }) {
  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="text-[22px] font-bold leading-6">最近更新</div>
          <div className="text-[12px] text-slate-500 mt-0.5">最近进入企业档案的新内容和新对象</div>
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
        <UpdatedList onOpenCustomer={onOpenCustomer} />
      </section>
    </>
  );
}

function CustomerDetailPage({ customer, onBack }: { customer: CustomerDetail; onBack: () => void }) {
  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="text-[22px] font-bold leading-6">{customer.name}</div>
          <div className="text-[12px] text-slate-500 mt-0.5">{customer.status} · {customer.updatedAt}</div>
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
        <SectionTitle title="客户概览" />
        <div className="rounded-[14px] border border-slate-200 bg-[#fafcff] p-3">
          <div className="text-[14px] font-semibold">{customer.summary}</div>
          <div className="mt-2 text-[11px] text-slate-500">来源：{customer.source}</div>
          <div className="mt-1 text-[11px] text-slate-500">联系人：{customer.contact}</div>
        </div>
      </section>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
        <SectionTitle title="关联资料" />
        <div className="space-y-2.5">
          {customer.contracts.map((name) => (
            <div key={name} className="rounded-[14px] border border-slate-200 bg-white px-3 py-2.5">
              <div className="text-[13px] font-semibold">{name}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">合同</div>
            </div>
          ))}
          {customer.invoices.map((name) => (
            <div key={name} className="rounded-[14px] border border-slate-200 bg-white px-3 py-2.5">
              <div className="text-[13px] font-semibold">{name}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">票据 / 回款</div>
            </div>
          ))}
          {customer.contacts.map((name) => (
            <div key={name} className="rounded-[14px] border border-slate-200 bg-white px-3 py-2.5">
              <div className="text-[13px] font-semibold">{name}</div>
              <div className="mt-0.5 text-[11px] text-slate-500">联系人</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
        <SectionTitle title="形成过程" />
        <div className="space-y-2">
          {customer.timeline.map((line) => (
            <div key={line} className="rounded-[14px] border border-slate-200 bg-white px-3 py-2.5 text-[12px] text-slate-600">
              {line}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function CategoryDetail({
  category,
  onBack,
  onOpenLicense,
  onOpenCustomer,
}: {
  category: Category;
  onBack: () => void;
  onOpenLicense: () => void;
  onOpenCustomer: (id: string) => void;
}) {
  const Icon = category.icon;
  const isCustomerCategory = category.id === "customer";

  const customerChips: Record<string, string[]> = {
    cu1: ["合同 1 份", "票据 2 张", "联系人 1 位"],
    cu2: ["补充协议 1 份", "联系人 2 位"],
    cu3: ["报价单 1 份", "回款记录 1 条"],
    cu4: ["合作机会 1 条"],
  };

  return (
    <>
      <div className="flex items-center gap-2 mb-3 mt-2">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600"
        >
          <ArrowLeftIcon className="w-4 h-4" />
        </button>
        <div className="min-w-0">
          <div className="text-[22px] font-bold leading-6">{category.title}</div>
          <div className="text-[12px] text-slate-500 mt-0.5">{category.count} · {category.desc}</div>
        </div>
      </div>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
        <div className="flex items-center gap-3 rounded-[14px] bg-[#f7faff] border border-slate-200 px-3 h-10">
          <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="text-[13px] text-slate-400">搜索 {category.title} 里的内容</div>
        </div>
      </section>

      <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
        <SectionTitle title={isCustomerCategory ? "客户列表" : "列表"} />
        <div className="space-y-2.5">
          {category.items.map((item) => (
            <button
              key={item.id}
              onClick={() => (item.shareable ? onOpenLicense() : isCustomerCategory ? onOpenCustomer(item.id) : undefined)}
              className="w-full rounded-[16px] border border-slate-200 bg-white px-3 py-3 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-start gap-3 min-w-0 w-full">
                <div className="w-8 h-8 rounded-[10px] bg-[#f5f8ff] text-[#2d7dff] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 w-full">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="text-[14px] font-semibold leading-5">{item.name}</div>
                    {item.shareable ? (
                      <div className="rounded-full bg-[#eef4ff] px-2 py-0.5 text-[10px] font-medium text-[#2d7dff]">支持分享</div>
                    ) : null}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500 leading-4">{item.meta}</div>
                  {isCustomerCategory && customerChips[item.id] ? (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {customerChips[item.id].map((chip) => (
                        <div key={chip} className="rounded-full bg-[#f8fafc] px-2 py-0.5 text-[10px] font-medium text-slate-500">
                          {chip}
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              <ChevronRightIcon className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default function EnterpriseContextDemo() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [view, setView] = useState<"home" | "search" | "add" | "license" | "sharePreview" | "recentUpdates" | "category" | "customerDetail">("home");
  const [searchQuery, setSearchQuery] = useState("木川");
  const [addStep, setAddStep] = useState(1);
  const [shareAuthorized, setShareAuthorized] = useState(false);

  const selectedCategory = useMemo(
    () => categories.find((item) => item.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  const selectedCustomer = useMemo(
    () => (selectedCustomerId ? customerDetails[selectedCustomerId] || null : null),
    [selectedCustomerId]
  );

  const allDocuments = useMemo(
    () =>
      categories.flatMap((category) =>
        category.items.map((item) => ({
          ...item,
          categoryId: category.id,
          categoryTitle: category.title,
          icon: category.icon,
        }))
      ),
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return [];
    return allDocuments.filter((item) => item.name.includes(q) || item.meta.includes(q) || item.categoryTitle.includes(q));
  }, [allDocuments, searchQuery]);

  const openSearch = () => {
    setSearchQuery("木川");
    setView("search");
  };

  const openAddFlow = () => {
    setAddStep(1);
    setView("add");
  };

  const openLicense = () => setView("license");

  const openCustomer = (id: string) => {
    setSelectedCustomerId(id);
    setView("customerDetail");
  };

  const openRecentUpdates = () => setView("recentUpdates");

  const openSharePreview = () => {
    setShareAuthorized(false);
    setView("sharePreview");
  };

  return (
    <div className="min-h-screen bg-[#e9eef6] flex items-start justify-center p-6 text-slate-900">
      <div className="w-[390px] h-[844px] rounded-[42px] border-[10px] border-black bg-[#f4f7fb] shadow-2xl overflow-hidden relative">
        <div className="h-7 px-6 pt-3 flex items-center justify-between text-[11px] font-semibold text-slate-900">
          <span>16:01</span>
          <div className="w-3 h-3 rounded-full border border-slate-800" />
          <span>44%</span>
        </div>

        <div className="absolute top-[14px] left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-full opacity-95 z-10" />

        <div className="h-full pt-10 pb-24 overflow-y-auto px-3.5" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {view === "search" ? (
            <SearchView
              query={searchQuery}
              setQuery={setSearchQuery}
              results={searchResults}
              onBack={() => setView("home")}
              onOpenCategory={(categoryId) => {
                setSelectedCategoryId(categoryId);
                setView("category");
              }}
              onOpenLicense={openLicense}
              onOpenCustomer={openCustomer}
            />
          ) : view === "add" ? (
            <AddMaterialFlow
              step={addStep}
              setStep={setAddStep}
              onBack={() => setView("home")}
              onComplete={() => {
                setSelectedCategoryId("base");
                setView("category");
              }}
            />
          ) : view === "license" ? (
            <LicenseDetail onBack={() => setView("category")} onGenerateShare={openSharePreview} />
          ) : view === "sharePreview" ? (
            <ShareRecipientPreview authorized={shareAuthorized} onAuthorize={() => setShareAuthorized(true)} onBack={() => setView("license")} />
          ) : view === "recentUpdates" ? (
            <RecentUpdatesPage onBack={() => setView("home")} onOpenCustomer={openCustomer} />
          ) : view === "customerDetail" && selectedCustomer ? (
            <CustomerDetailPage customer={selectedCustomer} onBack={() => setView("home")} />
          ) : view === "category" && selectedCategory ? (
            <CategoryDetail
              category={selectedCategory}
              onBack={() => {
                setSelectedCategoryId(null);
                setView("home");
              }}
              onOpenLicense={openLicense}
              onOpenCustomer={openCustomer}
            />
          ) : (
            <>
              <div className="flex items-center justify-between mt-2 mb-3">
                <div>
                  <h1 className="text-[24px] font-bold tracking-tight">企业档案</h1>
                  <div className="text-[12px] text-slate-500 mt-0.5">杭州云起互动科技有限公司</div>
                </div>
              </div>

              <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-4">
                <div className="flex gap-2">
                  <button
                    onClick={openSearch}
                    className="flex-1 flex items-center gap-2.5 rounded-[14px] bg-[#f7faff] border border-slate-200 px-3 h-10 text-left"
                  >
                    <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="text-[13px] text-slate-400 truncate">搜索企业、客户、合同、简历</div>
                  </button>
                  <button
                    onClick={openAddFlow}
                    className="shrink-0 h-10 px-3 rounded-[14px] bg-[#2d7dff] text-white text-[13px] font-semibold flex items-center gap-1.5"
                  >
                    <QrCodeIcon className="w-4 h-4" />
                    新增资料
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-3">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="text-[17px] font-bold text-slate-900">最近更新</div>
                  <button onClick={openRecentUpdates} className="text-[12px] text-[#2d7dff] font-medium">查看全部</button>
                </div>
                <UpdatedList limit={1} onOpenCustomer={openCustomer} />
              </section>

              <section className="bg-white rounded-[18px] p-3 border border-slate-100 shadow-[0_10px_22px_rgba(26,43,73,0.06)] mb-8">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="text-[17px] font-bold text-slate-900">全部档案</div>
                </div>
                <CategoryGrid
                  onOpenCategory={(id) => {
                    setSelectedCategoryId(id);
                    setView("category");
                  }}
                />
              </section>
            </>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/96 backdrop-blur-xl border-t border-slate-200 px-2 pt-2 pb-5">
          <div className="grid grid-cols-5 gap-1">
            {bottomNav.map((item) => {
              const active = item.label === "企业档案";
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center justify-center gap-1 py-1.5">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${active ? "bg-[#eaf2ff] text-[#2d7dff]" : "text-slate-400"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className={`text-[11px] ${active ? "text-[#2d7dff] font-semibold" : "text-slate-400"}`}>{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
