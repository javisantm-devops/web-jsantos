import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "../data/config";

const lines = [
  "[ OK ] Inicializando sistema...",
  "[ OK ] Montando /home/jsantos",
  "[ OK ] Cargando perfil: SysAdmin & Network Engineer",
  "[ OK ] Conectando con api.github.com",
  "[ OK ] Levantando interfaz de red eth0",
  "[ OK ] Portfolio listo. Bienvenido.",
];

/**
 * Secuencia de arranque tipo terminal que se muestra una vez al cargar.
 * Si el usuario prefiere movimiento reducido, se omite.
 */
export function BootScreen({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onDone();
      return;
    }

    const timers: number[] = [];
    lines.forEach((_, i) => {
      timers.push(
        window.setTimeout(() => setVisibleLines(i + 1), 280 * (i + 1)),
      );
    });
    timers.push(
      window.setTimeout(() => setExiting(true), 280 * lines.length + 650),
    );
    timers.push(
      window.setTimeout(onDone, 280 * lines.length + 1250),
    );

    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-(--color-bg) px-5"
        >
          <div className="w-full max-w-lg font-mono text-sm">
            <p className="mb-4 text-(--color-accent)">
              {config.identity.name.toLowerCase().replace(/\s+/g, "")}OS v1.0 — booting...
            </p>
            {lines.slice(0, visibleLines).map((l, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-(--color-text)"
              >
                <span className="text-(--color-term)">{l.slice(0, 6)}</span>
                {l.slice(6)}
              </motion.p>
            ))}
            <span className="cursor-blink" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
