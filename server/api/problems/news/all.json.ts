import { defineHandler } from 'nuxt/server'
import data from '~/assets/api/newProblems.json'
import type { ProblemListItem } from '~~/types/problems'

export default defineHandler(() => {
  return data as ProblemListItem[]
})
