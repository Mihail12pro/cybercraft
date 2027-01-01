export function assetUrl(path: string) {
  if (!path) return ''
  if (/^(data:|https?:|blob:)/i.test(path)) return path
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  return base + (path.startsWith('/') ? path : '/' + path)
}
