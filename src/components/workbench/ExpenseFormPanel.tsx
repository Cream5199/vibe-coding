import { expenseCategoryOptions } from '../../data/mockData'
import { usePhase2Toast } from '../../hooks/usePhase2Toast'
import { Button } from '../ui/Button'
import { Card, PanelHeader } from '../ui/Card'

/** 右上：费用录入区（静态表单） */
export function ExpenseFormPanel() {
  const showPhase2Toast = usePhase2Toast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    showPhase2Toast()
  }

  return (
    <Card className="flex h-full min-h-0 flex-col overflow-hidden">
      <PanelHeader title="费用录入" subtitle="手动补充或修正费用条目" />
      <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="scroll-area min-h-0 flex-1 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Field label="日期">
              <input type="date" className="field-input" defaultValue="2026-05-14" />
            </Field>
            <Field label="金额">
              <input type="number" className="field-input" placeholder="0.00" step="0.01" />
            </Field>
          </div>

          <Field label="费用类型">
            <select className="field-input" defaultValue="交通费">
              {expenseCategoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </Field>

          <Field label="用途">
            <input className="field-input" placeholder="例如：机场至酒店" />
          </Field>

          <Field label="备注">
            <textarea
              className="field-input min-h-[72px] resize-none"
              placeholder="可选备注"
            />
          </Field>

          <label className="flex items-center gap-2 text-sm text-text-secondary">
            <input type="checkbox" className="h-4 w-4 rounded border-border" />
            已有发票 / 凭证
          </label>
        </div>

        <div className="mt-3 shrink-0 border-t border-border pt-3">
          <Button type="submit" variant="secondary" className="w-full">
            添加条目
          </Button>
        </div>
      </form>
    </Card>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-text-secondary">{label}</span>
      {children}
    </label>
  )
}
