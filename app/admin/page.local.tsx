'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useLanguage, type SiteContent } from '../LanguageProvider'
import { assetUrl } from '../assetUrl'
import {
  adminChangePassword, adminListImages, adminLogin, adminResetContent,
  adminSaveContent, adminSaveContentKeepalive, adminUploadImage, hasLocalAdmin,
} from './localApi'
import './admin.css'

const KNOWN_IMAGES = [
  '/scene-0.webp', '/scene-1.webp', '/scene-2.webp', '/scene-3.webp',
  '/starter-bot.webp', '/path-tracking.webp', '/contact-envelope.webp', '/moon.jpg',
]

const TABS = ['general', 'home', 'team', 'projects', 'contact', 'kit', 'sponsorship', 'legal', 'password'] as const
type Tab = (typeof TABS)[number]

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value))
}

function labelFor(key: string) {
  return key.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').toLowerCase()
}

function isPhotoKey(key: string, value: string) {
  if (/alt$/i.test(key) || /label|title/i.test(key)) return false
  if (!/photo|image|poster|thumb/i.test(key)) return false
  return value === '' || /^(\/|https?:|data:|blob:)/i.test(value)
}

function newArrayItem(name: string, sample: any) {
  const key = name.replace(/\s*\d+$/, '').toLowerCase()
  if (key === 'members') return { name: '', role: '', photo: '' }
  if (key === 'socials') return { name: '', handle: '', url: '' }
  if (key === 'departments') return { id: '', name: '', description: '', photo: '', members: [] }
  if (key === 'projects' || key === 'items') return { title: '', tag: '', year: '', description: '', photo: '', photoAlt: '', videoPoster: '', videoAlt: '', videoUrl: '', exploreUrl: '', sourceUrl: '' }
  if (Array.isArray(sample)) return sample.map(() => '')
  if (sample && typeof sample === 'object') return Object.fromEntries(Object.keys(sample).map(k => [k, '']))
  return ''
}

function isLongText(key: string) {
  return /description|lead|intro|body|text|copy|note|statement|voice|mark/i.test(key)
}

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Fișierul nu a putut fi citit.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Imaginea nu este validă.'))
      img.onload = () => {
        const max = 900
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const context = canvas.getContext('2d')
        if (!context) return reject(new Error('Canvas indisponibil.'))
        context.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/webp', 0.76))
      }
      img.src = String(reader.result || '')
    }
    reader.readAsDataURL(file)
  })
}

function PhotoField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const [error, setError] = useState('')
  const [images, setImages] = useState<string[]>(KNOWN_IMAGES)
  const known = images.includes(value)

  useEffect(() => {
    let cancelled = false
    adminListImages().then(list => {
      if (!cancelled && list.length) setImages(Array.from(new Set([...list, ...KNOWN_IMAGES])))
    })
    return () => { cancelled = true }
  }, [])

  async function refreshImages() {
    const list = await adminListImages(true)
    if (list.length) setImages(Array.from(new Set([...list, ...KNOWN_IMAGES])))
  }

  async function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      setError('')
      const dataUrl = await compressImage(file)
      try {
        const path = await adminUploadImage(dataUrl, file.name)
        onChange(path)
        await refreshImages()
      } catch (uploadError) {
        onChange(dataUrl)
        const reason = uploadError instanceof Error ? uploadError.message : 'Fișierul nu a putut fi salvat.'
        setError(`${reason} Poza a fost incorporată în content.json.`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Eroare la încărcare.')
    }
  }

  return <div className="admin-field">
    <label>Poză / imagine</label>
    <div className="admin-image-row">
      <div className="admin-thumb">{value ? <img src={value.startsWith('data:') || value.startsWith('http') ? value : assetUrl(value)} alt="" /> : '—'}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <select value={known ? value : '__custom'} onChange={event => {
          if (event.target.value !== '__custom') onChange(event.target.value)
        }}>
          {images.map(src => <option key={src} value={src}>{src}</option>)}
          <option value="__custom">{known ? 'Personalizat…' : 'Cale personalizată / URL'}</option>
        </select>
        <input value={value} onChange={event => onChange(event.target.value)} placeholder="/poza-mea.webp sau https://…" />
      </div>
      <label className="admin-btn small" style={{ cursor: 'pointer' }}>
        Încarcă
        <input type="file" accept="image/*" hidden onChange={onFile} />
      </label>
    </div>
    {error && <span className="admin-note" style={{ color: '#fca5a5' }}>{error}</span>}
  </div>
}

