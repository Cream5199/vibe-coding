import type {
  AlertItem,
  CategorySummary,
  ExpenseCategory,
  ExpenseItem,
  ExpenseStatusFilter,
  ItemStatus,
  ItemStatusLabel,
  PackageStats,
  ReceiptItem,
} from '../types'
import { expenseCategoryOptions } from '../data/mockData'

/** 费用录入 / 编辑表单数据 */
export interface ExpenseFormData {
  date: string
  amount: number
  category: ExpenseCategory
  purpose: string
  note: string
  hasInvoice: boolean
  imageData?: string
}

/** 业务招待费异常金额阈值 */
const ENTERTAINMENT_ABNORMAL_THRESHOLD = 1000

/** 条目状态 → 展示文案 */
export function itemStatusLabel(status: ItemStatus): ItemStatusLabel {
  switch (status) {
    case 'normal':
      return '正常'
    case 'needs_review':
      return '需确认'
    case 'abnormal':
      return '异常'
  }
}

/** 按规则计算条目状态 */
export function computeItemStatus(
  category: ExpenseCategory,
  amount: number,
  hasInvoice: boolean,
): ItemStatus {
  if (!hasInvoice) return 'needs_review'
  if (category === '业务招待费' && amount > ENTERTAINMENT_ABNORMAL_THRESHOLD) {
    return 'abnormal'
  }
  return 'normal'
}

/** 根据条目状态推断分类汇总状态 */
function deriveCategoryStatus(statuses: ItemStatus[]): ItemStatusLabel {
  if (statuses.some((s) => s === 'abnormal')) return '异常'
  if (statuses.some((s) => s === 'needs_review')) return '需确认'
  return '正常'
}

/** 从费用条目列表推导分类汇总 */
export function deriveCategorySummary(expenses: ExpenseItem[]): CategorySummary[] {
  const map = new Map<
    ExpenseCategory,
    { amount: number; count: number; statuses: ItemStatus[] }
  >()

  for (const item of expenses) {
    const existing = map.get(item.category) ?? { amount: 0, count: 0, statuses: [] }
    existing.amount += item.amount
    existing.count += 1
    existing.statuses.push(item.status)
    map.set(item.category, existing)
  }

  return expenseCategoryOptions
    .filter((cat) => map.has(cat))
    .map((category) => {
      const { amount, count, statuses } = map.get(category)!
      return { category, amount, count, status: deriveCategoryStatus(statuses) }
    })
}

/** 从费用条目列表推导整理统计 */
export function derivePackageStats(expenses: ExpenseItem[]): PackageStats {
  return {
    normal: expenses.filter((e) => e.status === 'normal').length,
    needsReview: expenses.filter((e) => e.status === 'needs_review').length,
    abnormal: expenses.filter((e) => e.status === 'abnormal').length,
    missingInvoice: expenses.filter((e) => !e.hasInvoice).length,
  }
}

/** 计算费用条目总金额 */
export function calcTotalAmount(expenses: ExpenseItem[]): number {
  return expenses.reduce((sum, item) => sum + item.amount, 0)
}

/** 将表单数据转为费用条目 */
export function createExpenseItem(data: ExpenseFormData, source = '手动录入'): ExpenseItem {
  const purpose = data.purpose.trim()
  const note = data.note.trim()
  const hasInvoice = data.hasInvoice || Boolean(data.imageData)
  const status = computeItemStatus(data.category, data.amount, hasInvoice)
  const finalSource = data.imageData ? '拍照上传' : source

  return {
    id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: purpose || data.category,
    amount: data.amount,
    date: data.date,
    category: data.category,
    purpose: purpose || data.category,
    note: note || undefined,
    hasInvoice,
    source: finalSource,
    imageData: data.imageData,
    status,
    createdAt: new Date().toISOString(),
  }
}

/** 更新已有费用条目 */
export function updateExpenseItem(
  existing: ExpenseItem,
  data: ExpenseFormData,
): ExpenseItem {
  const purpose = data.purpose.trim()
  const note = data.note.trim()
  const hasInvoice = data.hasInvoice || Boolean(data.imageData)
  const status = computeItemStatus(data.category, data.amount, hasInvoice)
  const source = data.imageData ? '拍照上传' : existing.source

  return {
    ...existing,
    name: purpose || data.category,
    amount: data.amount,
    date: data.date,
    category: data.category,
    purpose: purpose || data.category,
    note: note || undefined,
    hasInvoice,
    source,
    imageData: data.imageData,
    status,
  }
}

