import { useState } from 'react'
import type { CreatePackageFormData, ReimburseType } from '../../types'
import { reimbureTypeOptions } from '../../data/mockData'
import { Button } from '../ui/Button'

interface CreatePackageFormProps {
  onSubmit: (data: CreatePackageFormData) => void
  onCancel?: () => void
}

const initialForm: CreatePackageFormData = {
  name: '',
  type: '出差',
  dateRange: '',
  claimant: '',
  description: '',
}

/** 新建资料包表单 */
export function CreatePackageForm({ onSubmit, onCancel }: CreatePackageFormProps) {
  const [form, setForm] = useState<CreatePackageFormData>(initialForm)

  const handleChange = (
    field: keyof CreatePackageFormData,
    value: string | ReimburseType,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="资料包名称">
        <input
          className="field-input"
          placeholder="例如：广州出差报销资料包"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          required
        />
      </Field>

      <Field label="报销类型">
        <select
          className="field-input"
          value={form.type}
          onChange={(e) => handleChange('type', e.target.value as ReimburseType)}
        >
          {reimbureTypeOptions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>

      <Field label="时间范围">
        <input
          className="field-input"
          placeholder="2026-05-12 ~ 2026-05-14"
          value={form.dateRange}
          onChange={(e) => handleChange('dateRange', e.target.value)}
          required
        />
      </Field>

      <Field label="报销人">
        <input
          className="field-input"
          placeholder="请输入报销人姓名"
          value={form.claimant}
          onChange={(e) => handleChange('claimant', e.target.value)}
          required
        />
      </Field>

      <Field label="项目说明 / 用途说明">
        <textarea
          className="field-input min-h-[96px] resize-none"
          placeholder="简要说明本次报销的背景与用途"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
        />
      </Field>

      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1">
          创建并进入工作台
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            取消
          </Button>
        )}
      </div>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-text-primary">{label}</span>
      {children}
    </label>
  )
}
