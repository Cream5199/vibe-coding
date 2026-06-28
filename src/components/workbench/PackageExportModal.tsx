import type { ExpensePackage } from '../../types'
import type { PackagePreview } from '../../utils/exportPdf'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface PackageExportModalProps {
  open: boolean
  pkg: ExpensePackage
  preview: PackagePreview
  onDownloadCsv: () => void
  onDownloadTxt: () => void
  onDownloadPdf: () => void
  onCopySummary: () => void
  onClose: () => void
}

const FILE_LIST = [
  '费用明细 CSV + 凭证图片（ZIP）',
  '报销备注 TXT',
  '费用汇总 PDF',
  '原始费用明细',
] as const

/** 资料包生成预览弹窗 */
export function PackageExportModal({
  open,
  preview,
  onDownloadCsv,
  onDownloadTxt,
  onDownloadPdf,
  onCopySummary,
  onClose,
}: PackageExportModalProps) {
  return (
    <Modal open={open} title="报销资料包已生成" onClose={onClose}>
      <div className="space-y-4">
        {/* 资料包摘要 */}
        <div className="modal-content-box space-y-3">
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-muted">资料包名称</dt>
              <dd className="text-title text-right text-sm">{preview.packageName}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">合计金额</dt>
              <dd className="text-amount text-sm">
                {preview.totalAmount.toFixed(2)} 元
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">费用条目</dt>
              <dd className="text-body">{preview.itemCount} 项</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">缺失发票</dt>
              <dd className="text-body">{preview.missingInvoiceCount} 项</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-muted">异常费用</dt>
              <dd className="text-body">{preview.abnormalCount} 项</dd>
            </div>
          </dl>
        </div>

        {/* 包含文件列表 */}
        <div>
          <p className="text-muted mb-2 text-xs font-medium">包含文件</p>
          <ol className="text-body space-y-1.5 text-sm">
            {FILE_LIST.map((name, i) => (
              <li key={name} className="flex gap-2">
                <span className="text-muted">{i + 1}.</span>
                <span>{name}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-col gap-2 pt-1">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={onDownloadCsv}>
              下载资料包 ZIP
            </Button>
            <Button variant="secondary" onClick={onDownloadTxt}>
              下载备注 TXT
            </Button>
          </div>
          <Button variant="secondary" onClick={onDownloadPdf}>
            打开 PDF 打印页
          </Button>
          <Button onClick={onCopySummary}>复制报销清单</Button>
          <Button variant="ghost" onClick={onClose}>
            关闭
          </Button>
        </div>
      </div>
    </Modal>
  )
}
