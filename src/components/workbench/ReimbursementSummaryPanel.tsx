import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CategorySummary, ExpenseItem, ExpensePackage } from '../../types'
import { buildReimbursementCopyText, buildReimbursementNoteText } from '../../utils/expenseUtils'
import { copyToClipboard } from '../../utils/copyText'
import { generatePackagePreview } from '../../utils/exportPdf'
import {
  exportCopySummary,
  exportPackageCsv,
  exportPackagePdf,
  exportPackageTxt,
  guardExport,
} from '../../utils/packageExport'
import { calcPercentage, formatCurrency } from '../../data/mockData'
import { useToast } from '../ui/toastContext'
import { EMPTY, TOAST } from '../ui/toastMessages'
import { getItemStatusTone } from '../ui/badgeUtils'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'
import { PackageExportModal } from './PackageExportModal'
import { ReimburseNoteModal } from './ReimburseNoteModal'

interface ReimbursementSummaryPanelProps {
  pkg: ExpensePackage
  categories: CategorySummary[]
  totalAmount: number
  itemCount: number
  expenses: ExpenseItem[]
}

/** 右下：报销清单 */
export function ReimbursementSummaryPanel({
  pkg,
  categories,
  totalAmount,
  itemCount,
  expenses,
}: ReimbursementSummaryPanelProps) {
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [noteOpen, setNoteOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const packageName = pkg.name
  const noteText = buildReimbursementNoteText(packageName, expenses)
  const preview = useMemo(() => generatePackagePreview(pkg), [pkg])

  const handleCopySummary = async () => {
    const text = buildReimbursementCopyText(packageName, expenses)
    const ok = await copyToClipboard(text)
    showToast(ok ? TOAST.summaryCopied : TOAST.copyFailed)
  }

  const handleCopyNote = async () => {
    const ok = await copyToClipboard(noteText)
    showToast(ok ? TOAST.noteCopied : TOAST.copyFailed)
  }

  const handleOpenExport = () => {
    if (!guardExport(expenses, showToast)) return
    setExportOpen(true)
  }

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader title="报销清单" subtitle="按类型汇总，便于提交财务" />

      {/* 仅列表可滚动，底部操作区固定可见（手机 APK 无需下滑找按钮） */}
      <div className="scroll-area min-h-0 flex-1">
        {/* 小屏：卡片列表 */}
        <div className="space-y-2 min-[901px]:hidden">
          {categories.length === 0 ? (
            <p className="empty-state-inline">{EMPTY.noExpenses}</p>
          ) : (
            categories.map((row) => (
              <PanelListItem key={row.category}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{row.category}</p>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {row.count} 项 · {calcPercentage(row.amount, totalAmount)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-text-primary">
                      {formatCurrency(row.amount)}
                    </p>
                    <Badge tone={getItemStatusTone(row.status)}>{row.status}</Badge>
                  </div>
                </div>
              </PanelListItem>
            ))
          )}
        </div>

        {/* 大屏：表格展示 */}
        <div className="hidden px-0.5 min-[901px]:block">
          {categories.length === 0 ? (
            <p className="empty-state-inline">{EMPTY.noExpenses}</p>
          ) : (
            <table className="summary-table w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-text-secondary">
                  <th className="pb-2 pr-2 font-medium">类型</th>
                  <th className="pb-2 pr-2 font-medium">金额</th>
                  <th className="pb-2 pr-2 font-medium">占比</th>
                  <th className="pb-2 pr-2 font-medium">项数</th>
                  <th className="pb-2 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((row) => (
                  <tr key={row.category} className="border-b border-border/60">
                    <td className="py-2 pr-2 font-medium text-text-primary">{row.category}</td>
                    <td className="py-2 pr-2 text-text-primary">{formatCurrency(row.amount)}</td>
                    <td className="py-2 pr-2 text-text-secondary">
                      {calcPercentage(row.amount, totalAmount)}
                    </td>
                    <td className="py-2 pr-2 text-text-secondary">{row.count}</td>
                    <td className="py-2">
                      <Badge tone={getItemStatusTone(row.status)}>{row.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="summary-panel-footer shrink-0">
        <div className="summary-totals-row mb-2 flex items-center justify-between">
          <span className="summary-total-label">合计金额</span>
          <span className="summary-total-amount sm:text-xl">
            {formatCurrency(totalAmount)}
          </span>
        </div>
        <div className="summary-totals-row mb-2.5 flex items-center justify-between text-sm min-[901px]:mb-2">
          <span className="summary-total-label">费用总项数</span>
          <span className="text-amount text-sm">{itemCount} 项</span>
        </div>
        <div className="summary-actions flex flex-col gap-2">
          <div className="flex flex-col gap-2 sm:flex-row min-[901px]:gap-1.5">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setNoteOpen(true)}
              disabled={expenses.length === 0}
            >
              生成报销备注
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={handleCopySummary}
              disabled={expenses.length === 0}
            >
              复制报销清单
            </Button>
          </div>
          <Button className="w-full" onClick={handleOpenExport}>
            生成资料包
          </Button>
        </div>
      </div>

      <ReimburseNoteModal
        open={noteOpen}
        noteText={noteText}
        onCopy={handleCopyNote}
        onClose={() => setNoteOpen(false)}
      />

      <PackageExportModal
        open={exportOpen}
        pkg={pkg}
        preview={preview}
        onDownloadCsv={() => exportPackageCsv(pkg, showToast)}
        onDownloadTxt={() => exportPackageTxt(pkg, showToast)}
        onDownloadPdf={() => {
          setExportOpen(false)
          exportPackagePdf(pkg, showToast, navigate)
        }}
        onCopySummary={() => exportCopySummary(pkg, showToast)}
        onClose={() => setExportOpen(false)}
      />
    </Card>
  )
}
