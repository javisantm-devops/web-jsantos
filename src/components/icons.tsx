import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Globe,
  FileText,
  type LucideIcon,
} from "lucide-react";
import type { SocialLink } from "../data/config";

const map: Record<SocialLink["icon"], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  twitter: Twitter,
  globe: Globe,
  fileText: FileText,
};

export function SocialIcon({
  name,
  className,
}: {
  name: SocialLink["icon"];
  className?: string;
}) {
  const Icon = map[name] ?? Globe;
  return <Icon className={className} />;
}
