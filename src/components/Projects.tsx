import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Github, AlertTriangle, Loader2 } from "lucide-react";
import { config } from "../data/config";
import { useGithubRepos, type Repo } from "../hooks/useGithubRepos";
import { SectionHeading } from "./SectionHeading";

// Colores aproximados por lenguaje (estilo GitHub)
const langColor: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Shell: "#89e051",
  Go: "#00ADD8",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
  PowerShell: "#012456",
  Dockerfile: "#384d54",
  HCL: "#844FBA",
};

function RepoCard({ repo, i }: { repo: Repo; i: number }) {
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: i * 0.06 }}
      className="group flex flex-col rounded-xl border border-(--color-border) bg-(--color-panel) p-5 transition-all hover:-translate-y-1 hover:border-(--color-term) hover:shadow-[0_0_24px_rgba(34,197,94,0.12)]"
    >
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 font-bold text-(--color-term) group-hover:text-glow">
          <Github className="h-4 w-4 shrink-0" />
          {repo.name}
        </h3>
        <ExternalLink className="h-4 w-4 shrink-0 text-(--color-muted) transition-colors group-hover:text-(--color-accent)" />
      </div>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-(--color-muted)">
        {repo.description || "Sin descripción."}
      </p>

      {repo.topics?.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded border border-(--color-border) px-1.5 py-0.5 text-[10px] text-(--color-accent)"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-(--color-muted)">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: langColor[repo.language] ?? "#6b8f6b" }}
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
        </span>
      </div>
    </motion.a>
  );
}

export function Projects() {
  const state = useGithubRepos();

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading command={`gh repo list ${config.github.username}`} title="Proyectos" />

      {state.status === "loading" && (
        <div className="flex items-center gap-3 text-(--color-muted)">
          <Loader2 className="h-5 w-5 animate-spin" />
          Cargando repositorios desde GitHub…
        </div>
      )}

      {state.status === "error" && (
        <div className="flex items-start gap-3 rounded-lg border border-(--color-amber)/40 bg-(--color-amber)/5 p-4 text-sm text-(--color-amber)">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">No se pudieron cargar los proyectos.</p>
            <p className="text-(--color-muted)">{state.message}</p>
          </div>
        </div>
      )}

      {state.status === "ok" && (
        <>
          {state.repos.length === 0 ? (
            <p className="text-(--color-muted)">No hay repositorios públicos para mostrar.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {state.repos.map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} i={i} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <a
              href={`https://github.com/${config.github.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-(--color-border) px-5 py-2.5 text-sm font-semibold text-(--color-text) transition-colors hover:border-(--color-term) hover:text-(--color-term)"
            >
              <Github className="h-4 w-4" /> Ver todos en GitHub
            </a>
          </div>
        </>
      )}
    </section>
  );
}
