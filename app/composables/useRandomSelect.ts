import { shuffle } from '~~/libs/Util'

export function useRandomSelect<T>(
  value: Ref<T>,
  values: MaybeRefOrGetter<ReadonlyArray<T>>,
) {
  let shuffles = new Set<T>()

  function updateShuffles() {
    const newValues = new Set(shuffle(toValue(values)))
    if (newValues.delete(value.value)) {
      newValues.add(value.value)
    }
    shuffles = newValues
  }

  function getShuffles(update: boolean = false) {
    if (update) {
      updateShuffles()
    }
    return shuffles
  }

  function pickShuffled(update: boolean = false) {
    for (const next of getShuffles(update)) {
      if (next !== value.value) {
        shuffles.delete(next)
        return next
      }
    }
    if (!update) {
      return pickShuffled(true)
    }
  }

  function select() {
    const next = pickShuffled()
    if (next !== undefined) {
      value.value = next
    }
    return next
  }

  watch(() => toValue(values), () => shuffles.clear())

  return {
    select,
  }
}
