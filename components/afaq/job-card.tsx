'use client'

import * as React from 'react'
import { ArrowUpRight, BadgeCheck, Bookmark, Clock, MapPin, Timer, Users } from 'lucide-react'

import { useLocale } from '@/components/afaq/locale-provider'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cities, paymentMethods, type Job } from '@/lib/afaq/data'
import { cn } from '@/lib/utils'

export function JobCard({ job }: { job: Job }) {
  const { t, b, n, lang } = useLocale()
  const [saved, setSaved] = React.useState(false)

  const city = cities.find((c) => c.id === job.cityId)
  const posted =
    job.postedHours < 24
      ? `${n(job.postedHours)}${t('hours')}`
      : `${n(Math.round(job.postedHours / 24))}${t('days')}`

  const budget =
    job.currency === 'USD'
      ? `$${n(job.budgetMin)} – $${n(job.budgetMax)}`
      : `${n(job.budgetMin)} – ${n(job.budgetMax)} ${lang === 'ar' ? 'ل.س' : 'SYP'}`

  return (
    <Card className="group gap-0 py-0">
      <CardHeader className="gap-3 px-5 pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-medium text-foreground">
                {b(job.client)}
                {job.verified && (
                  <BadgeCheck
                    className="size-3.5 text-primary"
                    aria-label={t('verifiedClient')}
                  />
                )}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                {city ? b(city.label) : ''}
              </span>
            </div>
            <CardTitle className="text-pretty text-base leading-snug">
              {b(job.title)}
            </CardTitle>
          </div>

          <Button
            variant="ghost"
            size="icon"
            aria-pressed={saved}
            onClick={() => setSaved((value) => !value)}
            className="shrink-0"
          >
            <Bookmark className={cn(saved && 'fill-current text-primary')} />
            <span className="sr-only">{saved ? t('saved') : t('saveJob')}</span>
          </Button>
        </div>

        {job.urgent && (
          <Badge className="w-fit bg-highlight text-highlight-foreground">{t('urgent')}</Badge>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-5 pt-4">
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {b(job.summary)}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {job.skills.map((skill) => (
            <Badge key={skill.en} variant="secondary" className="h-6">
              {b(skill)}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-lg bg-muted/50 p-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
              {t('budget')}
            </span>
            <span className="font-mono text-sm font-medium tabular-nums">{budget}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
              {t('duration')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium">
              <Timer className="size-3.5 text-muted-foreground" />
              {b(job.duration)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
          {job.paymentIds.map((id) => {
            const method = paymentMethods.find((m) => m.id === id)
            if (!method) return null
            return (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-md border border-border px-1.5 py-0.5"
              >
                {b(method.label)}
              </span>
            )
          })}
        </div>
      </CardContent>

      <CardFooter className="mt-4 flex-col items-stretch gap-0 px-0 pb-0">
        <Separator />
        <div className="flex items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Users className="size-3.5" />
              {n(job.proposals)} {t('proposals')}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {posted} {t('postedAgo')}
            </span>
          </div>
          <Button size="sm" className="bg-highlight text-highlight-foreground hover:bg-highlight/90">
            {t('applyNow')}
            <ArrowUpRight
              data-icon="inline-end"
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
