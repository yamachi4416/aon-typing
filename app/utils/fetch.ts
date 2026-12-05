import type { FetchResult, TypedFetchRequest } from '#app'

export async function fetchWithCache<
  K extends Extract<TypedFetchRequest, string>,
  R extends FetchResult<K, 'get'> = FetchResult<K, 'get'>,
  T = R,
>(...args: Parameters<typeof useFetchCache<K, R, T>>) {
  const { fetch } = useFetchCache(...args)
  return await fetch()
}

export function createNotFoundError() {
  return createError({
    status: 404,
    message: 'Page Not Found',
    fatal: true,
  })
}

export function toValueIfFound<B, T>(found: B, value: T) {
  if (!found) {
    throw createNotFoundError()
  }

  return value
}

export function createFetchError(error: Error, fatal = true) {
  return createError({
    status: 'status' in error && typeof error.status === 'number'
      ? error.status
      : undefined,
    message: error.message,
    cause: error,
    fatal,
  })
}
