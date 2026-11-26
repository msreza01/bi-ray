'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

export default function Billing(){
  const { lang } = useLang()
  const [companies,setCompanies]=useState<any[]>([]); const [msg,setMsg]=useState('')
  const [edit,setEdit]=useState<Record<string,any>>({})

  async function load(){
    const {data}=await supabase.from('companies').select('*').order('created_at',{ascending:false}); setCompanies(data||[])
  }
  useEffect(()=>{ load() },[])

  async function save(c:any){
    const v = edit[c.id] || {}
    const payload = {
      status: v.status ?? c.status,
      user_limit: Number(v.user_limit ?? c.user_limit),
      per_user_price: Number(v.per_user_price ?? c.per_user_price),
      used_users: Number(v.used_users ?? c.used_users),
    }
    const {error}=await supabase.from('companies').update(payload).eq('id',c.id)
    if(error){ setMsg('Error: '+error.message); return }
    setMsg(`✅ Saved - ${c.name}`); load()
  }

  return <div className="bg-white rounded-xl p-6">
    <h1 className="text-2xl font-bold">{lang === 'EN' ? 'Companies & Billing' : 'কোম্পানি ও বিলিং'}</h1>
    <p className="text-gray-500 text-sm">{lang === 'EN' ? 'Billing Formula:' : 'বিলিং ফর্মুলা:'} <b>Used Users × Per-User Price = Monthly Bill</b> • {lang === 'EN' ? 'You can change Status & Limit from here' : 'Status & Limit এখান থেকে বদলাতে পারবা'}</p>
    {msg && <p className="mt-2 font-bold text-green-600">{msg}</p>}
    <div className="space-y-4 mt-4">
      {companies.length===0 && <p className="text-gray-400">{lang === 'EN' ? 'No Company found' : 'কোনো Company নাই'}</p>}
      {companies.map((c:any)=>{
        const bill = (Number(c.used_users)||0) * (Number(c.per_user_price)||0)
        const usagePct = c.user_limit ? Math.round((Number(c.used_users)/Number(c.user_limit))*100) : 0
        return <div key={c.id} className="border rounded-xl p-4">
          <div className="flex justify-between flex-wrap gap-2"><p className="font-bold text-lg">{c.name}</p><span className={`text-xs px-2 py-1 rounded-full font-bold ${c.status==='Active'?'bg-green-100 text-green-700':'bg-red-100 text-red-600'}`}>{c.status||'Active'}</span></div>
          <p className="text-xs text-gray-500">ID: {c.id}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
            <div><label className="text-xs font-bold">Status</label><select defaultValue={c.status||'Active'} onChange={e=>setEdit({...edit,[c.id]:{...edit[c.id],status:e.target.value}})} className="w-full border rounded-lg px-2 py-2 mt-1"><option>Active</option><option>Inactive</option><option>Suspended</option></select></div>
            <div><label className="text-xs font-bold">{lang === 'EN' ? 'User Limit' : 'ইউজার লিমিট'}</label><input type="number" defaultValue={c.user_limit||50} onChange={e=>setEdit({...edit,[c.id]:{...edit[c.id],user_limit:e.target.value}})} className="w-full border rounded-lg px-2 py-2 mt-1"/></div>
            <div><label className="text-xs font-bold">{lang === 'EN' ? 'Used Users' : 'ব্যবহৃত ইউজার'}</label><input type="number" defaultValue={c.used_users||1} onChange={e=>setEdit({...edit,[c.id]:{...edit[c.id],used_users:e.target.value}})} className="w-full border rounded-lg px-2 py-2 mt-1"/></div>
            <div><label className="text-xs font-bold">{lang === 'EN' ? 'Per-User Price (BDT)' : 'প্রতি ইউজার মূল্য (BDT)'}</label><input type="number" defaultValue={c.per_user_price||500} onChange={e=>setEdit({...edit,[c.id]:{...edit[c.id],per_user_price:e.target.value}})} className="w-full border rounded-lg px-2 py-2 mt-1"/></div>
          </div>
          <div className="mt-3 bg-gray-50 rounded-lg p-3 flex justify-between flex-wrap gap-2">
            <span className="text-sm">{lang === 'EN' ? 'Usage:' : 'ব্যবহার:'} <b>{c.used_users}/{c.user_limit}</b> ({usagePct}%)</span>
            <span className="text-sm font-bold">{lang === 'EN' ? 'Monthly Bill:' : 'মাসিক বিল:'} <span className="text-green-700 text-base">{bill.toLocaleString()} BDT</span></span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2"><div className={`h-2 rounded-full ${usagePct>90?'bg-red-500':'bg-green-500'}`} style={{width:`${Math.min(usagePct,100)}%`}}></div></div>
          <button onClick={()=>save(c)} className="mt-3 px-6 py-2 bg-[#0E6B5A] text-white rounded-lg font-bold">{lang === 'EN' ? 'Save Billing' : 'বিলিং সেভ করো'}</button>
        </div>
      })}
    </div>
  </div>
}