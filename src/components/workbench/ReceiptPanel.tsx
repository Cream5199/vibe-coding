import type { ExpenseStatusFilter, ReceiptItem } from '../../types'
import { formatCurrency } from '../../data/mockData'
import { statusFilterLabel } from '../../utils/expenseUtils'
import { EMPTY } from '../ui/toastMessages'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

interface ReceiptPanelProps {
  receipts: ReceiptItem[]
  statusFilter?: ExpenseStatusFilter
  onSelect?: (id: string) => void
  onDeleteRequest?: (id: string) => void
  onClearFilter?: () => void
}

/** 凭证缩略图 */
function ReceiptThumb({ imageData }: { imageData?: string }) {
  if (imageData) {
    return (
      <img
        src={imageData}
        alt="凭证"
        className="h-14 w-14 shrink-0 rounded-lg border border-border object-cover"
      />
    )
  }
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-[10px] text-text-secondary">
      凭证
    </div>
  )
}

/** 左上：票据 / 订单区 */
export function ReceiptPanel({
  receipts,
  statusFilter = 'all',
  onSelect,
  onDeleteRequest,
  onClearFilter,
}: ReceiptPanelProps) {
  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader
        title="票据 / 订单"
        subtitle="点击条目可编辑；凭证上传在「费用录入」"
      />

      {statusFilter !== 'all' && (
        <div className="filter-banner mb-2 flex shrink-0 items-center justify-between">
          <span>
            筛选：{statusFilterLabel(statusFilter)} · {receipts.length} 项
          </span>
          {onClearFilter && (
            <button type="button" className="font-medium hover:underline" onClick={onClearFilter}>
              显示全部
            </button>
          )}
        </div>
      )}

      <div className="scroll-area min-h-0 flex-1 space-y-2.5">
        {receipts.length === 0 ? (
          <p className="empty-state-inline">{EMPTY.noReceipts}</p>
        ) : (
          receipts.map((item) => (
            <PanelListItem key={item.id}>
              <div className="flex gap-3">
                <button type="button" className="shrink-0" onClick={() => onSelect?.(item.id)}>
                  <ReceiptThumb imageData={item.imageData} />
                </button>
                <button
                  type="button"
                  className="min-w-0 flex-1 text-left"
                  onClick={() => onSelect?.(item.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate font-medium text-text-primary">{item.name}</p>
                    <p className="shrink-0 text-sm font-semibold text-text-primary">
                      {formatCurrency(item.amount)}
                    </p>
                  </div>
                  <p className="mt-1 truncate text-xs text-text-secondary">
                    {item.date} · {item.source}
                  </p>
                  <div className="mt-2">
                    <Badge tone="neutral">{item.category}</Badge>
                  </div>
                </button>
                {onDeleteRequest && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="shrink-0 self-start text-risk"
                    onClick={() => onDeleteRequest(item.id)}
                  >
                    删除
                  </Button>
                )}
              </div>
            </PanelListItem>
          ))
        )}
      </div>
    </Card>
  )
}