function Editor({ value, onChange, name }: { value: any; onChange: (next: any) => void; name: string }) {
  if (Array.isArray(value)) {
    const isObjectList = value.length > 0 && value[0] && typeof value[0] === 'object' && !Array.isArray(value[0])
    const emptyItem = () => newArrayItem(name, value[0])
    return <div>
      <div className="admin-group-title">
        <span className="admin-label">{labelFor(name)} ({value.length})</span>
        <button type="button" className="admin-btn small" onClick={() => onChange([...value, emptyItem()])}>+ Adaugă</button>
      </div>
      {value.map((item, index) => (
        <div className="admin-item" key={index}>
          <div className="admin-group-title" style={{ marginBottom: 12 }}>
            <span className="admin-label">{labelFor(name)} #{index + 1}{isObjectList && item.name ? ` — ${item.name}` : ''}</span>
            <button type="button" className="admin-btn small danger" onClick={() => onChange(value.filter((_, i) => i !== index))}>Șterge</button>
          </div>
          <Editor
            value={item}
            name={`${name} ${index + 1}`}
            onChange={next => onChange(value.map((current, i) => i === index ? next : current))}
          />
        </div>
      ))}
    </div>
  }

  if (value && typeof value === 'object') {
    return <div className="admin-group">
      {name && <h3 className="admin-group-title"><span className="admin-label">{labelFor(name)}</span></h3>}
      {Object.entries(value).map(([key, field]) => (
        <Editor
          key={key}
          name={key}
          value={field}
          onChange={next => onChange({ ...value, [key]: next })}
        />
      ))}
    </div>
  }

  if (typeof value === 'string') {
    if (isPhotoKey(name, value)) return <PhotoField value={value} onChange={onChange} />
    return <div className="admin-field">
      <label>{labelFor(name)}</label>
      {isLongText(name) || value.length > 90
        ? <textarea value={value} onChange={event => onChange(event.target.value)} />
        : <input value={value} onChange={event => onChange(event.target.value)} />}
    </div>
  }

  return <div className="admin-field"><label>{labelFor(name)}</label><input value={String(value ?? '')} onChange={event => onChange(event.target.value)} /></div>
}

