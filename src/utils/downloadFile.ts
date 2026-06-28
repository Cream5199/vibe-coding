/**
 * 触发浏览器下载文件
 * @param content 文本内容或 Blob
 * @param filename 下载文件名
 * @param mimeType MIME 类型
 */
export function downloadFile(
  content: string | Blob,
  filename: string,
  mimeType: string,
): void {
  const blob =
    content instanceof Blob ? content : new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/** 下载 UTF-8 文本（带 BOM，Excel 打开中文不乱码） */
export function downloadUtf8Text(content: string, filename: string): void {
  const bom = '\uFEFF'
  downloadFile(bom + content, filename, 'text/plain;charset=utf-8')
}

/** 下载 UTF-8 CSV（带 BOM） */
export function downloadUtf8Csv(content: string, filename: string): void {
  const bom = '\uFEFF'
  downloadFile(bom + content, filename, 'text/csv;charset=utf-8')
}

/** 文件名安全化：去掉非法字符 */
export function sanitizeFileName(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, '_').trim() || '资料包'
}

/** 构建导出文件名：ExpensePack_名称_后缀 */
export function buildExportFileName(
  packageName: string,
  suffix: string,
  ext: string,
): string {
  return `ExpensePack_${sanitizeFileName(packageName)}_${suffix}.${ext}`
}
