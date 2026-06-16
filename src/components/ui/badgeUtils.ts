import type { PackageStatus } from '../../types'

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'risk'

/** 资料包状态对应色调 */
export function getPackageStatusTone(status: PackageStatus): BadgeTone {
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

/** 报销类型标签色调 */
export function getTypeTone(): BadgeTone {
  return 'accent'
}
