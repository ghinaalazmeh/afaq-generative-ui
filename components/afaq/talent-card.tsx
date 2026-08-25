'use client'

import Image from 'next/image'
import { MapPin, Send, Star, Timer } from 'lucide-react'

import { useLocale } from '@/components/afaq/locale-provider'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cities, type Freelancer } from '@/lib/afaq/data'
import { cn } from '@/lib/utils'

export function TalentCard({ person }: { person: Freelancer }) {
  const { t, b, n } = useLocale()
  const city = cities.find((c) => c.id === person.cityId)

  return (
    <Card className="gap-0 py-0">
      <CardHeader className="gap-4 px-5 pt-5">
        <div className="flex items-start gap-3">
          <Avatar className="size-12 shrink-0">
            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
              {person.initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="truncate font-medium">{b(person.name)}</span>
              {person.topRated && (
                <Badge className="bg-highlight text-highlight-foreground">{t('topRated')}</Badge>
              )}
            </div>
            <span className="truncate text-sm text-muted-foreground">{b(person.title)}</span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" />
                {city ? b(city.label) : ''}
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="size-3.5 fill-highlight text-highlight" />
                <span className="font-mono font-medium text-foreground">
                  {n(person.rating, { minimumFractionDigits: 1 })}
                </span>
                ({n(person.reviews)})
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5',
                  person.available ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    person.available ? 'bg-primary' : 'bg-muted-foreground',
                  )}
                />
                {person.available ? t('availableNow') : t('booked')}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end">
            <span className="font-mono text-base font-medium tabular-nums">${n(person.rate)}</span>
            <span className="text-xs text-muted-foreground">{t('perHour')}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-5 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {person.skills.map((skill) => (
            <Badge key={skill.en} variant="secondary" className="h-6">
              {b(skill)}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3 text-center">
          <Stat value={n(person.completed)} label={t('jobsDone')} />
          <Stat value={`${n(person.successRate)}%`} label={t('successRate')} />
          <Stat
            value={`${n(person.responseHours)}${t('hours')}`}
            label={t('respondsIn')}
            icon={<Timer className="size-3" />}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
            {t('portfolio')}
          </span>
          <div className="grid grid-cols-2 gap-2">
            {person.portfolio.map((item) => (
              <div
                key={item.src}
                className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image
                  src={item.src}
                  alt={b(item.alt)}
                  fill
                  sizes="(max-width: 768px) 45vw, 220px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter className="mt-4 flex-col items-stretch gap-0 px-0 pb-0">
        <Separator />
        <div className="flex items-center gap-2 px-5 py-3">
          <Button size="sm" className="flex-1 bg-highlight text-highlight-foreground hover:bg-highlight/90">
            <Send data-icon="inline-start" />
            {t('hire')}
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            {t('viewProfile')}
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

function Stat({
  value,
  label,
  icon,
}: {
  value: string
  label: string
  icon?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="inline-flex items-center justify-center gap-1 font-mono text-sm font-medium tabular-nums">
        {icon}
        {value}
      </span>
      <span className="text-[11px] leading-tight text-muted-foreground">{label}</span>
    </div>
  )
}
