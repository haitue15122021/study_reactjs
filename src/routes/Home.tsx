import { Link } from 'react-router'
import { Progress } from '../components/Progress.tsx'
import { lessons, stageLessons, stages } from '../roadmap/index.ts'

export function Home() {
  const next = lessons.find((lesson) => !lesson.done)

  return (
    <>
      <title>Lộ trình React</title>
      <h1>Lộ trình React cho Flutter developer</h1>
      <p className="lead">
        {stages.length} giai đoạn, {lessons.length} bài. Đi tiếp khi đạt điều kiện qua bài, không
        theo số ngày.
      </p>
      <div className="overview">
        <Progress lessons={lessons} label="Tiến độ toàn lộ trình" />
        {next && (
          <Link className="button" to={`/bai/${next.id}`}>
            Học tiếp bài {next.id}
          </Link>
        )}
      </div>
      <ol className="stage-list">
        {stages.map((stage) => (
          <li key={stage.id}>
            <span className="stage-number">{stage.id}</span>
            <div>
              <h2>
                <Link to={`/gd/${stage.id}`}>{stage.title}</Link>
              </h2>
              <p>{stage.outcome}</p>
            </div>
            <Progress lessons={stageLessons(stage)} label={`Tiến độ giai đoạn ${stage.id}`} />
          </li>
        ))}
      </ol>
    </>
  )
}
