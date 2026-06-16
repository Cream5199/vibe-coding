import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockPackages } from '../data/mockData'
import { AppShell } from '../components/layout/AppShell'
import { CreatePackageForm } from '../components/package/CreatePackageForm'
import { PackageList } from '../components/package/PackageList'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'

/** 首页 / 资料包列表 */
export function HomePage() {
  const [showCreate, setShowCreate] = useState(false)
  const navigate = useNavigate()

  const handleCreate = () => {
    setShowCreate(false)
    // 演示阶段：创建后直接进入工作台，使用默认演示数据
    navigate('/workbench/new')
  }

  return (
    <AppShell
      title="ExpensePack Agent"
      subtitle="移动报销资料包助手"
      action={
        <Button onClick={() => setShowCreate(true)} className="shrink-0">
          新建资料包
        </Button>
      }
    >
      <section className="mb-6">
        <p className="max-w-2xl text-sm leading-relaxed text-text-secondary">
          将手机里散落的票据截图、订单记录与支付凭证，整理成可提交财务的标准化报销资料包。
        </p>
      </section>

      <PackageList packages={mockPackages} />

      <Modal open={showCreate} title="新建资料包" onClose={() => setShowCreate(false)}>
        <CreatePackageForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>
    </AppShell>
  )
}
