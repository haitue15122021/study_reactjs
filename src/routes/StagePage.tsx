import { data, Link, type LoaderFunctionArgs, useLoaderData } from 'react-router'
import { InlineMarkdown, Markdown } from '../components/Markdown.tsx'
import { PriorityTag } from '../components/PriorityTag.tsx'
import { Progress } from '../components/Progress.tsx'
import { hasContent } from '../lessons/registry.ts'
import { type Lesson, stageLessons, stages } from '../roadmap/index.ts'

export function stageLoader({ params }: LoaderFunctionArgs) {
  const stage = stages.find((item) => String(item.id) === params.stageId)
  if (!stage) throw data(`Không có giai đoạn ${params.stageId}.`, { status: 404 })
  return stage
}

function lessonStatus(lesson: Lesson): string {
  if (lesson.done) return 'Hoàn thành'
  return hasContent(lesson.id) ? 'Đang học' : 'Chưa soạn'
}

export function StagePage() {
  const stage = useLoaderData<typeof stageLoader>()

  return (
    <>
      <title>{`GĐ ${stage.id}. ${stage.title}`}</title>
      <p className="eyebrow">Giai đoạn {stage.id}</p>
      <h1>{stage.title}</h1>
      <p className="lead">Kết quả: {stage.outcome}</p>
      <Progress lessons={stageLessons(stage)} label="Tiến độ giai đoạn" />

      {stage.sections.map((section) => (
        <section key={section.title ?? 'all'}>
          <h2>{section.title ?? 'Bài học'}</h2>
          <ul className="lesson-list">
            {section.lessons.map((lesson) => (
              <li key={lesson.id}>
                <span className="lesson-id">{lesson.id}</span>
                <Link to={`/bai/${lesson.id}`}>
                  <InlineMarkdown>{lesson.text}</InlineMarkdown>
                </Link>
                <span className="lesson-meta">
                  <PriorityTag priority={lesson.priority} />
                  <span>{lessonStatus(lesson)}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {stage.notes.length > 0 && (
        <section>
          <h2>Lưu ý</h2>
          <Markdown>{stage.notes.join('\n\n')}</Markdown>
        </section>
      )}
      {stage.practice && (
        <section>
          <h2>Thực hành</h2>
          <Markdown>{stage.practice}</Markdown>
        </section>
      )}
      {stage.gate && (
        <section className="gate">
          <h2>Điều kiện qua bài</h2>
          <Markdown>{stage.gate}</Markdown>
        </section>
      )}
    </>
  )
}
