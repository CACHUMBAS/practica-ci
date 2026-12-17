# Tareas: Añadir sección de contacto

## 1. Estructura y datos de la sección de contacto

- [x] 1.1 Definir la constante `CONTACT_INFO` en `src/App.jsx` con el título de la sección, el horario de atención al público (`Lunes a viernes, de 9:00 a 18:00`), el correo electrónico, el teléfono visible y el teléfono normalizado para `tel:`, y verificar que los valores sean fácilmente reemplazables en un único punto del archivo.
- [x] 1.2 Añadir `<section id="contact" aria-labelledby="contact-heading">` en `src/App.jsx` entre `<section id="next-steps">` y `<section id="spacer">`, delimitada con `<div className="ticks"></div>`, incluyendo `<h2 id="contact-heading">`, el texto informativo del horario de atención al público (no interactivo), los enlaces `<a href="mailto:...">` y `<a href="tel:...">` y sus iconos SVG en línea con `aria-hidden="true"`, verificando que `npm run lint` pasa sin errores.

## 2. Estilos y coherencia visual

- [x] 2.1 Añadir las reglas CSS de `#contact` en `src/App.css` reutilizando las variables `--border`, `--text-h`, `--text`, `--accent`, `--social-bg` y `--shadow` (incluyendo estados `:hover` y `:focus-visible` en los enlaces, y estilo informativo diferenciado para el horario), y verificar mediante inspección en el servidor de desarrollo (`npm run dev`) que la estética coincide con `#next-steps` en modo claro y modo oscuro (`prefers-color-scheme: dark`).
- [x] 2.2 Añadir las reglas responsivas de `#contact` bajo `@media (max-width: 1024px)` en `src/App.css` para adaptar el espaciado, la lectura del horario de atención y la disposición de los enlaces en pantallas móviles, y verificar en vista escritorio (> 1024px) y móvil (<= 1024px) que no hay desbordamientos horizontales ni pérdida de legibilidad.

## 3. Verificación de integración y compilación

- [x] 3.1 Ejecutar `npm run lint` y `npm run build` para confirmar que la aplicación pasa el análisis estático y compila sin errores ni advertencias, replicando el flujo de `.github/workflows/ci.yml`.
- [ ] 3.2 Verificar en el navegador que el horario de atención (`Lunes a viernes, de 9:00 a 18:00`) se muestra de forma clara sin parecer un enlace clicable, que los enlaces de correo (`mailto:`) y teléfono (`tel:`) muestran el texto esperado con atributos `href` válidos y que se mantiene el diseño general de la página sin regresiones en `#center` ni `#next-steps`.
- [x] 3.3 Escribir y ejecutar tests con Vitest en `src/App.test.jsx` cubriendo cada escenario de `specs/contact-section/spec.md`, verificando que `npm test` (5/5 tests), `npm run lint` y `npm run build` pasan correctamente.
