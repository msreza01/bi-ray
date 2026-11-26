'use client'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

const PERSONS: Record<string, {label:string, column:string, values:string[]}> = {
  'Company Admin': { label:'All', column:'', values:['All'] },
  'DM': { label:'DM Name', column:'DM Name', values:['Arif Khan','Kamal Uddin','Rina Begum'] },
  'BDO': { label:'BDO Name', column:'BDO Name', values:['Sohel Rana','Mamunur Rashid','Tania Sultana'] },
  'Tag Officer': { label:'Tag Officer Name', column:'Tag Officer Name', values:[' 【entity-Hasan Ali¦canonical_name=Hasan Ali】','Sharmin Akter','Belal Hossain','Nipa Das'] },
  'Agent Point': { label:'Agent Point ID', column:'Agent Point ID', values:['A101','A102','A103','A104','A105','A106','A107','A108','A109','A110'] },
}

export default function ReportDetail(){
  const { lang } = useLang()
  const params = useParams(); const id = params.id as string
  const [report,setReport]=useState<any>(null); const [rows,setRows]=useState<any[]>([])
  const [feedbacks,setFeedbacks]=useState<Record<string,string>>({})
  const [search,setSearch]=useState(''); const [msg,setMsg]=useState('')
  const [viewRole,setViewRole]=useState('Company Admin'); const [viewName,setViewName]=useState('All')

  async function load(){
    const {data:rep}=await supabase.from('reports').select('*').eq('id',id).single(); setReport(rep)
    const {data:rd}=await supabase.from('report_data').select('*').eq('report_id',id).order('primary_key_value'); setRows(rd||[])
    const {data:fb}=await supabase.from('feedback').select('*').eq('report_id',id)
    const map:Record<string,string>={}; (fb||[]).forEach((f:any)=>{ map[f.primary_key_value]=f.feedback_text }); setFeedbacks(map)
  }
  useEffect(()=>{ load() },[id])

  async function saveFeedback(pkValue:string){
    const text = feedbacks[pkValue]||''
    const {data:ex}=await supabase.from('feedback').select('id').eq('report_id',id).eq('primary_key_value',pkValue).maybeSingle()
    if(ex){ await supabase.from('feedback').update({feedback_text:text}).eq('id',ex.id) }
    else { await supabase.from('feedback').insert({report_id:id, primary_key_column:report?.columns?.[0]||'Collection ID', primary_key_value:pkValue, feedback_text:text, created_by:'Company Admin'}) }
    setMsg(`✅ Feedback saved for ${pkValue}`); setTimeout(()=>setMsg(''),2000)
  }

  if(!report) return <div className="bg-white rounded-xl p-6">Loading...</div>
  const cols:string[] = report.columns||[]

  // Hierarchy Filter + Search
  let filtered = rows
  if(viewRole!=='Company Admin'){
    const col = PERSONS[viewRole].column
    filtered = filtered.filter(r=> String(r.row_data[col])===viewName)
  }
  filtered = filtered.filter(r=> JSON.stringify(r.row_data).toLowerCase().includes(search.toLowerCase()))
  const sum = (col:string)=> filtered.reduce((a,r)=> a + (Number(r.row_data[col])||0), 0)

  return <div className="bg-white rounded-xl p-6">
    <a href="/reports" className="text-sm text-blue-600">← Back to Reports</a>
    <h1 className="text-2xl font-bold mt-2">{report.name}</h1>
    <p className="text-gray-500 text-sm">{lang === 'EN' ? `Primary Key: ${cols[0]} | Total in DB: ${rows.length} | Showing: ${filtered.length} | Feedback auto-merges on same ${cols[0]}` : `Primary Key: ${cols[0]} | DB তে মোট: ${rows.length} | দেখাচ্ছে: ${filtered.length} | Feedback auto-merges on same ${cols[0]}`}</p>

    {/* View As - Hierarchy Permission */}
    <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-wrap gap-3 items-end">
      <div>
        <label className="text-xs font-bold text-amber-800">VIEW AS (Hierarchy Test)</label>
        <select value={viewRole} onChange={e=>{ setViewRole(e.target.value); setViewName('All'); if(e.target.value==='Company Admin') setViewName('All'); else setViewName(PERSONS[e.target.value].values[0]) }} className="block border rounded-lg px-3 py-2 mt-1 bg-white font-bold">
          {Object.keys(PERSONS).map(r=><option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      {viewRole!=='Company Admin' && <div>
        <label className="text-xs font-bold text-amber-800">{PERSONS[viewRole].label}</label>
        <select value={viewName} onChange={e=>setViewName(e.target.value)} className="block border rounded-lg px-3 py-2 mt-1 bg-white font-bold">
          {PERSONS[viewRole].values.map(v=><option key={v} value={v}>{v}</option>)}
        </select>
      </div>}
      <div className="text-sm font-bold text-amber-900 pb-2">
        {viewRole==='Company Admin' ? (lang === 'EN' ? '👁 Company Admin: Seeing all (15/15)' : '👁 Company Admin: সব দেখছে (15/15)') : (lang === 'EN' ? `👁 Viewing as ${viewRole} - ${viewName} : ${filtered.length} / ${rows.length} rows (Top-Down Only)` : `👁 ${viewRole} - ${viewName} হিসেবে দেখছো : ${filtered.length} / ${rows.length} rows (Top-Down Only)`)}
      </div>
    </div>

    <div className="flex gap-2 mt-4">
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={lang === 'EN' ? "Search Agent / Outlet / Collection ID..." : "Agent / Outlet / Collection ID দিয়ে খুঁজো..."} className="flex-1 border rounded-lg px-3 py-2"/>
      <div className="bg-green-50 border rounded-lg px-3 py-2 text-sm font-bold whitespace-nowrap">PTP: {sum('PTP Amount (BDT)').toLocaleString()} | Collected: {sum('Collected Amount (BDT)').toLocaleString()} | Due: {sum('Due Amount (BDT)').toLocaleString()}</div>
    </div>
    {msg && <p className="mt-2 font-bold text-green-600">{msg}</p>}

    <div className="overflow-auto mt-4 max-h- border rounded-xl">
      <table className="w-full text-sm min-w-">
        <thead className="sticky top-0 bg-[#0F2A4D] text-white"><tr>
          {cols.map(c=><th key={c} className="text-left p-2 whitespace-nowrap">{c}</th>)}
          <th className="text-left p-2 bg-green-700 min-w-">{lang === 'EN' ? 'Feedback (English + Voice)' : 'Feedback (Bangla + Voice)'}</th><th className="p-2 bg-green-700"></th>
        </tr></thead>
        <tbody>{filtered.map((r:any)=>(
          <tr key={r.id} className="border-b hover:bg-gray-50">
            {cols.map(c=><td key={c} className="p-2 whitespace-nowrap">{String(r.row_data[c]??'')}</td>)}
            <td className="p-2"><textarea value={feedbacks[r.primary_key_value]||''} onChange={e=>setFeedbacks({...feedbacks,[r.primary_key_value]:e.target.value})} placeholder={lang === 'EN' ? 'e.g. Said will pay tomorrow...' : 'যেমন: কাল টাকা দিবে বলেছে...'} className="w-full border rounded p-1 text-sm" rows={2}/></td>
            <td className="p-2"><button onClick={()=>saveFeedback(r.primary_key_value)} className="px-3 py-1 bg-[#0E6B5A] text-white rounded text-xs font-bold whitespace-nowrap">{lang === 'EN' ? 'Save' : 'সেভ করো'}</button></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
    {filtered.length===0 && <p className="text-center py-8 text-gray-400">{lang === 'EN' ? 'No Rows under this person' : 'এই ব্যক্তির অধীনে কোনো Row নাই'}</p>}
    <p className="text-xs text-gray-400 mt-2">{lang === 'EN' ? 'Tip: DM cannot see upper person\'s data, only lower person\'s. This is Strict Hierarchy.' : 'Tip: DM উপরের লোকের ডাটা দেখতে পারবে না, নিচের লোকেরটাই শুধু দেখবে। এটাই Strict Hierarchy।'}</p>
  </div>
}