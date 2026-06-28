import type { PackageStatusLabel } from '../../types'
import type { ItemStatusLabel } from '../../types'

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'risk'

/** 资料包状态对应色调 */
export function getPackageStatusTone(status: PackageStatusLabel): BadgeTone {
  switch (status) {
    case '待整理':
      return 'neutral'
    case '待确认':
      return 'warning'
    case '已生成':
      return 'success'
    default:
      return 'neutral'
  }
}

/** 费用条目 / 分类状态对应色调 */
export function getItemStatusTone(status: ItemStatusLabel): BadgeTone {
  switch (status) {
    case '正常':
      return 'success'
    case '需确认':
      return 'warning'
    case '异常':
      return 'risk'
  }
}

/** 报销类型标签色调 */
export function getTypeTone(): BadgeTone {
  return 'accent'
}
