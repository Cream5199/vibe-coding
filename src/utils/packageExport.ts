import type { ExpensePackage } from '../types'
import { EMPTY, TOAST } from '../components/ui/toastMessages'
import { buildReimbursementCopyText } from './expenseUtils'
import { copyToClipboard } from './copyText'
import { downloadExpensePackageZip } from './exportZip'
import { downloadReimbursementTxt } from './exportText'
import { openPackagePrintPage } from './exportPdf'

type ToastFn = (msg: string) => void

/** 校验资料包是否有可导出费用 */
export function canExportPackage(expenses: ExpensePackage['expenses']): boolean {
  return expenses.length > 0
}

/** 无费用时提示 */
export function guardExport(
  expenses: ExpensePackage['expenses'],
  showToast: ToastFn,
): boolean {
  if (!canExportPackage(expenses)) {
    showToast(EMPTY.noExpenses)
    return false
  }
  return true
}

/** 导出 CSV（ZIP：含明细表 + 凭证图片） */
export async function exportPackageCsv(pkg: ExpensePackage, showToast: ToastFn): Promise<void> {
  if (!guardExport(pkg.expenses, showToast)) return
  try {
    await downloadExpensePackageZip(pkg.name, pkg.expenses)
    showToast(TOAST.csvDownloaded)
  } catch (err) {
    console.error('export zip failed', err)
    showToast(TOAST.exportFailed)
  }
}

/** 导出 TXT */
export function exportPackageTxt(pkg: ExpensePackage, showToast: ToastFn): void {
  if (!guardExport(pkg.expenses, showToast)) return
  try {
    downloadReimbursementTxt(pkg)
    showToast(TOAST.txtDownloaded)
  } catch {
    showToast(TOAST.exportFailed)
  }
}

/** 打开 PDF 打印页（应用内路由，避免 window.open 在 WebView 闪退） */
export function exportPackagePdf(
  pkg: ExpensePackage,
  showToast: ToastFn,
  navigate: (path: string) => void,
): void {
  if (!guardExport(pkg.expenses, showToast)) return
  try {
    const ok = openPackagePrintPage(pkg.id, navigate)
    showToast(ok ? TOAST.pdfPrintPageOpened : TOAST.pdfFailed)
  } catch (err) {
    console.error('export pdf failed', err)
    showToast(TOAST.pdfFailed)
  }
}

/** 复制报销清单 */
export async function exportCopySummary(
  pkg: ExpensePackage,
  showToast: ToastFn,
): Promise<void> {
  if (!guardExport(pkg.expenses, showToast)) return
  try {
    const text = buildReimbursementCopyText(pkg.name, pkg.expenses)
    const ok = await copyToClipboard(text)
    showToast(ok ? TOAST.summaryCopied : TOAST.exportFailed)
  } catch {
    showToast(TOAST.exportFailed)
  }
}
