'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type Lang = 'EN' | 'BN'
const LangContext = createContext<{ lang: Lang, setLang: (l: Lang) => void }>({ lang: 'EN', setLang: () => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('EN')
  useEffect(() => {
    const saved = localStorage.getItem('bi-ray-lang') as Lang | null
    if (saved) setLang(saved)
  }, [])
  useEffect(() => { localStorage.setItem('bi-ray-lang', lang) }, [lang])
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}
export const useLang = () => useContext(LangContext)