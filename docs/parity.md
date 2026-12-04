# Inventario de Paridad — Rediseño UI/UX TWISTORES

Rama de trabajo: `refactor/ui-instrumento`
Objetivo: Migrar a la estética **Instrumento Contemporáneo** (Boceto A pulido: aire generoso, logo identificativo protagonista, caja compacta de entradas, reproductor instrumento y CSS en `@layer`) sin perder funcionalidad ni rutas.

## Rutas y páginas
- `/` (`index.html`): **Cambiar** — Nueva portada espaciosa con logo `assets/img/logo-twistores.jpg`, caja compacta de últimas entradas y reproductor instrumento de *O Castro*.
- `pages/articulos.html`: **Mantener rutas y filtros** — Unificar tokens y tipografía con el nuevo sistema.
- `pages/eventos.html`: **Mantener sesiones, Vimeo y compartir** — Unificar tokens y limpiar estilos inline críticos sin romper reproductores ni botones de compartir/Instagram.
- `pages/soundscapes.html`: **Mantener galería y audios** — Unificar tokens.
- `pages/laboratorio-sintesis-sc.html` + `pages/sesion-*.html`: **Mantener código y sesiones** — Unificar tokens.
- `pages/about.html` + `pages/*.html` (artículos): **Mantener lectura, i18n, metadatos y enlaces ORCID / Google Scholar**.
- `bocetos/`: **Eliminar** al finalizar y validar la implementación real.

## Estado, JS e interacciones críticas (`assets/main.js`, `assets/editorial-home.js`)
- **Tema claro/oscuro**: `localStorage['twistores-theme']` (`light` / `dark`) aplicado en `document.documentElement[data-theme]`, botón `#theme-toggle`. **Mantener**.
- **Idiomas (GL / ES / EN)**: `localStorage` + `applyLang()`, botones `.lang-btn[data-lang]`, evento `languageChanged`. **Mantener y ampliar claves de portada**.
- **Menú móvil**: `#nav-toggle` + `#nav-list.open`. **Mantener** con target táctil `≥ 44×44 px`.
- **Reproductor de portada**: `<audio id="deck-audio">` + controles `#deck-play`, `#deck-bar`, `#deck-fill`, `#deck-time`. **Añadir sin errores si falta en subpáginas**.
- **Compartir en redes + Instagram + Lightbox**: `.share-btn`, `.js-share-ig`, `[data-copy-text]`, `[data-lightbox-src]`. **Mantener intacto**.
- **SEO / Meta**: `theme-color`, `og:*`, `twitter:*`, `canonical`, `JSON-LD` inyectado por `main.js`. **Mantener**.
