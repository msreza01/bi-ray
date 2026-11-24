import * as XLSX from 'xlsx'
export function parseExcel(file:File):Promise<any[]>{
  return new Promise((res,rej)=>{
    const reader=new FileReader()
    reader.onload=(e)=>{
      const wb=XLSX.read(e.target?.result,{type:'array'})
      const ws=wb.Sheets[wb.SheetNames[0]]
      res(XLSX.utils.sheet_to_json(ws))
    }
    reader.onerror=rej; reader.readAsArrayBuffer(file)
  })
}
export type LevelMap={level_name:string; idCol:string; nameCol:string; mobileCol:string; emailCol:string}[]
export function buildNodes(rows:any[], levels:LevelMap, company_id:string){
  const nodes:any[]=[]; const seen=new Map()
  for(const row of rows){
    let parentId:any=null
    for(const lvl of levels){
      const idVal=String(row[lvl.idCol]||'').trim(); if(!idVal) continue
      const key=lvl.level_name+'|'+idVal
      if(!seen.has(key)){
        const newId=crypto.randomUUID()
        const n={id:newId, company_id, level_name:lvl.level_name, level_order:levels.indexOf(lvl)+1, node_id_text:idVal, parent_id:parentId, name:row[lvl.nameCol]||idVal, mobile:row[lvl.mobileCol]||'', email:row[lvl.emailCol]||''}
        seen.set(key,n); nodes.push(n)
      }
      parentId=seen.get(key).id
    }
  }
  return nodes
}
export const DEFAULT_LEVELS:LevelMap=[
  {level_name:'Head', idCol:'Head ID', nameCol:'Head Name', mobileCol:'Head Mob', emailCol:'Head Email'},
  {level_name:'Channel Head', idCol:'Channel Head ID', nameCol:'Channel Head Name', mobileCol:'Channel Head Mob', emailCol:'Channel Head Email'},
  {level_name:'BDM', idCol:'BDM ID', nameCol:'BDM Name', mobileCol:'BDM Mob', emailCol:'BDM Email'},
  {level_name:'BDO', idCol:'BDO ID', nameCol:'BDO Name', mobileCol:'BDO Mob', emailCol:'BDO Email'},
  {level_name:'DM', idCol:'DM E ID', nameCol:'DM Name', mobileCol:'DM Mobile', emailCol:'DM Email'},
  {level_name:'Tag Officer', idCol:'Tag Officer Emp.ID', nameCol:'Tag Officer Name', mobileCol:'Tag Officer Mobile', emailCol:'Tag Officer Email'},
  {level_name:'Agent', idCol:'Agent Point ID', nameCol:'Agent PointName', mobileCol:'', emailCol:'Outlet Email'},
]