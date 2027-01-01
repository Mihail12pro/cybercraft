'use client'

import Link from 'next/link'
import TechText from './TechText'
import { useLanguage } from './LanguageProvider'
import './footer.css'

export function Footer() {
  const { lang, setLang, t, settings } = useLanguage()

  return <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-main">
        <div className="footer-left">
          <nav aria-label="Footer">
            <ul className="footer-links">
              <li><Link href="/brand-kit">{t.footer.kit}</Link></li>
              <li><Link href="/sponsorship">{t.footer.sponsorship}</Link></li>
              <li><Link href="/legal">{t.footer.legal}</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => setLang(lang === 'ro' ? 'en' : 'ro')}
                  aria-label={t.footer.switchLabel}
                >{t.footer.switch}</button>
              </li>
            </ul>
          </nav>
          <p className="footer-copy">{settings.copyright}</p>
        </div>
        <div className="footer-mark">
          <TechText
            text="CYBERCRAFT"
            fontWeight={400}
            fontSize={160}
            letterSpacing={0}
            align="center"
            accentColor="#a7ceff"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
          />
        </div>
      </div>
    </div>
  </footer>
}
