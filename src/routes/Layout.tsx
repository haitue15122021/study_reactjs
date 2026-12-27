import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { stages } from '../roadmap/index.ts'

export function Layout() {
  return (
    <div className="shell">
      <a className="skip-link" href="#noi-dung">
        Tới nội dung
      </a>
      <header className="sidebar">
        <Link to="/" className="brand">
          Lộ trình React
        </Link>
        <nav aria-label="Giai đoạn">
          <ul>
            {stages.map((stage) => (
              <li key={stage.id}>
                <NavLink to={`/gd/${stage.id}`}>
                  <span className="stage-number">{stage.id}</span>
                  {stage.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="noi-dung" tabIndex={-1}>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  )
}
