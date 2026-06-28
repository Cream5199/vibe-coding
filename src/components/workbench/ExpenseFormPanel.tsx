import { useRef, useState } from 'react'
import type { ExpenseCategory, ExpenseItem } from '../../types'
import { expenseCategoryOptions, formatCurrency } from '../../data/mockData'
import {
  EXPENSE_NOTE_MAX,
  EXPENSE_PURPOSE_MAX,
  VOUCHER_IMAGE_MAX_BYTES,
} from '../../constants/fieldLimits'
import { useToast } from '../ui/toastContext'
import { TOAST } from '../ui/toastMessages'
import type { ExpenseFormData } from '../../utils/expenseUtils'
import { expenseToFormData, itemStatusLabel } from '../../utils/expenseUtils'
import { parseExpenseAmount, sanitizeAmountInput } from '../../utils/amountUtils'
import { CharCounter } from '../ui/CharCounter'
import { bindRequiredValidation, clearValidation } from '../ui/formValidation'
import { Badge } from '../ui/Badge'
import { getItemStatusTone } from '../ui/badgeUtils'
import { Button } from '../ui/Button'
import { Card, PanelHeader, PanelListItem } from '../ui/Card'

/** 图片凭证大小上限 2MB */
const MAX_IMAGE_BYTES = VOUCHER_IMAGE_MAX_BYTES

interface ExpenseFormPanelProps {
  expenses: ExpenseItem[]
  editingExpense: ExpenseItem | null
  onAddExpense: (data: ExpenseFormData) => void
  onUpdateExpense: (expenseId: string, data: ExpenseFormData) => void
  onEdit: (item: ExpenseItem) => void
  onCancelEdit: () => void
  onDeleteRequest: (item: ExpenseItem) => void
}

const defaultCategory: ExpenseCategory = '交通费'

const emptyForm = (): ExpenseFormData => ({
  date: new Date().toISOString().slice(0, 10),
  amount: 0,
  category: defaultCategory,
  purpose: '',
  note: '',
  hasInvoice: false,
})

/** 右上：费用录入区 + 凭证上传 + 条目列表 */
export function ExpenseFormPanel(props: ExpenseFormPanelProps) {
  const {
    expenses,
    editingExpense,
    onAddExpense,
    onUpdateExpense,
    onEdit,
    onCancelEdit,
    onDeleteRequest,
  } = props

  const [addVersion, setAddVersion] = useState(0)
  const formKey = editingExpense?.id ?? `new-${addVersion}`

  const handleAdded = () => setAddVersion((v) => v + 1)

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <ExpenseFormBody
        key={formKey}
        editingExpense={editingExpense}
        expenses={expenses}
        onAddExpense={onAddExpense}
        onUpdateExpense={onUpdateExpense}
        onEdit={onEdit}
        onCancelEdit={onCancelEdit}
        onDeleteRequest={onDeleteRequest}
        onAdded={handleAdded}
      />
    </Card>
  )
}

interface ExpenseFormBodyProps {
  editingExpense: ExpenseItem | null
  expenses: ExpenseItem[]
  onAddExpense: (data: ExpenseFormData) => void
  onUpdateExpense: (expenseId: string, data: ExpenseFormData) => void
  onEdit: (item: ExpenseItem) => void
  onCancelEdit: () => void
  onDeleteRequest: (item: ExpenseItem) => void
  onAdded: () => void
}

