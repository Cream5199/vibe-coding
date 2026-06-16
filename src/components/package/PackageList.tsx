import { useNavigate } from 'react-router-dom'
import type { ExpensePackage } from '../../types'
import { formatCurrency } from '../../data/mockData'
import { Badge } from '../ui/Badge'
import { getPackageStatusTone, getTypeTone } from '../ui/badgeUtils'
import { Card } from '../ui/Card'

interface PackageCardProps {
  pkg: ExpensePackage
}

/** 单个资料包卡片 */
function PackageCard({ pkg }: PackageCardProps) {
  const navigate = useNavigate()

  return (
    <Card
      className="text-left"
      onClick={() => navigate(`/workbench/${pkg.id}`)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-text-primary">{pkg.name}</h3>
          <p className="mt-1 text-sm text-text-secondary">{pkg.dateRange}</p>
        </div>
        <Badge tone={getPackageStatusTone(pkg.status)}>{pkg.status}</Badge>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone={getTypeTone()}>{pkg.type}</Badge>
        {pkg.missingReceiptCount > 0 && (
          <Badge tone="warning">缺失 {pkg.missingReceiptCount} 张票据</Badge>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
        <div>
          <p className="text-text-secondary">总金额</p>
          <p className="mt-0.5 font-semibold text-text-primary">
            {formatCurrency(pkg.totalAmount)}
          </p>
        </div>
        <div>
          <p className="text-text-secondary">费用条目</p>
          <p className="mt-0.5 font-semibold text-text-primary">{pkg.itemCount} 项</p>
        </div>
      </div>
    </Card>
  )
}

interface PackageListProps {
  packages: ExpensePackage[]
}

/** 资料包列表 */
export function PackageList({ packages }: PackageListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  )
}
