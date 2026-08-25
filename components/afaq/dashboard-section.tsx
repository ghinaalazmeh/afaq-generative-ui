'use client'

import * as React from 'react'
import {
  ArrowUpRight,
  Banknote,
  Briefcase,
  CircleCheck,
  FileText,
  ShieldCheck,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react'

import { useLocale } from '@/components/afaq/locale-provider'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Bilingual } from '@/lib/afaq/data'

type Metric = {
  label: string
  value: string
  hint: Bilingual
  icon: React.ComponentType<{ className?: string }>
}

type Row = {
  id: string
  title: Bilingual
  counterpart: Bilingual
  initials: string
  progress: number
  milestone: Bilingual
  amount: string
  due: Bilingual
  state: Bilingual
  tone: 'primary' | 'highlight' | 'muted'
}

const clientRows: Row[] = [
  {
    id: 'c1',
    title: { en: 'Grocery delivery web app', ar: 'تطبيق توصيل البقالة' },
    counterpart: { en: 'Omar Kanjo', ar: 'عمر كنجو' },
    initials: 'OK',
    progress: 62,
    milestone: { en: 'Milestone 2 · driver dispatch', ar: 'المرحلة ٢ · توزيع السائقين' },
    amount: '$820',
    due: { en: 'in 6 days', ar: 'بعد ٦ أيام' },
    state: { en: 'In review', ar: 'قيد المراجعة' },
    tone: 'primary',
  },
  {
    id: 'c2',
    title: { en: 'Soap export brand identity', ar: 'هوية صابون التصدير' },
    counterpart: { en: 'Rand Sabbagh', ar: 'رند صباغ' },
    initials: 'RS',
    progress: 90,
    milestone: { en: 'Milestone 3 · packaging files', ar: 'المرحلة ٣ · ملفات التغليف' },
    amount: '$300',
    due: { en: 'in 2 days', ar: 'بعد يومين' },
    state: { en: 'Awaiting release', ar: 'بانتظار التحرير' },
    tone: 'highlight',
  },
  {
    id: 'c3',
    title: { en: 'Legal translation batch', ar: 'دفعة الترجمة القانونية' },
    counterpart: { en: 'Nour Ajaj', ar: 'نور عجاج' },
    initials: 'NA',
    progress: 24,
    milestone: { en: 'Milestone 1 · first 40 pages', ar: 'المرحلة ١ · أول ٤٠ صفحة' },
    amount: '$180',
    due: { en: 'in 11 days', ar: 'بعد ١١ يوماً' },
    state: { en: 'On track', ar: 'يسير جيداً' },
    tone: 'muted',
  },
]

const freelancerRows: Row[] = [
  {
    id: 'f1',
    title: { en: 'Wallet app design system', ar: 'نظام تصميم تطبيق المحفظة' },
    counterpart: { en: 'Barada Market', ar: 'سوق بردى' },
    initials: 'BM',
    progress: 75,
    milestone: { en: 'Milestone 3 · component library', ar: 'المرحلة ٣ · مكتبة المكوّنات' },
    amount: '$640',
    due: { en: 'in 4 days', ar: 'بعد ٤ أيام' },
    state: { en: 'In progress', ar: 'قيد التنفيذ' },
    tone: 'primary',
  },
  {
    id: 'f2',
    title: { en: 'Café reels package', ar: 'حزمة ريلز المقهى' },
    counterpart: { en: 'Rasif Café', ar: 'مقهى الرصيف' },
    initials: 'RC',
    progress: 100,
    milestone: { en: 'Final delivery', ar: 'التسليم النهائي' },
    amount: '$220',
    due: { en: 'today', ar: 'اليوم' },
    state: { en: 'Ready to submit', ar: 'جاهز للتسليم' },
    tone: 'highlight',
  },
  {
    id: 'f3',
    title: { en: 'Consultancy bookkeeping', ar: 'محاسبة مكتب الاستشارات' },
    counterpart: { en: 'Levant Advisory', ar: 'ليفانت للاستشارات' },
    initials: 'LA',
    progress: 40,
    milestone: { en: 'March reconciliation', ar: 'تسوية آذار' },
    amount: '$390',
    due: { en: 'in 9 days', ar: 'بعد ٩ أيام' },
    state: { en: 'On track', ar: 'يسير جيداً' },
    tone: 'muted',
  },
]

