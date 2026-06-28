import type { ExpensePackage } from '../types'
import {
  calcTotalAmount,
  derivePackageStats,
} from './expenseUtils'

/** 资料包预览摘要（弹窗用） */
export interface PackagePreview {
  packageName: string
  totalAmount: number
  itemCount: number
  missingInvoiceCount: number
  abnormalCount: number
}

/** 生成资料包预览数据 */
export function generatePackagePreview(pkg: ExpensePackage): PackagePreview {
  const stats = derivePackageStats(pkg.expenses)
  return {
    packageName: pkg.name,
    totalAmount: calcTotalAmount(pkg.expenses),
    itemCount: pkg.expenses.length,
    missingInvoiceCount: stats.missingInvoice,
    abnormalCount: stats.abnormal,
  }
}

/** 打印页路由路径 */
export function getPrintPagePath(packageId: string): string {
  return `/print/${packageId}`
}

/**
 * 打开应用内打印页（方案 B：稳定，兼容 WebView）
 * @returns 是否成功发起导航
 */
export function openPackagePrintPage(
  packageId: string,
  navigate: (path: string) => void,
): boolean {
  try {
    navigate(getPrintPagePath(packageId))
    return true
  } catch (err) {
    console.error('open print page failed', err)
    return false
  }
}
