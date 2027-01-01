'use client'

import { TextBackground } from './TextBackground'
import { Footer } from './Footer'
import './page-shell.css'

export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="sections page-shell">
    <TextBackground locked={false} />
    <div className="page-shell-layer">
      {children}
      <Footer />
    </div>
  </div>
}
