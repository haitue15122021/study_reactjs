import type { ComponentType } from 'react'

// Vite tìm mọi thư mục bài học lúc build. Thêm thư mục mới là bài tự xuất hiện,
// và nội dung chỉ được tải khi mở bài.
const notes = import.meta.glob<string>('./*/lesson.md', { query: '?raw', import: 'default' })
const demos = import.meta.glob<ComponentType>('./*/Demo.tsx', { import: 'default' })

/** "./2.5-use-effect/lesson.md" -> "2.5" */
function byLessonId<T>(modules: Record<string, T>): Map<string, T> {
  const result = new Map<string, T>()
  for (const [path, load] of Object.entries(modules)) {
    const id = path.match(/^\.\/(\d+(?:\.\d+)+)-/)?.[1]
    if (!id) throw new Error(`Tên thư mục bài học phải có dạng "2.5-ten-bai": ${path}`)
    if (result.has(id)) throw new Error(`Có hai thư mục cùng mã bài ${id}: ${path}`)
    result.set(id, load)
  }
  return result
}

const notesById = byLessonId(notes)
const demosById = byLessonId(demos)

export function hasContent(lessonId: string): boolean {
  return notesById.has(lessonId) || demosById.has(lessonId)
}

export async function loadContent(lessonId: string) {
  const [markdown, Demo] = await Promise.all([
    notesById.get(lessonId)?.() ?? null,
    demosById.get(lessonId)?.() ?? null,
  ])
  return { markdown, Demo }
}
