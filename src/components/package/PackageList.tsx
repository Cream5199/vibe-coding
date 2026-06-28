import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ExpensePackage } from '../../types'
import { formatCurrency } from '../../data/mockData'
import { getPackageSummary } from '../../utils/packageUtils'
import { EMPTY } from '../ui/toastMessages'
import { Badge } from '../ui/Badge'
import { getPackageStatusTone, getTypeTone } from '../ui/badgeUtils'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

interface PackageCardProps {
  pkg: ExpensePackage
  onDeleteRequest: (pkg: ExpensePackage) => void
}

/** 卡片右上角更多菜单 */
function PackageCardMenu({ onDelete }: { onDelete: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className="package-menu-btn"
        aria-label="更多操作"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        ···
      </button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-20 cursor-default"
            aria-label="关闭菜单"
            onClick={() => setOpen(false)}
          />
          <div className="package-menu-dropdown">
            <button
              type="button"
              className="package-menu-item package-menu-item--danger"
              onClick={() => {
                setOpen(false)
                onDelete()
              }}
            >
              删除资料包
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/** 单个资料包卡片 */
function PackageCard({ pkg, onDeleteRequest }: PackageCardProps) {
  const navigate = useNavigate()
  const summary = getPackageSummary(pkg)

  return (
    <div className="package-card-wrap">
      <Card
        className="package-card text-left"
        onClick={() => navigate(`/workbench/${pkg.id}`)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-title text-[0.9375rem] leading-snug">{pkg.name}</h3>
            <p className="text-muted mt-2 text-xs">{pkg.dateRange}</p>
            {pkg.owner && (
              <p className="text-muted mt-1 text-xs">报销人 · {pkg.owner}</p>
            )}
          </div>
          <div className="flex items-start gap-1">
            <Badge tone={getPackageStatusTone(summary.statusLabel)}>{summary.statusLabel}</Badge>
            <PackageCardMenu onDelete={() => onDeleteRequest(pkg)} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge tone={getTypeTone()}>{pkg.type}</Badge>
          {summary.missingReceiptCount > 0 && (
            <Badge tone="warning">缺失 {summary.missingReceiptCount} 张票据</Badge>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-5 border-t border-border/70 pt-5">
          <div>
            <p className="text-muted text-xs">总金额</p>
            <p className="text-amount mt-1.5 text-base">{formatCurrency(summary.totalAmount)}</p>
          </div>
          <div>
            <p className="text-muted text-xs">费用条目</p>
            <p className="text-amount mt-1.5 text-base">{summary.itemCount} 项</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

interface PackageListProps {
  packages: ExpensePackage[]
  onDeleteRequest: (pkg: ExpensePackage) => void
  onCreateNew?: () => void
}

/** 资料包列表 */
export function PackageList({ packages, onDeleteRequest, onCreateNew }: PackageListProps) {
  if (packages.length === 0) {
    return (
      <div className="empty-state">
        <p className="text-secondary whitespace-pre-line text-sm leading-relaxed">
          {EMPTY.noPackages}
        </p>
        {onCreateNew && (
          <div className="empty-state-action">
            <Button onClick={onCreateNew}>新建资料包</Button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} onDeleteRequest={onDeleteRequest} />
      ))}
    </div>
  )
}
