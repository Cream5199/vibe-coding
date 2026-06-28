import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePackages } from '../hooks/usePackages'
import { AppShell } from '../components/layout/AppShell'
import { CreatePackageForm } from '../components/package/CreatePackageForm'
import { PackageList } from '../components/package/PackageList'
import { ConfirmDialog } from '../components/workbench/ConfirmDialog'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { useToast } from '../components/ui/toastContext'
import { TOAST } from '../components/ui/toastMessages'
import type { CreatePackageFormData, ExpensePackage } from '../types'

/** 首页 / 资料包列表 */
export function HomePage() {
  const [showCreate, setShowCreate] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<ExpensePackage | null>(null)
  const navigate = useNavigate()
  const { packages, createPackage, deletePackage } = usePackages()
  const { showToast } = useToast()

  const handleCreate = (data: CreatePackageFormData) => {
    const pkg = createPackage(data)
    setShowCreate(false)
    showToast(TOAST.packageCreated)
    navigate(`/workbench/${pkg.id}`)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    deletePackage(deleteTarget.id)
    showToast(TOAST.packageDeleted)
    setDeleteTarget(null)
  }

  return (
    <AppShell
      title="ExpensePack Agent"
      subtitle="移动报销资料包助手"
      action={
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="rounded-lg px-2.5 py-1.5 text-sm text-muted transition-colors hover:bg-black/[0.04] hover:text-body"
          >
            关于
          </button>
          <Button onClick={() => setShowCreate(true)} className="shrink-0">
            新建资料包
          </Button>
        </div>
      }
    >
      <section className="mb-8">
        <p className="page-intro">
          将手机里散落的票据截图、订单记录与支付凭证，整理成可提交财务的标准化报销资料包。
        </p>
      </section>

      <PackageList
        packages={packages}
        onDeleteRequest={setDeleteTarget}
        onCreateNew={() => setShowCreate(true)}
      />

      <Modal open={showCreate} title="新建资料包" onClose={() => setShowCreate(false)}>
        <CreatePackageForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreate(false)}
        />
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="删除资料包？"
        message="删除后，该资料包及其中的费用条目将从本地移除。此操作不可撤销。"
        confirmLabel="确认删除"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppShell>
  )
}
