'use client'
import { useState, useEffect } from 'react'
import { parseExcel } from '@/lib/hierarchy'
import { supabase } from '@/lib/supabase'

const COMPANY_ID = '88737434-fd42-4b13-b456-63492b006388'

export default function Reports(){
  const [name,setName]=useState(''); const [rows,setRows]=useState<any[]>([]); const [cols,setCols]=useState<string[]>([])
  const [reports,setReports]=useState<any[]>([]); const [msg,setMsg]=useState(''); const [loading,setLoading]=useState(false)

  async function load(){ const {data}=await supabase.from('reports').select('*').eq('company_id',COMPANY_ID).order('created_at',{ascending:false}); setReports(data||[]) }
  useEffect(()=>{ load() },[])

  async function onFile(e:any){ const f=e.target.files[0]; if(!f) return; const r=await parseExcel(f); setRows(r); if(r.length>0) setCols(Object.keys(r[0])); setMsg('') }

  async function save(){
    if(!name.trim()){ setMsg('⚠️ Report Name দাও'); return }
    if(rows.length===0){ setMsg('⚠️ Excel আপলোড করো'); return }
    setLoading(true); setMsg('')
    const {data:rep, error}=await supabase.from('reports').insert({company_id:COMPANY_ID, name, source:'excel', columns:cols, is_published:true}).select().single()
    if(error){ setMsg('Error: '+error.message); setLoading(false); return }
    const pk = cols[0]
    const dataRows = rows.map(r=>({report_id:rep.id, primary_key_column:pk, primary_key_value:String(r[pk]||''), row_data:r}))
    const {error:e2}=await supabase.from('report_data').insert(dataRows)
    if(e2){ setMsg('Data Error: '+e2.message); setLoading(false); return }
    setMsg(`✅ Report Saved: ${name} — ${rows.length} rows`); setName(''); setRows([]); setCols([]); setLoading(false); load()
  }

  async function del(id:string, rname:string){
    if(!confirm(`Delete ${rname}?`)) return
    await supabase.from('report_data').delete().eq('report_id',id)
    await supabase.from('reports').delete().eq('id',id)
    load()
  }

  async function replaceReport(id:string){
    if(rows.length===0){ setMsg('⚠️ আগে নতুন Excel আপলোড করো, তারপর Replace চাপো'); return }
    const pk = cols[0]
    await supabase.from('report_data').delete().eq('report_id',id)
    const dataRows = rows.map(r=>({report_id:id, primary_key_column:pk, primary_key_value:String(r[pk]||''), row_data:r}))
    const {error}=await supabase.from('report_data').insert(dataRows)
    if(error){ setMsg('Replace Error: '+error.message); return }
    setMsg(`✅ Replaced: ${rows.length} rows`); setRows([]); load()
  }

  return <div className="bg-white rounded-xl p-6">
    <h1 className="text-2xl font-bold">Add Report</h1>
    <p className="text-gray-500">Report Name দাও + Excel আপলোড করো — কালকে নতুন Excel দিয়ে Replace করবা</p>

    <div className="mt-4 border rounded-xl p-4">
      <label className="font-bold text-sm">Report Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="যেমন: Daily Collection Report" className="w-full border rounded-lg px-3 py-2 mt-1"/>
      <label className="font-bold text-sm mt-4 block">Excel File (.xlsx / .csv)</label>
      <input type="file" accept=".xlsx,.csv" onChange={onFile} className="mt-1"/>
      {rows.length>0 && <div className="mt-3">
        <p className="font-bold text-sm">Preview: {rows.length} rows | Columns: {cols.join(', ')}</p>
        <div className="overflow-auto max-h-60 mt-2"><table className="w-full text-sm"><thead><tr>{cols.slice(0,6).map(c=><th key={c} className="text-left p-2 border">{c}</th>)}</tr></thead><tbody>{rows.slice(0,5).map((r,i)=><tr key={i}>{cols.slice(0,6).map(c=><td key={c} className="p-2 border">{String(r[c]||'')}</td>)}</tr>)}</tbody></table></div>
      </div>}
      <button onClick={save} disabled={loading} className="mt-4 px-6 py-3 bg-[#0E6B5A] text-white rounded-lg font-bold">{loading ? 'Saving...' : 'Save Report'}</button>
      {msg && <p className="mt-2 font-bold">{msg}</p>}
      <p className="text-xs text-gray-400 mt-2">Tip: পরের দিন নতুন Excel আপলোড করে নিচের Report এর পাশে Replace চাপলেই পুরানো ডাটা বদলে যাবে।</p>
    </div>

    <h2 className="font-bold mt-6">Saved Reports ({reports.length})</h2>
    {reports.length===0 && <p className="text-gray-400 text-sm mt-2">এখনো কোনো Report নাই — উপরে বানাও</p>}
    <div className="grid gap-3 mt-3">
      {reports.map(r=>(
        <div key={r.id} className="border rounded-xl p-4 flex justify-between items-center">
          <div><a href={`/reports/${r.id}`} className="font-bold text-blue-700 hover:underline">{r.name} → Open</a><p className="text-xs text-gray-500">{new Date(r.created_at).toLocaleString()} | Source: {r.source}</p></div>
          <div className="flex gap-2">
            <button onClick={()=>replaceReport(r.id)} className="px-3 py-1 bg-orange-100 text-orange-700 rounded text-sm font-bold">Replace</button>
            <button onClick={()=>del(r.id, r.name)} className="px-3 py-1 bg-red-100 text-red-600 rounded text-sm font-bold">Delete</button>
          </div>
        </div>
      ))}
    </div>
  </div>
}