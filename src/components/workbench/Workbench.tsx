import { useState } from 'react'
import type { ExpenseCategory, ExpenseItem, ExpensePackage, ExpenseStatusFilter } from '../../types'
import { formatCurrency } from '../../data/mockData'
import {
  calcTotalAmount,
  deriveAlerts,
  deriveCategorySummary,
  derivePackageStats,
  expensesToReceipts,
  filterExpensesByStatus,
  type ExpenseFormData,
} from '../../utils/expenseUtils'
import { AIResultPanel } from './AIResultPanel'
import { ExpenseFormPanel } from './ExpenseFormPanel'
import { ReceiptPanel } from './ReceiptPanel'
import { ReimbursementSummaryPanel } from './ReimbursementSummaryPanel'
import { useToast } from '../ui/toastContext'
import { TOAST } from '../ui/toastMessages'
import { ConfirmDialog } from './ConfirmDialog'

type WorkbenchTab = 'receipts' | 'expense' | 'ai' | 'summary'

const tabs: { id: WorkbenchTab; label: string }[] = [
  { id: 'receipts', label: '票据/订单' },
  { id: 'expense', label: '费用录入' },
  { id: 'ai', label: 'AI 整理' },
  { id: 'summary', label: '报销清单' },
]

interface WorkbenchProps {
  pkg: ExpensePackage
  onAddExpense: (data: ExpenseFormData) => void
  onUpdateExpense: (expenseId: string, data: ExpenseFormData) => void
  onDeleteExpense: (expenseId: string) => void
}

/** 报销工作台：大屏 2×2 四区，小屏 Tab 切换 */
export function Workbench({
  pkg,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
}: WorkbenchProps) {
  const { showToast } = useToast()
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('receipts')
  const [statusFilter, setStatusFilter] = useState<ExpenseStatusFilter>('all')
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ExpenseItem | null>(null)

  const expenses = pkg.expenses
  const filteredExpenses = filterExpensesByStatus(expenses, statusFilter)
  const receipts = expensesToReceipts(filteredExpenses)
  const categorySummary = deriveCategorySummary(expenses)
  const stats = derivePackageStats(expenses)
  const alerts = deriveAlerts(expenses)
  const totalAmount = calcTotalAmount(expenses)
  const itemCount = expenses.length

  const handleTabClick = (tab: WorkbenchTab) => {
    setActiveTab(tab)
    if (tab === 'receipts' && statusFilter !== 'all') {
      // 票据 Tab 保留 AI 色块筛选，便于对照查看
      return
    }
    if (tab === 'expense' || tab === 'summary') {
      setStatusFilter('all')
    }
  }

  const handleStatusFilter = (filter: ExpenseStatusFilter) => {
    setStatusFilter((prev) => (prev === filter ? 'all' : filter))
    setActiveTab(filter === 'all' ? activeTab : 'ai')
  }

  const handleEditExpense = (item: ExpenseItem) => {
    setEditingExpense(item)
    setActiveTab('expense')
  }

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return
    onDeleteExpense(deleteTarget.id)
    showToast(TOAST.expenseDeleted)
    if (editingExpense?.id === deleteTarget.id) {
      setEditingExpense(null)
    }
    setDeleteTarget(null)
  }

  const expensePanelProps = {
    expenses,
    editingExpense,
    onAddExpense,
    onUpdateExpense,
    onEdit: handleEditExpense,
    onCancelEdit: () => setEditingExpense(null),
    onDeleteRequest: (item: ExpenseItem) => setDeleteTarget(item),
  }

  const receiptPanelProps = {
    receipts,
    statusFilter,
    onSelect: (id: string) => {
      const item = expenses.find((e) => e.id === id)
      if (item) handleEditExpense(item)
    },
    onDeleteRequest: (id: string) => {
      const item = expenses.find((e) => e.id === id)
      if (item) setDeleteTarget(item)
    },
    onClearFilter: () => setStatusFilter('all'),
  }

  const aiPanelProps = {
    stats,
    categories: categorySummary,
    alerts,
    expenses,
    statusFilter,
    onStatusFilter: handleStatusFilter,
    onClearFilter: () => setStatusFilter('all'),
    onSelectExpense: handleEditExpense,
  }

  const summaryPanelProps = {
    pkg,
    categories: categorySummary,
    totalAmount,
    itemCount,
    expenses,
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      {/* 资料包信息条 */}
      <div className="workbench-info-bar mb-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="info-title truncate">{pkg.name}</p>
          <p className="info-meta">
            {pkg.type} · {pkg.dateRange}
            {pkg.owner ? ` · ${pkg.owner}` : ''}
          </p>
        </div>
        <div className="info-stats mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5">
          <span>{itemCount} 项费用</span>
          <span>
            合计 <span className="info-amount">{formatCurrency(totalAmount)}</span>
          </span>
        </div>
      </div>

      {/* Tab 导航：仅小屏切换；大屏四区同屏展示 */}
      <div className="tab-bar mb-3 shrink-0 min-[901px]:hidden" role="tablist" aria-label="工作台分区">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`tab-bar-item ${
              activeTab === tab.id ? 'tab-bar-item-active' : 'tab-bar-item-inactive'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 小屏：单栏 Tab 内容（切换时面板短暂高亮，不改变布局） */}
      <div
        key={activeTab}
        className="tab-panel-viewport flex min-h-0 flex-1 flex-col overflow-hidden min-[901px]:hidden"
        role="tabpanel"
        aria-label={tabs.find((t) => t.id === activeTab)?.label}
      >
        {activeTab === 'receipts' && <ReceiptPanel {...receiptPanelProps} />}
        {activeTab === 'expense' && <ExpenseFormPanel {...expensePanelProps} />}
        {activeTab === 'ai' && <AIResultPanel {...aiPanelProps} />}
        {activeTab === 'summary' && <ReimbursementSummaryPanel {...summaryPanelProps} />}
      </div>

      {/* 大屏：2×2 四区同屏 */}
      <div className="workbench-grid hidden min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-3 min-[901px]:grid">
        <ReceiptPanel {...receiptPanelProps} />
        <ExpenseFormPanel {...expensePanelProps} />
        <AIResultPanel {...aiPanelProps} />
        <ReimbursementSummaryPanel {...summaryPanelProps} />
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="确认删除"
        message={`确定删除「${deleteTarget?.name}」吗？此操作不可撤销。`}
        confirmLabel="删除"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}

export type { ExpenseCategory }
