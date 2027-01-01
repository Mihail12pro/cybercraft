'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Footer } from './Footer'
import { TextBackground } from './TextBackground'
import { useLanguage } from './LanguageProvider'
import './info-page.css'

export function InfoPage({
  index,
  title,
  lead,
  children,
}: {
  index: string
  title: string
  lead: string
  children: React.ReactNode
}) {
  const { t } = useLanguage()
  const pathname = usePathname()
  const items = [
    { href: '/brand-kit', label: t.footer.kit },
    { href: '/sponsorship', label: t.footer.sponsorship },
    { href: '/legal', label: t.footer.legal },
  ]

  return <div className="sections info-page">
    <TextBackground locked={false} />
    <div className="info-layer">
      <div className="info-shell">
        <header className="info-head">
          <div className="info-head-index">{index} / cybercraft</div>
          <nav className="info-head-nav" aria-label={t.nav.menu}>
            {items.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <div className="info-intro">
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  </div>
}
