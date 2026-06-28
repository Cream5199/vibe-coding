import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { usePackage } from '../hooks/usePackages'
import { AppShell } from '../components/layout/AppShell'
import { Workbench } from '../components/workbench/Workbench'

/** 报销工作台页 */
export function WorkbenchPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { pkg, addExpense, updateExpense, deleteExpense } = usePackage(id)

  // 资料包被删除后自动回首页
  useEffect(() => {
    if (id && !pkg) {
      navigate('/', { replace: true })
    }
  }, [id, pkg, navigate])

  if (!id || !pkg) {
    return null
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <AppShell
        title="报销工作台"
        subtitle={pkg.name}
        showBack
        backTo="/"
        compact
      >
        <Workbench
          pkg={pkg}
          onAddExpense={(data) => addExpense(pkg.id, data)}
          onUpdateExpense={(expenseId, data) => updateExpense(pkg.id, expenseId, data)}
          onDeleteExpense={(expenseId) => deleteExpense(pkg.id, expenseId)}
        />
      </AppShell>
    </div>
  )
}