export function DashboardSection() {
  const { t, b } = useLocale()
  const [role, setRole] = React.useState('client')

  const clientMetrics: Metric[] = [
    {
      label: t('activeProjects'),
      value: '7',
      hint: { en: '3 need a decision', ar: '٣ بحاجة لقرار' },
      icon: Briefcase,
    },
    {
      label: t('inEscrow'),
      value: '$4,180',
      hint: { en: 'across 5 milestones', ar: 'على ٥ مراحل' },
      icon: ShieldCheck,
    },
    {
      label: t('proposalsToReview'),
      value: '28',
      hint: { en: '9 shortlisted', ar: '٩ في القائمة القصيرة' },
      icon: Users,
    },
    {
      label: t('avgHireTime'),
      value: '2.4d',
      hint: { en: 'faster than platform avg.', ar: 'أسرع من متوسط المنصة' },
      icon: Timer,
    },
  ]

  const freelancerMetrics: Metric[] = [
    {
      label: t('activeContracts'),
      value: '4',
      hint: { en: '1 awaiting delivery', ar: 'واحد بانتظار التسليم' },
      icon: FileText,
    },
    {
      label: t('earningsMonth'),
      value: '$1,250',
      hint: { en: '+18% vs. last month', ar: '+١٨٪ عن الشهر الماضي' },
      icon: TrendingUp,
    },
    {
      label: t('proposalsSent'),
      value: '16',
      hint: { en: '5 shortlisted', ar: '٥ في القائمة القصيرة' },
      icon: Banknote,
    },
    {
      label: t('nextPayout'),
      value: '$640',
      hint: { en: 'Sham Cash · 3 days', ar: 'شام كاش · ٣ أيام' },
      icon: CircleCheck,
    },
  ]

  return (
    <section id="workspace" className="mx-auto w-full max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-xl flex-col gap-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">{t('dashboardTitle')}</h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {t('dashboardBody')}
            </p>
          </div>
        </div>

        <Tabs value={role} onValueChange={(value) => setRole(value as string)} className="gap-6">
          <TabsList variant="line" className="w-full justify-start border-b border-border pb-1">
            <TabsTrigger value="client" className="flex-none px-3">
              {t('clientView')}
            </TabsTrigger>
            <TabsTrigger value="freelancer" className="flex-none px-3">
              {t('freelancerView')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="client" className="flex flex-col gap-6">
            <MetricGrid metrics={clientMetrics} />
            <PipelineCard
              rows={clientRows}
              primaryAction={t('releasePayment')}
              secondaryAction={t('reviewProposals')}
            />
          </TabsContent>

          <TabsContent value="freelancer" className="flex flex-col gap-6">
            <MetricGrid metrics={freelancerMetrics} />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
              <PipelineCard
                rows={freelancerRows}
                primaryAction={t('submitWork')}
                secondaryAction={t('viewAll')}
              />
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t('profileStrength')}</CardTitle>
                  <CardDescription>
                    {b({
                      en: 'Complete these to appear higher in smart search.',
                      ar: 'أكمل هذه العناصر لتظهر أعلى في البحث الذكي.',
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <Progress value={78}>
                    <ProgressLabel className="text-xs text-muted-foreground">
                      {t('profileStrength')}
                    </ProgressLabel>
                    <ProgressValue className="ms-auto ml-0 font-mono text-xs" />
                  </Progress>
                  <div className="flex flex-col gap-3">
                    {[
                      {
                        done: true,
                        label: { en: 'Identity verified', ar: 'تم توثيق الهوية' },
                      },
                      {
                        done: true,
                        label: { en: '6 portfolio pieces', ar: '٦ أعمال في المعرض' },
                      },
                      {
                        done: false,
                        label: { en: 'Add a payout method', ar: 'أضف وسيلة استلام' },
                      },
                      {
                        done: false,
                        label: { en: 'Record a 30s intro', ar: 'سجّل تعريفاً ٣٠ ثانية' },
                      },
                    ].map((item) => (
                      <div key={item.label.en} className="flex items-center gap-2.5 text-sm">
                        <CircleCheck
                          className={
                            item.done
                              ? 'size-4 shrink-0 text-primary'
                              : 'size-4 shrink-0 text-muted-foreground/50'
                          }
                        />
                        <span className={item.done ? 'text-muted-foreground' : ''}>
                          {b(item.label)}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}

function MetricGrid({ metrics }: { metrics: Metric[] }) {
  const { b } = useLocale()

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label} className="gap-3">
          <CardHeader>
            <CardDescription className="text-xs uppercase tracking-wide">
              {metric.label}
            </CardDescription>
            <CardTitle className="font-mono text-2xl tabular-nums">{metric.value}</CardTitle>
            <CardAction>
              <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
                <metric.icon className="size-4" />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{b(metric.hint)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function PipelineCard({
  rows,
  primaryAction,
  secondaryAction,
}: {
  rows: Row[]
  primaryAction: string
  secondaryAction: string
}) {
  const { t, b } = useLocale()

  return (
    <Card className="gap-0 pb-0">
      <CardHeader>
        <CardTitle className="text-base">{t('pipeline')}</CardTitle>
        <CardDescription>{t('milestone')}</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">
            {secondaryAction}
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <Separator />
        <ul className="flex flex-col">
          {rows.map((row, index) => (
            <li key={row.id} className="flex flex-col">
              {index > 0 && <Separator />}
              <div className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:gap-5">
                <Avatar className="size-9 shrink-0">
                  <AvatarFallback className="bg-muted text-xs font-medium">
                    {row.initials}
                  </AvatarFallback>
                </Avatar>

                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-sm font-medium">{b(row.title)}</span>
                    <Badge
                      variant={row.tone === 'muted' ? 'secondary' : 'outline'}
                      className={
                        row.tone === 'highlight'
                          ? 'border-highlight/40 bg-highlight/15 text-highlight-foreground dark:text-highlight'
                          : row.tone === 'primary'
                            ? 'border-primary/30 bg-primary/5 text-primary'
                            : undefined
                      }
                    >
                      {b(row.state)}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{b(row.counterpart)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{b(row.milestone)}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-1 w-full max-w-48 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {row.progress}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1">
                  <span className="font-mono text-sm font-medium tabular-nums">{row.amount}</span>
                  <span className="text-xs text-muted-foreground">
                    {t('deadline')} {b(row.due)}
                  </span>
                </div>

                <Button variant="outline" size="sm" className="shrink-0">
                  {primaryAction}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
