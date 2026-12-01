# Factory · Supabase de 13 CUT

13 CUT usa Supabase **mgrggoyraetgfjwjbuts**. Separamos la consulta del esquema de la ejecución de migraciones. Codex no recibe claves, no puede ejecutar SQL, no ve filas de clientes ni recibe acceso a producción.

## Lectura de metadatos

El runner local entrega por defecto el snapshot fechado `db-schema/cut.json`, que solo contiene tablas, columnas, tipos, nulabilidad y RLS.

Para tener lectura **en vivo**, en Supabase creá un token fine-grained limitado exclusivamente a este proyecto con permiso **Database: Read only**. Guardalo como variable sensible `FACTORY_CUT_SCHEMA_READ_TOKEN` en el proceso Windows que inicia el runner (no en un prompt, GitHub, Vercel Preview ni ninguna variable `NEXT_PUBLIC_`). Se consulta solo el endpoint `/v1/projects/mgrggoyraetgfjwjbuts/database/query/read-only` y un SELECT estático sobre `pg_catalog`. Si el token está configurado pero falla, el runner rechaza la lectura en lugar de fingir que el snapshot es actual.

## Propuesta SQL

Cuando una tarea necesita modificar la base, Codex debe crear en el PR de `CamiloSoca/snoservice` un documento `docs/factory-db-plan.md` con:
1. Preflight de tablas, triggers, reservas, agendas fijas, caja y mensualidades.
2. Un **único bloque Markdown etiquetado sql** con el DDL propuesto, sin cambios destructivos, DML, permisos, roles ni funciones `SECURITY DEFINER`.
3. Pruebas, efectos esperados y plan de reversión.

La PR sigue siendo borrador. Codex no despliega, no edita archivos de migración protegidos y no ejecuta SQL. El panel comprueba el número de tarea de la cola privada, estado de entrega, PR auténtica del runner, rama `main` sin avances, commit exacto y contenido del plan. Calcula y muestra el SHA-256 del SQL; cualquier modificación invalida la aprobación anterior.

## Activación de escritura desde Factory

**El botón de ejecutar queda deshabilitado por defecto.** Para habilitarlo tras ensayar en staging, en Vercel, proyecto `snoservice-web`, entorno **Production**, configurá como variables secretas del servidor:

- `FACTORY_CUT_SUPABASE_DB_WRITE_TOKEN`: token Supabase **fine-grained** exclusivamente para `mgrggoyraetgfjwjbuts`, permiso **Database: Read and write**. Nunca token Legacy, `service_role` ni token general de cuenta.
- `FACTORY_CUT_MIGRATIONS_ENABLED=true`: interruptor separado. Dejarlo desactivado hasta contar con ensayo y backup comprobado. Desactivarlo al terminar.
- `FACTORY_QUEUE_TOKEN`: credencial existente para validar el issue de la cola privada y registrar la operación.

**Advertencia:** un permiso Database Read and write tiene poder significativo dentro del proyecto. El alcance por proyecto no restringe por sí mismo qué tablas modifica el SQL. Por eso el token no se pasa a Codex; el ejecutor verifica PR, SHA, MFA, origen, límites de DDL y confirmación explícita del administrador.

Con la tarea terminada, abrí Factory, revisá el SQL completo y el diff, verificá el backup recuperable y las pruebas. Marcá las confirmaciones y escribí la frase precisa `APLICAR 13CUT <12 caracteres del hash>`. El servidor verifica la PR y el contenido de nuevo, ejecuta la única sentencia DO aprobada en Supabase, y registra en la misma transacción una fila de control bajo `factory_control.applied_migrations`. La llave es el número de tarea, que impide aplicaciones duplicadas. Publica un segundo evento de auditoría (solo hashes y metadatos) en la cola privada.

Si falla la respuesta o la auditoría, **no reintentar a ciegas**: revisar el registro de la base y el estado de la transacción. Si el SQL requiere DML, cambio de rol, función privilegiada o DDL destructivo, el validador lo rechaza y necesita revisión/ejecución independiente.

## Límites y pruebas antes de usarlo en producción

- El ejecutor no comprueba por sí mismo la existencia ni restauración efectiva de backups. El administrador debe verificarlas en Supabase. No crea backups automáticos.
- La comprobación de palabras prohibidas es conservadora, **no un parser SQL ni garantía de seguridad**. El control humano y los permisos limitados siguen siendo esenciales.
- La ejecución final necesita prueba completa en staging con conexión real, rollback, errores de API, concurrencia, permisos y recuperación. Los tests unitarios y compilación NO sustituyen ese ensayo.
- Ninguna escritura se habilita sin la configuración descrita y la aprobación desde la interfaz.
- La publicación de código de 13 CUT permanece separada de Factory. No se activa el botón de desplegar 13 CUT.

Para iniciar el desarrollo de fiestas, primero actualizá el runner Windows con `ACTUALIZAR-FACTORY.cmd`, creá una tarea de 13 CUT, revisá la PR, probá el esquema en un clon y autorizá la migración solo después de la verificación.
