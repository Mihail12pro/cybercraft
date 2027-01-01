'use client'

import Image from 'next/image'
import Link from 'next/link'
import { PageShell } from '../PageShell'
import { useLanguage } from '../LanguageProvider'
import { assetUrl } from '../assetUrl'
import './contact.css'

const icons: Record<string, React.ReactNode> = {
  instagram: <g fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="6" />
    <circle cx="12" cy="12" r="4.6" />
    <circle cx="18" cy="6" r="1.3" stroke="none" fill="currentColor" />
  </g>,
  youtube: <path fillRule="evenodd" d="M12 4c-10 0-11 .3-11 8s1 8 11 8 11-.3 11-8S22 4 12 4ZM10 8v8l6.5-4Z" />,
  facebook: <path d="M23 12a11 11 0 1 0-12.8 10.85v-7.7H7.4V12h2.8V9.6c0-2.8 1.65-4.4 4.2-4.4 1.2 0 2.5.22 2.5.22v2.75h-1.42c-1.4 0-1.84.86-1.84 1.74V12h3.14l-.5 3.15h-2.64v7.72A11 11 0 0 0 23 12" />,
  tiktok: <path d="M13 2h3.6a5.4 5.4 0 0 0 5.4 5.4V11a9 9 0 0 1-5.4-1.8v6.2A6.7 6.7 0 1 1 9 8.76v3.7a3.1 3.1 0 1 0 4 2.94Z" />,
  default: <path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 3l-1.5 1.5M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21l1.5-1.5" fill="none" stroke="currentColor" strokeWidth="2" />,
}

type Social = { name: string; handle: string; url: string }

export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const socials = c.socials as unknown as Social[]

  return <PageShell>
    <div className="page-width">
      <header className="page-head">
        <span className="page-head-kicker">{c.kicker}</span>
        <h1 className="page-head-title">{t.nav.contact}</h1>
      </header>
      <p className="page-head-lead">{c.lead}</p>

      <div className="contact-layout">
        <div>
          <Image className="contact-envelope" src={assetUrl(c.photo)} alt="" width={1197} height={688} unoptimized />
          <p className="contact-note">{c.note}</p>
        </div>
        <div>
          <nav className="contact-profiles" aria-label={c.profilesTitle}>
            {socials.map(({ name, handle, url }) => (
              <a key={name + url} href={url} target="_blank" rel="noopener noreferrer">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icons[name.trim().toLowerCase()] || icons.default}</svg>
                <span>{name}<small>{handle}</small></span>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </a>
            ))}
          </nav>
          <div className="contact-cta info-actions">
            <Link href="/sponsorship">{c.cta}</Link>
          </div>
        </div>
      </div>
    </div>
  </PageShell>
}
