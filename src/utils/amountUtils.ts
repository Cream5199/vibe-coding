import { EXPENSE_AMOUNT_MAX, EXPENSE_AMOUNT_INPUT_MAX_LEN } from '../constants/fieldLimits'

/** 限制金额输入字符串（只允许数字与一个小数点，限制长度） */
export function sanitizeAmountInput(raw: string): string {
  let v = raw.replace(/[^\d.]/g, '')
  const dot = v.indexOf('.')
  if (dot !== -1) {
    v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, '')
    const [intPart, decPart = ''] = v.split('.')
    v = `${intPart.slice(0, 8)}.${decPart.slice(0, 2)}`
  } else {
    v = v.slice(0, 8)
  }
  return v.slice(0, EXPENSE_AMOUNT_INPUT_MAX_LEN)
}

/** 解析并校验金额，无效或超限返回 null */
export function parseExpenseAmount(input: string): number | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  const n = Number.parseFloat(trimmed)
  if (!Number.isFinite(n) || n <= 0 || n > EXPENSE_AMOUNT_MAX) return null
  return Math.round(n * 100) / 100
}

/** 格式化金额展示，避免科学计数法 */
export function formatAmountDisplay(amount: number): string {
  if (!Number.isFinite(amount)) return '—'
  return amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
