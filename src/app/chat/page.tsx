'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

const COMPANY_ID = '88737434-fd42-4b13-b456-63492b006388'
const PEOPLE = [
  '【entity-Hasan Ali¦canonical_name=Hasan Ali】 (Tag Officer)','Sharmin Akter (Tag Officer)','Belal Hossain (Tag Officer)','Nipa Das (Tag Officer)',
  'Arif Khan (DM)','Kamal Uddin (DM)','Rina Begum (DM)',
  'Sohel Rana (BDO)','Mamunur Rashid (BDO)','Tania Sultana (BDO)',
  'A101','A102','A103','A104','A105','A106','A107','A108','A109','A110',
]
const GROUPS = ['🌐 All Company','👥 All DM','👥 All Tag Officer','👥 All Agent Point']

export default function Chat(){
  const { lang } = useLang()
  const [msgs,setMsgs]=useState<any[]>([]); const [text,setText]=useState('')
  const [me,setMe]=useState('Company Admin')
  const [selected,setSelected]=useState('🌐 All Company')
  const [search,setSearch]=useState('')
  const [msg,setMsg]=useState('')

  async function load(){
    const {data}=await supabase.from('chat_messages').select('*').eq('company_id',COMPANY_ID).order('created_at',{ascending:true}); setMsgs(data||[])
  }
  useEffect(()=>{ load(); const iv=setInterval(load,3000); return ()=>clearInterval(iv) },[])

  async function send(){
    if(!text.trim()) return
    const {error}=await supabase.from('chat_messages').insert({company_id:COMPANY_ID, sender:me, receiver:selected, message:text})
    if(error){ setMsg('Error: '+error.message); return }
    setText(''); load()
  }

  const filteredPeople = PEOPLE.filter(p=> p.toLowerCase().includes(search.toLowerCase()))
  // Chat filter: Group হলে ওই Group এর মেসেজ, 1-to-1 হলে ওই লোকের সাথে
  const visible = msgs.filter(m=>{
    if(selected==='🌐 All Company') return m.receiver==='🌐 All Company'
    if(GROUPS.includes(selected)) return m.receiver===selected
    return (m.receiver===selected && m.sender===me) || (m.sender===selected && m.receiver===me) || (m.receiver===selected && m.sender!==me && GROUPS.includes(m.receiver)===false && m.receiver===selected)
  })
  // 1-to-1 এর জন্য সহজ ফিল্টার: receiver == selected OR (sender == selected AND receiver == me)
  const visible2 = GROUPS.includes(selected) || selected==='🌐 All Company' ? msgs.filter(m=>m.receiver===selected) : msgs.filter(m=> (m.receiver===selected) || (m.sender===selected && m.receiver===me))

  return <div className="bg-white rounded-xl overflow-hidden flex h-">
    {/* Left - People */}
    <div className="w- border-r flex flex-col shrink-0">
      <div className="p-3 border-b">
        <p className="font-bold">Chat</p>
        <label className="text-xs font-bold text-gray-500">{lang === 'EN' ? 'I am:' : 'আমি:'}</label>
        <select value={me} onChange={e=>setMe(e.target.value)} className="w-full border rounded-lg px-2 py-2 mt-1 font-bold text-sm">
          <option>Company Admin</option><option>Arif Khan (DM)</option><option> 【entity-Hasan Ali¦canonical_name=Hasan Ali】 (Tag Officer)</option><option>A101</option>
        </select>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={lang === 'EN' ? '🔍 Search by name — e.g. Hasan...' : '🔍 নাম দিয়ে খুঁজো — যেমন: Hasan...'} className="w-full border rounded-lg px-3 py-2 mt-2 text-sm"/>
      </div>
      <div className="overflow-auto flex-1">
        <p className="text-xs font-bold text-gray-400 px-3 pt-2">{lang === 'EN' ? 'GROUPS' : 'গ্রুপ'}</p>
        {GROUPS.map(g=><button key={g} onClick={()=>setSelected(g)} className={`w-full text-left px-3 py-2.5 text-sm ${selected===g?'bg-[#0E6B5A] text-white font-bold':'hover:bg-gray-50'}`}>{g}</button>)}
        <p className="text-xs font-bold text-gray-400 px-3 pt-3">{lang === 'EN' ? `1-TO-1 — PEOPLE (${filteredPeople.length})` : `১-টু-১ — লোকজন (${filteredPeople.length})`}</p>
        {filteredPeople.map(p=><button key={p} onClick={()=>setSelected(p)} className={`w-full text-left px-3 py-2.5 text-sm flex justify-between ${selected===p?'bg-[#0E6B5A] text-white font-bold':'hover:bg-gray-50'}`}><span>{p}</span><span>💬</span></button>)}
        {filteredPeople.length===0 && <p className="text-center text-gray-400 text-sm py-4">{lang === 'EN' ? 'No one found' : 'কাউকে পাওয়া যায় নাই'}</p>}
      </div>
    </div>

    {/* Right - Messages */}
    <div className="flex-1 flex flex-col">
      <div className="p-3 border-b flex justify-between items-center">
        <p className="font-bold">{selected}</p>
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">● Online • Auto-refresh 3s</span>
      </div>
      <div className="flex-1 overflow-auto p-4 space-y-2 bg-gray-50">
        {visible2.length===0 && <p className="text-center text-gray-400 py-10">{lang === 'EN' ? 'No messages yet — write below and send' : 'এখনো কোনো মেসেজ নাই — নিচে লিখে পাঠাও'}</p>}
        {visible2.map(m=>(
          <div key={m.id} className={`max-w-[80%] rounded-xl px-3 py-2 ${m.sender===me?'bg-[#0E6B5A] text-white ml-auto':'bg-white shadow-sm'}`}>
            <p className="text- opacity-70 font-bold">{m.sender} → {m.receiver}</p>
            <p className="text-sm">{m.message}</p>
            <p className="text- opacity-60 mt-1">{new Date(m.created_at).toLocaleString('en-GB',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'short'})}</p>
          </div>
        ))}
      </div>
      <div className="p-3 border-t flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==='Enter') send()}} placeholder={lang === 'EN' ? `Message to ${selected}...` : `${selected} কে মেসেজ...`} className="flex-1 border rounded-full px-4 py-3"/>
        <button onClick={send} className="px-6 py-3 bg-[#0E6B5A] text-white rounded-full font-bold">{lang === 'EN' ? 'Send ➤' : 'পাঠাও ➤'}</button>
      </div>
      {msg && <p className="px-3 pb-2 font-bold text-red-500 text-sm">{msg}</p>}
    </div>
  </div>
}