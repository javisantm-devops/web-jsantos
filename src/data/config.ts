/* =============================================================
   CONFIGURACIÓN DEL PORTFOLIO
   -------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para
   personalizar la web con tus datos. Cambia los valores y
   guarda: la web se actualiza sola.
   ============================================================= */

export interface SocialLink {
  label: string;
  /** Nombre del icono de lucide-react. Ver: https://lucide.dev/icons */
  icon: "github" | "linkedin" | "mail" | "twitter" | "globe" | "fileText";
  url: string;
}

export interface SkillCategory {
  /** Título de la categoría, p.ej. "Sistemas" */
  title: string;
  /** Comando ficticio que se "ejecuta" como cabecera, p.ej. "ls ./sistemas" */
  command: string;
  items: { name: string; level: number /* 0-100 */ }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export const config = {
  /* ---------- DATOS PERSONALES ---------- */
  identity: {
    name: "J. Santos",
    role: "Administrador de Sistemas y Redes",
    // Frases que se escriben en bucle con efecto "typing" en el hero
    taglines: [
      "Administración de sistemas Linux & Windows",
      "Redes, firewalls y seguridad perimetral",
      "Automatización con scripting e IaC",
      "Virtualización y entornos cloud",
    ],
    location: "España",
    // Texto de la sección "Sobre mí" (acepta varios párrafos)
    about: [
      "Administrador de sistemas y redes con experiencia en el diseño, despliegue y mantenimiento de infraestructuras on-premise y en la nube.",
      "Me apasiona automatizar lo repetitivo, mantener los sistemas seguros y disponibles, y documentar todo para que cualquiera pueda entenderlo.",
    ],
  },

  /* ---------- GITHUB ----------
     Pon aquí tu nombre de usuario de GitHub EXACTO.
     La web descargará automáticamente tus repositorios públicos. */
  github: {
    username: "TU_USUARIO_GITHUB",
    // Máximo de repos a mostrar
    maxRepos: 6,
    // Repos a destacar SIEMPRE primero (por nombre exacto). Opcional.
    pinned: [] as string[],
    // Repos a ocultar (por nombre exacto). Opcional.
    exclude: [] as string[],
  },

  /* ---------- CV ----------
     Coloca tu PDF en la carpeta /public y pon aquí su nombre. */
  cv: {
    enabled: true,
    file: "/cv.pdf", // -> public/cv.pdf
  },

  /* ---------- REDES / CONTACTO ---------- */
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/TU_USUARIO_GITHUB" },
    { label: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/tu-perfil" },
    { label: "Email", icon: "mail", url: "mailto:javisantm@gmail.com" },
  ] as SocialLink[],

  /* ---------- SKILLS ----------
     Organiza por categorías. level = 0..100 (barra de progreso). */
  skills: [
    {
      title: "Sistemas Operativos",
      command: "ls ./sistemas",
      items: [
        { name: "Linux (Debian/RHEL)", level: 90 },
        { name: "Windows Server", level: 85 },
        { name: "Active Directory", level: 80 },
        { name: "Bash / PowerShell", level: 85 },
      ],
    },
    {
      title: "Redes",
      command: "ls ./redes",
      items: [
        { name: "TCP/IP & VLANs", level: 88 },
        { name: "Firewalls (pfSense/Fortinet)", level: 80 },
        { name: "VPN / IPsec", level: 78 },
        { name: "Routing & Switching", level: 82 },
      ],
    },
    {
      title: "Infraestructura & Cloud",
      command: "ls ./infra",
      items: [
        { name: "Proxmox / VMware", level: 80 },
        { name: "Docker", level: 75 },
        { name: "AWS / Azure", level: 70 },
        { name: "Ansible / Terraform", level: 68 },
      ],
    },
    {
      title: "Monitorización & Seguridad",
      command: "ls ./seguridad",
      items: [
        { name: "Zabbix / Grafana", level: 78 },
        { name: "Backups & DR", level: 82 },
        { name: "Hardening", level: 75 },
        { name: "Nagios", level: 70 },
      ],
    },
  ] as SkillCategory[],

  /* ---------- EXPERIENCIA (opcional) ---------- */
  experience: [
    {
      role: "Administrador de Sistemas",
      company: "Empresa Ejemplo S.L.",
      period: "2022 — Actualidad",
      description:
        "Gestión de infraestructura híbrida, automatización de despliegues y soporte de redes.",
    },
    {
      role: "Técnico de Sistemas",
      company: "Otra Empresa",
      period: "2019 — 2022",
      description:
        "Mantenimiento de servidores, gestión de copias de seguridad y soporte a usuarios.",
    },
  ] as Experience[],

  /* ---------- CERTIFICACIONES (opcional) ---------- */
  certifications: [
    { name: "CCNA", issuer: "Cisco", year: "2023" },
    { name: "LPIC-1", issuer: "Linux Professional Institute", year: "2022" },
  ] as Certification[],
};

export type Config = typeof config;
