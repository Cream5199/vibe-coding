/** PRD v3.2 字段长度与数值限制（单一数据源） */

export const PACKAGE_DESCRIPTION_MAX = 200
export const PACKAGE_NAME_MAX = 60
export const PACKAGE_OWNER_MAX = 30

export const EXPENSE_PURPOSE_MAX = 50
export const EXPENSE_NOTE_MAX = 100

/** 金额上限：99999999.99 */
export const EXPENSE_AMOUNT_MAX = 99_999_999.99
/** 金额输入框最多字符（含小数点） */
export const EXPENSE_AMOUNT_INPUT_MAX_LEN = 12

/** 凭证图片大小上限 2MB */
export const VOUCHER_IMAGE_MAX_BYTES = 2 * 1024 * 1024

/** 浏览器原生必填校验中文提示 */
export const VALIDATION_MSG = {
  required: '请填写此字段',
  selectRequired: '请选择此字段',
} as const
