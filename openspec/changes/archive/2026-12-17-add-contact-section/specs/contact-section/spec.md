# Especificación delta: Sección de contacto

## Purpose

Permite a los visitantes de la página web visualizar y utilizar de forma directa los datos de contacto principales (título identificativo, correo electrónico, número de teléfono y horario de atención al público) dentro de una sección integrada con el diseño actual de la aplicación.

## ADDED Requirements

### Requirement: Visualización de la sección de contacto

La aplicación DEBE (SHALL) mostrar una sección dedicada de contacto dentro de la página principal, integrada en la estructura vertical de la interfaz y encabezada por un título visible.

#### Scenario: Renderizado inicial de la sección de contacto

- **WHEN** un usuario carga la página principal de la aplicación
- **THEN** la página muestra la sección de contacto con su título visible y un encabezado semántico coherente con la jerarquía del documento

### Requirement: Correo electrónico accionable

La sección de contacto DEBE (SHALL) mostrar una dirección de correo electrónico legible y enlazarla mediante el esquema `mailto:` para permitir abrir el cliente de correo predeterminado del usuario.

#### Scenario: Visualización y activación del enlace de correo electrónico

- **WHEN** el usuario visualiza la sección de contacto e interactúa con el correo electrónico mostrado
- **THEN** el correo electrónico es visible en texto plano y está envuelto en un enlace válido con atributo `href="mailto:<correo>"`

### Requirement: Número de teléfono accionable

La sección de contacto DEBE (SHALL) mostrar un número de teléfono legible y enlazarlo mediante el esquema `tel:` para permitir iniciar una llamada desde dispositivos compatibles.

#### Scenario: Visualización y activación del enlace telefónico

- **WHEN** el usuario visualiza la sección de contacto e interactúa con el número de teléfono mostrado
- **THEN** el número de teléfono es visible en texto plano y está envuelto en un enlace válido con atributo `href="tel:<telefono-normalizado>"`

### Requirement: Visualización del horario de atención al público

La sección de contacto DEBE (SHALL) mostrar de forma clara el horario de atención al público establecido de lunes a viernes, de 9:00 a 18:00.

#### Scenario: Lectura del horario de atención al público

- **WHEN** el usuario visualiza la sección de contacto en la página principal
- **THEN** la sección muestra el horario de atención indicando los días (lunes a viernes) y la franja horaria (de 9:00 a 18:00)

### Requirement: Coherencia visual con el diseño actual

La sección de contacto DEBE (SHALL) respetar el sistema de diseño existente de la página, utilizando los tokens de color, tipografía, bordes, separadores visuales, modo claro/oscuro y comportamiento responsivo para pantallas pequeñas y de escritorio.

#### Scenario: Visualización en escritorio y dispositivos móviles

- **WHEN** el usuario accede a la página tanto en una pantalla de escritorio (> 1024px) como en una pantalla móvil (<= 1024px), en modo claro u oscuro
- **THEN** la sección de contacto mantiene la alineación, contraste, bordes divisorios y adaptación responsiva consistentes con el resto de secciones de la página
