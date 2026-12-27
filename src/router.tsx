import { createBrowserRouter, data } from 'react-router'
import { ErrorPage } from './routes/ErrorPage.tsx'
import { Home } from './routes/Home.tsx'
import { Layout } from './routes/Layout.tsx'

export const router = createBrowserRouter([
  {
    Component: Layout,
    HydrateFallback: () => <p>Đang tải…</p>,
    children: [
      {
        // Lỗi được bắt bên trong Layout, nên thanh điều hướng vẫn dùng được khi một demo hỏng.
        ErrorBoundary: ErrorPage,
        children: [
          { path: '/', Component: Home },
          {
            path: '/gd/:stageId',
            lazy: async () => {
              const { stageLoader, StagePage } = await import('./routes/StagePage.tsx')
              return { loader: stageLoader, Component: StagePage }
            },
          },
          {
            path: '/bai/:lessonId',
            lazy: async () => {
              const { lessonLoader, LessonPage } = await import('./routes/LessonPage.tsx')
              return { loader: lessonLoader, Component: LessonPage }
            },
          },
          {
            path: '*',
            loader: () => {
              throw data('Địa chỉ này không có trong lộ trình.', { status: 404 })
            },
            Component: () => null,
          },
        ],
      },
    ],
  },
])
