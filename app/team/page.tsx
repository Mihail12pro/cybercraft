'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, type CSSProperties } from 'react'
import { PageShell } from '../PageShell'
import { useLanguage } from '../LanguageProvider'
import { assetUrl } from '../assetUrl'
import { DeptCarousel, type DeptCard } from './DeptCarousel'
import { DeptParticles } from './DeptParticles'
import { DEPT_ACCENTS, themeFor } from './deptThemes'
import './team.css'

export default function Team() {
  const { t, lang } = useLanguage()
  const c = t.team
  const [selected, setSelected] = useState(0)
  const activeIndex = selected < c.departments.length ? selected : 0
  const department = c.departments[activeIndex] || c.departments[0]
  const members = department?.members as unknown as Array<{ name: string; role: string; photo?: string }> | undefined
  const gallery = c.galleryPhotos.map((src, index) => ({ src, alt: t.home.gallery[index] || '' }))
  const theme = themeFor(department?.id, department?.name)
  const accent = DEPT_ACCENTS[theme]
  const detailStyle = {
    '--dept-accent': accent.color,
    '--dept-glow': accent.glow,
    '--dept-rgb': accent.rgb,
  } as CSSProperties

  return <PageShell>
    <div className="page-width">
      <header className="page-head">
        <span className="page-head-kicker">{c.kicker}</span>
        <h1 className="page-head-title">{c.title}</h1>
      </header>
      <p className="page-head-lead">{c.lead}</p>

      <p className="dept-hint">{c.chooseDepartment}</p>
      <DeptCarousel
        departments={c.departments as unknown as DeptCard[]}
        selected={activeIndex}
        onSelect={setSelected}
        ariaLabel={c.kicker}
        prevLabel={c.prevDepartment}
        nextLabel={c.nextDepartment}
        lang={lang}
      />

      {department && <div className="dept-detail-wrap">
        <section
          key={`${lang}-${activeIndex}-${department.id || department.name}`}
          className="dept-detail"
          data-theme={theme}
          style={detailStyle}
          aria-live="polite"
        >
          <DeptParticles theme={theme} seed={activeIndex + (lang === 'en' ? 17 : 0)} />
          <div className="dept-detail-head">
            <h2>{department.name}</h2>
            <span>0{activeIndex + 1} / 0{c.departments.length}</span>
          </div>
          <p>{department.description}</p>
          {members && members.length > 0 ? (
            <div className="member-grid">
              {members.map((member, index) => (
                <div className="member-card" key={index} style={{ '--i': index } as CSSProperties}>
                  <div className="member-photo">
                    {member.photo
                      ? <Image src={assetUrl(member.photo)} alt={member.name} fill sizes="52px" unoptimized />
                      : (member.name.trim().charAt(0) || '?').toUpperCase()}
                  </div>
                  <div>
                    <strong>{member.name}</strong>
                    <small>{member.role}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="info-muted" style={{ marginTop: 20 }}>{c.noMembers}</p>
          )}
        </section>
      </div>}

      <section className="team-gallery">
        <div className="team-gallery-head">
          <h2>{c.galleryTitle}</h2>
          <p>{c.galleryLead}</p>
        </div>
        <div className="team-gallery-grid">
          {gallery.map((photo, index) => (
            <figure key={index}>
              <div><Image src={assetUrl(photo.src)} alt={photo.alt} fill sizes="(max-width: 900px) 90vw, 50vw" unoptimized /></div>
              <figcaption>{photo.alt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="team-link-row info-actions">
          <Link href="/projects">{c.galleryCta} →</Link>
        </div>
      </section>
    </div>
  </PageShell>
}
