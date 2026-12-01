import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
const source=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const compiled=ts.transpileModule(source('app/admin/factory/db-policy.ts'),{
 compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}
}).outputText
const policy=await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'))
const fence=String.fromCharCode(96).repeat(3)
const safe="CREATE TABLE IF NOT EXISTS public.factory_test (id uuid PRIMARY KEY);"
test('only one bounded SQL block can be proposed',()=>{
 assert.equal(policy.extractPlanSql('# Revisión\n'+fence+'sql\n'+safe+'\n'+fence+'\n'),safe)
 assert.equal(policy.extractPlanSql(fence+'sql\n'+safe+'\n'+fence+'\n'+fence+'sql\n'+safe+'\n'+fence),null)
 assert.equal(policy.extractPlanSql('# Sin SQL'),null)
 assert.equal(policy.extractPlanSql(fence+'sql\nDROP TABLE public.clients;\n'+fence),'DROP TABLE public.clients;')
})
test('dangerous statements and role escalation are not auto-approved',()=>{
 assert.equal(policy.reviewedSchemaSql(safe),true)
 for(const sql of [
 'DELETE FROM public.appointments;',
 'TRUNCATE TABLE public.appointments;',
 'DROP TABLE public.clients;',
 'ALTER ROLE postgres SUPERUSER;',
 'CREATE FUNCTION x() RETURNS void SECURITY DEFINER LANGUAGE SQL AS $$ SELECT 1 $$;',
 'CREATE VIEW clients AS SELECT * FROM public.appointments;',
 'CREATE TABLE public.x(a text); GRANT ALL ON public.x TO PUBLIC;',
 'CREATE TABLE public.x(a text); UPDATE public.appointments SET status = 1;',
 'CREATE EXTENSION dblink;',
 'ALTER TABLE public.appointments DISABLE ROW LEVEL SECURITY;',
 'ALTER TABLE public.appointments OWNER TO postgres;',
 'ALTER TABLE public.appointments RENAME TO old_appointments;',
 'CREATE TABLE public.leak AS SELECT * FROM public.appointments;',
 'CREATE FUNCTION x() RETURNS integer LANGUAGE plpython3u AS $return 1$;',
 'DO $$ BEGIN NULL; END $$;',
 ]) assert.equal(policy.reviewedSchemaSql(sql),false,sql)
})
test('DDL is protected by an atomic replay guard bound to the task and SHA',()=>{
 const head='a'.repeat(40),digest='b'.repeat(64)
 const statement=policy.oneStatementMigration(safe,93,head,digest)
 assert.match(statement,/pg_advisory_xact_lock/)
 assert.match(statement,/CREATE TABLE IF NOT EXISTS factory_control\.applied_migrations/)
 assert.match(statement,/issue bigint PRIMARY KEY/)
 assert.match(statement,/IF EXISTS/)
 assert.match(statement,/EXECUTE \$approved_sql_/)
 assert.match(statement,/INSERT INTO factory_control\.applied_migrations/)
 assert.match(statement,/DO \$factory_execution\$/)
 assert.throws(()=>policy.oneStatementMigration('DROP TABLE public.x;',93,head,digest))
 assert.throws(()=>policy.oneStatementMigration(safe,0,head,digest))
 assert.throws(()=>policy.oneStatementMigration(safe,93,'broken',digest))
})
test('backend ties 13 CUT migration to task, PR, MFA session, hash and scoped token',()=>{
 const service=source('app/admin/factory/db-service.ts')
 const live=source('app/admin/factory/live.tsx')
 const ui=source('app/admin/factory/migration-controls.tsx')
 assert.match(service,/const PROJECT='mgrggoyraetgfjwjbuts'/)
 assert.match(service,/request\?\.project!=='cut'/)
 assert.match(service,/pr\.head\?\.ref!=='factory\/fac-'/)
 assert.match(service,/factory-db-plan\.md/)
 assert.match(service,/p\.digest!==expectedDigest/)
 assert.match(service,/FACTORY_CUT_MIGRATIONS_ENABLED/)
 assert.match(service,/FACTORY_CUT_SUPABASE_DB_WRITE_TOKEN/)
 assert.match(service,/database\/query/)
 assert.match(service,/AUDIT\+JSON\.stringify/)
 assert.doesNotMatch(service,/service_role|SUPABASE_SERVICE_ROLE_KEY|NEXT_PUBLIC_/)
 assert.match(live,/await requireCentralAdmin\(\)/)
 assert.match(live,/const origin=\(await headers\(\)\)\.get\('origin'\)/)
 assert.match(live,/origin!==new URL\(canonical\)\.origin/)
 assert.match(live,/selected\.project\.id==='cut'.*MigrationControls/)
 assert.match(ui,/Verifiqué que existe un respaldo recuperable/)
 assert.match(ui,/APLICAR 13CUT/)
 assert.doesNotMatch(ui,/process\.env|service_role|SUPABASE_SERVICE_ROLE_KEY/)
})
