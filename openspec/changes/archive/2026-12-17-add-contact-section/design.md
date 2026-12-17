# Diseño técnico: Añadir sección de contacto

## Contexto

La aplicación actual (`practica-ci`) es una SPA sencilla en React + Vite compuesta por `src/App.jsx`, `src/App.css` y `src/index.css` (véase `proposal.md` para la motivación del cambio).

El diseño existente se organiza en un contenedor `#root` centrado de `1126px` de ancho máximo con bordes laterales (`1px solid var(--border)`), compuesto verticalmente por:

1. `<section id="center">` (cabecera principal con `<h1>` y contador interactivo).
2. `<div className="ticks"></div>` (divisor horizontal con marcas triangulares laterales).
3. `<section id="next-steps">` (dos bloques `#docs` y `#social` con `<h2>`, `<p>`, iconos `.icon` y listas `<ul>` de enlaces tipo píldora con `background: var(--social-bg)` y `box-shadow: var(--shadow)` al hacer hover).
4. `<div className="ticks"></div>` y `<section id="spacer"></section>`.

Todas las variables visuales (colores en modo claro y `@media (prefers-color-scheme: dark)`, tipografía `--sans`/`--heading` y sombras) están centralizadas en `src/index.css`, y la adaptación móvil se gestiona mediante `@media (max-width: 1024px)`. Además, el flujo de CI (`.github/workflows/ci.yml`) valida que `npm run build` compile correctamente.

## Objetivos y no objetivos

**Objetivos:**

- Integrar `<section id="contact">` en el flujo vertical de `src/App.jsx` manteniendo la estética, bordes, divisores `.ticks`, espaciados y tokens CSS existentes.
- Presentar de forma clara el título, correo (`mailto:`), teléfono (`tel:`) y el horario de atención al público (lunes a viernes, de 9:00 a 18:00), diferenciando visualmente el contenido informativo de los enlaces accionables.
- Garantizar accesibilidad semántica (`<section>`, `<h2>`, `aria-labelledby`, enlaces `mailto:` y `tel:`, foco visible con `:focus-visible`).
- Asegurar compatibilidad automática con modo claro/oscuro y diseño responsivo (`> 1024px` y `<= 1024px`).
- Mantener cero nuevas dependencias y asegurar compatibilidad con `npm run lint` y `npm run build`.

**No objetivos:**

- No se implementa un formulario de contacto con envío por backend ni validación de formularios.
- No se añaden rutas nuevas ni gestión de estado global.
- No se modifica la estructura ni los enlaces actuales de `#center` y `#next-steps`.

## Decisiones

### 1. Ubicación en la jerarquía de la página

- **Decisión**: Colocar `<section id="contact" aria-labelledby="contact-heading">` entre `<section id="next-steps">` y `<section id="spacer">`, delimitado arriba y abajo por `<div className="ticks"></div>`.
- **Alternativas consideradas**:
  - Incluir el correo y teléfono dentro de `#social`: descartado porque mezcla enlaces externos de la comunidad Vite/React con los datos de contacto propios de la web.
  - Reemplazar `#spacer`: descartado porque `#spacer` aporta el cierre visual inferior dentro del marco de `#root`.

### 2. Uso de SVG en línea con `currentColor` y `var(--accent)`

- **Decisión**: Renderizar los iconos de la sección de contacto (correo, teléfono y horario/reloj, además de cabecera si se incluye) como SVG en línea usando `stroke="currentColor"` o `var(--accent)` y `aria-hidden="true"`, en lugar de depender de `#social .button-icon { filter: invert(1) brightness(2); }`.
- **Justificación**: `public/icons.svg` emplea colores fijos (`#08060d` y `#aa3bff`) que requieren inversión por CSS en modo oscuro. Usar `currentColor` y `var(--accent)` permite que los iconos respondan nativamente a `--text-h` y `--accent` tanto en modo claro como oscuro.
- **Alternativa considerada**: Añadir nuevos `<symbol>` en `public/icons.svg`. Es viable, pero menos flexible ante cambios de tema sin reglas extra de filtro.

### 3. Patrón visual de los enlaces de contacto y el horario informativo

- **Decisión**: Presentar el correo electrónico y el teléfono dentro de una lista `<ul>` con enlaces (`<a href="mailto:...">` y `<a href="tel:...">`) estilizados con el mismo lenguaje visual que `#next-steps ul a` (`background: var(--social-bg)`, `color: var(--text-h)`, `border-radius: 6px`, `padding`, `transition: box-shadow 0.3s` y `box-shadow: var(--shadow)` en `:hover`, además de `:focus-visible` con `outline: 2px solid var(--accent)`). Mostrar el horario de atención al público como texto informativo estático (por ejemplo, un `<p>` bajo el título o bloque informativo con icono de reloj, sin estilo interactivo de enlace) utilizando `--text` / `--text-h`.
- **Justificación**: Reutiliza exactamente las primitivas visuales ya presentes en la página para los elementos clicables y evita que el horario parezca un botón o enlace interactivo. En pantallas `<= 1024px`, los enlaces pasan a disposición en columna o ancho completo para facilitar la pulsación táctil y el horario se mantiene legible y alineado con el encabezado.

### 4. Separación de datos de contacto mediante constante en `src/App.jsx`

- **Decisión**: Definir un objeto constante `CONTACT_INFO` en `src/App.jsx` (con `title`, `hours`, `email`, `phoneDisplay` y `phoneHref`) para alimentar la sección.
- **Justificación**: Mantiene la implementación simple en un único componente sin sobreingeniería, a la vez que centraliza los datos de contacto y el horario (`Lunes a viernes, de 9:00 a 18:00`) para facilitar cualquier ajuste futuro.
- **Alternativa considerada**: Crear un archivo de configuración separado o variables de entorno `VITE_*`; innecesario para un proyecto de esta escala.

## Riesgos y compensaciones

- **[Datos provisionales publicados por error] → Mitigación**: Documentar claramente en `proposal.md` y `tasks.md` que el horario (`Lunes a viernes, de 9:00 a 18:00`) es definitivo, mientras que los valores iniciales de correo y teléfono son marcadores de posición (`contacto@ejemplo.com`, `+34 600 000 000`) pendientes de confirmar/sustituir antes de fusionar a `main`.
- **[Cambio de idioma mezclado con textos en inglés de la plantilla] → Mitigación**: Mantener el título de la sección en español (p. ej. `"Contacto"`) o configurable desde `CONTACT_INFO` sin alterar los textos existentes de `#center` y `#next-steps`, respetando el diseño actual.
- **[Accesibilidad de contraste en modo claro y oscuro] → Mitigación**: Usar exclusivamente las variables `--text-h`, `--text`, `--social-bg`, `--border` y `--accent` definidas en `src/index.css`, ya calibradas para ambos esquemas de color.
