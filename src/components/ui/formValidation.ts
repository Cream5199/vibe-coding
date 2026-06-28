import { VALIDATION_MSG } from '../../constants/fieldLimits'

/** 设置中文必填提示（配合 HTML5 required） */
export function bindRequiredValidation(
  e: React.InvalidEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
) {
  e.currentTarget.setCustomValidity(VALIDATION_MSG.required)
}

/** 输入时清除自定义校验，避免已通过仍报错 */
export function clearValidation(
  e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
) {
  e.currentTarget.setCustomValidity('')
}
