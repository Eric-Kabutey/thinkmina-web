import { Icon } from '#/components/common/icon'
import { queryStateCopy } from '#/content/states'
import type { ReactNode } from 'react'

interface QueryStateProps<T> {
  query: {
    data: T | undefined
    isPending: boolean
    isError: boolean
    error: Error | null
    refetch: () => unknown
  }
  isEmpty?: (data: T) => boolean
  loading?: ReactNode
  children: (data: T) => ReactNode
}

// One place for loading, error and empty states so every data-driven section behaves the same.
export function QueryState<T>({
  query,
  isEmpty,
  loading,
  children,
}: QueryStateProps<T>) {
  if (query.isPending) {
    return (
      loading ?? (
        <div
          className="h-60 w-full animate-pulse rounded-3xl bg-muted"
          aria-label={queryStateCopy.loading}
        />
      )
    )
  }
  if (query.isError || query.data === undefined) {
    return (
      <div
        role="alert"
        className="flex w-full flex-col items-start gap-3 rounded-2xl border border-border p-6 text-sm text-muted-foreground"
      >
        <span className="inline-flex items-center gap-2">
          <Icon name="alert" className="size-4" />
          {query.error?.message ?? queryStateCopy.error}
        </span>
        <button
          type="button"
          onClick={() => query.refetch()}
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          {queryStateCopy.retry}
        </button>
      </div>
    )
  }
  if (isEmpty?.(query.data)) {
    return (
      <p className="w-full rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
        {queryStateCopy.empty}
      </p>
    )
  }
  return <>{children(query.data)}</>
}
