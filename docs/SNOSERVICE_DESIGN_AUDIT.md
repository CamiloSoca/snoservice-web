# SNOSERVICE · Auditoría y dirección de diseño

Revisión del código público extraído por Factory. El brief identifica `d1dd4fb279c1895baafb3a6ebda76bd32777c96d` como base remota verificada. Las referencias se interpretan a partir del análisis provisto en la tarea, sin capturas ni revisión externa en este entorno.

## Referencias y decisiones

| Referencia | Aplicación en SNOSERVICE |
| --- | --- |
| [Locomotive](https://locomotive.ca/en/work) | Usar el cambio de grafito a crema para pasar de la presentación al trabajo real. |
| [Clay](https://clay.global/work) | Dar a 13 CUT una descripción específica y hacer que el recorrido de reserva demuestre qué se construyó. |
| [BASIC/DEPT](https://www.basicagency.com/) | Concentrar la jerarquía visual en un caso y usar filas editoriales para explicar los servicios. |
| [Instrument](https://www.instrument.com/work/) | Presentar juntos diseño, desarrollo y problemas del negocio, con ejemplos de uso concretos. |
| [Cuberto](https://cuberto.com/services/creative-development/) | Reservar el 3D para el isotipo y usar desplazamientos pequeños para acompañar las capturas. |
| [Refokus](https://www.refokus.com/work) | Nombrar el tipo de solución y dejar a la vista el enlace para explorar el proyecto. |

## Siete problemas observados en la base

1. «Software a medida» se puede aplicar a cualquier proveedor y deja la propuesta para el párrafo siguiente.
2. En móvil el arte se interpone entre el titular y la propuesta comercial. En escritorio, arte y titular compiten por el mismo espacio.
3. La cuña entre portada y caso consume una fracción importante de la pantalla antes de mostrar el trabajo.
4. «Una barbería. Una experiencia.» dice poco del proyecto. El bloque fijado y la altura prefijada limitan el espacio disponible para las dos capturas.
5. Los tres pasos de reserva colocan el texto después de las pantallas y recortan el tramo inferior. La pista móvil carece de un foco intencional y de accesos directos a los pasos.
6. Los servicios ofrecen descripciones breves sin ejemplos ni un enlace que facilite consultar por cada línea de trabajo.
7. La mayoría de las escenas comparte la misma lógica de entrada. El SVG de respaldo sigue animándose fuera de pantalla y el cierre repite la invitación genérica del encabezado.

## Propuesta

- Titular elegido «Diseño y software para tu negocio.» Presenta las dos disciplinas e identifica al destinatario. La bajada nombra sitios web, sistemas de gestión, automatizaciones y Uruguay. Alternativa «Diseñamos herramientas para trabajar mejor.» Pone el foco en el uso cotidiano, con menor claridad sobre el desarrollo de sitios.
- Secuencia de página · portada y navegación → caso 13 CUT y tres pantallas del recorrido de reserva → tres servicios con ejemplos y enlaces → forma de trabajo → carrusel de tecnologías → contacto y pie.
- Portada con texto y arte en zonas propias. En teléfono, la propuesta y los dos enlaces aparecen antes del isotipo. El caso reúne inicio y galería a tamaño legible, con cinco cuadros genuinos, proporción original y enlaces nativos hacia cada paso en móvil.
- Grafito `#141815`, crema `#f3eee4` y verde suave `#a6e7b8` para acciones sobre oscuro. Verde profundo `#24563c` para detalles sobre crema. Serif editorial Iowan Old Style o Palatino y sans de lectura Aptos o Segoe UI, con alternativas locales. El workspace no incluye fuentes web y el runner trabaja sin descargas. Aplicar la tipografía solamente a la portada pública.
- Cuatro momentos de movimiento · entrada de portada de 680 ms, desplazamiento de capturas de hasta 10 px en escritorio, regla de servicios y regla de cierre vinculadas al avance. Sin fijar escenas al scroll. Los títulos se muestran completos desde el HTML. El carrusel y el giro del isotipo tienen controles de pausa independientes.

## Verificación prevista

- Confirmar navegación y CTAs sin JavaScript, enlaces originales, foco de la pista y del carrusel, y preferencias de movimiento.
- Comprobar a 320, 390, 768 y 1440 px el orden de lectura, las cinco capturas completas y el ancho del documento. Comparar portada, caso, servicios y cierre con producción cuando el runner disponga de navegador y preview.
- Ejecutar build y lint con las dependencias ya disponibles. La comparación visual y la validación de Vercel requieren el entorno de preview del runner.
