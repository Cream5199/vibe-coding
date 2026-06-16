import type { ReceiptItem } from '../../types'
import { formatCurrency } from '../../data/mockData'
import { usePhase2Toast } from '../../hooks/usePhase2Toast'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

interface ReceiptPanelProps {
  receipts: ReceiptItem[]
}

/** 左上：票据 / 订单区 */
export function ReceiptPanel({ receipts }: ReceiptPanelProps) {
  const showPhase2Toast = usePhase2Toast()

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader
        title="票据 / 订单"
        subtitle="来自相册、截图与订单记录的原始凭证"
        action={
          <Button variant="ghost" size="sm" onClick={showPhase2Toast}>
            上传图片
          </Button>
        }
      />
      <div className="scroll-area min-h-0 flex-1 space-y-3">
        {receipts.map((item) => (
          <PanelListItem key={item.id} onClick={showPhase2Toast}>
            <div className="flex gap-3">
              {/* 缩略图占位，点击提示第二阶段开放 */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-[10px] text-text-secondary">
                凭证
              </div>
              <div className="min-w-0 flex-1">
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
              </div>
            </div>
          </PanelListItem>
        ))}
      </div>
    </Card>
  )
}
