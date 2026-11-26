'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useLang } from '@/context/LanguageContext'

export default function Dashboard(){
  const { lang } = useLang()
  const [stats,setStats]=useState({nodes:0, reports:0, tasks:0, pending:0, ptp:0, coll:0, due:0, feedback:0})
  useEffect(()=>{ (async()=>{
    const {count:n}=await supabase.from('hierarchy_nodes').select('*',{count:'exact',head:true})
    const {count:r}=await supabase.from('reports').select('*',{count:'exact',head:true})
    const {count:t}=await supabase.from('tasks').select('*',{count:'exact',head:true})
    const {data:tasks}=await supabase.from('tasks').select('status')
    const {data:rd}=await supabase.from('report_data').select('row_data')
    const {count:f}=await supabase.from('feedback').select('*',{count:'exact',head:true})
    let ptp=0, coll=0; (rd||[]).forEach((x:any)=>{ ptp+=Number(x.row_data['PTP Amount (BDT)'])||0; coll+=Number(x.row_data['Collected Amount (BDT)'])||0 })
    setStats({nodes:n||0, reports:r||0, tasks:t||0, pending:(tasks||[]).filter((x:any)=>x.status==='Pending').length, ptp, coll, due:ptp-coll, feedback:f||0})
  })() },[])

  const cards=[
    {label:'Hierarchy Nodes', value:stats.nodes, href:'/hierarchy', color:'bg-blue-50'},
    {label:'Reports', value:stats.reports, href:'/reports', color:'bg-purple-50'},
    {label:'Total PTP (BDT)', value:stats.ptp.toLocaleString(), href:'/reports', color:'bg-yellow-50'},
    {label:'Collected (BDT)', value:stats.coll.toLocaleString(), href:'/reports', color:'bg-green-50'},
    {label:'Due (BDT)', value:stats.due.toLocaleString(), href:'/reports', color:'bg-red-50'},
    {label:'Pending Tasks', value:stats.pending, href:'/tasks', color:'bg-orange-50'},
    {label:'Feedback Given', value:stats.feedback, href:'/reports', color:'bg-teal-50'},
    {label:'Field App', value:'Open →', href:'/field', color:'bg-gray-50'},
  ]
  return <div>
    <h1 className="text-2xl font-bold">BI Ray Dashboard</h1>
    <p className="text-gray-500 text-sm">{lang === 'EN' ? 'Live Data — Coming from Supabase' : 'Live Data — Supabase থেকে আসছে'}</p>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
      {cards.map(c=><Link key={c.label} href={c.href} className={`${c.color} rounded-xl p-4 hover:shadow-md`}><p className="text-xs text-gray-500">{c.label}</p><p className="font-bold text-xl mt-1">{c.value}</p></Link>)}
    </div>
    <div className="grid md:grid-cols-3 gap-3 mt-4">
      <Link href="/reports" className="bg-[#0F2A4D] text-white rounded-xl p-4"><p className="font-bold">{lang === 'EN' ? '📊 View Reports' : '📊 Reports দেখো'}</p><p className="text-xs opacity-80 mt-1">Add Report / View / Feedback</p></Link>
      <Link href="/tasks" className="bg-[#0E6B5A] text-white rounded-xl p-4"><p className="font-bold">✅ Tasks</p><p className="text-xs opacity-80 mt-1">{lang === 'EN' ? 'Give Task, Mark Done' : 'Task দাও, Done করো'}</p></Link>
      <Link href="/billing" className="bg-white border rounded-xl p-4"><p className="font-bold">💰 Billing</p><p className="text-xs text-gray-500 mt-1">{lang === 'EN' ? 'Change Status / Limit / Bill' : 'Status / Limit / Bill বদলাও'}</p></Link>
    </div>
    <div className="bg-white rounded-xl p-4 mt-4"><p className="font-bold">Part 1 + Part 2 Done ✅</p><p className="text-sm text-gray-500 mt-1">{lang === 'EN' ? 'Hierarchy → Report → Feedback → View As → Field PWA → Task → Chat → Billing — All Live' : 'Hierarchy → Report → Feedback → View As → Field PWA → Task → Chat → Billing — সব Live'}</p></div>
  </div>
}