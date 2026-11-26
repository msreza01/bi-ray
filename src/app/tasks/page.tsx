'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useLang } from '@/context/LanguageContext'

const COMPANY_ID = '88737434-fd42-4b13-b456-63492b006388'
const PERSONS: Record<string,string[]> = {
  'DM': ['Arif Khan','Kamal Uddin','Rina Begum'],
  'Tag Officer': ['【entity-Hasan Ali¦canonical_name=Hasan Ali】','Sharmin Akter','Belal Hossain','Nipa Das'],
  'Agent Point': ['A101','A102','A103','A104','A105','A106','A107','A108','A109','A110'],
}

export default function Tasks(){
  const { lang } = useLang()
  const [tasks,setTasks]=useState<any[]>([]); const [msg,setMsg]=useState('')
  const [title,setTitle]=useState(''); const [desc,setDesc]=useState('')
  const [role,setRole]=useState('Tag Officer'); const [person,setPerson]=useState('【entity-Hasan Ali¦canonical_name=Hasan Ali】')
  const [due,setDue]=useState('2026-11-25'); const [priority,setPriority]=useState('High')
  const [filter,setFilter]=useState('All')
  const [replyMap,setReplyMap]=useState<Record<string,string>>({})

  async function load(){
    const {data}=await supabase.from('tasks').select('*').eq('company_id',COMPANY_ID).order('created_at',{ascending:false}); setTasks(data||[])
  }
  useEffect(()=>{ load() },[])

  async function createTask(){
    if(!title.trim()){ setMsg(lang === 'EN' ? '⚠ Enter Task Title' : '⚠ Task Title দাও'); return }
    const {error}=await supabase.from('tasks').insert({company_id:COMPANY_ID, title, description:desc, assigned_to_role:role, assigned_to_name:person, assigned_by:'Company Admin / DM', due_date:due, priority, status:'Pending'})
    if(error){ setMsg('Error: '+error.message); return }
    setMsg(lang === 'EN' ? `✅ Task assigned → ${role} - ${person}` : `✅ Task দেওয়া হয়েছে → ${role} - ${person}`); setTitle(''); setDesc(''); load()
  }

  async function updateStatus(id:string, status:string){
    await supabase.from('tasks').update({status}).eq('id',id); load()
  }
  async function saveReply(id:string){
    await supabase.from('tasks').update({reply:replyMap[id]||''}).eq('id',id); setMsg(lang === 'EN' ? '✅ Reply Saved' : '✅ Reply Saved'); load()
  }

  const filtered = filter==='All' ? tasks : tasks.filter(t=>t.assigned_to_name===filter)
  const pending = tasks.filter(t=>t.status==='Pending').length
  const done = tasks.filter(t=>t.status==='Done').length

  return <div className="bg-white rounded-xl p-6">
    <h1 className="text-2xl font-bold">Tasks</h1>
    <p className="text-gray-500 text-sm">{lang === 'EN' ? 'Upper person will give Task to lower person — Strict Top-Down' : 'উপরের লোক নিচের লোককে Task দিবে — Strict Top-Down'}</p>

    <div className="grid md:grid-cols-3 gap-2 mt-4 text-center">
      <div className="bg-gray-50 rounded-xl p-3"><p className="text-xs text-gray-500">Total Tasks</p><p className="font-bold text-lg">{tasks.length}</p></div>
      <div className="bg-yellow-50 rounded-xl p-3"><p className="text-xs text-gray-500">Pending</p><p className="font-bold text-lg text-yellow-700">{pending}</p></div>
      <div className="bg-green-50 rounded-xl p-3"><p className="text-xs text-gray-500">Done</p><p className="font-bold text-lg text-green-700">{done}</p></div>
    </div>

    <div className="mt-4 border rounded-xl p-4">
      <p className="font-bold">{lang === 'EN' ? '+ Give New Task' : '+ New Task দাও'}</p>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder={lang === 'EN' ? 'e.g. Collect A101 Due money by tomorrow' : 'যেমন: A101 এর Due টাকা কালকের মধ্যে তোলো'} className="w-full border rounded-lg px-3 py-2 mt-2"/>
      <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder={lang === 'EN' ? 'Write Details...' : 'Details লিখো...'} className="w-full border rounded-lg px-3 py-2 mt-2" rows={2}/>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
        <select value={role} onChange={e=>{setRole(e.target.value); setPerson(PERSONS[e.target.value][0])}} className="border rounded-lg px-3 py-2 font-bold"><option>DM</option><option>Tag Officer</option><option>Agent Point</option></select>
        <select value={person} onChange={e=>setPerson(e.target.value)} className="border rounded-lg px-3 py-2 font-bold">{PERSONS[role].map(p=><option key={p}>{p}</option>)}</select>
        <input type="date" value={due} onChange={e=>setDue(e.target.value)} className="border rounded-lg px-3 py-2"/>
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="border rounded-lg px-3 py-2 font-bold"><option>High</option><option>Medium</option><option>Low</option></select>
      </div>
      <button onClick={createTask} className="mt-3 px-6 py-3 bg-[#0E6B5A] text-white rounded-lg font-bold">Assign Task</button>
      {msg && <p className="mt-2 font-bold text-green-600">{msg}</p>}
    </div>

    <div className="flex gap-2 mt-5 items-center flex-wrap">
      <span className="text-sm font-bold">Filter:</span>
      <select value={filter} onChange={e=>setFilter(e.target.value)} className="border rounded-lg px-3 py-2">
        <option>All</option>
        {['Hasan Ali','Sharmin Akter','Belal Hossain','Nipa Das','Arif Khan','Kamal Uddin','Rina Begum','A101','A102','A103','A104','A105'].map(p=><option key={p}>{p}</option>)}
      </select>
      <span className="text-sm text-gray-500">{lang === 'EN' ? `Showing ${filtered.length} tasks` : `${filtered.length} টা task দেখাচ্ছে`}</span>
    </div>

    <div className="space-y-3 mt-3">
      {filtered.length===0 && <p className="text-center text-gray-400 py-6">{lang === 'EN' ? 'No Tasks — Create above' : 'কোনো Task নাই — উপরে বানাও'}</p>}
      {filtered.map((t:any)=>(
        <div key={t.id} className="border rounded-xl p-4">
          <div className="flex justify-between gap-2 flex-wrap"><p className="font-bold">{t.title}</p><span className={`text-xs px-2 py-1 rounded-full font-bold ${t.status==='Done'?'bg-green-100 text-green-700':t.status==='In Progress'?'bg-yellow-100 text-yellow-700':'bg-red-100 text-red-600'}`}>{t.status}</span></div>
          <p className="text-sm text-gray-600 mt-1">{t.description||'—'}</p>
          <p className="text-xs text-gray-500 mt-1">To: {t.assigned_to_role} - {t.assigned_to_name} | Due: {t.due_date} | Priority: {t.priority} | From: {t.assigned_by}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <input value={replyMap[t.id] ?? t.reply ?? ''} onChange={e=>setReplyMap({...replyMap,[t.id]:e.target.value})} placeholder={lang === 'EN' ? 'Write Reply — e.g. Collected the money...' : 'Reply লিখো — যেমন: টাকা তুলে ফেলছি...'} className="flex-1 border rounded-lg px-3 py-2 text-sm min-w-"/>
            <button onClick={()=>saveReply(t.id)} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-bold text-sm">Save Reply</button>
            <button onClick={()=>updateStatus(t.id,'In Progress')} className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg font-bold text-sm">In Progress</button>
            <button onClick={()=>updateStatus(t.id,'Done')} className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold text-sm">✅ Done</button>
          </div>
          {t.reply && <p className="text-sm mt-2 bg-gray-50 rounded-lg p-2">💬 Reply: {t.reply}</p>}
        </div>
      ))}
    </div>
  </div>
}