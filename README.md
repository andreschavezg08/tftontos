# TFTONTOS

Sitio web para explicar el meta y las composiciones de Teamfight Tactics, hecho con [Astro](https://astro.build).

## Cómo correrlo en tu computadora

1. Instala [Node.js](https://nodejs.org) (versión 22 o más nueva).
2. En una terminal, dentro de esta carpeta:
   ```bash
   npm install     # descarga las dependencias (solo la primera vez)
   npm run dev     # abre el sitio en http://localhost:4321 y se recarga al guardar
   ```
3. `npm run build` genera la versión final en la carpeta `dist/`.

## Cómo está organizado

```
src/
  pages/       Cada archivo es una página. index.astro = "/", comps.astro = "/comps"
  layouts/     Base.astro: la plantilla que comparten todas las páginas
  components/  Piezas reutilizables, como la barra de navegación (Nav.astro)
  styles/      global.css: colores y estilos de todo el sitio
public/        Archivos que se sirven tal cual (íconos, imágenes)
```

Para agregar una sección al menú, edita la lista `links` en `src/components/Nav.astro`.
Para cambiar los colores, edita las variables al inicio de `src/styles/global.css`.

## Cómo agregar o editar una comp

1. Copia `src/content/comps/_plantilla.md` y renómbrala sin el `_`, por ejemplo `mi-comp.md`.
2. Llena los datos de arriba (entre las líneas `---`) y escribe abajo cómo jugarla.
3. Guarda. Con `npm run dev` corriendo, verás la comp en `/comps` al instante.
   Si te falta un dato obligatorio o escribes mal el tier, Astro te dirá exactamente qué falló.

## Publicarlo gratis (Netlify)

1. Entra a [app.netlify.com](https://app.netlify.com) con tu cuenta de GitHub.
2. "Add new site" → "Import an existing project" → elige este repositorio.
3. Netlify detecta Astro solo: comando `npm run build`, carpeta `dist`. Dale "Deploy".
4. Cada vez que subas cambios a GitHub, el sitio se actualiza solo.

## Plan

1. ✅ Base del sitio
2. ✅ Tier list de comps editada a mano (archivos Markdown)
3. Notas del parche automáticas (GitHub Actions)
4. Imágenes oficiales (✅ campeones), filtros y estadísticas
