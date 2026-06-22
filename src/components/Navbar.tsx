import { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { config } from "../data/config";

const links = [
  { href: "#inicio", label: "inicio" },
  { href: "#sobre-mi", label: "sobre-mí" },
  { href: "#skills", label: "skills" },
  { href: "#proyectos", label: "proyectos" },
  { href: "#contacto", label: "contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-(--color-border) bg-(--color-bg)/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#inicio" className="flex items-center gap-2 font-bold text-(--color-term)">
          <Terminal className="h-5 w-5" />
          <span className="text-glow">{config.identity.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded px-3 py-2 text-sm text-(--color-muted) transition-colors hover:text-(--color-term) hover:text-glow"
              >
                <span className="text-(--color-term-dim)">./</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="text-(--color-term) md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-(--color-border) bg-(--color-bg) px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-(--color-muted) transition-colors hover:text-(--color-term)"
              >
                <span className="text-(--color-term-dim)">./</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
