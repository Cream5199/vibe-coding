import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { CreatePackageFormData } from '../types'
import { clearAllLocalData, loadPackages, savePackages } from '../storage/packageStorage'
import type { ExpenseFormData } from '../utils/expenseUtils'
import { createExpenseItem, updateExpenseItem } from '../utils/expenseUtils'
import {
  createPackageFromForm,
  refreshPackageMeta,
} from '../utils/packageUtils'
import { PackageContext } from './packageContext'
import type { ExpensePackage } from '../types'

/** 更新指定资料包并持久化 */
function persistPackageUpdate(
  packages: ExpensePackage[],
  packageId: string,
  updater: (pkg: ExpensePackage) => ExpensePackage,
): ExpensePackage[] {
  return packages.map((pkg) =>
    pkg.id === packageId ? refreshPackageMeta(updater(pkg)) : pkg,
  )
}

/** 资料包全局状态 Provider */
export function PackageProvider({ children }: { children: ReactNode }) {
  const [packages, setPackages] = useState<ExpensePackage[]>(() => loadPackages())

  const commit = useCallback((next: ExpensePackage[]) => {
    setPackages(next)
    savePackages(next)
  }, [])

  const getPackage = useCallback(
    (id: string) => packages.find((p) => p.id === id),
    [packages],
  )

  const createPackage = useCallback(
    (data: CreatePackageFormData) => {
      const pkg = createPackageFromForm(data)
      commit([pkg, ...packages])
      return pkg
    },
    [commit, packages],
  )

  const addExpense = useCallback(
    (packageId: string, data: ExpenseFormData) => {
      const item = createExpenseItem(data)
      const next = persistPackageUpdate(packages, packageId, (pkg) => ({
        ...pkg,
        expenses: [...pkg.expenses, item],
      }))
      commit(next)
    },
    [commit, packages],
  )

  const updateExpense = useCallback(
    (packageId: string, expenseId: string, data: ExpenseFormData) => {
      const next = persistPackageUpdate(packages, packageId, (pkg) => ({
        ...pkg,
        expenses: pkg.expenses.map((e) =>
          e.id === expenseId ? updateExpenseItem(e, data) : e,
        ),
      }))
      commit(next)
    },
    [commit, packages],
  )

  const deleteExpense = useCallback(
    (packageId: string, expenseId: string) => {
      const next = persistPackageUpdate(packages, packageId, (pkg) => ({
        ...pkg,
        expenses: pkg.expenses.filter((e) => e.id !== expenseId),
      }))
      commit(next)
    },
    [commit, packages],
  )

  const deletePackage = useCallback(
    (packageId: string) => {
      commit(packages.filter((p) => p.id !== packageId))
    },
    [commit, packages],
  )

  const clearLocalData = useCallback(() => {
    const seeded = clearAllLocalData()
    setPackages(seeded)
  }, [])

  const value = useMemo(
    () => ({
      packages,
      getPackage,
      createPackage,
      addExpense,
      updateExpense,
      deleteExpense,
      deletePackage,
      clearLocalData,
    }),
    [
      packages,
      getPackage,
      createPackage,
      addExpense,
      updateExpense,
      deleteExpense,
      deletePackage,
      clearLocalData,
    ],
  )

  return <PackageContext.Provider value={value}>{children}</PackageContext.Provider>
}
