import { defineHandler } from 'nuxt/server'
import { problems as data } from '~/assets/api/problems.json'
import type { ProblemListItem } from '~~/types/problems'

export default defineHandler(() => {
  return { problems: data as ProblemListItem[] }
})
