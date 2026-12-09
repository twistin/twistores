# TWISTORES

Web personal de Silvino Díaz Carreras (Vigo): artículos, live coding, soundscapes, laboratorio de SuperCollider, proyectos de IA / Machine Learning y perfil académico. Desplegada como sitio estático en Vercel.

## Desarrollo y verificación local

```bash
python3 -m http.server 4173
# Abrir http://localhost:4173/
```

Regenerar feed RSS (`/feed.xml`) e índice de búsqueda estático (`assets/search-index.json`) tras añadir nuevas publicaciones:

```bash
npm run build
# Equivalente a: npm run feed && npm run search
```

Auditoría de UI, consola, enlaces y accesibilidad (Playwright + `axe-core`, también ejecutada automáticamente en `.github/workflows/ci.yml`):

```bash
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  node scripts/verify-ui.mjs http://localhost:4173 / /pages/articulos.html /pages/eventos.html /pages/soundscapes.html /pages/ia-ml.html /pages/ia-esc50-paisajes-sonoros.html /pages/about.html
```

---

## Añadir un nuevo proyecto en «IA / Machine Learning» (< 5 min)

### 1. Crear la página de detalle
Duplica `pages/ia-esc50-paisajes-sonoros.html` con un nombre nuevo, por ejemplo:

```bash
cp pages/ia-esc50-paisajes-sonoros.html pages/ia-mi-proyecto.html
```

Actualiza en el `<head>`:
- `<title>`, `<meta name="description">`, `<link rel="canonical">` y etiquetas `og:*`.

Mantén la estructura fija de secciones:
1. **Problema**
2. **Datos**
3. **Enfoque** (`.ml-approach-grid` con **Versión fastai** y **Versión PyTorch**)
4. **Resultados**
5. **Qué aprendí**
6. **Enlaces** (GitHub, Notebook, demo Hugging Face Spaces)

### 2. Añadir la tarjeta en el índice (`pages/ia-ml.html`)
Copia este bloque dentro de `<section class="ml-projects-grid" id="ml-projects">` (ajusta `data-tags` entre `audio`, `vision`, `pytorch`, `fastai`):

```html
<article class="ml-project-card" data-tags="vision pytorch fastai">
    <!-- Imagen opcional (elimina .ml-project-media si no hay imagen) -->
    <div class="ml-project-media">
        <img src="../assets/img/ia-ml/mi-proyecto.jpg" alt="Descripción" loading="lazy">
    </div>
    <div class="ml-project-body">
        <div class="ml-project-meta" data-i18n="ia_miproyecto_date">Dic 2026</div>
        <h2><a href="ia-mi-proyecto.html" data-i18n="ia_miproyecto_title">Título del proyecto</a></h2>
        <p class="ml-project-summary" data-i18n="ia_miproyecto_summary">Resumen en una línea.</p>
        <div class="ml-tags">
            <span class="ml-tag">visión</span>
            <span class="ml-tag">PyTorch</span>
            <span class="ml-tag">fastai</span>
        </div>
        <div class="ml-project-foot">
            <a class="card-link" href="ia-mi-proyecto.html" data-i18n="ia_open_project">Abrir ficha →</a>
        </div>
    </div>
</article>
```

### 3. Añadir traducciones en `assets/main.js`
En `T.es` (obligatorio) y opcionalmente en `T.gl` y `T.en` (si falta una clave en `gl` o `en`, el motor muestra automáticamente la versión en castellano):

```js
ia_miproyecto_title:   "Título del proyecto",
ia_miproyecto_date:    "Dic 2026",
ia_miproyecto_summary: "Resumen en una línea.",
```

Opcionalmente, registra `pages/ia-mi-proyecto.html` en `PAGE_META` dentro de `assets/main.js` y añade su `<url>` en `sitemap.xml`.

### Bloques opcionales listos para pegar

**Audio:**
```html
<div class="ml-audio-block">
    <p class="section-label">// muestra de audio</p>
    <audio controls preload="none" src="../assets/audio/mi-clip.mp3" aria-label="Descripción del audio"></audio>
</div>
```

**Figura (gráfica o matriz de confusión):**
```html
<figure class="article-figure">
    <img src="../assets/img/ia-ml/confusion-matrix.png" alt="Matriz de confusión" loading="lazy">
    <figcaption>Matriz de confusión sobre el conjunto de validación.</figcaption>
</figure>
```

**Demo embebida de Hugging Face Spaces:**
```html
<div class="hf-space-wrap">
    <iframe
        src="https://USUARIO-SPACE.hf.space"
        title="Demo interactiva en Hugging Face Spaces"
        loading="lazy"
        allow="microphone"
    ></iframe>
</div>
```
