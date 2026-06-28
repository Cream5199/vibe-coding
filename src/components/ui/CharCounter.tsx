/** 表单字数统计 */
export function CharCounter({ current, max }: { current: number; max: number }) {
  const over = current > max
  return (
    <p
      className={`mt-1 text-right text-[11px] ${over ? 'text-risk' : 'text-text-muted'}`}
      aria-live="polite"
    >
      {current}/{max}
    </p>
  )
}
