import { motion } from "framer-motion";
import { config } from "../data/config";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="bg-(--color-bg-soft)">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading command="cat skills.json | jq" title="Skills" />

        <div className="grid gap-6 sm:grid-cols-2">
          {config.skills.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-xl border border-(--color-border) bg-(--color-panel) p-6"
            >
              <p className="mb-4 text-sm text-(--color-muted)">
                <span className="text-(--color-accent)">$</span> {cat.command}
              </p>
              <h3 className="mb-5 text-lg font-bold text-(--color-term) text-glow">
                {cat.title}
              </h3>

              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-(--color-text)">{item.name}</span>
                      <span className="text-(--color-muted)">{item.level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-(--color-bg)">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-(--color-term-dim) to-(--color-term)"
                        style={{ boxShadow: "0 0 8px rgba(34,197,94,0.5)" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
