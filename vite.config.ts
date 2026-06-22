import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Si despliegas en GitHub Pages bajo un subdirectorio (https://usuario.github.io/web-jsantos/),
  // descomenta la siguiente línea y pon el nombre del repositorio:
  // base: "/web-jsantos/",
});
