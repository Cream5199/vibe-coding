import type { ExpensePackage } from '../types'
import { createSeedPackages } from '../data/mockData'
import { calcTotalAmount } from '../utils/expenseUtils'
import { refreshPackageMeta } from '../utils/packageUtils'

const STORAGE_KEY = 'expense-pack-agent:packages-v1'

/** 广州演示包期望金额（6 项种子数据合计） */
const GUANGZHOU_DEMO_TOTAL = 2799.9

interface StoredData {
  version: 1
  packages: ExpensePackage[]
}

/** 校验单条资料包结构是否可用 */
function isValidPackage(pkg: unknown): pkg is ExpensePackage {
  if (!pkg || typeof pkg !== 'object') return false
  const p = pkg as ExpensePackage
  return (
    typeof p.id === 'string' &&
    typeof p.name === 'string' &&
    Array.isArray(p.expenses) &&
    typeof p.owner === 'string'
  )
}

/** 兼容旧字段 claimant → owner，并刷新派生状态 */
function normalizePackage(pkg: ExpensePackage): ExpensePackage {
  const raw = pkg as ExpensePackage & { claimant?: string }
  const owner = pkg.owner || raw.claimant || '未填写'
  return refreshPackageMeta({
    ...pkg,
    owner,
    expenses: Array.isArray(pkg.expenses) ? pkg.expenses : [],
  })
}

/**
 * 修复 localStorage 数据：
 * - 过滤无效条目
 * - 补全缺失的种子资料包
 * - 广州演示包若被损坏（非 6 项或金额不对）则恢复种子
 */
function repairPackages(stored: ExpensePackage[]): ExpensePackage[] {
  const seeds = createSeedPackages()
  const seedById = new Map(seeds.map((p) => [p.id, p]))
  const valid = stored.filter(isValidPackage).map(normalizePackage)
  const byId = new Map(valid.map((p) => [p.id, p]))

  // 用户手动删除的资料包不再自动补回种子数据

  // 广州演示包：结构损坏时恢复默认 6 项演示数据
  const guangzhou = byId.get('pkg-guangzhou')
  const seedGuangzhou = seedById.get('pkg-guangzhou')
  if (guangzhou && seedGuangzhou) {
    const total = calcTotalAmount(guangzhou.expenses)
    const broken =
      guangzhou.expenses.length !== 6 ||
      Math.abs(total - GUANGZHOU_DEMO_TOTAL) > 0.01
    if (broken && guangzhou.name.includes('广州出差')) {
      byId.set('pkg-guangzhou', {
        ...seedGuangzhou,
        // 保留用户可能改过的名称以外的元信息
        name: guangzhou.name.includes('广州出差') ? seedGuangzhou.name : guangzhou.name,
      })
    }
  }

  // 种子包排前，用户自建按更新时间倒序
  const seedIds = new Set(seeds.map((s) => s.id))
  const seedList = seeds
    .map((s) => byId.get(s.id))
    .filter((p): p is ExpensePackage => Boolean(p))
  const userList = [...byId.values()]
    .filter((p) => !seedIds.has(p.id))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())

  return [...seedList, ...userList]
}

/** 从 localStorage 读取资料包列表 */
export function loadPackages(): ExpensePackage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeded = createSeedPackages()
      savePackages(seeded)
      return seeded
    }
    const parsed = JSON.parse(raw) as StoredData
    if (parsed.version !== 1 || !Array.isArray(parsed.packages)) {
      const seeded = createSeedPackages()
      savePackages(seeded)
      return seeded
    }
    const repaired = repairPackages(parsed.packages)
    savePackages(repaired)
    return repaired
  } catch {
    const seeded = createSeedPackages()
    savePackages(seeded)
    return seeded
  }
}

/** 保存资料包列表到 localStorage */
export function savePackages(packages: ExpensePackage[]): void {
  const data: StoredData = { version: 1, packages }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

/** 清空本地数据并恢复为默认演示种子包 */
export function clearAllLocalData(): ExpensePackage[] {
  localStorage.removeItem(STORAGE_KEY)
  const seeded = createSeedPackages()
  savePackages(seeded)
  return seeded
}
