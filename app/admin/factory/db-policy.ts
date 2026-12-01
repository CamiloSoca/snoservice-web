/** Pure, deliberately restrictive gate for reviewed 13 CUT schema proposals.
 * This is not a SQL parser: a human must still inspect every proposed statement.
 */
export function extractPlanSql(markdown:string):string|null {
 if(typeof markdown!=='string'||markdown.length>50000)return null
 const fence=String.fromCharCode(96).repeat(3)
 const rx=new RegExp(fence+'sql\\s*\\r?\\n([\\s\\S]*?)\\r?\\n'+fence,'gi')
 const matches=[...markdown.matchAll(rx)]
 if(matches.length!==1)return null
 const sql=matches[0][1].trim()
 return sql.length>=20&&sql.length<=20000?sql:null
}
export function reviewedSchemaSql(sql:string):boolean {
 if(!sql||sql.length>20000||sql.includes('\0'))return false
 const plain=sql.replace(/\/\*[\s\S]*?\*\//g,'').replace(/--[^\r\n]*/g,'').trim()
 if(!/^(?:create|alter|comment)\s/i.test(plain))return false
 // Unsupported operations require an independent human-run migration.
 // Deliberately conservative: if a keyword appears in a function body
 // or literal, the automatic path is denied rather than guessed safe.
 if(/\b(?:drop|truncate|delete|update|insert|merge|copy|execute\s+program|grant|revoke|reassign|vacuum|cluster|refresh|create\s+extension|alter\s+role|alter\s+user|create\s+role|create\s+user|set\s+role|security\s+definer|dblink|pg_read_file|pg_ls_dir|lo_import|pg_sleep|http_post|net\.http|alter\s+system)\b/i.test(plain))return false
 if(/\b(?:create\s+(?:or\s+replace\s+)?(?:view|materialized\s+view)|alter\s+default\s+privileges|disable|bypassrls|owner\s+to|set\s+schema|rename\s+to|replica\s+identity|as\s+select|alter\s+(?:database|schema|publication|subscription)|language\s+(?:c|internal|plpython\w*|plperl\w*|plv8))\b/i.test(plain))return false
 return true
}
export function oneStatementMigration(sql:string,issue:number,commit:string,digest:string):string {
 if(!Number.isSafeInteger(issue)||issue<1||!/^[a-f0-9]{40}$/.test(commit)||!/^[a-f0-9]{64}$/.test(digest)||!reviewedSchemaSql(sql))throw Error('Invalid migration parameters')
 const quote='$approved_sql_'+digest.slice(0,18)+'$'
 if(sql.includes(quote)||sql.includes('$factory_execution$'))throw Error('Dollar quote collision')
 // A single Postgres DO statement runs atomically: record the applied
 // fingerprint in the same transaction as the reviewed DDL.
 return 'DO $factory_execution$\nBEGIN\n'
 + "  PERFORM pg_advisory_xact_lock(hashtext('snoservice-factory-13cut-schema'));\n"
 + '  CREATE SCHEMA IF NOT EXISTS factory_control;\n'
 + '  CREATE TABLE IF NOT EXISTS factory_control.applied_migrations (issue bigint PRIMARY KEY, commit_sha text NOT NULL, sql_sha256 text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now());\n'
 + '  IF EXISTS(SELECT 1 FROM factory_control.applied_migrations WHERE issue = '+issue+') THEN\n'
 + "    RAISE EXCEPTION 'Factory migration was previously applied';\n"
 + '  END IF;\n'
 + '  EXECUTE '+quote+sql+quote+';\n'
 + "  INSERT INTO factory_control.applied_migrations(issue,commit_sha,sql_sha256) VALUES ("+issue+",'"+commit+"','"+digest+"');\n"
 + 'END\n$factory_execution$;'
}
