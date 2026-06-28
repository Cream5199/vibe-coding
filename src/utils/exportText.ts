import type { ExpensePackage } from '../types'
import { downloadUtf8Text, buildExportFileName } from './downloadFile'
import {
  buildReimbursementNoteText,
  calcTotalAmount,
  deriveAlerts,
  deriveCategorySummary,
} from './expenseUtils'

/** 生成完整报销备注 TXT 内容 */
export function generateReimbursementTxtContent(pkg: ExpensePackage): string {
  const expenses = pkg.expenses
  const categories = deriveCategorySummary(expenses)
  const totalAmount = calcTotalAmount(expenses)
  const alerts = deriveAlerts(expenses)
  const noteBody = buildReimbursementNoteText(pkg.name, expenses)

  const lines: string[] = [
    'ExpensePack Agent｜报销资料包',
    '',
    `资料包名称：${pkg.name}`,
    `报销类型：${pkg.type}`,
    `时间范围：${pkg.dateRange}`,
    `报销人：${pkg.owner}`,
    '',
    `合计金额：${totalAmount.toFixed(2)} 元`,
    `费用条目：${expenses.length} 项`,
    '',
    '分类汇总：',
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

  lines.push('', '报销备注：', noteBody)

  return lines.join('\n')
}

/** 下载报销备注 TXT */
export function downloadReimbursementTxt(pkg: ExpensePackage): void {
  const content = generateReimbursementTxtContent(pkg)
  const filename = buildExportFileName(pkg.name, '报销备注', 'txt')
  downloadUtf8Text(content, filename)
}
