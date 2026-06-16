import type { CategorySummary } from '../../types'
import { calcPercentage, formatCurrency } from '../../data/mockData'
import { usePhase2Toast } from '../../hooks/usePhase2Toast'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

interface ReimbursementSummaryPanelProps {
  categories: CategorySummary[]
  totalAmount: number
}

/** 右下：报销清单 */
export function ReimbursementSummaryPanel({
  categories,
  totalAmount,
}: ReimbursementSummaryPanelProps) {
  const showPhase2Toast = usePhase2Toast()

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader title="报销清单" subtitle="按类型汇总，便于提交财务" />

      {/* 小屏：卡片列表，避免表格被挤坏 */}
      <div className="scroll-area min-h-0 flex-1 space-y-2 min-[901px]:hidden">
        {categories.map((row) => (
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
                <Badge
                  tone={
                    row.status === '异常'
                      ? 'risk'
                      : row.status === '需确认'
                        ? 'warning'
                        : 'success'
                  }
                >
                  {row.status}
                </Badge>
              </div>
            </div>
          </PanelListItem>
        ))}
      </div>

      {/* 大屏：表格展示 */}
      <div className="scroll-area hidden min-h-0 flex-1 px-0.5 min-[901px]:block">
        <table className="w-full text-left text-sm">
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
                  <Badge
                    tone={
                      row.status === '异常'
                        ? 'risk'
                        : row.status === '需确认'
                          ? 'warning'
                          : 'success'
                    }
                  >
                    {row.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 shrink-0 border-t border-border pt-3">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-text-secondary">合计金额</span>
          <span className="text-lg font-semibold text-text-primary sm:text-xl">
            {formatCurrency(totalAmount)}
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" className="flex-1" onClick={showPhase2Toast}>
              生成报销备注
            </Button>
            <Button variant="primary" className="flex-1" onClick={showPhase2Toast}>
              复制报销清单
            </Button>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="ghost" className="flex-1" onClick={showPhase2Toast}>
              导出资料包
            </Button>
            <Button variant="ghost" className="flex-1" onClick={showPhase2Toast}>
              下载 CSV
            </Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
