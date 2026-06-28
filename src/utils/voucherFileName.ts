import type { ExpenseItem } from '../types'

/** 导出用凭证文件名（CSV 与 ZIP 保持一致） */
export function buildVoucherFileName(item: ExpenseItem, index: number): string {
  const safeName = item.name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 20)
  let ext = 'jpg'
  if (item.imageData) {
    const m = item.imageData.match(/^data:image\/(\w+);/)
    if (m) {
      ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase()
    }
  }
  return `${String(index + 1).padStart(2, '0')}_${item.date}_${safeName}.${ext}`
}

/** CSV 中凭证相对路径 */
export function buildVoucherCsvPath(item: ExpenseItem, index: number): string {
  return `凭证/${buildVoucherFileName(item, index)}`
}
