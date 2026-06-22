import { config } from "../data/config";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-(--color-border) px-5 py-8 text-center text-sm text-(--color-muted)">
      <p>
        <span className="text-(--color-term-dim)">$</span> echo "© {year} {config.identity.name}"
      </p>
      <p className="mt-1 text-xs">
        Construido con React, TypeScript, Tailwind &amp; Framer Motion
        <span className="cursor-blink" />
      </p>
    </footer>
  );
}
