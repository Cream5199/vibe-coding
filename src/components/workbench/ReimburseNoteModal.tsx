import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'

interface ReimburseNoteModalProps {
  open: boolean
  noteText: string
  onCopy: () => void
  onClose: () => void
}

/** 报销备注弹窗（样式与新建资料包弹窗一致） */
export function ReimburseNoteModal({
  open,
  noteText,
  onCopy,
  onClose,
}: ReimburseNoteModalProps) {
  return (
    <Modal open={open} title="报销备注" onClose={onClose}>
      <div className="modal-note-box mb-5 text-sm leading-relaxed text-text-primary">
        {noteText}
      </div>
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={onCopy}>
          复制备注
        </Button>
        <Button className="flex-1" onClick={onClose}>
          关闭
        </Button>
      </div>
    </Modal>
  )
}
