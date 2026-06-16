import { useParams } from 'react-router-dom'
import { mockPackages, mockWorkbenchPackage } from '../data/mockData'
import { AppShell } from '../components/layout/AppShell'
import { Workbench } from '../components/workbench/Workbench'

/** 报销工作台页 */
export function WorkbenchPage() {
  const { id } = useParams<{ id: string }>()

  // 根据 id 查找资料包；新建或未匹配时回退到默认演示包
  const pkg =
    mockPackages.find((p) => p.id === id) ??
    (id === 'new'
      ? { ...mockWorkbenchPackage, id: 'new', name: '新建资料包（演示）' }
      : mockWorkbenchPackage)

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      <AppShell
        title="报销工作台"
        subtitle={pkg.name}
        showBack
        backTo="/"
        compact
      >
        <Workbench pkg={pkg} />
      </AppShell>
    </div>
  )
}
