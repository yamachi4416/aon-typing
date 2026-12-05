import { defineHandler } from 'nuxt/server'
import data from '~/assets/api/tags.json'
import type { ProblemTagSummary } from '~~/types/problems'

export default defineHandler(() => {
  return data as Record<string, Omit<ProblemTagSummary, 'name'>>
})
