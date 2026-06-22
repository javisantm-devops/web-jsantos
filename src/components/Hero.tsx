import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { config } from "../data/config";
import { useTypewriter } from "../hooks/useTypewriter";
import { SocialIcon } from "./icons";

export function Hero() {
  const { identity, socials, cv } = config;
  const typed = useTypewriter(identity.taglines);

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center px-5 pt-20"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Ventana de terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-xl border border-(--color-border) bg-(--color-panel) shadow-[0_0_40px_rgba(34,197,94,0.08)]"
        >
          {/* Barra de la ventana */}
          <div className="flex items-center gap-2 border-b border-(--color-border) bg-(--color-bg-soft) px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="ml-3 text-xs text-(--color-muted)">
              {identity.name.toLowerCase().replace(/\s+/g, "_")}@portfolio: ~
            </span>
          </div>

          {/* Contenido */}
          <div className="space-y-3 p-6 sm:p-8">
            <p className="text-sm text-(--color-muted)">
              <span className="text-(--color-accent)">$</span> whoami
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-(--color-term) text-glow sm:text-5xl">
              {identity.name}
            </h1>
            <p className="text-lg text-(--color-text) sm:text-xl">
              {identity.role}
            </p>

            <p className="text-sm text-(--color-muted)">
              <span className="text-(--color-accent)">$</span> ./describe.sh
            </p>
            <p className="min-h-[1.75rem] text-base text-(--color-accent) accent-glow sm:text-lg">
              {typed}
              <span className="cursor-blink" />
            </p>

            <p className="flex items-center gap-2 pt-1 text-sm text-(--color-muted)">
              <MapPin className="h-4 w-4" /> {identity.location}
            </p>

            {/* Acciones */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#proyectos"
                className="rounded-md border border-(--color-term) bg-(--color-term)/10 px-4 py-2 text-sm font-semibold text-(--color-term) transition-all hover:bg-(--color-term) hover:text-(--color-bg)"
              >
                ./ver_proyectos
              </a>
              {cv.enabled && (
                <a
                  href={cv.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-md border border-(--color-border) px-4 py-2 text-sm font-semibold text-(--color-text) transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
                >
                  <Download className="h-4 w-4" /> Descargar CV
                </a>
              )}
            </div>

            {/* Redes */}
            <div className="flex items-center gap-4 pt-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-(--color-muted) transition-colors hover:text-(--color-term) hover:text-glow"
                >
                  <SocialIcon name={s.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#sobre-mi"
          aria-label="Bajar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-10 flex w-fit text-(--color-term-dim)"
        >
          <ArrowDown className="h-6 w-6 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
