'use client'

import Image from 'next/image'
import { useState } from 'react'
import { PageShell } from '../PageShell'
import { useLanguage } from '../LanguageProvider'
import { assetUrl } from '../assetUrl'
import './projects.css'

export default function Projects() {
  const { t } = useLanguage()
  const c = t.projects
  const [active, setActive] = useState(0)
  const item = c.items[active]
  const move = (step: number) => setActive((current) => (current + step + c.items.length) % c.items.length)

  return <PageShell>
    <div className="page-width">
      <header className="page-head">
        <span className="page-head-kicker">{c.kicker}</span>
        <h1 className="page-head-title">{t.nav.projects}</h1>
      </header>
      <p className="page-head-lead">{c.lead}</p>

      <section className="projects-stage" aria-label={t.nav.projects}>
        <p className="projects-stage-label">{t.nav.projects} · 0{active + 1} / 0{c.items.length}</p>
        <div className="projects-frame-wrap">
        <div className="projects-frame">
          <div className="projects-collage">
            <div className="projects-cell projects-photo">
              <Image src={assetUrl(item.photo)} alt={item.photoAlt} fill sizes="(max-width: 760px) 90vw, 50vw" unoptimized />
            </div>
            <div className="projects-cell projects-description">
              <span className="projects-label">{c.description}</span>
              <h2 className="projects-title">{item.title}</h2>
              <p className="projects-meta">{item.tag} · {item.year}</p>
              <p className="projects-copy">{item.description}</p>
            </div>
            <div className="projects-cell projects-link">
              <span className="projects-label">{c.link}</span>
              <div className="projects-links">
                <a href={item.exploreUrl} target="_blank" rel="noopener noreferrer">{c.explore} ↗</a>
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{c.source} ↗</a>
              </div>
            </div>
            <div className="projects-cell projects-video">
              <span className="projects-label">{c.video}</span>
              <a className="projects-video-card" href={item.videoUrl} target="_blank" rel="noopener noreferrer">
                <Image src={assetUrl(item.videoPoster)} alt={item.videoAlt} fill sizes="(max-width: 760px) 90vw, 40vw" unoptimized />
                <span>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                  {c.watchVideo}
                </span>
              </a>
            </div>
          </div>
        </div>
          <button type="button" className="projects-arrow prev" onClick={() => move(-1)} aria-label={c.prev}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" className="projects-arrow next" onClick={() => move(1)} aria-label={c.next}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
        <ul className="projects-index" aria-label={c.index}>
          {c.items.map((entry, index) => (
            <li key={entry.title}>
              <button type="button" onClick={() => setActive(index)} aria-current={active === index}>
                0{index + 1} · {entry.title}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </PageShell>
}
