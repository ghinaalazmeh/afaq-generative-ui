import { DashboardSection } from '@/components/afaq/dashboard-section'
import { DiscoverySection } from '@/components/afaq/discovery-section'
import { LocaleProvider } from '@/components/afaq/locale-provider'
import { SiteHeader } from '@/components/afaq/site-header'

export default function Page() {
  return (
    <LocaleProvider>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main>
          <DiscoverySection />
          <DashboardSection />
        </main>
      </div>
    </LocaleProvider>
  )
}
