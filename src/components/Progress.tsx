import type { Lesson } from '../roadmap/index.ts'

export function Progress({ lessons, label }: { lessons: Lesson[]; label: string }) {
  const done = lessons.filter((lesson) => lesson.done).length
  return (
    <span className="progress">
      <progress value={done} max={lessons.length} aria-label={label} />
      <span>
        {done}/{lessons.length}
      </span>
    </span>
  )
}
