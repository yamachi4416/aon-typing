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
