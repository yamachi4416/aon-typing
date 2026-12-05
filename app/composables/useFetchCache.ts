import type { FetchResult, TypedFetchRequest } from '#app'

type ApiRoutes = Extract<TypedFetchRequest, string>
type ApiResult<K extends ApiRoutes> = FetchResult<K, 'get'>

type FetchWithCacheOptions<
  K extends ApiRoutes,
  R extends ApiResult<K> = ApiResult<K>,
  T = R,
> = {
  path: K
  key?: string
  transform?: (data: R | undefined) => T
}

function createFetchWithCache<
  K extends ApiRoutes,
  R extends ApiResult<K> = ApiResult<K>,
  T = R,
>({
  path,
  key,
  transform: _transform = (v) => v as T,
}: FetchWithCacheOptions<K, R, T>) {
  const cacheKey = key ?? path
  const cache = useState<R>(cacheKey)
  const transform = () => _transform(cache.value)

  async function fetch() {
    if (cache.value == null) {
      clearNuxtState(cacheKey)

      try {
        cache.value = await $fetch(key ?? path) as R
      } catch (error) {
        if (error instanceof Error) {
          throw createFetchError(error)
        }
        throw error
      }
    }

    const value = transform()
    if (value == null) {
      throw createNotFoundError()
    }

    return value
  }

  return {
    fetch,
    transform,
  }
}

export async function fetchWithCache<
  K extends ApiRoutes,
  R extends ApiResult<K> = ApiResult<K>,
  T = R,
>(options: FetchWithCacheOptions<K, R, T>) {
  return await createFetchWithCache(options).fetch()
}

export function useFetchCache<
  K extends ApiRoutes,
  R extends ApiResult<K> = ApiResult<K>,
  T = R,
>(options: FetchWithCacheOptions<K, R, T>) {
  const { fetch, transform } = createFetchWithCache(options)

  return {
    fetch,
    value: computed(transform),
  }
}
