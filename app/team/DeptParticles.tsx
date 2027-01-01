'use client'

import type { CSSProperties, ReactNode } from 'react'
import { DEPT_ACCENTS, type DeptTheme } from './deptThemes'

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function GearIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="currentColor">
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
        <rect key={angle} x="10.4" y="1.5" width="3.2" height="4.6" rx="1" transform={`rotate(${angle} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="6.4" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="12" cy="12" r="2.2" />
    </g>
  </svg>
}

function HeartIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 21.2s-7.6-4.6-9.9-9.3C.5 8.5 2.7 4.6 6.3 4.6c2.1 0 3.7 1.2 4.7 2.6 1-1.4 2.6-2.6 4.7-2.6 3.6 0 5.8 3.9 4.2 7.3-2.3 4.7-9.9 9.3-9.9 9.3Z" />
  </svg>
}

function ThumbIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M7 10v11H3V10h4Zm2 11V10l4.2-7a2 2 0 0 1 3.6 1.4L15.6 9H20a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 18.7 21H9Z" />
  </svg>
}

function BellIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8Zm-4.5 12a2 2 0 0 1-3 0" />
  </svg>
}

function PlayIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="1.5" y="4" width="21" height="16" rx="5" fill="currentColor" />
    <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="#050912" />
  </svg>
}

function GamepadIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 11h4M8 9v4M15 12h.01M18 10h.01" />
      <path d="M17.3 5H6.7a4 4 0 0 0-4 3.5C2 12.3 2 21 5 21c1.5 0 2.5-1.5 3.5-3h7c1 1.5 2 3 3.5 3 3 0 3-8.7 2.3-12.5A4 4 0 0 0 17.3 5Z" />
    </g>
  </svg>
}

function BoltIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
}

type ParticleSpec = {
  kind: 'gear' | 'bolt' | 'code' | 'gamepad' | 'arrow' | 'heart' | 'thumb' | 'bell' | 'play' | 'pill'
  text?: string
  size: number
}

const SETS: Record<string, ParticleSpec[]> = {
  mecanica: [
    { kind: 'gear', size: 72 }, { kind: 'gear', size: 44 }, { kind: 'gear', size: 58 },
    { kind: 'bolt', size: 32 }, { kind: 'gear', size: 34 }, { kind: 'gear', size: 86 },
    { kind: 'bolt', size: 24 }, { kind: 'gear', size: 48 }, { kind: 'gear', size: 28 },
    { kind: 'gear', size: 64 }, { kind: 'gear', size: 38 }, { kind: 'bolt', size: 26 },
  ],
  software: [
    { kind: 'code', text: '</>', size: 40 }, { kind: 'code', text: '{ }', size: 38 },
    { kind: 'code', text: '01', size: 30 }, { kind: 'code', text: '=>', size: 34 },
    { kind: 'code', text: 'const', size: 28 }, { kind: 'code', text: 'if()', size: 30 },
    { kind: 'code', text: '</>', size: 24 }, { kind: 'code', text: '10', size: 26 },
    { kind: 'code', text: '{ }', size: 22 }, { kind: 'code', text: '++', size: 32 },
    { kind: 'code', text: 'fn()', size: 24 }, { kind: 'code', text: '01', size: 22 },
  ],
  pilotaj: [
    { kind: 'gamepad', size: 62 }, { kind: 'arrow', text: '↑', size: 44 },
    { kind: 'arrow', text: '→', size: 38 }, { kind: 'gamepad', size: 38 },
    { kind: 'arrow', text: '↓', size: 34 }, { kind: 'arrow', text: '←', size: 40 },
    { kind: 'gamepad', size: 28 }, { kind: 'arrow', text: '→', size: 26 },
    { kind: 'arrow', text: '↑', size: 30 }, { kind: 'gamepad', size: 46 },
    { kind: 'arrow', text: '←', size: 24 }, { kind: 'arrow', text: '↓', size: 26 },
  ],
  marketing: [
    { kind: 'heart', size: 54 }, { kind: 'thumb', size: 46 }, { kind: 'pill', text: 'Like', size: 30 },
    { kind: 'bell', size: 42 }, { kind: 'pill', text: 'Subscribe', size: 30 }, { kind: 'play', size: 48 },
    { kind: 'heart', size: 30 }, { kind: 'thumb', size: 30 }, { kind: 'pill', text: '+1', size: 28 },
    { kind: 'heart', size: 38 }, { kind: 'bell', size: 28 }, { kind: 'play', size: 30 },
    { kind: 'pill', text: 'Like', size: 24 }, { kind: 'heart', size: 24 },
  ],
  generic: [
    { kind: 'bolt', size: 40 }, { kind: 'gear', size: 44 }, { kind: 'heart', size: 28 },
    { kind: 'arrow', text: '✦', size: 30 }, { kind: 'bolt', size: 26 }, { kind: 'gear', size: 28 },
  ],
}

function renderIcon(kind: ParticleSpec['kind']): ReactNode {
  switch (kind) {
    case 'gear': return <GearIcon />
    case 'bolt': return <BoltIcon />
    case 'gamepad': return <GamepadIcon />
    case 'heart': return <HeartIcon />
    case 'thumb': return <ThumbIcon />
    case 'bell': return <BellIcon />
    case 'play': return <PlayIcon />
    default: return null
  }
}

export function DeptParticles({ theme, seed = 0 }: { theme: DeptTheme; seed?: number }) {
  const specs = SETS[theme] || SETS.generic
  const accent = DEPT_ACCENTS[theme] || DEPT_ACCENTS.generic
  return <div className="dept-particles" aria-hidden="true">
    {specs.map((spec, index) => {
      const r1 = rand(seed * 19 + index * 3 + 1)
      const r2 = rand(seed * 23 + index * 7 + 5)
      const r3 = rand(seed * 29 + index * 11 + 9)
      const isPill = spec.kind === 'pill'
      const isText = spec.kind === 'code' || spec.kind === 'arrow'
      // Keep most particles around the edges so the member list stays readable.
      const edge = r1 > 0.35
      const x = edge ? (r2 < 0.5 ? r2 * 26 : 100 - (1 - r2) * 26) : 12 + r2 * 76
      const y = 6 + r3 * 88
      const style = {
        left: `${x.toFixed(2)}%`,
        top: `${y.toFixed(2)}%`,
        '--size': `${Math.round(spec.size * (0.75 + r3 * 0.45))}px`,
        '--o': `${(0.2 + r2 * 0.3).toFixed(2)}`,
        '--dur': `${(4.5 + r1 * 4).toFixed(2)}s`,
        '--delay': `${(-r2 * 6).toFixed(2)}s`,
        '--dx': `${((r2 - 0.5) * 18).toFixed(1)}px`,
        '--dy': `${(-8 - r1 * 16).toFixed(1)}px`,
        '--spin': `${(7 + r3 * 12).toFixed(2)}s`,
        color: r2 > 0.72 && theme === 'marketing' ? '#ff5f8f' : accent.color,
      } as CSSProperties
      return <span
        key={index}
        className={`dept-particle${isText ? ' is-text' : ''}${isPill ? ' is-pill' : ''}`}
        data-theme={theme}
        style={style}
      >
        <span>{isText || isPill ? spec.text : renderIcon(spec.kind)}</span>
      </span>
    })}
  </div>
}