/** 费用条目 → 表单回填数据 */
export function expenseToFormData(item: ExpenseItem): ExpenseFormData {
  return {
    date: item.date,
    amount: item.amount,
    category: item.category,
    purpose: item.purpose,
    note: item.note ?? '',
    hasInvoice: item.hasInvoice,
    imageData: item.imageData,
  }
}

/** 按状态筛选费用条目 */
export function filterExpensesByStatus(
  expenses: ExpenseItem[],
  filter: ExpenseStatusFilter,
): ExpenseItem[] {
  if (filter === 'all') return expenses
  if (filter === 'missing_invoice') return expenses.filter((e) => !e.hasInvoice)
  return expenses.filter((e) => e.status === filter)
}

/** 筛选标签文案 */
export function statusFilterLabel(filter: ExpenseStatusFilter): string {
  switch (filter) {
    case 'all':
      return '全部'
    case 'normal':
      return '正常'
    case 'needs_review':
      return '需确认'
    case 'abnormal':
      return '异常'
    case 'missing_invoice':
      return '缺失发票'
  }
}

/** 费用条目映射为票据卡片 */
export function expensesToReceipts(expenses: ExpenseItem[]): ReceiptItem[] {
  return expenses.map((item) => ({
    id: item.id,
    name: item.name,
    amount: item.amount,
    date: item.date,
    source: item.source ?? '手动录入',
    category: item.category,
    imageData: item.imageData,
  }))
}

/** 是否存在高额业务招待费 */
export function hasHighEntertainmentExpense(expenses: ExpenseItem[]): boolean {
  return expenses.some(
    (e) => e.category === '业务招待费' && e.amount > ENTERTAINMENT_ABNORMAL_THRESHOLD,
  )
}

/** 根据费用条目动态生成提醒 */
export function deriveAlerts(expenses: ExpenseItem[]): AlertItem[] {
  const alerts: AlertItem[] = []
  const missingCount = expenses.filter((e) => !e.hasInvoice).length

  if (missingCount > 0) {
    alerts.push({
      id: 'missing-invoice',
      type: 'warning',
      message: `当前有 ${missingCount} 项费用缺少发票，可能影响报销审批`,
    })
  }

  if (hasHighEntertainmentExpense(expenses)) {
    alerts.push({
      id: 'high-entertainment',
      type: 'risk',
      message: '业务招待费金额较高，建议补充说明或附件',
    })
  }

  return alerts
}

/** 生成报销清单复制文本 */
export function buildReimbursementCopyText(
  packageName: string,
  expenses: ExpenseItem[],
): string {
  const categories = deriveCategorySummary(expenses)
  const totalAmount = calcTotalAmount(expenses)
  const alerts = deriveAlerts(expenses)

  const lines: string[] = [
    packageName,
    '',
    `合计金额：${totalAmount.toFixed(2)} 元`,
    `费用条目：${expenses.length} 项`,
    '',
  ]

  for (const row of categories) {
    lines.push(`${row.category}：${row.amount.toFixed(2)} 元，${row.count} 项`)
  }

  if (alerts.length > 0) {
    lines.push('', '提醒：')
    for (const alert of alerts) {
      lines.push(alert.message)
    }
  }

  return lines.join('\n')
}

/** 生成报销备注模板文案 */
export function buildReimbursementNoteText(
  packageName: string,
  expenses: ExpenseItem[],
): string {
  const categories = deriveCategorySummary(expenses)
  const totalAmount = calcTotalAmount(expenses)
  const missingCount = expenses.filter((e) => !e.hasInvoice).length
  const categoryList =
    categories.length > 0
      ? categories.map((c) => c.category).join('、')
      : '暂无费用'

  return (
    `本次报销为【${packageName}】相关费用，共【${expenses.length}】笔，合计【${totalAmount.toFixed(2)}】元。` +
    `费用主要包括【${categoryList}】。` +
    `其中有【${missingCount}】项费用缺少发票，请财务审核。` +
    `如涉及金额较高的业务招待费用，已建议补充说明或附件。`
  )
}
