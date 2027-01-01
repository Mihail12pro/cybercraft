'use client'

import Link from 'next/link'
import { InfoPage } from '../InfoPage'
import { useLanguage } from '../LanguageProvider'

export default function Sponsorship() {
  const { t } = useLanguage()
  const c = t.sponsorship

  return <InfoPage index="02" title={c.title} lead={c.lead}>
    <section className="info-section">
      <h2>{c.whyTitle}</h2>
      <div className="info-grid">
        {c.why.map(([eyebrow, name, text]) => (
          <div className="info-card" key={eyebrow}>
            <span className="info-eyebrow">{eyebrow}</span>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="info-section">
      <h2>{c.tiersTitle}</h2>
      <div className="info-grid">
        {c.tiers.map(([name, text], index) => (
          <div className="info-card" key={name}>
            <span className="info-eyebrow">0{index + 1}</span>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="info-section">
      <h2>{c.ctaTitle}</h2>
      <p>{c.ctaBody}</p>
      <div className="info-actions">
        <Link href="/contact">{c.cta}</Link>
        <Link href="/projects">{t.nav.projects}</Link>
      </div>
    </section>
  </InfoPage>
}
