import { useCallback } from 'react'
import { useToast } from '../components/ui/toastContext'
import { TOAST } from '../components/ui/toastMessages'

/** 触发后续阶段功能占位提示 */
export function usePhase2Toast() {
  const { showToast } = useToast()
  return useCallback(() => showToast(TOAST.phaseLater), [showToast])
}
