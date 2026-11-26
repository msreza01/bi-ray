'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

export default function FieldPWA(){
  const { lang } = useLang()
  const [reports,setReports]=useState<any[]>([])
  const [reportId,setReportId]=useState('')
  const [rows,setRows]=useState<any[]>([])
  const [feedbacks,setFeedbacks]=useState<Record<string,string>>({})
  const [agentId,setAgentId]=useState('A101')
  const [msg,setMsg]=useState('')
  const [listening,setListening]=useState<string|''>('')

  useEffect(()=>{ (async()=>{
    const {data}=await supabase.from('reports').select('*').order('created_at',{ascending:false}); setReports(data||[])
    if(data?.[0]) setReportId(data[0].id)
  })() },[])

  useEffect(()=>{ if(reportId) load() },[reportId, agentId])

  async function load(){
    const {data:rd}=await supabase.from('report_data').select('*').eq('report_id',reportId).order('primary_key_value')
    const mine = (rd||[]).filter((r:any)=> String(r.row_data['Agent Point ID'])===agentId)
    setRows(mine)
    const {data:fb}=await supabase.from('feedback').select('*').eq('report_id',reportId)
    const map:Record<string,string>={}; (fb||[]).forEach((f:any)=>{ map[f.primary_key_value]=f.feedback_text }); setFeedbacks(map)
  }

  async function saveFeedback(pk:string){
    const text = feedbacks[pk]||''
    if(!text.trim()){ setMsg(lang === 'EN' ? '⚠ Write Feedback' : '⚠ Feedback লিখো'); return }
    const {data:ex}=await supabase.from('feedback').select('id').eq('report_id',reportId).eq('primary_key_value',pk).maybeSingle()
    if(ex) await supabase.from('feedback').update({feedback_text:text}).eq('id',ex.id)
    else await supabase.from('feedback').insert({report_id:reportId, primary_key_column:'Collection ID', primary_key_value:pk, feedback_text:text, created_by:agentId})
    setMsg(`✅ Saved ${pk}`); setTimeout(()=>setMsg(''),2500); load()
  }

  function startVoice(pk:string){
    const SR = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    if(!SR){ alert(lang === 'EN' ? 'Voice will not work in this browser - Try Chrome' : 'এই ব্রাউজারে Voice কাজ করবে না - Chrome এ ট্রাই করো'); return }
    const rec = new SR(); rec.lang = lang === 'EN' ? 'en-US' : 'bn-BD'; rec.interimResults=false
    setListening(pk); rec.start()
    rec.onresult = (e:any)=>{ const txt = e.results[0][0].transcript; setFeedbacks(prev=>({...prev,[pk]:(prev[pk]||'')+' '+txt})); setListening('') }
    rec.onerror = ()=> setListening('')
    rec.onend = ()=> setListening('')
  }

  const totalPTP = rows.reduce((a,r)=>a+(Number(r.row_data['PTP Amount (BDT)'])||0),0)
  const totalColl = rows.reduce((a,r)=>a+(Number(r.row_data['Collected Amount (BDT)'])||0),0)
  const savedCount = rows.filter(r=> feedbacks[r.primary_key_value]?.trim()).length

  return <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-20">
    <div className="bg-[#0F2A4D] text-white p-4 sticky top-0 z-10">
      <h1 className="font-bold text-lg">BI Ray — Field App</h1>
      <p className="text-xs opacity-80">{lang === 'EN' ? 'Light PWA • No Heavy Table • Fast' : 'হালকা PWA • ভারী টেবিল নাই • দ্রুত'}</p>
    </div>

    <div className="p-3 space-y-3">
      <div className="bg-white rounded-xl p-3 shadow-sm">
        <label className="text-xs font-bold">{lang === 'EN' ? 'My Agent Point' : 'আমার এজেন্ট পয়েন্ট'}</label>
        <select value={agentId} onChange={e=>setAgentId(e.target.value)} className="w-full border rounded-lg px-3 py-3 mt-1 font-bold text-base">
          {['A101','A102','A103','A104','A105','A106','A107','A108','A109','A110'].map(a=><option key={a}>{a}</option>)}
        </select>
        <label className="text-xs font-bold mt-3 block">{lang === 'EN' ? 'Report' : 'রিপোর্ট'}</label>
        <select value={reportId} onChange={e=>setReportId(e.target.value)} className="w-full border rounded-lg px-3 py-3 mt-1">
          {reports.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-white rounded-xl p-3 shadow-sm"><p className="text-xs text-gray-500">{lang === 'EN' ? 'My Rows' : 'আমার রো'}</p><p className="font-bold text-lg">{rows.length}</p></div>
        <div className="bg-white rounded-xl p-3 shadow-sm"><p className="text-xs text-gray-500">PTP</p><p className="font-bold">{totalPTP.toLocaleString()}</p></div>
        <div className="bg-green-50 rounded-xl p-3 shadow-sm"><p className="text-xs text-gray-500">{lang === 'EN' ? 'Feedback' : 'ফিডব্যাক'}</p><p className="font-bold text-green-700">{savedCount}/{rows.length}</p></div>
      </div>

      {msg && <p className="text-center font-bold text-green-600 bg-green-50 rounded-lg py-2">{msg}</p>}

      {rows.length===0 && <p className="text-center text-gray-400 py-8">{lang === 'EN' ? 'No Rows for this Agent' : 'এই Agent এর জন্য কোনো Row নাই'}</p>}

      {rows.map((r:any)=>{
        const d=r.row_data
        return <div key={r.id} className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-start gap-2"><p className="font-bold">{d['Outlet / Customer Name']}</p><span className={`text-xs px-2 py-1 rounded-full font-bold whitespace-nowrap ${d['Status']==='Collected'?'bg-green-100 text-green-700':d['Status']==='Partial'?'bg-yellow-100 text-yellow-700':'bg-red-100 text-red-600'}`}>{d['Status']}</span></div>
          <p className="text-xs text-gray-500 mt-1">{d['Collection ID']} • {d['Date']} • {d['Functional District']}</p>
          <div className="grid grid-cols-3 gap-2 mt-3 text-center text-sm">
            <div className="bg-gray-50 rounded-lg py-2"><p className="text- text-gray-500">PTP</p><p className="font-bold">{Number(d['PTP Amount (BDT)']||0).toLocaleString()}</p></div>
            <div className="bg-green-50 rounded-lg py-2"><p className="text- text-gray-500">{lang === 'EN' ? 'Collected' : 'আদায়'}</p><p className="font-bold">{Number(d['Collected Amount (BDT)']||0).toLocaleString()}</p></div>
            <div className="bg-red-50 rounded-lg py-2"><p className="text- text-gray-500">{lang === 'EN' ? 'Due' : 'বাকি'}</p><p className="font-bold">{Number(d['Due Amount (BDT)']||0).toLocaleString()}</p></div>
          </div>
          <p className="text-xs mt-2 text-gray-600">{lang === 'EN' ? 'Remarks:' : 'মন্তব্য:'} {d['Remarks']||'-'}</p>
          <label className="text-xs font-bold mt-3 block">{lang === 'EN' ? 'My Feedback (English)' : 'My Feedback (Bangla)'}</label>
          <textarea value={feedbacks[r.primary_key_value]||''} onChange={e=>setFeedbacks({...feedbacks,[r.primary_key_value]:e.target.value})} placeholder={lang === 'EN' ? 'e.g. Said will pay tomorrow...' : 'যেমন: কাল টাকা দিবে বলেছে...'} className="w-full border rounded-lg p-2 text-sm mt-1" rows={2}/>
          <button onClick={()=>startVoice(r.primary_key_value)} className="w-full mt-2 py-2 bg-blue-100 text-blue-700 rounded-lg font-bold text-sm">
            {listening===r.primary_key_value ? (lang === 'EN' ? '🎤 Listening... Speak' : '🎤 শুনছি... বলো') : (lang === 'EN' ? '🎤 Write with Voice (English)' : '🎤 Voice দিয়ে লিখো (Bangla)')}
          </button>
          <button onClick={()=>saveFeedback(r.primary_key_value)} className="w-full mt-2 py-3 bg-[#0E6B5A] text-white rounded-lg font-bold text-base">{lang === 'EN' ? 'Save Feedback' : 'ফিডব্যাক সেভ করো'}</button>
        </div>
      })}
    </div>
  </div>
}