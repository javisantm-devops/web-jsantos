import { motion } from "framer-motion";

interface Props {
  /** Comando que aparece tras el prompt, p.ej. "cat sobre-mi.txt" */
  command: string;
  /** Título legible de la sección */
  title: string;
}

/** Cabecera de sección con estilo de prompt de terminal. */
export function SectionHeading({ command, title }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-10"
    >
      <p className="text-sm text-(--color-muted)">
        <span className="text-(--color-accent)">visitante@jsantos</span>
        <span className="text-(--color-text)">:</span>
        <span className="text-(--color-term)">~</span>
        <span className="text-(--color-text)">$ </span>
        <span className="text-(--color-text)">{command}</span>
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-(--color-term) text-glow sm:text-4xl">
        {title}
      </h2>
      <div className="mt-3 h-px w-24 bg-(--color-term-dim)" />
    </motion.div>
  );
}
