'use client'

import { Bell, Briefcase, Plus, Search, Settings, User, Wallet } from 'lucide-react'

import { AfaqMark } from '@/components/afaq/afaq-mark'
import { ThemeToggle } from '@/components/afaq/theme-toggle'
import { useLocale } from '@/components/afaq/locale-provider'
import { Avatar, AvatarBadge, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Lang } from '@/lib/afaq/data'

export function SiteHeader() {
  const { t, lang, setLang } = useLocale()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6">
        <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="Afaq home">
          <AfaqMark className="size-9" />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-base font-semibold tracking-tight">{t('brandName')}</span>
            <span className="text-[11px] text-muted-foreground">{t('brandTagline')}</span>
          </span>
        </a>

        <div className="min-w-0 flex-1">
          <InputGroup className="mx-auto max-w-md">
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              aria-label={t('searchPlaceholder')}
              placeholder={t('searchPlaceholder')}
            />
          </InputGroup>
        </div>

        <nav className="flex shrink-0 items-center gap-2" aria-label="Account">
          <ToggleGroup
            value={[lang]}
            onValueChange={(value) => {
              const next = value[0] as Lang | undefined
              if (next) setLang(next)
            }}
            aria-label={t('language')}
            className="hidden h-9 rounded-lg border border-border bg-muted/60 p-0.5 sm:flex"
          >
            <ToggleGroupItem value="ar" className="h-8 px-2.5 text-xs font-medium">
              AR
            </ToggleGroupItem>
            <ToggleGroupItem value="en" className="h-8 px-2.5 text-xs font-medium">
              EN
            </ToggleGroupItem>
          </ToggleGroup>

          <ThemeToggle />

          <Button variant="ghost" size="icon" className="relative hidden md:inline-flex">
            <Bell />
            <span className="sr-only">{t('notifications')}</span>
            <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-highlight" />
          </Button>

          <Button className="hidden bg-highlight text-highlight-foreground shadow-sm hover:bg-highlight/90 lg:inline-flex">
            <Plus data-icon="inline-start" />
            {t('postProject')}
          </Button>
          <Button size="icon" className="lg:hidden">
            <Plus />
            <span className="sr-only">{t('postProject')}</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                />
              }
            >
              <Avatar className="size-9">
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  MK
                </AvatarFallback>
                <AvatarBadge className="bg-highlight" />
              </Avatar>
              <span className="sr-only">{t('account')}</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel className="flex items-center justify-between gap-2">
                <span className="flex flex-col">
                  <span className="text-sm font-medium">
                    {lang === 'ar' ? 'مازن قاسم' : 'Mazen Kassem'}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {lang === 'ar' ? 'دمشق · عميل ومستقل' : 'Damascus · client & freelancer'}
                  </span>
                </span>
                <Badge variant="secondary" className="shrink-0">
                  {lang === 'ar' ? 'موثّق' : 'Verified'}
                </Badge>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <User />
                  {t('myProfile')}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Briefcase />
                  {t('myContracts')}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Wallet />
                  {t('wallet')}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings />
                  {t('settings')}
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>{t('signOut')}</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </div>
    </header>
  )
}
