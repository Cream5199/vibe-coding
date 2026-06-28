import { createContext } from 'react'
import type { CreatePackageFormData, ExpensePackage } from '../types'
import type { ExpenseFormData } from '../utils/expenseUtils'

export interface PackageContextValue {
  packages: ExpensePackage[]
  getPackage: (id: string) => ExpensePackage | undefined
  createPackage: (data: CreatePackageFormData) => ExpensePackage
  addExpense: (packageId: string, data: ExpenseFormData) => void
  updateExpense: (
    packageId: string,
    expenseId: string,
    data: ExpenseFormData,
  ) => void
  deleteExpense: (packageId: string, expenseId: string) => void
  deletePackage: (packageId: string) => void
  /** 清空 localStorage 并恢复默认演示数据 */
  clearLocalData: () => void
}

export const PackageContext = createContext<PackageContextValue | null>(null)
