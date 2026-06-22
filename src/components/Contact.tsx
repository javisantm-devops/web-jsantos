import { motion } from "framer-motion";
import { config } from "../data/config";
import { SectionHeading } from "./SectionHeading";
import { SocialIcon } from "./icons";

export function Contact() {
  return (
    <section id="contacto" className="bg-(--color-bg-soft)">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <div className="text-left">
          <SectionHeading command="./contactar.sh" title="Contacto" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-8 text-(--color-text)">
            <span className="text-(--color-term-dim)">{">"} </span>
            ¿Tienes un proyecto, una vacante o una pregunta? Escríbeme.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {config.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md border border-(--color-border) bg-(--color-panel) px-5 py-3 text-sm font-semibold text-(--color-text) transition-all hover:-translate-y-0.5 hover:border-(--color-term) hover:text-(--color-term)"
              >
                <SocialIcon name={s.icon} className="h-5 w-5" />
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
