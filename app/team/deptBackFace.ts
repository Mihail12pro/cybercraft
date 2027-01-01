import { DEPT_ACCENTS, themeFor } from './deptThemes'

export type DeptMember = {
  name: string
  role?: string
  photo?: string
}

export type DeptCardData = {
  id?: string
  name: string
  photo?: string
  members?: DeptMember[]
}

const FONT = 'system-ui, "Segoe UI", Roboto, sans-serif'

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text
  let out = text
  while (out.length > 1 && ctx.measureText(out + '…').width > maxWidth) out = out.slice(0, -1)
  return out.trimEnd() + '…'
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (ctx.measureText(next).width <= maxWidth || !current) {
      current = next
    } else {
      lines.push(current)
      current = word
      if (lines.length === maxLines) break
    }
  }
  if (lines.length < maxLines && current) lines.push(current)
  if (lines.length === maxLines) {
    const consumed = lines.join(' ').split(/\s+/).length
    if (consumed < words.length) lines[maxLines - 1] = fitText(ctx, `${lines[maxLines - 1]}…`, maxWidth)
  }
  return lines.map((line, index) => {
    const isLast = index === lines.length - 1
    return isLast ? fitText(ctx, line, maxWidth) : line
  })
}

/**
 * Paints the back of a lanyard badge with the department's member list.
 * Lanyard flips the badge on click, so flipping a card reveals its members.
 */
export function drawBackFace(dept: DeptCardData, lang: 'ro' | 'en'): string {
  if (typeof document === 'undefined') return ''
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 720
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const theme = themeFor(dept.id, dept.name)
  const accent = DEPT_ACCENTS[theme]
  const ro = lang === 'ro'

  // Deep navy background with a subtle dotted grid.
  const bg = ctx.createLinearGradient(0, 0, 512, 720)
  bg.addColorStop(0, '#0b1526')
  bg.addColorStop(0.55, '#070e1b')
  bg.addColorStop(1, '#04080f')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, 720)

  ctx.fillStyle = 'rgba(167, 206, 255, 0.08)'
  for (let yy = 26; yy < 720; yy += 28) {
    for (let xx = 26; xx < 512; xx += 28) {
      ctx.beginPath()
      ctx.arc(xx, yy, 1.2, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // Accent glow in the top-right corner.
  const glow = ctx.createRadialGradient(470, 20, 10, 470, 20, 340)
  glow.addColorStop(0, accent.glow)
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 512, 720)

  // Thin inner frame.
  ctx.strokeStyle = 'rgba(167, 206, 255, 0.14)'
  ctx.lineWidth = 1.5
  roundRect(ctx, 18, 18, 476, 684, 34)
  ctx.stroke()

  const left = 44
  const maxWidth = 424

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = accent.color
  ctx.font = `700 15px ${FONT}`
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '3px'
  ctx.fillText((ro ? 'MEMBRII ECHIPEI' : 'TEAM MEMBERS').toUpperCase(), left, 66)
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '0px'

  ctx.fillStyle = accent.color
  ctx.fillRect(left, 80, 54, 4)
  ctx.fillStyle = 'rgba(167, 206, 255, 0.18)'
  ctx.fillRect(left + 62, 80, maxWidth - 62, 1.5)

  // Department name.
  ctx.fillStyle = '#f4f8ff'
  ctx.font = `700 40px ${FONT}`
  const titleLines = wrapLines(ctx, dept.name || '', maxWidth, 2)
  let y = 136
  for (const line of titleLines) {
    ctx.fillText(line, left, y)
    y += 46
  }

  y += 4
  ctx.fillStyle = 'rgba(167, 206, 255, 0.16)'
  ctx.fillRect(left, y, maxWidth, 1.5)
  y += 26

  const members = (dept.members || []).filter(member => member && member.name && member.name.trim())
  if (!members.length) {
    ctx.fillStyle = '#8fa2bd'
    ctx.font = `400 20px ${FONT}`
    ctx.fillText(ro ? 'Membrii vor apărea aici.' : 'Members will appear here.', left, y + 26)
  } else {
    const shown = members.slice(0, 4)
    for (const member of shown) {
      // Avatar with initial.
      ctx.beginPath()
      ctx.arc(left + 22, y + 20, 22, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${accent.rgb}, 0.16)`
      ctx.fill()
      ctx.strokeStyle = `rgba(${accent.rgb}, 0.55)`
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.fillStyle = accent.color
      ctx.font = `700 20px ${FONT}`
      ctx.textAlign = 'center'
      ctx.fillText((member.name.trim()[0] || '?').toUpperCase(), left + 22, y + 27)
      ctx.textAlign = 'left'

      // Name.
      ctx.fillStyle = '#eef4ff'
      ctx.font = `600 24px ${FONT}`
      const name = fitText(ctx, member.name.trim(), 334)
      ctx.fillText(name, left + 60, y + 16)

      // Role.
      ctx.fillStyle = '#93a4bd'
      ctx.font = `400 15px ${FONT}`
      const role = fitText(ctx, (member.role || '').trim(), 334)
      if (role) ctx.fillText(role, left + 60, y + 39)

      y += 74
    }
    if (members.length > shown.length) {
      ctx.fillStyle = '#93a4bd'
      ctx.font = `500 16px ${FONT}`
      ctx.fillText(ro ? `+ încă ${members.length - shown.length} membri` : `+ ${members.length - shown.length} more members`, left + 60, y + 10)
    }
  }

  // Footer.
  ctx.fillStyle = 'rgba(167, 206, 255, 0.22)'
  ctx.fillRect(left, 636, maxWidth, 1.5)
  ctx.fillStyle = accent.color
  ctx.font = `700 13px ${FONT}`
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '3px'
  ctx.fillText('CYBERCRAFT', left, 668)
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '1px'
  ctx.fillStyle = '#7d8a9e'
  ctx.font = `500 12px ${FONT}`
  ctx.textAlign = 'right'
  ctx.fillText('FTC · FIRST TECH CHALLENGE', 468, 668)
  ctx.textAlign = 'left'
  ;(ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = '0px'

  return canvas.toDataURL('image/png')
}
