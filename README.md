# Portfolio · SysAdmin & Network Engineer

Portfolio personal interactivo con estética de **terminal**, construido con **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**. Carga automáticamente tus repositorios públicos desde la **API de GitHub**.

## 🚀 Puesta en marcha

```bash
npm install      # instala dependencias
npm run dev      # entorno de desarrollo -> http://localhost:5173
npm run build    # genera la versión de producción en /dist
npm run preview  # previsualiza la build de producción
```

## ✏️ Cómo personalizar

Todo se edita en **un único archivo**: [`src/data/config.ts`](src/data/config.ts).

| Sección | Qué cambiar |
| --- | --- |
| `identity` | Tu nombre, rol, frases del hero, ubicación y bio. |
| `github.username` | **Imprescindible.** Tu usuario de GitHub (carga tus repos). |
| `github.pinned` / `exclude` | Repos a destacar u ocultar (por nombre exacto). |
| `cv` | Activa/desactiva el botón de CV y su ruta. |
| `socials` | Enlaces a GitHub, LinkedIn, email, etc. |
| `skills` | Categorías y niveles (0–100) de tus competencias. |
| `experience` | Tu trayectoria profesional (timeline). |
| `certifications` | Tus certificaciones (CCNA, LPIC, etc.). |

### Añadir tu CV
Copia tu PDF en la carpeta `public/` con el nombre `cv.pdf`.

### Cambiar colores
La paleta está en [`src/index.css`](src/index.css), bloque `@theme`.

## 🌐 Despliegue

La build (`npm run build`) genera una carpeta `dist/` estática que puedes subir a cualquier hosting:

- **Vercel / Netlify**: importa el repo; se detecta Vite automáticamente.
- **GitHub Pages**: descomenta y ajusta `base` en `vite.config.ts` (nombre del repo) y sube el contenido de `dist/`.
- **Servidor propio (Nginx/Apache)**: sirve `dist/` como sitio estático.

## 🧱 Estructura

```
src/
├─ data/config.ts        ← tus datos (edita aquí)
├─ hooks/                ← lógica (GitHub API, efecto typing)
├─ components/           ← secciones de la web
├─ App.tsx               ← composición de la página
└─ index.css             ← tema / estilos terminal
```

---
Construido con ❤️ y mucho café ☕
