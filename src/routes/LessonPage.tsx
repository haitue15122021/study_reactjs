import { data, Link, type LoaderFunctionArgs, useLoaderData } from 'react-router'
import { InlineMarkdown, Markdown } from '../components/Markdown.tsx'
import { PriorityTag } from '../components/PriorityTag.tsx'
import { loadContent } from '../lessons/registry.ts'
import { lessons, stages } from '../roadmap/index.ts'

export async function lessonLoader({ params }: LoaderFunctionArgs) {
  const index = lessons.findIndex((item) => item.id === params.lessonId)
  const lesson = lessons[index]
  if (!lesson) throw data(`Không có bài ${params.lessonId}.`, { status: 404 })
  return {
    lesson,
    stage: stages.find((item) => item.id === lesson.stageId),
    previous: lessons[index - 1],
    next: lessons[index + 1],
    ...(await loadContent(lesson.id)),
  }
}

export function LessonPage() {
  const { lesson, stage, previous, next, markdown, Demo } = useLoaderData<typeof lessonLoader>()

  return (
    // key: chuyển bài là một bài mới, không giữ lại state của demo trước.
    <article key={lesson.id}>
      <title>{`Bài ${lesson.id}`}</title>
      <p className="eyebrow">
        <Link to={`/gd/${lesson.stageId}`}>
          GĐ {lesson.stageId}. {stage?.title}
        </Link>
      </p>
      <h1 className="lesson-title">
        <span className="lesson-id">{lesson.id}</span>{' '}
        <InlineMarkdown>{lesson.text}</InlineMarkdown>
      </h1>
      <p className="lesson-meta">
        <PriorityTag priority={lesson.priority} />
        {lesson.done && <span>Hoàn thành</span>}
      </p>

      {markdown !== null && <Markdown>{markdown}</Markdown>}
      {Demo && (
        <section className="demo">
          <h2>Demo</h2>
          <Demo />
        </section>
      )}
      {markdown === null && !Demo && (
        <div className="empty">
          <p>Bài này chưa có nội dung. Tạo khung bài bằng lệnh:</p>
          <pre>
            <code>pnpm lesson {lesson.id}</code>
          </pre>
        </div>
      )}

      <nav className="pager" aria-label="Chuyển bài">
        {previous && <Link to={`/bai/${previous.id}`}>← Bài {previous.id}</Link>}
        {next && (
          <Link className="pager-next" to={`/bai/${next.id}`}>
            Bài {next.id} →
          </Link>
        )}
      </nav>
    </article>
  )
}
