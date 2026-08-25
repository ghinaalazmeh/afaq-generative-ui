'use client'

import * as React from 'react'
import { Briefcase, Search, SlidersHorizontal, Sparkles, Users } from 'lucide-react'

import { FilterBar } from '@/components/afaq/filter-bar'
import { JobCard } from '@/components/afaq/job-card'
import { useLocale } from '@/components/afaq/locale-provider'
import { TalentCard } from '@/components/afaq/talent-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { searchExamples } from '@/lib/afaq/data'
import {
  type Filters,
  type JobSort,
  type SearchMode,
  type TalentSort,
  defaultFilters,
  filterJobs,
  filterTalent,
  readBrief,
} from '@/lib/afaq/filters'

export function DiscoverySection() {
  const { t, b } = useLocale()

  const [mode, setMode] = React.useState<SearchMode>('jobs')
  const [brief, setBrief] = React.useState('')
  const [dismissed, setDismissed] = React.useState<string[]>([])
  const [manual, setManual] = React.useState<Record<SearchMode, Filters>>({
    jobs: defaultFilters('jobs'),
    talent: defaultFilters('talent'),
  })
  const [jobSort, setJobSort] = React.useState<JobSort>('recent')
  const [talentSort, setTalentSort] = React.useState<TalentSort>('rating')
  const [availableOnly, setAvailableOnly] = React.useState(false)

  const { detections, patch } = React.useMemo(() => readBrief(brief, dismissed), [brief, dismissed])

  // Budget hints are written on the project scale, so they are ignored when
  // browsing talent (where the ceiling is an hourly rate).
  const applicable = React.useMemo(() => {
    if (mode === 'jobs') return patch
    const { max: _max, ...rest } = patch
    return rest
  }, [mode, patch])

  const filters: Filters = { ...manual[mode], ...applicable }

  const derivedKeys = React.useMemo(() => {
    const keys = new Set<keyof Filters>()
    for (const detection of detections) {
      for (const key of detection.keys) {
        if (mode === 'talent' && key === 'max') continue
        keys.add(key)
      }
    }
    return keys
  }, [detections, mode])

  const handleChange = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setManual((prev) => ({ ...prev, [mode]: { ...prev[mode], [key]: value } }))
    setDismissed((prev) => {
      const conflicting = detections.filter((d) => d.keys.includes(key)).map((d) => d.id)
      return conflicting.length ? [...new Set([...prev, ...conflicting])] : prev
    })
  }

  const handleReset = () => {
    setManual({ jobs: defaultFilters('jobs'), talent: defaultFilters('talent') })
    setDismissed([])
    setBrief('')
    setAvailableOnly(false)
  }

  const jobResults = React.useMemo(() => filterJobs(filters, jobSort), [filters, jobSort])
  const talentResults = React.useMemo(
    () => filterTalent(filters, talentSort, availableOnly),
    [filters, talentSort, availableOnly],
  )

  const count = mode === 'jobs' ? jobResults.length : talentResults.length

  return (
    <section id="discover" className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <Tabs
        value={mode}
        onValueChange={(value) => setMode(value as SearchMode)}
        className="gap-6"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card shadow-sm">
          <div
            aria-hidden="true"
            className="bg-lattice pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          />

          <div className="relative flex flex-col gap-6 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList className="h-10 rounded-lg">
                <TabsTrigger value="jobs" className="h-9 px-4">
                  <Briefcase />
                  {t('findJobs')}
                </TabsTrigger>
                <TabsTrigger value="talent" className="h-9 px-4">
                  <Users />
                  {t('findTalent')}
                </TabsTrigger>
              </TabsList>

              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <SlidersHorizontal className="size-3.5" />
                {t('smartSearchHint')}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <InputGroup className="h-12 rounded-xl bg-background">
                <InputGroupAddon>
                  <Sparkles className="text-primary" />
                </InputGroupAddon>
                <InputGroupInput
                  value={brief}
                  onChange={(event) => setBrief(event.target.value)}
                  aria-label={t('smartSearchLabel')}
                  placeholder={b(searchExamples[0])}
                  className="text-base"
                />
                <InputGroupAddon align="inline-end">
                  <Button size="sm" className="h-8 bg-highlight text-highlight-foreground hover:bg-highlight/90">
                    <Search data-icon="inline-start" />
                    <span className="hidden sm:inline">{t('smartSearchLabel')}</span>
                  </Button>
                </InputGroupAddon>
              </InputGroup>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">{t('tryExample')}</span>
                {searchExamples.map((example) => (
                  <Badge
                    key={example.en}
                    variant="ghost"
                    className="h-7 cursor-pointer border border-border text-xs font-normal text-muted-foreground"
                    render={
                      <button
                        type="button"
                        onClick={() => {
                          setDismissed([])
                          setBrief(b(example))
                        }}
                      />
                    }
                  >
                    {b(example)}
                  </Badge>
                ))}
              </div>
            </div>

            <FilterBar
              mode={mode}
              filters={filters}
              detections={detections}
              derivedKeys={derivedKeys}
              onChange={handleChange}
              onDismissDetection={(id) => setDismissed((prev) => [...prev, id])}
              onReset={handleReset}
              availableOnly={availableOnly}
              onAvailableOnlyChange={setAvailableOnly}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold tracking-tight">
              {mode === 'jobs' ? t('resultsJobs') : t('resultsTalent')}
            </h2>
            <p className="text-sm text-muted-foreground">
              <span className="font-mono tabular-nums">{count}</span> {t('resultsCount')}
            </p>
          </div>

          {mode === 'jobs' ? (
            <Select value={jobSort} onValueChange={(value) => setJobSort(value as JobSort)}>
              <SelectTrigger className="w-44" aria-label={t('sortBy')}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="recent">{t('sortRecent')}</SelectItem>
                  <SelectItem value="budget">{t('sortBudget')}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          ) : (
            <Select value={talentSort} onValueChange={(value) => setTalentSort(value as TalentSort)}>
              <SelectTrigger className="w-44" aria-label={t('sortBy')}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="rating">{t('sortRating')}</SelectItem>
                  <SelectItem value="rate">{t('sortRate')}</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        </div>

        <TabsContent value="jobs">
          {jobResults.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
              {jobResults.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <NoResults />
          )}
        </TabsContent>

        <TabsContent value="talent">
          {talentResults.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
              {talentResults.map((person) => (
                <TalentCard key={person.id} person={person} />
              ))}
            </div>
          ) : (
            <NoResults />
          )}
        </TabsContent>
      </Tabs>
    </section>
  )
}

function NoResults() {
  const { t } = useLocale()
  return (
    <Empty className="rounded-xl border border-dashed border-border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Search />
        </EmptyMedia>
        <EmptyTitle>{t('emptyTitle')}</EmptyTitle>
        <EmptyDescription>{t('emptyBody')}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
