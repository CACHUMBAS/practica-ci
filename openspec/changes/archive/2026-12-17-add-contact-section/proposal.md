# Propuesta: Añadir sección de contacto

## Por qué

Actualmente la página web únicamente muestra la cabecera de bienvenida con el contador y la sección de siguientes pasos (documentación y redes sociales), sin ofrecer un medio directo de contacto ni informar del horario de atención. Añadir una sección de contacto dedicada permite que cualquier usuario encuentre rápidamente un correo electrónico, un número de teléfono y el horario de atención al público dentro del mismo recorrido visual de la página.

## Qué cambia

- Se incorpora una nueva sección de contacto en la página principal (`src/App.jsx`) integrada en la estructura vertical existente.
- La sección muestra:
  - Un título descriptivo para identificar el bloque de contacto.
  - Un correo electrónico visible e interactivo mediante enlace `mailto:`.
  - Un número de teléfono visible e interactivo mediante enlace `tel:`.
  - El horario de atención al público: de lunes a viernes, de 9:00 a 18:00.
- Se añaden los estilos correspondientes en `src/App.css` reutilizando las variables de diseño (`--border`, `--text`, `--text-h`, `--accent`, `--social-bg`, `--shadow`), tipografía, modo claro/oscuro y el punto de quiebre responsivo (`1024px`) definidos en `src/index.css` y `src/App.css`.
- Opcionalmente, se incluyen iconos coherentes con el sistema actual (`public/icons.svg` o SVG en línea con los mismos trazos y color de acento) para mantener la consistencia visual con `#next-steps`.

## Capacidades

### Nuevas capacidades

- `contact-section`: Sección de contacto en la página web que presenta un título, una dirección de correo electrónico accionable (`mailto:`), un número de teléfono accionable (`tel:`) y el horario de atención al público (lunes a viernes, de 9:00 a 18:00), respetando el sistema de diseño visual, la accesibilidad básica y el comportamiento responsivo de la aplicación.

### Capacidades modificadas

- Ninguna (no existen especificaciones previas en el proyecto).

## Impacto

- **Código afectado**: `src/App.jsx` (estructura JSX de la sección de contacto), `src/App.css` (reglas de estilo de la sección y su adaptación móvil), y eventualmente `public/icons.svg` si se añaden símbolos SVG para contacto, correo, teléfono y horario.
- **Dependencias y APIs**: Sin nuevas dependencias externas ni cambios en APIs de backend.
- **Integración continua (CI)**: El flujo `.github/workflows/ci.yml` ejecuta `npm run build`, por lo que los cambios deberán compilar sin errores con Vite y superar `npm run lint`.
- **Supuestos iniciales**: El horario de atención queda definido de lunes a viernes, de 9:00 a 18:00. Al no haberse indicado datos reales de correo ni teléfono, la propuesta contempla valores de marcador de posición configurables (por ejemplo, `contacto@ejemplo.com` y `+34 600 000 000`) que podrán sustituirse por los definitivos antes o durante la implementación.
