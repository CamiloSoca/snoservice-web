'use client'
import {useRef,useState} from 'react'
import {Database,ShieldCheck,RefreshCw,AlertTriangle} from 'lucide-react'
import type {DbResult} from './db-service'

type Action='inspect'|'apply'
export default function MigrationControls({issue,head,enabled,run}:{
 issue:number;head:string;enabled:boolean;
 run:(issue:number,head:string,digest:string,confirmation:string,backup:boolean,tests:boolean,action:Action)=>Promise<DbResult>;
}){
 const [result,setResult]=useState<DbResult|null>(null)
 const [busy,setBusy]=useState(false)
 const [confirmation,setConfirmation]=useState('')
 const [backup,setBackup]=useState(false)
 const [tests,setTests]=useState(false)
 const lock=useRef(false)
 async function go(action:Action){
  if(lock.current)return
  if(action==='apply'){
   if(!enabled||!result?.digest||result.state!=='review'||!backup||!tests||
      confirmation!=='APLICAR 13CUT '+result.digest.slice(0,12))return
   if(!window.confirm('Vas a ejecutar SQL sobre Supabase de 13 CUT en PRODUCCIÓN. ¿Verificaste el respaldo, el SQL y las pruebas?'))return
  }
  lock.current=true;setBusy(true)
  try{
   const next=await run(issue,head,result?.digest??'',confirmation,backup,tests,action)
   setResult(next)
   if(action==='apply'){setConfirmation('');setBackup(false);setTests(false)}
  }catch{
   setResult({state:'blocked',message:'Falló la verificación. No vuelvas a ejecutar sin comprobar el estado real de Supabase.'})
  }finally{lock.current=false;setBusy(false)}
 }
 const canApply=enabled&&result?.state==='review'&&result.digest&&backup&&tests&&
   confirmation==='APLICAR 13CUT '+result.digest.slice(0,12)
 return <section style={{border:'1px solid #ffffff20',borderRadius:12,padding:14,display:'grid',gap:12}}>
  <strong style={{display:'flex',gap:8,alignItems:'center'}}><Database size={17}/> Supabase · 13 CUT</strong>
  <p className="f2-note">Solo migraciones propuestas por el runner en una PR de Factory. La lectura y la escritura son independientes. Nunca se le entrega un token a Codex.</p>
  <div style={{display:'flex',gap:8}}>
   <button className="f2-secondary" type="button" disabled={busy} onClick={()=>void go('inspect')}>
    <RefreshCw size={15}/> {busy?'Verificando…':'Revisar SQL propuesto'}
   </button>
  </div>
  {result&&<p role="status" className="f2-note" style={{margin:0}}>{result.message}</p>}
  {result?.sql&&<div style={{display:'grid',gap:8}}>
   <small>SHA-256 del SQL: <code style={{overflowWrap:'anywhere'}}>{result.digest}</code></small>
   <details>
    <summary style={{cursor:'pointer'}}>Ver SQL completo antes de aprobar</summary>
    <pre style={{overflowX:'auto',whiteSpace:'pre-wrap',overflowWrap:'anywhere',maxHeight:350,marginTop:8,padding:12,background:'#0a1210',borderRadius:8}}>{result.sql}</pre>
   </details>
   {result.pr&&<a target="_blank" rel="noreferrer" className="f2-secondary" href={result.pr}>Abrir PR y revisar todos los cambios</a>}
  </div>}
  {result?.state==='review'&&<div style={{display:'grid',gap:9}}>
   <p className="f2-note"><AlertTriangle size={15}/> El sistema NO verifica por sí solo la restauración del backup ni las pruebas de concurrencia. Marcá estas opciones únicamente después de comprobarlas.</p>
   <label style={{display:'flex',gap:8,alignItems:'flex-start'}}>
    <input type="checkbox" checked={backup} onChange={e=>setBackup(e.target.checked)}/>
    Verifiqué que existe un respaldo recuperable de Supabase para 13 CUT.
   </label>
   <label style={{display:'flex',gap:8,alignItems:'flex-start'}}>
    <input type="checkbox" checked={tests} onChange={e=>setTests(e.target.checked)}/>
    Revisé el SQL, el diff y las pruebas de la migración.
   </label>
   <label style={{display:'grid',gap:5}}>
    <small>Escribí exactamente: <code>APLICAR 13CUT {result.digest?.slice(0,12)}</code></small>
    <input value={confirmation} onChange={e=>setConfirmation(e.target.value)}
      placeholder="APLICAR 13CUT …" autoComplete="off" spellCheck={false}
      style={{border:'1px solid #ffffff40',borderRadius:8,padding:10,background:'#0f1614'}}/>
   </label>
   <button className="f2-primary" type="button" disabled={!canApply||busy} onClick={()=>void go('apply')}>
    <ShieldCheck size={16}/> Aplicar migración aprobada en Supabase
   </button>
  </div>}
  {!enabled&&<p className="f2-note">Ejecución deshabilitada: requiere token Supabase limitado a 13 CUT y activación independiente del servidor. Podés revisar el SQL sin conceder ese acceso.</p>}
 </section>
}
