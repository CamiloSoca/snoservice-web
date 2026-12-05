# SNOSERVICE · Auditoría y dirección visual V4

La base local es la extracción de Factory. El brief identifica `06c2b06f16fe42dc2a40e1155db81a2e02d0cbd1` como referencia. El HEAD remoto quedó fuera de la verificación local.

## V3 y decisiones para V4

| DOM y CSS de V3 | Reconstrucción |
| --- | --- |
| El hero reparte titular e isotipo en dos columnas y pone el 3D sobre un fondo radial. En teléfono, el cuadrado de arte ocupa una franja propia. | Abrir sobre papel con un titular de dos líneas que ocupa la grilla. Ubicar el S/Z junto al titular y mantener el CTA antes del arte en el orden de lectura móvil. |
| 13 CUT tiene un encabezado separado y dos capturas de peso similar con desplazamientos de 10 px. | Encabezar una portada oscura con el nombre y explicar la solución junto a dos imágenes a distinta escala. Agrandar Inicio durante el scroll de escritorio y continuar con el recorrido de reserva en papel. |
| Las filas de servicios y el proceso repiten la misma composición. El verde aparece en fondos y reglas. | Dar a webs el primer pliego y disponer sistemas y automatizaciones como dos columnas abiertas. Llevar las tecnologías al cierre y concentrar el verde en la identidad y los CTA. |
| La tipografía depende de Aptos y de una cursiva aplicada a fragmentos. | Diferenciar titulares sans y prosa editorial serif. Priorizar alternativas abiertas disponibles localmente. El workspace no trae fuentes web. |

## Código consultado en la caché web

- Giats separa el contenido de cada caso de su capa de imagen animada y ajusta el encuadre según el ancho. V4 toma esa separación editorial como inspiración visual. [Projects/Index.jsx](https://github.com/Giats2498/giats-portfolio/blob/main/src/pages/components/projects/Index.jsx)
- Aitezaz delimita el avance entre escenas y revierte el contexto al desmontar. Sus previews descartan punteros gruesos y cancelan el frame fuera de vista. V4 adapta la delimitación de escenas al controlador existente y deja las capturas visibles desde el inicio. [HomeScrollOrchestrator.tsx](https://github.com/aitezazdev/Portfolio/blob/main/src/components/home/HomeScrollOrchestrator.tsx) y [Projects.tsx](https://github.com/aitezazdev/Portfolio/blob/main/src/components/sections/Projects.tsx)
- Sazzad Ali recalcula el recorrido de escritorio a partir de la pista y activa variantes por ancho y preferencias. El móvil del archivo también usa pin. V4 toma la separación de variantes y conserva el desplazamiento táctil nativo. [Projects.tsx](https://github.com/ali-sazzad/sazzadali-portfolio/blob/main/src/components/portfolio/Projects.tsx)
- Naresh Khatri centraliza preferencias y activa la misma vista previa con mouse y teclado. V4 usa las preferencias del navegador y ofrece navegación nativa hacia las pantallas. [motion-preferences.tsx](https://github.com/Naresh-Khatri/3d-portfolio/blob/main/src/components/motion-preferences.tsx) y [projects.tsx](https://github.com/Naresh-Khatri/3d-portfolio/blob/main/src/components/sections/projects.tsx)
- La caché no devolvió el código de estos dos archivos. El carrusel conserva su implementación local. [MarqueeStrip.tsx](https://github.com/aitezazdev/Portfolio/blob/main/src/components/sections/MarqueeStrip.tsx) y [ProjectGallery.jsx](https://github.com/zickrian/motionfolio/blob/main/src/components/ProjectGallery.jsx)

La implementación usa composición, código y activos propios. La portada mantiene el Three.js existente, el sprite real de 13 CUT y los enlaces públicos. El script visual cubre escritorio y móvil, desborde, CLS, navegación, movimiento y degradación sin JavaScript.
