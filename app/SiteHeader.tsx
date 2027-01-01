'use client'

import { usePathname, useRouter } from 'next/navigation'
import NavBar from './navbar/wrappers/NavBar.jsx'
import { useLanguage } from './LanguageProvider'
import './navbar/navbar.css'

export function SiteHeader() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const items = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.team, href: '/team' },
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.contact, href: '/contact' },
  ]

  return <div className="explore-nav">
    <NavBar
      items={items}
      active={pathname}
      routing="off"
      theme={undefined}
      onNavigate={undefined}
      magnetic
      sticky={false}
      onEvent={({ href }: { href: string }) => router.push(href)}
    />
  </div>
}
