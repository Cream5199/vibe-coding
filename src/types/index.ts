/** 报销类型 */
export type ReimburseType = '出差' | '活动' | '采购' | '客户拜访'

/** 资料包状态（存储 key） */
export type PackageStatusKey = 'draft' | 'needs_review' | 'generated'

/** 资料包状态（展示文案） */
export type PackageStatusLabel = '待整理' | '待确认' | '已生成'

/** 费用条目状态（存储 key） */
export type ItemStatus = 'normal' | 'needs_review' | 'abnormal'

/** 费用条目状态（展示文案） */
export type ItemStatusLabel = '正常' | '需确认' | '异常'

/** 费用分类 */
export type ExpenseCategory =
  | '交通费'
  | '住宿费'
  | '餐饮费'
  | '办公用品'
  | '业务招待费'
  | '活动物料'
  | '其他'

/** 资料包（含费用明细，localStorage 单一数据源） */
export interface ExpensePackage {
  id: string
  name: string
  type: ReimburseType
  dateRange: string
  owner: string
  description?: string
  expenses: ExpenseItem[]
  status: PackageStatusKey
  createdAt: string
  updatedAt: string
}

/** 票据 / 订单卡片（由费用条目映射） */
export interface ReceiptItem {
  id: string
  name: string
  amount: number
  date: string
  source: string
  category: ExpenseCategory
  imageData?: string
}

/** 费用条目 */
export interface ExpenseItem {
  id: string
  name: string
  amount: number
  date: string
  category: ExpenseCategory
  purpose: string
  note?: string
  hasInvoice: boolean
  source?: string
  imageData?: string
  status: ItemStatus
  createdAt: string
}

/** 费用状态筛选（Tab / AI 色块联动） */
export type ExpenseStatusFilter =
  | 'all'
  | 'normal'
  | 'needs_review'
  | 'abnormal'
  | 'missing_invoice'

/** 分类汇总行 */
export interface CategorySummary {
  category: ExpenseCategory
  amount: number
  count: number
  status: ItemStatusLabel
}

/** 提醒项 */
export interface AlertItem {
  id: string
  type: 'warning' | 'risk'
  message: string
}

/** 新建资料包表单 */
export interface CreatePackageFormData {
  name: string
  type: ReimburseType
  dateRange: string
  owner: string
  description: string
}

/** 资料包统计（左下整理结果区） */
export interface PackageStats {
  normal: number
  needsReview: number
  abnormal: number
  missingInvoice: number
}

/** 资料包列表摘要（派生，便于卡片展示） */
export interface PackageSummary {
  totalAmount: number
  itemCount: number
  missingReceiptCount: number
  statusLabel: PackageStatusLabel
}
