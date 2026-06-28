import type { ExpenseItem } from '../types'
import { downloadUtf8Csv, buildExportFileName } from './downloadFile'
import { itemStatusLabel } from './expenseUtils'
import { buildVoucherCsvPath } from './voucherFileName'

/** CSV 字段转义：含逗号、引号、换行时用双引号包裹 */
function escapeCsvField(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

/** 生成费用明细 CSV 内容 */
export function generateCsvContent(expenses: ExpenseItem[]): string {
  const headers = [
    '日期',
    '费用名称',
    '费用类型',
    '金额',
    '用途',
    '是否有发票',
    '发票凭证',
    '凭证文件名',
    '状态',
    '备注',
  ]

  const rows = expenses.map((item, index) => [
    item.date,
    item.name,
    item.category,
    item.amount.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
    item.purpose,
    item.hasInvoice ? '是' : '否',
    item.imageData ? '有' : item.hasInvoice ? '有（无图片文件）' : '无',
    item.imageData ? buildVoucherCsvPath(item, index) : '',
    itemStatusLabel(item.status),
    item.note ?? '',
  ])

  return [headers, ...rows]
    .map((row) => row.map((cell) => escapeCsvField(String(cell))).join(','))
    .join('\n')
}

/** 下载当前资料包费用明细 CSV */
export function downloadExpenseCsv(
  packageName: string,
  expenses: ExpenseItem[],
): void {
  const content = generateCsvContent(expenses)
  const filename = buildExportFileName(packageName, '费用明细', 'csv')
  downloadUtf8Csv(content, filename)
}
