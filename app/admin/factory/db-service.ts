import 'server-only'
import {createHash} from 'node:crypto'
import {extractPlanSql,reviewedSchemaSql,oneStatementMigration} from './db-policy'

const QUEUE='CamiloSoca/Finanzas'
const PROJECT='mgrggoyraetgfjwjbuts'
const REPO='CamiloSoca/snoservice'
const MARK='SNOSERVICE_FACTORY_BUILD_V1\n'
const MARK_V2='SNOSERVICE_FACTORY_BUILD_V2\n'
const EVENT='SNOSERVICE_FACTORY_EVENT_V1\n'
const AUDIT='SNOSERVICE_FACTORY_DB_AUDIT_V1\n'
const sha=(x:unknown):x is string=>typeof x==='string'&&/^[a-f0-9]{40}$/.test(x)
type State='review'|'disabled'|'blocked'|'applied'
export type DbResult={state:State;message:string;digest?:string;sql?:string;pr?:string;head?:string}
class DbBlocked extends Error {constructor(message:string){super(message)}}
function reject(reason:string):never{throw new DbBlocked(reason)}
export function migrationConfigured():boolean {
 const token=process.env.FACTORY_CUT_SUPABASE_DB_WRITE_TOKEN
 return process.env.FACTORY_CUT_MIGRATIONS_ENABLED==='true'
   &&typeof token==='string'&&/^sbp_fc_[A-Za-z0-9_-]{12,}$/.test(token)
   &&Boolean(process.env.FACTORY_QUEUE_TOKEN)
}
async function gh(path:string,token?:string,method='GET',body?:unknown):Promise<any>{
 const response=await fetch('https://api.github.com/repos/'+path,{
   method,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(11000),
   headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',
     'User-Agent':'SNOSERVICE-Factory-13CUT-DB',...(token?{Authorization:'Bearer '+token}:{}),
     ...(body!==undefined?{'Content-Type':'application/json'}:{})},
   ...(body!==undefined?{body:JSON.stringify(body)}:{})
 })
 if(!response.ok)reject('GitHub no pudo verificar la propuesta (HTTP '+response.status+').')
 return response.json()
}
async function proposal(issue:number,expectedHead:string){
 if(!Number.isSafeInteger(issue)||issue<1||!sha(expectedHead))reject('Identificadores de entrega inválidos.')
 const token=process.env.FACTORY_QUEUE_TOKEN?.trim()
 if(!token)reject('No está disponible el token de la cola privada.')
 const job=await gh(QUEUE+'/issues/'+issue,token)
 if(job.number!==issue||job.state!=='closed'||job.state_reason!=='completed'||
   String(job.user?.login).toLowerCase()!=='camilosoca'||typeof job.body!=='string')
   reject('La tarea todavía no tiene una entrega completada.')
 const mark=job.body.startsWith(MARK_V2)?MARK_V2:job.body.startsWith(MARK)?MARK:''
 if(!mark)reject('La tarea no pertenece a Factory.')
 let request:any
 try{request=JSON.parse(job.body.slice(mark.length))}catch{reject('Solicitud inválida.')}
 if(request?.project!=='cut')reject('La operación solo está permitida para 13 CUT.')
 const comments=await gh(QUEUE+'/issues/'+issue+'/comments?per_page=100&sort=created&direction=desc',token)
 if(!Array.isArray(comments))reject('No se pudo revisar la actividad de Factory.')
 let event:any=null
 for(const row of comments){
   if(String(row?.user?.login).toLowerCase()!=='camilosoca'||typeof row.body!=='string'||!row.body.startsWith(EVENT))continue
   try{
     const e=JSON.parse(row.body.slice(EVENT.length))
     if(e.issue!==issue||!['analyze','develop','validate','review','blocked','paused'].includes(e.stage))continue
     event=e;break
   }catch{}
 }
 const prUrl='https://github.com/'+REPO+'/pull/'
 if(event?.stage!=='review'||event.commit!==expectedHead||typeof event.pr!=='string'||!event.pr.startsWith(prUrl))
   reject('La entrega registrada no es una propuesta revisable.')
 const prNumber=Number(event.pr.slice(prUrl.length))
 if(!Number.isSafeInteger(prNumber)||prNumber<1||String(prNumber)!==event.pr.slice(prUrl.length))reject('PR inválida.')
 const pr=await gh(REPO+'/pulls/'+prNumber)
 if(pr?.number!==prNumber||pr.state!=='open'||pr.merged===true||pr.draft!==true||
  pr.title!=='Factory FAC-'+issue+' — propuesta de cambios'||pr.head?.sha!==expectedHead||
  pr.head?.ref!=='factory/fac-'+issue||String(pr.head?.repo?.full_name).toLowerCase()!==REPO.toLowerCase()||
  pr.base?.ref!=='main'||String(pr.base?.repo?.full_name).toLowerCase()!==REPO.toLowerCase()||
  String(pr.user?.login).toLowerCase()!=='camilosoca')
   reject('La PR no corresponde a la entrega aislada de Factory.')
 const [current,commit,doc]=await Promise.all([
   gh(REPO+'/git/ref/heads/main'),
   gh(REPO+'/git/commits/'+expectedHead),
   gh(REPO+'/contents/docs/factory-db-plan.md?ref='+expectedHead)
 ])
 if(!sha(current?.object?.sha)||commit?.parents?.length!==1||commit.parents[0]?.sha!==current.object.sha||pr.base?.sha!==current.object.sha)
   reject('La rama main avanzó. Revisá nuevamente la propuesta antes de cualquier migración.')
 if(doc?.type!=='file'||doc.encoding!=='base64'||typeof doc.content!=='string'||doc.size>50000)
   reject('La propuesta no contiene un documento SQL válido.')
 const markdown=Buffer.from(doc.content.replace(/\s/g,''),'base64').toString('utf8')
 const sql=extractPlanSql(markdown)
 if(!sql)reject('Se necesita exactamente un bloque SQL en docs/factory-db-plan.md.')
 if(!reviewedSchemaSql(sql))reject('La propuesta contiene operaciones no admitidas para ejecución automática; necesita revisión SQL manual.')
 const digest=createHash('sha256').update(sql,'utf8').digest('hex')
 return {sql,digest,pr:event.pr as string,head:expectedHead,issue}
}
export async function inspectMigration(issue:number,expectedHead:string):Promise<DbResult>{
 try{
   const p=await proposal(issue,expectedHead)
   const enabled=migrationConfigured()
   return {state:enabled?'review':'disabled',message:enabled
     ?'SQL identificado y fijado al commit. Revisá el texto, las pruebas y el respaldo antes de autorizar.'
     :'SQL disponible para revisión; ejecución deshabilitada hasta configurar un token Supabase de alcance limitado y la activación explícita.',
     sql:p.sql,digest:p.digest,pr:p.pr,head:p.head}
 }catch(error){return {state:'blocked',message:error instanceof DbBlocked?error.message:'No se pudo validar la propuesta. No se ejecutó SQL.'}}
}
export async function applyMigration(issue:number,expectedHead:string,expectedDigest:string,
  confirmation:string,backupsVerified:boolean,testsVerified:boolean):Promise<DbResult>{
 if(!migrationConfigured())return {state:'disabled',message:'Escritura de Supabase deshabilitada. No se ejecutó SQL.'}
 if(!/^[a-f0-9]{64}$/.test(expectedDigest)||confirmation!=='APLICAR 13CUT '+expectedDigest.slice(0,12)||
  backupsVerified!==true||testsVerified!==true)
  return {state:'blocked',message:'Verificá el respaldo y las pruebas, y escribí la frase de confirmación exacta.'}
 try{
  // Re-read the protected queue, PR, main parent and SQL file immediately before use.
  const p=await proposal(issue,expectedHead)
  if(p.digest!==expectedDigest)reject('El SQL o la PR cambiaron. La aprobación anterior no sirve.')
  const statement=oneStatementMigration(p.sql,issue,expectedHead,p.digest)
  const token=process.env.FACTORY_CUT_SUPABASE_DB_WRITE_TOKEN!
  const response=await fetch('https://api.supabase.com/v1/projects/'+PROJECT+'/database/query',{
    method:'POST',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(25000),
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',
      'User-Agent':'SNOSERVICE-Factory-13CUT-Approved-DB'},
    body:JSON.stringify({query:statement,read_only:false})
  })
  if(response.status!==201){
    return {state:'blocked',message:'Supabase no confirmó la migración (HTTP '+response.status+
      '). Verificá el estado de la base antes de volver a intentar.'}
  }
  // The database stores a unique audit entry in the same transaction.
  // A second attempt with the same issue number raises an exception.
  try{
    await gh(QUEUE+'/issues/'+issue+'/comments',process.env.FACTORY_QUEUE_TOKEN,'POST',{
      body:AUDIT+JSON.stringify({issue,project:'cut',commit:expectedHead,sql_sha256:p.digest,
        at:new Date().toISOString(),status:'applied'})
    })
  }catch{
    return {state:'applied',digest:p.digest,pr:p.pr,
      message:'Supabase confirmó la ejecución, pero falló el comentario de auditoría en GitHub. No reintentes sin revisar el registro en la base.'}
  }
  return {state:'applied',digest:p.digest,pr:p.pr,
    message:'Supabase confirmó la migración aprobada; se registró la huella en la base y en la cola privada.'}
 }catch(error){
   return {state:'blocked',message:error instanceof DbBlocked?error.message:
     'No se pudo confirmar la operación. Revisá la base antes de volver a intentar.'}
 }
}
