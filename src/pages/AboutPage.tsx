import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ConfirmDialog } from '../components/workbench/ConfirmDialog'
import { useToast } from '../components/ui/toastContext'
import { usePackages } from '../hooks/usePackages'
import {
  APP_DESCRIPTION,
  APP_NAME,
  APP_SUBTITLE,
  APP_VERSION,
  DATA_STORAGE_NOTE,
  DISCLAIMER,
  PRIVACY_NOTE,
} from '../constants/appMeta'

/** 关于 / 设置页：版本信息、隐私与免责声明、清空本地数据 */
export function AboutPage() {
  const navigate = useNavigate()
  const { clearLocalData } = usePackages()
  const { showToast } = useToast()
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const handleClearLocalData = () => {
    clearLocalData()
    setShowClearConfirm(false)
    showToast('本地数据已清空，已恢复默认演示资料包')
    navigate('/')
  }

  return (
    <AppShell title="关于" subtitle={APP_NAME} showBack backTo="/">
      <div className="mx-auto flex max-w-2xl flex-col gap-4">
        <Card className="p-5 sm:p-6">
          <h2 className="text-title text-lg">{APP_NAME}</h2>
          <p className="mt-1 text-sm text-muted">{APP_SUBTITLE}</p>
          <p className="mt-3 text-sm text-secondary">版本 {APP_VERSION}</p>
          <p className="mt-4 text-sm leading-relaxed text-body">{APP_DESCRIPTION}</p>
        </Card>

        <Card className="p-5 sm:p-6">
          <h3 className="text-title text-base">数据存储</h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{DATA_STORAGE_NOTE}</p>
          <div className="mt-4">
            <Button variant="danger" size="sm" onClick={() => setShowClearConfirm(true)}>
              清空本地数据
            </Button>
            <p className="mt-2 text-xs text-muted">
              将删除本机全部资料包与费用记录，并恢复为默认演示数据。此操作不可撤销。
            </p>
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <details className="about-details">
            <summary className="text-title cursor-pointer text-base">隐私说明</summary>
            <p className="mt-3 text-sm leading-relaxed text-secondary">{PRIVACY_NOTE}</p>
          </details>
        </Card>

        <Card className="p-5 sm:p-6">
          <details className="about-details">
            <summary className="text-title cursor-pointer text-base">用户协议 / 免责声明</summary>
            <p className="mt-3 text-sm leading-relaxed text-secondary">{DISCLAIMER}</p>
          </details>
        </Card>
      </div>

      <ConfirmDialog
        open={showClearConfirm}
        title="清空本地数据？"
        message="将删除本机全部资料包与费用记录，并恢复为默认演示资料包。此操作不可撤销。"
        confirmLabel="确认清空"
        onConfirm={handleClearLocalData}
        onCancel={() => setShowClearConfirm(false)}
      />
    </AppShell>
  )
}
