import type { Priority } from '../roadmap/index.ts'

const LABELS: Record<Priority, string> = {
  required: 'Bắt buộc',
  recommended: 'Nên có',
  advanced: 'Chuyên sâu',
}

export function PriorityTag({ priority }: { priority: Priority }) {
  return <span className={`tag tag-${priority}`}>{LABELS[priority]}</span>
}
