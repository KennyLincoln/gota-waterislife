# Gota: chat de WATERisLIFE (versión demo)

Gota responde preguntas sobre la ONG WATERisLIFE: dónde trabaja, qué ha logrado, cómo usa las donaciones y cómo ayudar. Cada respuesta se basa en los documentos oficiales de la ONG, cita su fuente y deriva las donaciones al sitio oficial.

**Demo en vivo:** https://kennylincoln.github.io/gota-waterislife/

> **Versión demo.** Funciona en vivo con información pública de WATERisLIFE, pero todavía no es un canal oficial de la ONG. Cualquier mejora o uso oficial se hará con la autorización de su equipo. Las fotos son reales y WATERisLIFE las entregó para actualizar su sitio web.

## Capturas

| Portada con una respuesta de Gota | Sección «Nuestro impacto» |
| --- | --- |
| ![Portada](capturas/portada_escritorio.jpg) | ![Impacto](capturas/impacto_escritorio.jpg) |
| **Historias con fotos reales** | **Versión en inglés, celular** |
| ![Historias](capturas/historias_escritorio.jpg) | ![Inglés en celular](capturas/ingles_celular.jpg) |

## Qué ofrece

- **Respuestas con fuente:** cada dato indica el documento oficial que lo respalda. Si la información no está en los documentos, Gota lo dice en vez de inventar.
- **Español e inglés:** selector de idioma visible en todo momento; en Chrome, las respuestas también se traducen al inglés.
- **Pensado para celular:** diseño adaptable a escritorio, tablet y teléfono.
- **Fotos identificadas:** las fotos de los proyectos indican el proyecto y el lugar donde se tomaron.
- **Donación segura:** Gota nunca pide datos personales ni de pago. Todas las donaciones se hacen en https://waterislife.org/donate/.
- **Costo cero para la ONG:** la demo funciona con servicios gratuitos.

## Competencias aplicadas

- **IA generativa con recuperación de información (RAG):** respuestas basadas solo en documentos autorizados, con verificación contra la fuente antes de mostrarse.
- **Ingeniería de prompts y evaluación:** control de calidad de las respuestas y manejo de preguntas sin información disponible.
- **Desarrollo de APIs:** servicio en Python con FastAPI, registro de cada consulta y control de acceso entre dominios (CORS).
- **Despliegue y automatización:** publicación en la nube a costo cero y flujos de GitHub Actions para publicar la página y mantener el servicio activo.
- **Interfaz web:** diseño adaptable, accesible y bilingüe con HTML, Tailwind CSS y JavaScript, sin dependencias de compilación.
- **Protección de datos:** el corpus incluye solo información pública; se excluyen datos personales de donantes.
- **Trabajo con una organización real:** levantamiento de requisitos, iteraciones con el equipo y entrega de una demo funcional.

## Tecnologías

Python, FastAPI, LangChain, RAG, Gemini, HTML, Tailwind CSS, JavaScript y GitHub Actions. Este repositorio contiene solo la página; el servicio de IA se mantiene en un repositorio privado.

## Contacto

Proyecto desarrollado por Kenny en su práctica con WATERisLIFE. Si quieres saber cómo se construyó, o necesitas una solución similar para tu organización, escríbeme por [LinkedIn](https://www.linkedin.com/in/klbs/).

© 2026 Kenny. Todos los derechos reservados. Este repositorio se comparte solo como muestra; no se autoriza copiar ni reutilizar su código sin permiso. Las fotos pertenecen a WATERisLIFE.
