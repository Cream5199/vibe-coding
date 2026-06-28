import { useState } from 'react'
import type { CreatePackageFormData, ReimburseType } from '../../types'
import { reimbureTypeOptions } from '../../data/mockData'
import {
  PACKAGE_DESCRIPTION_MAX,
  PACKAGE_NAME_MAX,
  PACKAGE_OWNER_MAX,
} from '../../constants/fieldLimits'
import { CharCounter } from '../ui/CharCounter'
import { bindRequiredValidation, clearValidation } from '../ui/formValidation'
import { Button } from '../ui/Button'

interface CreatePackageFormProps {
  onSubmit: (data: CreatePackageFormData) => void
  onCancel?: () => void
}

/** 新建资料包表单 */
export function CreatePackageForm({ onSubmit, onCancel }: CreatePackageFormProps) {
  const [name, setName] = useState('')
  const [type, setType] = useState<ReimburseType>('出差')
  const [dateStart, setDateStart] = useState('')
  const [dateEnd, setDateEnd] = useState('')
  const [owner, setOwner] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (dateStart && dateEnd && dateEnd < dateStart) {
      return
    }
    const dateRange =
      dateStart && dateEnd ? `${dateStart} ~ ${dateEnd}` : dateStart || dateEnd
    onSubmit({
      name: name.trim(),
      type,
      dateRange,
      owner: owner.trim(),
      description: description.trim(),
    })
  }

  const dateRangeInvalid = Boolean(dateStart && dateEnd && dateEnd < dateStart)

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="资料包名称">
        <input
          className="field-input"
          placeholder="例如：广州出差报销资料包"
          value={name}
          maxLength={PACKAGE_NAME_MAX}
          onChange={(e) => setName(e.target.value)}
          onInvalid={bindRequiredValidation}
          onInput={clearValidation}
          required
        />
      </Field>

      <Field label="报销类型">
        <select
          className="field-input field-select"
          value={type}
          onChange={(e) => setType(e.target.value as ReimburseType)}
        >
          {reimbureTypeOptions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="时间范围">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            className="field-input"
            value={dateStart}
            onChange={(e) => setDateStart(e.target.value)}
            onInvalid={bindRequiredValidation}
            onInput={clearValidation}
            required
            aria-label="开始日期"
          />
          <input
            type="date"
            className="field-input"
            value={dateEnd}
            min={dateStart || undefined}
            onChange={(e) => setDateEnd(e.target.value)}
            onInvalid={bindRequiredValidation}
            onInput={clearValidation}
            required
            aria-label="结束日期"
          />
        </div>
        {dateRangeInvalid && (
          <p className="mt-1 text-xs text-risk">结束日期不能早于开始日期</p>
        )}
      </Field>

      <Field label="报销人">
        <input
          className="field-input"
          placeholder="请输入报销人姓名"
          value={owner}
          maxLength={PACKAGE_OWNER_MAX}
          onChange={(e) => setOwner(e.target.value)}
          onInvalid={bindRequiredValidation}
          onInput={clearValidation}
          required
        />
      </Field>

      <Field label="项目说明 / 用途说明">
        <textarea
          className="field-input min-h-[96px] resize-none"
          placeholder="简要说明本次报销的背景与用途"
          value={description}
          maxLength={PACKAGE_DESCRIPTION_MAX}
          onChange={(e) => setDescription(e.target.value)}
        />
        <CharCounter current={description.length} max={PACKAGE_DESCRIPTION_MAX} />
      </Field>

      <div className="flex gap-3 pt-2">
        <Button type="submit" className="flex-1" disabled={dateRangeInvalid}>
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
      <span className="form-label">{label}</span>
      {children}
    </label>
  )
}
