import JSZip from 'jszip'
import type { ExpenseItem } from '../types'
import { buildExportFileName, downloadFile } from './downloadFile'
import { generateCsvContent } from './exportCsv'
import { buildVoucherFileName } from './voucherFileName'

/** base64 data URL → Uint8Array */
function dataUrlToBytes(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? ''
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

/**
 * 下载 ZIP：费用明细 CSV + 凭证图片文件夹
 * Excel 打开 CSV 后，凭证图片在同目录 凭证/ 下
 */
export async function downloadExpensePackageZip(
  packageName: string,
  expenses: ExpenseItem[],
): Promise<void> {
  const zip = new JSZip()
  zip.file('费用明细.csv', generateCsvContent(expenses))

  const vouchersFolder = zip.folder('凭证')
  expenses.forEach((item, index) => {
    if (item.imageData && vouchersFolder) {
      vouchersFolder.file(
        buildVoucherFileName(item, index),
        dataUrlToBytes(item.imageData),
        { binary: true },
      )
    }
  })

  const blob = await zip.generateAsync({ type: 'blob' })
  const filename = buildExportFileName(packageName, '资料包', 'zip')
  downloadFile(blob, filename, 'application/zip')
}
