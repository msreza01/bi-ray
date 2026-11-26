'use client'
import { useLang } from '../context/LanguageContext'
export default function LanguageToggle() {
  const { lang, setLang } = useLang()
  return (
    <button onClick={() => setLang(lang === 'EN' ? 'BN' : 'EN')} className="px-3 py-1 rounded bg-white border text-sm">
      {lang === 'EN' ? 'BN | বাংলা' : 'EN | English'}
    </button>
  )
}