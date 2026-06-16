/** 报销类型 */
export type ReimburseType = '出差' | '活动' | '采购' | '客户拜访'

/** 资料包状态 */
export type PackageStatus = '待整理' | '待确认' | '已生成'

/** 费用条目状态 */
export type ExpenseStatus = '已识别' | '需确认' | '异常' | '缺失发票'

/** 费用分类 */
export type ExpenseCategory =
  | '交通费'
  | '住宿费'
  | '餐饮费'
  | '办公用品'
  | '业务招待费'

/** 资料包摘要（列表页） */
export interface ExpensePackage {
  id: string
  name: string
  type: ReimburseType
  dateRange: string
  totalAmount: number
  itemCount: number
  missingReceiptCount: number
  status: PackageStatus
  claimant?: string
  description?: string
}

/** 票据 / 订单卡片 */
export interface ReceiptItem {
  id: string
  name: string
  amount: number
  date: string
  source: string
  category: ExpenseCategory
}

/** 费用条目 */
export interface ExpenseItem {
  id: string
  name: string
  amount: number
  date: string
  category: ExpenseCategory
  status: ExpenseStatus
  hasInvoice: boolean
  purpose?: string
  note?: string
}

/** 分类汇总行 */
export interface CategorySummary {
  category: ExpenseCategory
  amount: number
  count: number
  status: '正常' | '需确认' | '异常'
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
  claimant: string
  description: string
}

/** AI 整理统计 */
export interface AIStats {
  recognized: number
  needConfirm: number
  abnormal: number
}
