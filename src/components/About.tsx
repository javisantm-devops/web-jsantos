import { motion } from "framer-motion";
import { Briefcase, Award } from "lucide-react";
import { config } from "../data/config";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { identity, experience, certifications } = config;

  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading command="cat sobre-mi.txt" title="Sobre mí" />

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {identity.about.map((p, i) => (
            <p key={i} className="leading-relaxed text-(--color-text)">
              <span className="text-(--color-term-dim)">{">"} </span>
              {p}
            </p>
          ))}

          {certifications.length > 0 && (
            <div className="pt-4">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-(--color-accent)">
                <Award className="h-5 w-5" /> Certificaciones
              </h3>
              <ul className="space-y-2">
                {certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex flex-wrap items-baseline gap-x-2 text-sm text-(--color-text)"
                  >
                    <span className="font-semibold text-(--color-term)">{c.name}</span>
                    <span className="text-(--color-muted)">· {c.issuer}</span>
                    <span className="text-(--color-muted)">({c.year})</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* Timeline experiencia */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-(--color-accent)">
            <Briefcase className="h-5 w-5" /> Experiencia
          </h3>
          <ol className="relative border-l border-(--color-border) pl-6">
            {experience.map((e, i) => (
              <li key={i} className="mb-8 last:mb-0">
                <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-(--color-term) bg-(--color-bg)" />
                <p className="text-xs text-(--color-muted)">{e.period}</p>
                <h4 className="font-bold text-(--color-term)">{e.role}</h4>
                <p className="text-sm text-(--color-accent)">{e.company}</p>
                <p className="mt-1 text-sm leading-relaxed text-(--color-text)">
                  {e.description}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
