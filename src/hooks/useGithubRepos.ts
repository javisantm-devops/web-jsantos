import { useEffect, useState } from "react";
import { config } from "../data/config";

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  updated_at: string;
}

type State =
  | { status: "loading" }
  | { status: "ok"; repos: Repo[] }
  | { status: "error"; message: string };

/**
 * Descarga los repositorios públicos del usuario configurado.
 * Filtra forks, aplica exclusiones y prioriza los repos "pinned".
 */
export function useGithubRepos(): State {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const { username, maxRepos, pinned, exclude } = config.github;

    if (!username || username === "TU_USUARIO_GITHUB") {
      setState({
        status: "error",
        message:
          'Configura tu usuario de GitHub en src/data/config.ts (campo github.username).',
      });
      return;
    }

    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          },
        );

        if (!res.ok) {
          if (res.status === 404) throw new Error(`Usuario "${username}" no encontrado en GitHub.`);
          if (res.status === 403)
            throw new Error("Límite de la API de GitHub alcanzado. Inténtalo más tarde.");
          throw new Error(`Error de GitHub (${res.status}).`);
        }

        const data = (await res.json()) as Repo[];

        let repos = data
          .filter((r) => !r.fork)
          .filter((r) => !exclude.includes(r.name));

        // Prioriza los "pinned" respetando su orden
        repos.sort((a, b) => {
          const ai = pinned.indexOf(a.name);
          const bi = pinned.indexOf(b.name);
          if (ai !== -1 && bi !== -1) return ai - bi;
          if (ai !== -1) return -1;
          if (bi !== -1) return 1;
          return b.stargazers_count - a.stargazers_count;
        });

        setState({ status: "ok", repos: repos.slice(0, maxRepos) });
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          message: err instanceof Error ? err.message : "Error desconocido.",
        });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return state;
}
