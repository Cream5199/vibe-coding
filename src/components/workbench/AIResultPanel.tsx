import type { AIStats, AlertItem, CategorySummary } from '../../types'
import { formatCurrency } from '../../data/mockData'
import { usePhase2Toast } from '../../hooks/usePhase2Toast'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

interface AIResultPanelProps {
  stats: AIStats
  categories: CategorySummary[]
  alerts: AlertItem[]
}

/** 左下：AI 整理结果（演示用静态数据） */
export function AIResultPanel({ stats, categories, alerts }: AIResultPanelProps) {
  const showPhase2Toast = usePhase2Toast()

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader
        title="AI 整理结果"
        subtitle="自动分类汇总与异常提醒（演示数据）"
        action={
          <Button variant="ghost" size="sm" onClick={showPhase2Toast}>
            AI 识别费用
          </Button>
        }
      />

      <div className="scroll-area flex min-h-0 flex-1 flex-col gap-3">
        {/* 状态统计 */}
        <div className="grid shrink-0 grid-cols-3 gap-2">
          <StatBox label="已识别" value={stats.recognized} tone="success" />
          <StatBox label="需确认" value={stats.needConfirm} tone="warning" />
          <StatBox label="异常" value={stats.abnormal} tone="risk" />
        </div>

        {/* 分类汇总 */}
        <div>
          <p className="mb-2 text-xs font-medium text-text-secondary">费用分类</p>
          <div className="space-y-2">
            {categories.map((item) => (
              <PanelListItem key={item.category}>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {item.category}
                    </p>
                    <p className="text-xs text-text-secondary">{item.count} 项</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-text-primary">
                      {formatCurrency(item.amount)}
                    </p>
                    <Badge tone={getSummaryTone(item.status)}>{item.status}</Badge>
                  </div>
                </div>
              </PanelListItem>
            ))}
          </div>
        </div>

        {/* 提醒 */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-text-secondary">提醒</p>
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-xl px-3 py-2 text-sm ${
                alert.type === 'risk'
                  ? 'bg-risk-soft text-risk'
                  : 'bg-warning-soft text-warning'
              }`}
            >
              {alert.message}
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

function StatBox({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone: 'success' | 'warning' | 'risk'
}) {
  const bgMap = {
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
    risk: 'bg-risk-soft text-risk',
  }

  return (
    <div className={`rounded-xl px-2 py-2.5 text-center sm:px-3 sm:py-3 ${bgMap[tone]}`}>
      <p className="text-base font-semibold sm:text-lg">{value}</p>
      <p className="mt-0.5 text-[11px] opacity-80 sm:text-xs">{label}</p>
    </div>
  )
}

function getSummaryTone(status: CategorySummary['status']) {
  switch (status) {
    case '正常':
      return 'success' as const
    case '需确认':
      return 'warning' as const
    case '异常':
      return 'risk' as const
  }
}
