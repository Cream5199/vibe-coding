/** Phase 2.1 统一 Toast 文案 */
export const TOAST = {
  packageCreated: '新资料包已创建',
  expenseAdded: '费用条目已添加',
  expenseUpdated: '费用条目已更新',
  expenseDeleted: '费用条目已删除',
  summaryCopied: '报销清单已复制',
  noteCopied: '报销备注已复制',
  csvDownloaded: '资料包 ZIP 已下载（含 CSV 与凭证图片）',
  txtDownloaded: '报销备注 TXT 已下载',
  pdfGenerated: 'PDF 已生成',
  pdfPrintPageOpened: '已打开打印页，可保存为 PDF',
  pdfFailed: 'PDF 生成失败，请稍后重试',
  packageDeleted: '资料包已删除',
  exportFailed: '导出失败，请稍后重试',
  copyFailed: '复制失败，请手动复制',
  fillDate: '请填写日期',
  fillAmount: '请填写有效金额',
  fillCategory: '请选择费用类型',
  imageAdded: '凭证图片已添加',
  imageTypeError: '请选择图片文件',
  imageSizeError: '图片过大，请选择 2MB 以内的图片',
  amountTooLarge: '金额超出上限（最大 99999999.99）',
  phaseLater: '该功能将在后续阶段开放',
} as const

/** 未开放功能提示（兼容旧引用） */
export const PHASE2_TOAST_MESSAGE = TOAST.phaseLater

/** 空状态文案 */
export const EMPTY = {
  noExpenses: '暂无费用条目，请先添加一笔费用',
  noReceipts: '暂无费用条目，请先添加一笔费用',
  noPackages: '暂无报销资料包\n点击「新建资料包」开始整理你的第一份报销资料。',
} as const
