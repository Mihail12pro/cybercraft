'use client'

import Link from 'next/link'
import { InfoPage } from '../InfoPage'
import { useLanguage } from '../LanguageProvider'

export default function Legal() {
  const { t } = useLanguage()
  const c = t.legal

  return <InfoPage index="03" title={c.title} lead={c.lead}>
    <section className="info-section">
      <h2>{c.aboutTitle}</h2>
      <p>{c.aboutP1}</p>
      <p>{c.aboutP2}</p>
    </section>

    <section className="info-section">
      <h2>{c.privacyTitle}</h2>
      <p>{c.privacyP1}</p>
      <p>{c.privacyP2}</p>
    </section>

    <section className="info-section">
      <h2>{c.cookiesTitle}</h2>
      <p>{c.cookiesBody}</p>
    </section>

    <section className="info-section">
      <h2>{c.assetsTitle}</h2>
      <p>{c.assetsP1}</p>
      <p>{c.assetsP2} <Link href="/brand-kit" style={{ color: '#a7ceff' }}>{t.footer.kit}</Link>.</p>
      <div className="info-actions">
        <Link href="/contact">{c.cta}</Link>
      </div>
    </section>
  </InfoPage>
}
