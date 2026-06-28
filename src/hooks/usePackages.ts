import { useContext } from 'react'
import { PackageContext } from '../context/packageContext'

/** 读取资料包 Context */
export function usePackages() {
  const ctx = useContext(PackageContext)
  if (!ctx) {
    throw new Error('usePackages 必须在 PackageProvider 内使用')
  }
  return ctx
}

/** 读取单个资料包（工作台页用） */
export function usePackage(id: string | undefined) {
  const { getPackage, addExpense, updateExpense, deleteExpense } = usePackages()
  const pkg = id ? getPackage(id) : undefined
  return { pkg, addExpense, updateExpense, deleteExpense }
}
