'use client'

import Link from 'next/link'
import { InfoPage } from '../InfoPage'
import { useLanguage } from '../LanguageProvider'

export default function BrandKit() {
  const { t } = useLanguage()
  const c = t.kit

  return <InfoPage index="01" title={c.title} lead={c.lead}>
    <section className="info-section">
      <h2>{c.markTitle}</h2>
      <div className="info-card">
        <div className="info-logo" aria-hidden="true">C</div>
        <h3>CYBERCRAFT</h3>
        <p>{c.markBody}</p>
        <p className="info-muted">{c.markNote}</p>
      </div>
    </section>

    <section className="info-section">
      <h2>{c.colorsTitle}</h2>
      <div className="info-grid">
        {c.palette.map(([name, hex, usage]) => (
          <div className="info-card" key={hex}>
            <div className="info-swatch" style={{ background: hex }} />
            <h3>{name}</h3>
            <p className="info-muted">{hex} — {usage}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="info-section">
      <h2>{c.typographyTitle}</h2>
      <div className="info-grid">
        <div className="info-card">
          <span className="info-eyebrow">{c.display}</span>
          <h3>OpenCode Complete</h3>
          <p>{c.displayBody}</p>
        </div>
        <div className="info-card">
          <span className="info-eyebrow">{c.body}</span>
          <h3>Space Grotesk Variable</h3>
          <p>{c.bodyBody}</p>
          <p><span className="info-chip">400</span><span className="info-chip">500</span><span className="info-chip">600</span></p>
        </div>
      </div>
    </section>

    <section className="info-section">
      <h2>{c.voiceTitle}</h2>
      <p>{c.voiceBody}</p>
      <ul className="info-links" style={{ marginTop: 24 }}>
        <li><Link href="/sponsorship">{t.footer.sponsorship}</Link></li>
        <li><Link href="/legal">{t.footer.legal}</Link></li>
      </ul>
    </section>
  </InfoPage>
}