export default function Admin() {
  const {
    lang, setLang, content, settings,
    saveContent, resetContent, importContent, exportContent,
  } = useLanguage()
  const [unlocked, setUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [tab, setTab] = useState<Tab>('general')
  const [editLang, setEditLang] = useState<'ro' | 'en'>(lang)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const importRef = useRef<HTMLInputElement>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingContent = useRef<SiteContent | null>(null)

  const flushSave = useCallback(async () => {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current)
      saveTimer.current = null
    }
    const next = pendingContent.current
    pendingContent.current = null
    if (!next) return
    try {
      await adminSaveContent(next)
      setStatus('Salvat în public/content.json.')
      setError('')
    } catch (err) {
      setStatus('')
      setError(err instanceof Error ? err.message : 'Nu am putut salva public/content.json.')
    }
  }, [])

  const persist = useCallback((next: SiteContent) => {
    saveContent(next)
    pendingContent.current = next
    setError('')
    setStatus('Se salvează…')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => { void flushSave() }, 350)
  }, [saveContent, flushSave])

  useEffect(() => {
    const onHide = () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current)
        saveTimer.current = null
      }
      const next = pendingContent.current
      pendingContent.current = null
      if (next) adminSaveContentKeepalive(next)
    }
    window.addEventListener('pagehide', onHide)
    return () => {
      window.removeEventListener('pagehide', onHide)
      onHide()
    }
  }, [])

  async function login(event: React.FormEvent) {
    event.preventDefault()
    setError('')
    try {
      await adminLogin(password)
      setUnlocked(true)
      setPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Parolă greșită.')
    }
  }

  function patchSection(section: string, next: any) {
    const draft = clone(content) as any
    if (section === 'settings') draft.settings = next
    else if (section === 'general') {
      draft[editLang].nav = next.nav
      draft[editLang].footer = next.footer
    } else {
      draft[editLang][section] = next
    }
    persist(draft as SiteContent)
  }

  function downloadJson() {
    const blob = new Blob([exportContent()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'content.json'
    link.click()
    URL.revokeObjectURL(url)
    setStatus('Am descărcat content.json (este salvat și în public/content.json).')
  }

  function uploadJson(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    setError('')
    file.text().then(raw => {
      const next = importContent(raw)
      if (!next) {
        setStatus('')
        setError('Fișier JSON invalid.')
        return
      }
      persist(next)
    }).catch(() => setError('Fișierul nu a putut fi citit.'))
    event.target.value = ''
  }

  async function changePassword(event: React.FormEvent) {
    event.preventDefault()
    setError('')
    if (newPassword.length < 8) return setError('Parola nouă trebuie să aibă cel puțin 8 caractere.')
    try {
      await adminChangePassword(password, newPassword)
      setPassword('')
      setNewPassword('')
      setStatus('Parola a fost schimbată.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Parola nu a putut fi schimbată.')
    }
  }

  async function resetAll() {
    if (saveTimer.current) {
      clearTimeout(saveTimer.current)
      saveTimer.current = null
    }
    pendingContent.current = null
    resetContent()
    setError('')
    try {
      await adminResetContent()
      setStatus('Conținutul a fost resetat la valorile inițiale.')
    } catch (err) {
      setStatus('')
      setError(err instanceof Error ? err.message : 'Nu am putut reseta public/content.json.')
    }
  }

  const editing = content[editLang] as any

  return <main className="admin-shell">
    <h1 className="admin-title">administrare</h1>
    <p className="admin-sub">Editează texte, departamente, membri, proiecte, linkuri și imagini.</p>

    {!unlocked ? <form className="admin-login" onSubmit={login}>
      <div className="admin-field">
        <label>Parolă administrator</label>
        <input type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required />
      </div>
      <div className="admin-row">
        <button type="submit" className="admin-btn primary">Intră</button>
      </div>
      {!hasLocalAdmin && <p className="admin-note">Rulează <code>python tools/admin.py</code> și deschide pagina afișată de script.</p>}
      {error && <p className="admin-note" style={{ color: '#fca5a5' }}>{error}</p>}
    </form> : <div className="admin-panel">
      <div className="admin-row" style={{ marginTop: 0 }}>
        <span className="admin-label">Editezi limba:</span>
        <button type="button" className={`admin-btn small ${editLang === 'ro' ? 'primary' : ''}`} onClick={() => setEditLang('ro')}>Română</button>
        <button type="button" className={`admin-btn small ${editLang === 'en' ? 'primary' : ''}`} onClick={() => setEditLang('en')}>English</button>
        <button type="button" className="admin-btn small" onClick={() => { setLang(editLang); window.scrollTo(0, 0) }}>Vezi site-ul în {editLang}</button>
      </div>

      <div className="admin-tabs" role="tablist">
        {TABS.map(item => (
          <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => { setTab(item); setStatus(''); setError('') }}>
            {item}
          </button>
        ))}
      </div>

      {tab === 'password' ? <form onSubmit={changePassword}>
        <div className="admin-field">
          <label>Parola actuală</label>
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} autoComplete="current-password" required />
        </div>
        <div className="admin-field">
          <label>Parolă nouă (minim 8 caractere)</label>
          <input type="password" value={newPassword} onChange={event => setNewPassword(event.target.value)} minLength={8} autoComplete="new-password" required />
        </div>
        <button type="submit" className="admin-btn primary">Schimbă parola</button>
      </form> : tab === 'general' ? <>
        <Editor
          value={{ copyright: settings.copyright, program: settings.program, school: settings.school }}
          name="settings"
          onChange={next => patchSection('settings', { ...settings, ...next })}
        />
        <Editor value={{ nav: editing.nav, footer: editing.footer }} name="general" onChange={next => patchSection('general', next)} />
      </> : <Editor value={editing[tab]} name={tab} onChange={next => patchSection(tab, next)} />}

      <div className="admin-row">
        <button type="button" className="admin-btn primary" onClick={downloadJson}>Exportă content.json</button>
        <button type="button" className="admin-btn" onClick={() => importRef.current?.click()}>Importă content.json</button>
        <button type="button" className="admin-btn danger" onClick={resetAll}>Resetează</button>
        <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={uploadJson} />
      </div>
      {status && <p className="admin-status">{status}</p>}
      {error && <p className="admin-note" style={{ color: '#fca5a5' }}>{error}</p>}
      <p className="admin-note" style={{ marginTop: 18 }}>
        Modificările se salvează automat în <code>public/content.json</code>, iar pozele încărcate în <code>public/uploads/</code>.
        Pagina aceasta există doar când pornești unealta locală <code>python tools/admin.py</code>; build-ul publicat nu include <code>/admin</code>.
      </p>
    </div>}
  </main>
}
