import { useState } from 'react'
import type { ExpensePackage } from '../../types'
import {
  formatCurrency,
  mockAIStats,
  mockAlerts,
  mockCategorySummary,
  mockItemCount,
  mockReceipts,
  mockTotalAmount,
} from '../../data/mockData'
import { AIResultPanel } from './AIResultPanel'
import { ExpenseFormPanel } from './ExpenseFormPanel'
import { ReceiptPanel } from './ReceiptPanel'
import { ReimbursementSummaryPanel } from './ReimbursementSummaryPanel'

type WorkbenchTab = 'receipts' | 'expense' | 'ai' | 'summary'

const tabs: { id: WorkbenchTab; label: string }[] = [
  { id: 'receipts', label: '票据/订单' },
  { id: 'expense', label: '费用录入' },
  { id: 'ai', label: 'AI 整理' },
  { id: 'summary', label: '报销清单' },
]

interface WorkbenchProps {
  pkg: ExpensePackage
}

/** 报销工作台：大屏 2×2 四区，小屏 Tab 切换 */
export function Workbench({ pkg }: WorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('receipts')
  const isDemoData = pkg.id === 'pkg-guangzhou' || pkg.id === 'new'

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* 资料包信息条（紧凑） */}
      <div className="mb-3 shrink-0 rounded-xl border border-border bg-card px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="truncate text-sm font-medium text-text-primary">{pkg.name}</p>
          <p className="text-xs text-text-secondary">
            {pkg.type} · {pkg.dateRange}
            {pkg.claimant ? ` · ${pkg.claimant}` : ''}
          </p>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-text-secondary">
          <span>{mockItemCount} 项费用</span>
          <span>合计 {formatCurrency(mockTotalAmount)}</span>
          {!isDemoData && (
            <span>明细演示以广州出差为例</span>
          )}
        </div>
      </div>

      {/* 小屏 Tab 导航（≤900px） */}
      <div className="tab-bar mb-3 shrink-0 min-[901px]:hidden">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`tab-bar-item ${
              activeTab === tab.id ? 'tab-bar-item-active' : 'tab-bar-item-inactive'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 小屏：单栏 Tab 内容，模块内部滚动 */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden min-[901px]:hidden">
        {activeTab === 'receipts' && <ReceiptPanel receipts={mockReceipts} />}
        {activeTab === 'expense' && <ExpenseFormPanel />}
        {activeTab === 'ai' && (
          <AIResultPanel
            stats={mockAIStats}
            categories={mockCategorySummary}
            alerts={mockAlerts}
          />
        )}
        {activeTab === 'summary' && (
          <ReimbursementSummaryPanel
            categories={mockCategorySummary}
            totalAmount={mockTotalAmount}
          />
        )}
      </div>

      {/* 大屏：2×2 四区工作台（>900px），一屏内展示 */}
      <div className="workbench-grid hidden min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3 min-[901px]:grid">
        <ReceiptPanel receipts={mockReceipts} />
        <ExpenseFormPanel />
        <AIResultPanel
          stats={mockAIStats}
          categories={mockCategorySummary}
          alerts={mockAlerts}
        />
        <ReimbursementSummaryPanel
          categories={mockCategorySummary}
          totalAmount={mockTotalAmount}
        />
      </div>
    </div>
  )
}
