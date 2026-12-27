// Đọc ROADMAP.md thành dữ liệu có kiểu. Dùng chung cho ứng dụng và scripts/new-lesson.ts,
// nên file này không được phụ thuộc vào trình duyệt, Vite hay Node.

export type Priority = 'required' | 'recommended' | 'advanced'

export type Lesson = {
  /** Vị trí trong roadmap, ví dụ "2.5" hoặc "1.3.2" khi giai đoạn có mục con. */
  id: string
  stageId: number
  text: string
  priority: Priority
  done: boolean
}

export type Section = {
  /** null khi giai đoạn không chia mục con. */
  title: string | null
  lessons: Lesson[]
}

export type Stage = {
  id: number
  title: string
  outcome: string
  sections: Section[]
  practice: string | null
  gate: string | null
  notes: string[]
}

const PRIORITIES: Record<string, Priority> = {
  '🔴': 'required',
  '🟡': 'recommended',
  '🟢': 'advanced',
}

export function parseRoadmap(markdown: string): Stage[] {
  const outcomes = new Map<number, string>()
  const stages: Stage[] = []
  let stage: Stage | null = null
  let section: Section | null = null
  let idPrefix = ''

  for (const [index, rawLine] of markdown.split('\n').entries()) {
    const line = rawLine.trim()

    const stageHeading = line.match(/^## GĐ (\d+)\. (.+)$/)
    if (stageHeading) {
      const id = Number(stageHeading[1])
      stage = {
        id,
        title: stageHeading[2] ?? '',
        outcome: outcomes.get(id) ?? '',
        sections: [],
        practice: null,
        gate: null,
        notes: [],
      }
      stages.push(stage)
      section = null
      idPrefix = String(id)
      continue
    }

    if (line.startsWith('## ') || line === '---') {
      stage = null
      continue
    }

    if (!stage) {
      // Bảng tổng quan: | GĐ | Chủ đề | Kết quả |
      const row = line.match(/^\| (\d+) \| [^|]+ \| ([^|]+) \|$/)
      if (row) outcomes.set(Number(row[1]), row[2] ?? '')
      continue
    }

    if (line === '') continue

    const sectionHeading = line.match(/^### (\d+\.\d+) (.+)$/)
    if (sectionHeading) {
      idPrefix = sectionHeading[1] ?? ''
      section = { title: sectionHeading[2] ?? '', lessons: [] }
      stage.sections.push(section)
      continue
    }

    if (line.startsWith('- [')) {
      const item = line.match(/^- \[([ xX])\] (🔴|🟡|🟢) (.+)$/u)
      const priority = PRIORITIES[item?.[2] ?? '']
      if (!item || !priority) {
        throw new Error(`ROADMAP.md dòng ${index + 1}: mục học sai định dạng: ${line}`)
      }
      if (!section) {
        section = { title: null, lessons: [] }
        stage.sections.push(section)
      }
      section.lessons.push({
        id: `${idPrefix}.${section.lessons.length + 1}`,
        stageId: stage.id,
        text: item[3] ?? '',
        priority,
        done: item[1] !== ' ',
      })
      continue
    }

    const practice = line.match(/^\*\*Thực hành:\*\* (.+)$/)
    const gate = line.match(/^\*\*Điều kiện qua bài:\*\* (.+)$/)
    if (practice) stage.practice = practice[1] ?? null
    else if (gate) stage.gate = gate[1] ?? null
    else stage.notes.push(line)
  }

  return stages
}

export function stageLessons(stage: Stage): Lesson[] {
  return stage.sections.flatMap((section) => section.lessons)
}
