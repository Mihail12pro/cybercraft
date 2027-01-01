'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { Ambience } from './Ambience'
import { Footer } from './Footer'
import { useLanguage } from './LanguageProvider'
import { assetUrl } from './assetUrl'
import './home.css'
import './game/game.css'

const Stage = dynamic(() => import('./Stage'), { ssr: false })
const GameOverlay = dynamic(() => import('./game/GameOverlay'), { ssr: false })

export default function Home() {
  const { t } = useLanguage()
  const [sceneReady, setSceneReady] = useState(false)
  const [showHeroText, setShowHeroText] = useState(true)
  const [gameOpen, setGameOpen] = useState(false)
  const tapStart = useRef<{ x: number; y: number; at: number } | null>(null)
  const c = t.home

  function openGame() {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setGameOpen(true)
  }

  function onScenePointerDown(event: React.PointerEvent<HTMLElement>) {
    if (gameOpen) return
    if ((event.target as HTMLElement).closest('button, a')) return
    tapStart.current = { x: event.clientX, y: event.clientY, at: performance.now() }
  }

  function onScenePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (gameOpen) return
    const start = tapStart.current
    if (!start) return
    // Once the press turns into a drag (rotating/moving the robot), get the
    // hero copy out of the way and don't treat the release as a tap.
    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6) {
      tapStart.current = null
      setShowHeroText(false)
    }
  }

  function onScenePointerCancel() {
    tapStart.current = null
  }

  function onScenePointerUp(event: React.PointerEvent<HTMLElement>) {
    if (gameOpen) return
    const start = tapStart.current
    tapStart.current = null
    if (!start) return
    if (performance.now() - start.at < 350 && Math.hypot(event.clientX - start.x, event.clientY - start.y) < 12) {
      setShowHeroText((visible) => !visible)
    }
  }

  const gallery = c.galleryPhotos.map((src, index) => ({ src, alt: c.gallery[index] || '' }))

  return <main className="home">
    <div className="scene-loader" data-ready={sceneReady} role="status" aria-label="Loading" aria-hidden={sceneReady}>
      <span className="loader-orbit" />
    </div>

    <section
      className="robot-scene touch-manipulation"
      id="robot"
      onPointerDown={onScenePointerDown}
      onPointerMove={onScenePointerMove}
      onPointerCancel={onScenePointerCancel}
      onPointerUp={onScenePointerUp}
    >
      <Stage
        locked={false}
        clockOpen={false}
        onCloseClock={() => {}}
        paused={gameOpen}
        onReady={sceneReady ? undefined : () => setSceneReady(true)}
      />
      <Ambience active={sceneReady} />
      <div className="hero-copy" data-hidden={!showHeroText}>
        <p className="hero-kicker">{c.kicker}</p>
        <h2 className="hero-title">{c.statement}</h2>
      </div>
      <button type="button" className="play-start" onClick={openGame}>▶ {t.game.play}</button>
      <button type="button" className="scene-nav" onClick={() =>
        document.getElementById('acasa')?.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        })
      }>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M8 1v13m-5-5 5 5 5-5" />
        </svg>
        {c.scroll}
      </button>
    </section>

    <div className="home-body">
      <section className="home-intro" id="acasa">
        <span className="home-index">01 / cybercraft</span>
        <div className="home-intro-grid">
          <h2>{c.statement}</h2>
          <p>{c.intro}</p>
        </div>
        <div className="home-facts">
          {c.facts.map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-featured">
        <div className="home-section-head">
          <span className="home-index">{c.featuredKicker}</span>
          <h2>{c.featuredTitle}</h2>
          <p>{c.featuredLead}</p>
        </div>
        <div className="home-photo-grid">
          {gallery.map((photo, index) => (
            <figure key={photo.src}>
              <Image src={assetUrl(photo.src)} alt={photo.alt} fill sizes="(max-width: 800px) 90vw, 50vw" unoptimized />
              <figcaption>{c.gallery[index]}</figcaption>
            </figure>
          ))}
        </div>
        <div className="home-links">
          <Link href="/projects">{c.featuredCta} →</Link>
          <Link href="/team">{c.teamCta} →</Link>
        </div>
      </section>

      <section className="home-band">
        <div>
          <h3>{c.teamKicker}</h3>
          <p>{c.teamTitle}</p>
          <Link href="/team">{c.teamCta} →</Link>
        </div>
        <div>
          <h3>{c.contactKicker}</h3>
          <p>{c.contactTitle}</p>
          <Link href="/contact">{c.contactCta} →</Link>
        </div>
      </section>
    </div>
    <Footer />
    {gameOpen && <GameOverlay onClose={() => setGameOpen(false)} />}
  </main>
}
