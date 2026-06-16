import type {
  AlertItem,
  AIStats,
  CategorySummary,
  ExpenseItem,
  ExpensePackage,
  ReceiptItem,
} from '../types'

/** 票据 / 订单区假数据 */
export const mockReceipts: ReceiptItem[] = [
  {
    id: 'r1',
    name: '滴滴出行',
    amount: 45.6,
    date: '2026-05-12',
    source: '滴滴 App',
    category: '交通费',
  },
  {
    id: 'r2',
    name: '高铁票',
    amount: 74.5,
    date: '2026-05-12',
    source: '12306',
    category: '交通费',
  },
  {
    id: 'r3',
    name: '酒店订单',
    amount: 589.0,
    date: '2026-05-12',
    source: '携程',
    category: '住宿费',
  },
  {
    id: 'r4',
    name: '餐饮小票',
    amount: 226.0,
    date: '2026-05-13',
    source: '拍照上传',
    category: '餐饮费',
  },
  {
    id: 'r5',
    name: '淘宝办公用品',
    amount: 214.8,
    date: '2026-05-13',
    source: '淘宝订单',
    category: '办公用品',
  },
  {
    id: 'r6',
    name: '发票截图',
    amount: 1650.0,
    date: '2026-05-13',
    source: '微信相册',
    category: '业务招待费',
  },
]

/** 费用条目假数据（共 6 项） */
export const mockExpenses: ExpenseItem[] = [
  {
    id: 'e1',
    name: '滴滴出行',
    amount: 45.6,
    date: '2026-05-12',
    category: '交通费',
    status: '缺失发票',
    hasInvoice: false,
    purpose: '机场至酒店',
  },
  {
    id: 'e2',
    name: '高铁票',
    amount: 74.5,
    date: '2026-05-12',
    category: '交通费',
    status: '已识别',
    hasInvoice: true,
    purpose: '深圳北 → 广州南',
  },
  {
    id: 'e3',
    name: '酒店订单',
    amount: 589.0,
    date: '2026-05-12',
    category: '住宿费',
    status: '已识别',
    hasInvoice: true,
    purpose: '出差住宿 2 晚',
  },
  {
    id: 'e4',
    name: '餐饮费',
    amount: 226.0,
    date: '2026-05-13',
    category: '餐饮费',
    status: '需确认',
    hasInvoice: false,
    purpose: '客户工作餐',
  },
  {
    id: 'e5',
    name: '淘宝办公用品',
    amount: 214.8,
    date: '2026-05-13',
    category: '办公用品',
    status: '已识别',
    hasInvoice: true,
    purpose: '会议资料打印',
  },
  {
    id: 'e6',
    name: '业务招待费',
    amount: 1650.0,
    date: '2026-05-13',
    category: '业务招待费',
    status: '异常',
    hasInvoice: true,
    purpose: '客户晚宴',
    note: '金额较高，建议补充说明',
  },
]

/** 分类汇总（与费用条目一致） */
export const mockCategorySummary: CategorySummary[] = [
  { category: '交通费', amount: 120.1, count: 2, status: '需确认' },
  { category: '住宿费', amount: 589.0, count: 1, status: '正常' },
  { category: '餐饮费', amount: 226.0, count: 1, status: '需确认' },
  { category: '办公用品', amount: 214.8, count: 1, status: '正常' },
  { category: '业务招待费', amount: 1650.0, count: 1, status: '异常' },
]

/** 演示数据：条目数与总金额（由明细推导，避免多处不一致） */
export const mockItemCount = mockExpenses.length
export const mockReceiptCount = mockReceipts.length
export const mockTotalAmount = mockCategorySummary.reduce(
  (sum, item) => sum + item.amount,
  0,
)

/** 资料包列表示例数据 */
export const mockPackages: ExpensePackage[] = [
  {
    id: 'pkg-guangzhou',
    name: '广州出差报销资料包',
    type: '出差',
    dateRange: '2026-05-12 ~ 2026-05-14',
    totalAmount: mockTotalAmount,
    itemCount: mockItemCount,
    missingReceiptCount: 1,
    status: '待确认',
    claimant: '张明',
    description: '华南区域客户拜访与渠道会议',
  },
  {
    id: 'pkg-shenzhen',
    name: '深圳线下活动物料报销资料包',
    type: '活动',
    dateRange: '2026-04-20 ~ 2026-04-22',
    totalAmount: 1860.5,
    itemCount: 5,
    missingReceiptCount: 2,
    status: '待整理',
    claimant: '李婷',
    description: '品牌快闪活动物料与场地布置',
  },
  {
    id: 'pkg-visit',
    name: '客户拜访报销资料包',
    type: '客户拜访',
    dateRange: '2026-03-08 ~ 2026-03-09',
    totalAmount: 980.0,
    itemCount: 4,
    missingReceiptCount: 0,
    status: '已生成',
    claimant: '王磊',
    description: '重点客户季度回访',
  },
]

/** 工作台默认资料包（广州出差） */
export const mockWorkbenchPackage: ExpensePackage = mockPackages[0]

/** AI 整理统计（与 6 条费用状态对应：已识别 3 / 需确认 2 / 异常 1） */
export const mockAIStats: AIStats = {
  recognized: 3,
  needConfirm: 2,
  abnormal: 1,
}

/** 提醒列表 */
export const mockAlerts: AlertItem[] = [
  {
    id: 'a1',
    type: 'warning',
    message: '餐饮费中有 1 项缺少发票，可能影响报销审批',
  },
  {
    id: 'a2',
    type: 'risk',
    message: '业务招待费金额较高，建议补充说明或附件',
  },
]

/** 报销类型选项 */
export const reimbureTypeOptions = ['出差', '活动', '采购', '客户拜访'] as const

/** 费用类型选项（表单用） */
export const expenseCategoryOptions = [
  '交通费',
  '住宿费',
  '餐饮费',
  '办公用品',
  '业务招待费',
] as const

/** 格式化金额 */
export function formatCurrency(amount: number): string {
  return `¥${amount.toFixed(2)}`
}

/** 计算占比 */
export function calcPercentage(amount: number, total: number): string {
  if (total === 0) return '0%'
  return `${((amount / total) * 100).toFixed(1)}%`
}

/** 分类汇总总项数（应与 mockItemCount 一致） */
export function getCategoryItemCount(categories: CategorySummary[]): number {
  return categories.reduce((sum, item) => sum + item.count, 0)
}
