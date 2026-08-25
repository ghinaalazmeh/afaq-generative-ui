'use client'

import { RotateCcw, Sparkles, X } from 'lucide-react'

import { useLocale } from '@/components/afaq/locale-provider'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { categories, cities, experienceLevels, paymentMethods } from '@/lib/afaq/data'
import type { Detection, Filters, SearchMode } from '@/lib/afaq/filters'
import { budgetCeiling } from '@/lib/afaq/filters'
import { cn } from '@/lib/utils'

type FilterBarProps = {
  mode: SearchMode
  filters: Filters
  detections: Detection[]
  derivedKeys: Set<keyof Filters>
  onChange: <K extends keyof Filters>(key: K, value: Filters[K]) => void
  onDismissDetection: (id: string) => void
  onReset: () => void
  availableOnly: boolean
  onAvailableOnlyChange: (value: boolean) => void
}

export function FilterBar({
  mode,
  filters,
  detections,
  derivedKeys,
  onChange,
  onDismissDetection,
  onReset,
  availableOnly,
  onAvailableOnlyChange,
}: FilterBarProps) {
  const { t, b, n } = useLocale()
  const ceiling = budgetCeiling[mode]

  return (
    <div className="flex flex-col gap-5">
      {detections.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" />
            {t('detected')}
          </span>
          {detections.map((detection) => (
            <Badge
              key={detection.id}
              variant="outline"
              className="h-7 gap-1 border-primary/25 bg-primary/5 pe-1 text-primary"
            >
              {b(detection.reason)}
              <button
                type="button"
                onClick={() => onDismissDetection(detection.id)}
                className="grid size-4 place-items-center rounded-full text-primary/70 transition-colors hover:bg-primary/15 hover:text-primary"
              >
                <X className="size-3" />
                <span className="sr-only">{b(detection.reason)}</span>
              </button>
            </Badge>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SelectField
          label={t('city')}
          value={filters.cityId}
          derived={derivedKeys.has('cityId')}
          options={cities}
          onValueChange={(value) => onChange('cityId', value)}
        />
        <SelectField
          label={t('category')}
          value={filters.categoryId}
          derived={derivedKeys.has('categoryId')}
          options={categories}
          onValueChange={(value) => onChange('categoryId', value)}
        />
        <SelectField
          label={t('paymentMethod')}
          value={filters.paymentId}
          derived={derivedKeys.has('paymentId')}
          options={paymentMethods}
          onValueChange={(value) => onChange('paymentId', value)}
        />

        <Field>
          <FieldLabel className="text-xs font-medium text-muted-foreground">
            {t('experience')}
          </FieldLabel>
          <ToggleGroup
            value={filters.level ? [filters.level] : []}
            onValueChange={(value) => onChange('level', (value[0] as string | undefined) ?? null)}
            className={cn(
              'h-9 w-full justify-stretch rounded-lg border border-border bg-muted/50 p-0.5',
              derivedKeys.has('level') && 'border-primary/40 ring-2 ring-primary/15',
            )}
          >
            {experienceLevels.map((level) => (
              <ToggleGroupItem
                key={level.id}
                value={level.id}
                className="h-8 flex-1 text-xs font-medium"
              >
                {b(level.label)}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Field>
      </div>

      <Separator />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <Label
              htmlFor="budget-ceiling"
              className="text-xs font-medium text-muted-foreground"
            >
              {mode === 'jobs' ? t('budgetRange') : t('budgetRate')}
            </Label>
            <span
              className={cn(
                'font-mono text-sm tabular-nums',
                derivedKeys.has('max') ? 'text-primary' : 'text-foreground',
              )}
            >
              {filters.max >= ceiling ? `$${n(ceiling)}+` : `$${n(filters.max)}`}
              {mode === 'talent' && (
                <span className="text-muted-foreground">{t('perHour')}</span>
              )}
            </span>
          </div>
          <Slider
            id="budget-ceiling"
            min={mode === 'jobs' ? 100 : 5}
            max={ceiling}
            step={mode === 'jobs' ? 100 : 1}
            value={[Math.min(filters.max, ceiling)]}
            onValueChange={(value) => {
              const next = Array.isArray(value) ? value[0] : value
              onChange('max', next)
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-4 lg:justify-start">
          {mode === 'talent' && (
            <Label className="flex items-center gap-2 text-sm font-normal">
              <Switch checked={availableOnly} onCheckedChange={onAvailableOnlyChange} />
              {t('availableOnly')}
            </Label>
          )}
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw data-icon="inline-start" />
            {t('clearAll')}
          </Button>
        </div>
      </div>
    </div>
  )
}

function SelectField({
  label,
  value,
  options,
  derived,
  onValueChange,
}: {
  label: string
  value: string
  options: { id: string; label: { en: string; ar: string }; meta?: { en: string; ar: string } }[]
  derived: boolean
  onValueChange: (value: string) => void
}) {
  const { b } = useLocale()

  return (
    <Field>
      <FieldLabel className="text-xs font-medium text-muted-foreground">{label}</FieldLabel>
      <Select value={value} onValueChange={(next) => onValueChange(next as string)}>
        <SelectTrigger
          className={cn(
            'w-full',
            derived && 'border-primary/40 ring-2 ring-primary/15',
          )}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.id} value={option.id}>
                <span className="flex w-full items-center justify-between gap-4">
                  {b(option.label)}
                  {option.meta && (
                    <span className="font-mono text-xs text-muted-foreground">
                      {b(option.meta)}
                    </span>
                  )}
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}