/** 表单主体 */
function ExpenseFormBody({
  editingExpense,
  expenses,
  onAddExpense,
  onUpdateExpense,
  onEdit,
  onCancelEdit,
  onDeleteRequest,
  onAdded,
}: ExpenseFormBodyProps) {
  const { showToast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isEditing = editingExpense !== null
  const initial = isEditing ? expenseToFormData(editingExpense) : emptyForm()

  const [form, setForm] = useState<ExpenseFormData>(initial)
  const [amountInput, setAmountInput] = useState(isEditing ? String(initial.amount) : '')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showToast(TOAST.imageTypeError)
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      showToast(TOAST.imageSizeError)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result as string
      setForm((f) => ({ ...f, imageData: dataUrl, hasInvoice: true }))
      showToast(TOAST.imageAdded)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleRemoveImage = () => {
    setForm((f) => ({ ...f, imageData: undefined }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const parsedAmount = parseExpenseAmount(amountInput)
    if (!form.date) {
      showToast(TOAST.fillDate)
      return
    }
    if (!form.category) {
      showToast(TOAST.fillCategory)
      return
    }
    if (parsedAmount === null) {
      showToast(amountInput.trim() ? TOAST.amountTooLarge : TOAST.fillAmount)
      return
    }

    const payload: ExpenseFormData = { ...form, amount: parsedAmount }

    if (isEditing && editingExpense) {
      onUpdateExpense(editingExpense.id, payload)
      showToast(TOAST.expenseUpdated)
      onCancelEdit()
    } else {
      onAddExpense(payload)
      showToast(TOAST.expenseAdded)
      onAdded()
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <PanelHeader
        title={isEditing ? '编辑费用' : '费用录入'}
        subtitle={isEditing ? '可上传凭证、修改后保存或删除' : '手动补充费用并上传凭证'}
        action={
          isEditing && editingExpense ? (
            <div className="flex shrink-0 gap-1">
              <Button variant="ghost" size="sm" onClick={onCancelEdit}>
                取消
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-risk"
                onClick={() => onDeleteRequest(editingExpense)}
              >
                删除
              </Button>
            </div>
          ) : undefined
        }
      />
      <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="scroll-area min-h-0 flex-1 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="日期">
              <input
                type="date"
                className="field-input"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                onInvalid={bindRequiredValidation}
                onInput={clearValidation}
                required
              />
            </Field>
            <Field label="金额">
              <input
                type="text"
                inputMode="decimal"
                className="field-input"
                placeholder="0.00"
                value={amountInput}
                onChange={(e) => setAmountInput(sanitizeAmountInput(e.target.value))}
                onInvalid={bindRequiredValidation}
                onInput={clearValidation}
                required
              />
            </Field>
          </div>

          <Field label="费用类型">
            <select
              className="field-input field-select"
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value as ExpenseCategory }))
              }
            >
              {expenseCategoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </Field>

          <Field label="用途">
            <input
              className="field-input"
              placeholder="例如：机场至酒店"
              value={form.purpose}
              maxLength={EXPENSE_PURPOSE_MAX}
              onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))}
            />
            <CharCounter current={form.purpose.length} max={EXPENSE_PURPOSE_MAX} />
          </Field>

          <Field label="备注">
            <textarea
              className="field-input min-h-[56px] resize-none"
              placeholder="可选备注"
              value={form.note}
              maxLength={EXPENSE_NOTE_MAX}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            />
            <CharCounter current={form.note.length} max={EXPENSE_NOTE_MAX} />
          </Field>

          {/* 凭证上传：放在费用录入 / 编辑区 */}
          <div className="voucher-upload-box">
            <p className="text-muted mb-2 text-xs font-medium">凭证图片</p>
            {form.imageData ? (
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <img
                    src={form.imageData}
                    alt="凭证预览"
                    className="h-20 w-20 rounded-lg border border-border object-cover"
                  />
                  <button
                    type="button"
                    className="voucher-remove-btn"
                    aria-label="移除图片"
                    onClick={handleRemoveImage}
                  >
                    ×
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    更换图片
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
              >
                上传图片凭证
              </Button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
            <p className="mt-2 text-[11px] text-text-secondary">
              支持 JPG / PNG，最大 2MB，保存至本地
            </p>
          </div>

          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={form.hasInvoice}
              onChange={(e) => setForm((f) => ({ ...f, hasInvoice: e.target.checked }))}
            />
            已有发票 / 凭证
          </label>

          {/* 非编辑模式才显示条目列表，避免编辑时表单被挤没 */}
          {!isEditing && expenses.length > 0 && (
            <div className="border-t border-border pt-3">
              <p className="mb-2 text-xs font-medium text-text-secondary">
                当前条目（{expenses.length}）
              </p>
              <div className="space-y-2">
                {expenses.map((item) => (
                  <PanelListItem key={item.id}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {item.name}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {item.date} · {formatCurrency(item.amount)}
                        </p>
                        <div className="mt-1.5">
                          <Badge tone={getItemStatusTone(itemStatusLabel(item.status))}>
                            {itemStatusLabel(item.status)}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(item)}>
                          编辑
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="text-risk"
                          onClick={() => onDeleteRequest(item)}
                        >
                          删除
                        </Button>
                      </div>
                    </div>
                  </PanelListItem>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 shrink-0 border-t border-border pt-3">
          <Button type="submit" variant="secondary" className="w-full">
            {isEditing ? '保存修改' : '添加条目'}
          </Button>
        </div>
      </form>
    </div>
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
