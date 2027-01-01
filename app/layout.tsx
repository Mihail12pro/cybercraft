import localFont from 'next/font/local'
import '@fontsource-variable/space-grotesk/index.css'
import './global.css'
import { LanguageProvider } from './LanguageProvider'
import { SiteHeader } from './SiteHeader'

const openCode = localFont({
  src: './OpenCode-Complete.ttf',
  variable: '--font-opencode',
  adjustFontFallback: false
})

export const metadata = { title: 'Cybercraft — Echipa de robotică' }

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="ro" className={openCode.variable}>
    <body>
      <LanguageProvider>
        <SiteHeader />
        {children}
      </LanguageProvider>
    </body>
  </html>
}
