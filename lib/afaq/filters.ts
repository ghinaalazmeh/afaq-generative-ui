import {
  type Bilingual,
  type Freelancer,
  type Job,
  freelancers,
  intentRules,
  jobs,
} from './data'

export type SearchMode = 'jobs' | 'talent'

export type Filters = {
  cityId: string
  categoryId: string
  paymentId: string
  level: string | null
  /** Budget ceiling in USD for jobs, hourly-rate ceiling for talent. */
  max: number
}

export const budgetCeiling: Record<SearchMode, number> = { jobs: 3000, talent: 60 }

export const defaultFilters = (mode: SearchMode): Filters => ({
  cityId: 'all',
  categoryId: 'all',
  paymentId: 'all',
  level: null,
  max: budgetCeiling[mode],
})

/** Rough parity used only to compare SYP budgets against a USD ceiling. */
const SYP_PER_USD = 14000

export const jobUsdValue = (job: Job) =>
  job.currency === 'USD' ? job.budgetMin : Math.round(job.budgetMin / SYP_PER_USD)

export type Detection = {
  id: string
  reason: Bilingual
  keys: (keyof Filters)[]
}

const patchKeyMap: Record<string, keyof Filters> = {
  cityId: 'cityId',
  categoryId: 'categoryId',
  paymentId: 'paymentId',
  level: 'level',
  max: 'max',
}

/**
 * Reads a plain-language brief and returns the filters it implies, plus a
 * human-readable reason for each one so the UI can show its work.
 */
export function readBrief(brief: string, dismissed: string[]) {
  const haystack = brief.toLowerCase()
  const detections: Detection[] = []
  const patch: Partial<Filters> = {}

  intentRules.forEach((rule, index) => {
    const id = `rule-${index}`
    if (dismissed.includes(id)) return
    if (!rule.match.some((term) => haystack.includes(term.toLowerCase()))) return

    const keys: (keyof Filters)[] = []
    for (const [rawKey, value] of Object.entries(rule.patch)) {
      const key = patchKeyMap[rawKey]
      if (!key) continue
      patch[key] = value as never
      keys.push(key)
    }
    detections.push({ id, reason: rule.reason, keys })
  })

  return { detections, patch }
}

const matchesShared = (
  filters: Filters,
  item: { cityId: string; categoryId: string; level: string; paymentIds: string[] },
) => {
  if (filters.cityId !== 'all' && item.cityId !== filters.cityId) return false
  if (filters.categoryId !== 'all' && item.categoryId !== filters.categoryId) return false
  if (filters.level && item.level !== filters.level) return false
  if (filters.paymentId !== 'all' && !item.paymentIds.includes(filters.paymentId)) return false
  return true
}

export type JobSort = 'recent' | 'budget'
export type TalentSort = 'rating' | 'rate'

export function filterJobs(filters: Filters, sort: JobSort) {
  return jobs
    .filter((job) => matchesShared(filters, job) && jobUsdValue(job) <= filters.max)
    .sort((a, b) =>
      sort === 'budget' ? jobUsdValue(b) - jobUsdValue(a) : a.postedHours - b.postedHours,
    )
}

export function filterTalent(filters: Filters, sort: TalentSort, availableOnly: boolean) {
  return freelancers
    .filter(
      (person) =>
        matchesShared(filters, person) &&
        person.rate <= filters.max &&
        (!availableOnly || person.available),
    )
    .sort((a, b) => (sort === 'rate' ? a.rate - b.rate : b.rating - a.rating))
}

export type { Freelancer, Job }
