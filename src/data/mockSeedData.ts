import type { ExpenseCategory, ExpenseItem } from '../types'

/** 旧版种子：票据 / 订单区假数据 */
export const mockReceipts = [
  {
    id: 'r1',
    name: '滴滴出行',
    amount: 45.6,
    date: '2026-05-12',
    source: '滴滴 App',
    category: '交通费' as ExpenseCategory,
  },
  {
    id: 'r2',
    name: '高铁票',
    amount: 74.5,
    date: '2026-05-12',
    source: '12306',
    category: '交通费' as ExpenseCategory,
  },
  {
    id: 'r3',
    name: '酒店订单',
    amount: 589.0,
    date: '2026-05-12',
    source: '携程',
    category: '住宿费' as ExpenseCategory,
  },
  {
    id: 'r4',
    name: '餐饮小票',
    amount: 226.0,
    date: '2026-05-13',
    source: '拍照上传',
    category: '餐饮费' as ExpenseCategory,
  },
  {
    id: 'r5',
    name: '淘宝办公用品',
    amount: 214.8,
    date: '2026-05-13',
    source: '淘宝订单',
    category: '办公用品' as ExpenseCategory,
  },
  {
    id: 'r6',
    name: '发票截图',
    amount: 1650.0,
    date: '2026-05-13',
    source: '微信相册',
    category: '业务招待费' as ExpenseCategory,
  },
]

/** 旧版种子：费用条目假数据（共 6 项） */
export const mockExpenses: Array<
  Omit<ExpenseItem, 'status' | 'createdAt' | 'purpose'> & {
    purpose?: string
    hasInvoice: boolean
  }
> = [
  {
    id: 'e1',
    name: '滴滴出行',
    amount: 45.6,
    date: '2026-05-12',
    category: '交通费',
    hasInvoice: false,
    purpose: '机场至酒店',
  },
  {
    id: 'e2',
    name: '高铁票',
    amount: 74.5,
    date: '2026-05-12',
    category: '交通费',
    hasInvoice: true,
    purpose: '深圳北 → 广州南',
  },
  {
    id: 'e3',
    name: '酒店订单',
    amount: 589.0,
    date: '2026-05-12',
    category: '住宿费',
    hasInvoice: true,
    purpose: '出差住宿 2 晚',
  },
  {
    id: 'e4',
    name: '餐饮费',
    amount: 226.0,
    date: '2026-05-13',
    category: '餐饮费',
    hasInvoice: false,
    purpose: '客户工作餐',
  },
  {
    id: 'e5',
    name: '淘宝办公用品',
    amount: 214.8,
    date: '2026-05-13',
    category: '办公用品',
    hasInvoice: true,
    purpose: '会议资料打印',
  },
  {
    id: 'e6',
    name: '业务招待费',
    amount: 1650.0,
    date: '2026-05-13',
    category: '业务招待费',
    hasInvoice: true,
    purpose: '客户晚宴',
    note: '金额较高，建议补充说明',
  },
]
