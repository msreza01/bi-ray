'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

export default function Dashboard(){
  const { lang } = useLang()
  const [count,setCount]=useState(0)
  useEffect(()=>{
    supabase.from('hierarchy_nodes').select('*',{count:'exact', head:true}).then(({count})=>setCount(count||0))
  },[])
  const cards=[
    {title: lang === 'EN' ? 'Hierarchy Nodes' : 'Hierarchy নোড', value:count, link:'/hierarchy-setup', color:'bg-[#0F2A4D]'},
    {title: lang === 'EN' ? 'Reports' : 'রিপোর্ট', value:'0', link:'/reports', color:'bg-[#0E6B5A]'},
    {title: lang === 'EN' ? 'Companies & Billing' : 'কোম্পানি ও বিলিং', value: lang === 'EN' ? '1 Company' : '১ কোম্পানি', link:'/companies', color:'bg-[#7C3AED]'},
    {title: lang === 'EN' ? 'Tasks & Chat' : 'টাস্ক ও চ্যাট', value: lang === 'EN' ? 'Coming' : 'আসছে', link:'/tasks', color:'bg-[#EA580C]'},
  ]
  return <div className="bg-white rounded-xl p-6">
    <h1 className="text-2xl font-bold">BI Ray Dashboard</h1>
    <p className="text-gray-500">{lang === 'EN' ? 'Company Admin Panel — Everything in one place' : 'Company Admin Panel — সবকিছু এক জায়গায়'}</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {cards.map(c=>(
        <a key={c.title} href={c.link} className={`${c.color} text-white rounded-xl p-5 block hover:opacity-90`}>
          <p className="text-sm opacity-80">{c.title}</p>
          <p className="text-2xl font-bold mt-2">{c.value}</p>
          <p className="text-xs mt-2 underline">{lang === 'EN' ? 'Open →' : 'খুলো →'}</p>
        </a>
      ))}
    </div>
    <div className="mt-6 border rounded-xl p-4">
      <p className="font-bold">{lang === 'EN' ? '✅ Part 1 Done: Hierarchy Setup + Supabase' : '✅ Part 1 শেষ: Hierarchy Setup + Supabase'}</p>
      <p className="text-sm text-gray-500 mt-1">Hierarchy Active: Head &gt; Channel Head &gt; BDM &gt; BDO &gt; DM &gt; Tag Officer &gt; Agent</p>
      <a href="/hierarchy-setup" className="inline-block mt-3 px-4 py-2 bg-[#0E6B5A] text-white rounded-lg text-sm font-bold">{lang === 'EN' ? 'Go to Hierarchy Setup' : 'Hierarchy Setup এ যাও'}</a>
    </div>
  </div>
}