import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

function errorMessage(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    return typeof error.data === 'string' ? error.data : error.statusText
  }
  return error instanceof Error ? error.message : 'Lỗi không xác định.'
}

export function ErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <>
      <title>{notFound ? 'Không tìm thấy' : 'Có lỗi'}</title>
      <h1>{notFound ? 'Không tìm thấy trang' : 'Trang này gặp lỗi'}</h1>
      <p>{errorMessage(error)}</p>
      <Link to="/">Về lộ trình</Link>
    </>
  )
}
