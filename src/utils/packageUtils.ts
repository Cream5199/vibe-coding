import type {
  CreatePackageFormData,
  ExpensePackage,
  PackageStatusKey,
  PackageStatusLabel,
  PackageSummary,
} from '../types'
import { calcTotalAmount } from './expenseUtils'

/** 资料包状态 key → 展示文案 */
export function packageStatusLabel(status: PackageStatusKey): PackageStatusLabel {
  switch (status) {
    case 'draft':
      return '待整理'
    case 'needs_review':
      return '待确认'
    case 'generated':
      return '已生成'
  }
}

/** 根据费用条目计算资料包状态 */
export function computePackageStatus(expenses: ExpensePackage['expenses']): PackageStatusKey {
  if (expenses.length === 0) return 'draft'
  if (expenses.some((e) => e.status === 'needs_review' || e.status === 'abnormal')) {
    return 'needs_review'
  }
  if (expenses.every((e) => e.hasInvoice && e.status === 'normal')) {
    return 'generated'
  }
  return 'needs_review'
}

/** 派生资料包列表摘要 */
export function getPackageSummary(pkg: ExpensePackage): PackageSummary {
  const status = computePackageStatus(pkg.expenses)
  return {
    totalAmount: calcTotalAmount(pkg.expenses),
    itemCount: pkg.expenses.length,
    missingReceiptCount: pkg.expenses.filter((e) => !e.hasInvoice).length,
    statusLabel: packageStatusLabel(status),
  }
}

/** 同步资料包 status 与 updatedAt */
export function refreshPackageMeta(pkg: ExpensePackage): ExpensePackage {
  return {
    ...pkg,
    status: computePackageStatus(pkg.expenses),
    updatedAt: new Date().toISOString(),
  }
}

/** 创建新资料包 */
export function createPackageFromForm(data: CreatePackageFormData): ExpensePackage {
  const now = new Date().toISOString()
  return {
    id: `pkg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: data.name.trim(),
    type: data.type,
    dateRange: data.dateRange.trim(),
    owner: data.owner.trim(),
    description: data.description.trim() || undefined,
    expenses: [],
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  }
}

/** 生成唯一 ID */
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}
