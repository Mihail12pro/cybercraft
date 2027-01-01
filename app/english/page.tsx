'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '../LanguageProvider'

export default function EnglishSwitch() {
  const { setLang } = useLanguage()
  const router = useRouter()

  useEffect(() => {
    setLang('en')
    router.replace('/')
  }, [setLang, router])

  return null
}
