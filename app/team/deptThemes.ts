export type DeptTheme = 'mecanica' | 'software' | 'pilotaj' | 'marketing' | 'generic'

export const DEPT_ACCENTS: Record<DeptTheme, { color: string; glow: string; rgb: string }> = {
  mecanica: { color: '#ffb86b', glow: 'rgba(255, 184, 107, 0.18)', rgb: '255, 184, 107' },
  software: { color: '#7fe7ff', glow: 'rgba(127, 231, 255, 0.18)', rgb: '127, 231, 255' },
  pilotaj: { color: '#8affc1', glow: 'rgba(138, 255, 193, 0.18)', rgb: '138, 255, 193' },
  marketing: { color: '#ff86ac', glow: 'rgba(255, 134, 172, 0.18)', rgb: '255, 134, 172' },
  generic: { color: '#a7ceff', glow: 'rgba(167, 206, 255, 0.18)', rgb: '167, 206, 255' },
}

export function themeFor(id: string | undefined, name: string | undefined): DeptTheme {
  const key = `${id || ''} ${name || ''}`.toLowerCase()
  if (/mecan|mech|gear|robot body|chassis/.test(key)) return 'mecanica'
  if (/soft|program|code|java|control/.test(key)) return 'software'
  if (/pilot|drive|driver|operat/.test(key)) return 'pilotaj'
  if (/marketing|social|media|comunicare|communication/.test(key)) return 'marketing'
  return 'generic'
}
