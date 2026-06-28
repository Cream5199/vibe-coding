import type { ExpensePackage } from '../types'
import { mockExpenses as rawMockExpenses, mockReceipts } from './mockSeedData'
import { computeItemStatus } from '../utils/expenseUtils'
import { computePackageStatus } from '../utils/packageUtils'

/** 报销类型选项 */
export const reimbureTypeOptions = ['出差', '活动', '采购', '客户拜访'] as const

/** 费用类型选项（表单用，共 7 类） */
export const expenseCategoryOptions = [
  '交通费',
  '住宿费',
  '餐饮费',
  '办公用品',
  '业务招待费',
  '活动物料',
  '其他',
] as const

/** 格式化金额（避免科学计数法） */
export function formatCurrency(amount: number): string {
  if (!Number.isFinite(amount)) return '¥—'
  const formatted = amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `¥${formatted}`
}

/** 计算占比 */
export function calcPercentage(amount: number, total: number): string {
  if (total === 0) return '0%'
  return `${((amount / total) * 100).toFixed(1)}%`
}

/** 将种子费用转为 Phase 2 结构 */
function buildSeedExpenses() {
  const now = new Date().toISOString()
  return rawMockExpenses.map((item, index) => {
    const receipt = mockReceipts[index]
    const hasInvoice = item.hasInvoice
    const status = computeItemStatus(item.category, item.amount, hasInvoice)
    return {
      id: item.id,
      name: item.name,
      amount: item.amount,
      date: item.date,
      category: item.category,
      purpose: item.purpose ?? item.name,
      note: item.note,
      hasInvoice,
      source: receipt?.source ?? '手动录入',
      status,
      createdAt: now,
    }
  })
}

/** 首次加载时注入 localStorage 的种子资料包 */
export function createSeedPackages(): ExpensePackage[] {
  const guangzhouExpenses = buildSeedExpenses()
  const baseTime = '2026-05-01T08:00:00.000Z'

  const guangzhou: ExpensePackage = {
    id: 'pkg-guangzhou',
    name: '广州出差报销资料包',
    type: '出差',
    dateRange: '2026-05-12 ~ 2026-05-14',
    owner: '张明',
    description: '华南区域客户拜访与渠道会议',
    expenses: guangzhouExpenses,
    status: computePackageStatus(guangzhouExpenses),
    createdAt: baseTime,
    updatedAt: baseTime,
  }

  const shenzhen: ExpensePackage = {
    id: 'pkg-shenzhen',
    name: '深圳线下活动物料报销资料包',
    type: '活动',
    dateRange: '2026-04-20 ~ 2026-04-22',
    owner: '李婷',
    description: '品牌快闪活动物料与场地布置',
    expenses: [],
    status: 'draft',
    createdAt: '2026-04-15T08:00:00.000Z',
    updatedAt: '2026-04-15T08:00:00.000Z',
  }

  const visit: ExpensePackage = {
    id: 'pkg-visit',
    name: '客户拜访报销资料包',
    type: '客户拜访',
    dateRange: '2026-03-08 ~ 2026-03-09',
    owner: '王磊',
    description: '重点客户季度回访',
    expenses: [],
    status: 'draft',
    createdAt: '2026-03-01T08:00:00.000Z',
    updatedAt: '2026-03-01T08:00:00.000Z',
  }

  return [guangzhou, shenzhen, visit]
}
