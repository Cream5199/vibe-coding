import { useCallback } from 'react'
import { useToast } from '../components/ui/toastContext'
import { PHASE2_TOAST_MESSAGE } from '../components/ui/toastMessages'

/** 触发第二阶段功能占位提示 */
export function usePhase2Toast() {
  const { showToast } = useToast()
  return useCallback(() => showToast(PHASE2_TOAST_MESSAGE), [showToast])
}
