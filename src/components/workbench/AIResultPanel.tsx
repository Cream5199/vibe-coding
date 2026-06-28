import type { AlertItem, CategorySummary, ExpenseItem, ExpenseStatusFilter, PackageStats } from '../../types'
import { formatCurrency } from '../../data/mockData'
import {
  filterExpensesByStatus,
  itemStatusLabel,
  statusFilterLabel,
} from '../../utils/expenseUtils'
import { EMPTY } from '../ui/toastMessages'
import { usePhase2Toast } from '../../hooks/usePhase2Toast'
import { getItemStatusTone } from '../ui/badgeUtils'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

interface AIResultPanelProps {
  stats: PackageStats
  categories: CategorySummary[]
  alerts: AlertItem[]
  expenses: ExpenseItem[]
  statusFilter: ExpenseStatusFilter
  onStatusFilter: (filter: ExpenseStatusFilter) => void
  onClearFilter: () => void
  onSelectExpense: (item: ExpenseItem) => void
}

/** 左下：自动整理结果（本地规则 + 色块筛选） */
export function AIResultPanel({
  stats,
  categories,
  alerts,
  expenses,
  statusFilter,
  onStatusFilter,
  onClearFilter,
  onSelectExpense,
}: AIResultPanelProps) {
  const showPhase2Toast = usePhase2Toast()
  const filtered = filterExpensesByStatus(expenses, statusFilter)

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader
        title="AI 整理结果"
        subtitle="点击色块筛选对应状态的费用"
        action={
          <Button variant="ghost" size="sm" onClick={showPhase2Toast}>
            AI 识别费用
          </Button>
        }
      />

      <div className="scroll-area flex min-h-0 flex-1 flex-col gap-3">
        {/* 可点击的状态色块 */}
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:grid-cols-4">
          <StatBox
            label="正常"
            value={stats.normal}
            tone="success"
            active={statusFilter === 'normal'}
            onClick={() => onStatusFilter('normal')}
          />
          <StatBox
            label="需确认"
            value={stats.needsReview}
            tone="warning"
            active={statusFilter === 'needs_review'}
            onClick={() => onStatusFilter('needs_review')}
          />
          <StatBox
            label="异常"
            value={stats.abnormal}
            tone="risk"
            active={statusFilter === 'abnormal'}
            onClick={() => onStatusFilter('abnormal')}
          />
          <StatBox
            label="缺失发票"
            value={stats.missingInvoice}
            tone="warning"
            active={statusFilter === 'missing_invoice'}
            onClick={() => onStatusFilter('missing_invoice')}
          />
        </div>

        {statusFilter !== 'all' && (
          <div className="filter-banner mb-2 flex shrink-0 items-center justify-between">
            <span>
              当前筛选：{statusFilterLabel(statusFilter)}（{filtered.length} 项）
            </span>
            <button
              type="button"
              className="font-medium hover:underline"
              onClick={onClearFilter}
            >
              清除筛选
            </button>
          </div>
        )}

        {/* 筛选后的费用明细 */}
        {statusFilter !== 'all' && (
          <div>
            <p className="mb-2 text-xs font-medium text-text-secondary">筛选结果</p>
            {filtered.length === 0 ? (
              <p className="empty-state-inline">该分类下暂无费用条目</p>
            ) : (
              <div className="space-y-2">
                {filtered.map((item) => (
                  <PanelListItem key={item.id} onClick={() => onSelectExpense(item)}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {item.name}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {item.category} · {formatCurrency(item.amount)}
                        </p>
                      </div>
                      <Badge tone={getItemStatusTone(itemStatusLabel(item.status))}>
                        {itemStatusLabel(item.status)}
                      </Badge>
                    </div>
                  </PanelListItem>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 分类汇总 */}
        <div>
          <p className="mb-2 text-xs font-medium text-text-secondary">费用分类</p>
          {categories.length === 0 ? (
            <p className="empty-state-inline">{EMPTY.noExpenses}</p>
          ) : (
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
                      <Badge tone={getItemStatusTone(item.status)}>{item.status}</Badge>
                    </div>
                  </div>
                </PanelListItem>
              ))}
            </div>
          )}
        </div>

        {alerts.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-medium text-text-secondary">提醒</p>
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`alert-banner ${
                  alert.type === 'risk' ? 'alert-banner--risk' : 'alert-banner--warning'
                }`}
              >
                {alert.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

function StatBox({
  label,
  value,
  tone,
  active,
  onClick,
}: {
  label: string
  value: number
  tone: 'success' | 'warning' | 'risk'
  active: boolean
  onClick: () => void
}) {
  const toneClass = {
    success: 'stat-chip--success',
    warning: 'stat-chip--warning',
    risk: 'stat-chip--risk',
  }[tone]

  return (
    <button
      type="button"
      onClick={onClick}
      className={`stat-chip ${toneClass} ${active ? 'stat-chip--active' : ''}`}
    >
      <p className="stat-chip-value">{value}</p>
      <p className="stat-chip-label">{label}</p>
    </button>
  )
}
