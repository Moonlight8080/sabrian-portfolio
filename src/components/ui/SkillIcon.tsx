import {
  Briefcase,
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  FileArchive,
  GitBranch,
  HardDrive,
  Network,
  Settings2,
  ShieldCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import type { SkillIconKey } from "@/i18n/types";

interface SkillIconProps {
  iconKey: SkillIconKey;
  className?: string;
}

/**
 * Authentic brand SVG marks for recognizable tools & technologies, paired with
 * uniform Lucide icons for operational/domain capabilities and neutral typographic
 * marks where no official public logo exists (zero emojis, zero invented logos).
 */
export function SkillIcon({ iconKey, className = "h-5 w-5" }: SkillIconProps) {
  switch (iconKey) {
    case "excel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="2" y="3" width="20" height="18" rx="3" fill="#1D6F42" />
          <path d="M13 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6V3Z" fill="#21A366" />
          <path d="M13 8h7M13 12h7M13 16h7" stroke="#E2F5EA" strokeWidth="1.4" />
          <path d="M5.5 8.5 10.5 15.5M10.5 8.5 5.5 15.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "googlesheets":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#0F9D58" />
          <path d="M14 2v5h5" fill="#87CEAC" />
          <rect x="7" y="10.5" width="10" height="7" rx="0.8" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M7 14h10M11.5 10.5v7" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case "looker":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <circle cx="14.5" cy="14" r="5" stroke="#4285F4" strokeWidth="2.4" />
          <circle cx="8.5" cy="8.5" r="3" stroke="#34A853" strokeWidth="2.2" />
          <circle cx="6" cy="15.5" r="2" fill="#FBBC04" />
          <circle cx="14.5" cy="5.5" r="1.8" fill="#EA4335" />
        </svg>
      );
    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="4" y="13" width="4" height="8" rx="1.2" fill="#D97706" />
          <rect x="10" y="9" width="4" height="12" rx="1.2" fill="#F59E0B" />
          <rect x="16" y="4" width="4" height="17" rx="1.2" fill="#FBBF24" />
        </svg>
      );
    case "fabric":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M4.5 16.5C4.5 10.5 8.5 5 15.5 4.5L19.5 6.5C15 7.5 12 10.5 11.5 15L4.5 16.5Z" fill="#117865" />
          <path d="M6 19.5C6 14.5 9.5 11 16.5 10.5L19 12.2C14.5 13 12.2 15.2 11.5 19.5H6Z" fill="#2DD4BF" />
          <circle cx="7.5" cy="18.2" r="2.2" fill="#0F766E" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#00758F" strokeWidth="2" />
          <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#00758F" strokeWidth="2" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M16.8 5.2C15.5 4.1 13.7 3.8 12 4.3 10.3 3.8 8.5 4.1 7.2 5.2 5.4 6.7 5 9.6 5.9 12.6c.7 2.2 2.2 4.2 3.8 5.1.8.4 1.3.2 1.6-.4v2.1c0 .9.7 1.6 1.6 1.6 1.1 0 1.8-.8 1.8-1.9v-1.7c1.4-.9 2.7-2.8 3.4-4.8.9-3 .5-5.9-1.3-7.4Z"
            stroke="#336791"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="9.8" cy="9.5" r="1" fill="#336791" />
          <circle cx="14.2" cy="9.5" r="1" fill="#336791" />
        </svg>
      );
    case "sqlserver":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.8" stroke="#CC2927" strokeWidth="2" />
          <path d="M4.8 6.2v11.6c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8V6.2" stroke="#CC2927" strokeWidth="2" />
          <path d="M8.5 12.5h7M8.5 15.8h4.5" stroke="#CC2927" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2.1h3.3v.7H7.3S5 7 5 10.5s2 3.3 2 3.3h1.2v-1.7s-.1-2 2-2h3.4s1.9 0 1.9-1.9V5s.3-2-3.6-2Z"
            fill="#3776AB"
          />
          <circle cx="10.2" cy="5.2" r="0.8" fill="#FFFFFF" />
          <path
            d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2.1h-3.3v-.7h4.8s2.3.3 2.3-3.2-2-3.3-2-3.3h-1.2v1.7s.1 2-2 2h-3.4s-1.9 0-1.9 1.9V19s-.3 2 3.6 2Z"
            fill="#FFD43B"
          />
          <circle cx="13.8" cy="18.8" r="0.8" fill="#1E293B" />
        </svg>
      );
    case "htmlcss":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v14.8l5.1-1.9L18.2 4.5H12Z" fill="#EF652A" />
          <path d="M8 8h8l-.3 2.4H10.5l.2 2h4.7l-.5 4.2L12 17.5l-2.9-.9-.2-2h2l.1.9 1 .3 1-.3.2-1.5H8.7L8 8Z" fill="#FFFFFF" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
          <path d="M12 4 22 20H2L12 4Z" />
        </svg>
      );
    case "googleworkspace":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M21.3 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.2a4.5 4.5 0 0 1-1.9 3v2.5h3.1c1.8-1.7 2.9-4.2 2.9-7.4Z" fill="#4285F4" />
          <path d="M12 21.8c2.6 0 4.8-.9 6.4-2.3l-3.1-2.5c-.9.6-2 1-3.3 1-2.5 0-4.7-1.7-5.5-4H3.3v2.6a9.7 9.7 0 0 0 8.7 5.2Z" fill="#34A853" />
          <path d="M6.5 14a5.8 5.8 0 0 1 0-3.8V7.6H3.3a9.7 9.7 0 0 0 0 8.8L6.5 14Z" fill="#FBBC05" />
          <path d="M12 6.2c1.4 0 2.7.5 3.7 1.4l2.8-2.8A9.7 9.7 0 0 0 3.3 7.6l3.2 2.6c.8-2.3 3-4 5.5-4Z" fill="#EA4335" />
        </svg>
      );
    case "notion":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.9" />
          <path d="M8.5 16V8l7 8V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" fill="#FF7262" />
          <path d="M12 9h3a3 3 0 1 1 0 6h-3V9Z" fill="#1ABCFE" />
          <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" fill="#A259FF" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0ACF83" />
        </svg>
      );
    case "msoffice":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3" y="3" width="8.5" height="8.5" rx="1.2" fill="#F25022" />
          <rect x="12.5" y="3" width="8.5" height="8.5" rx="1.2" fill="#7FBA00" />
          <rect x="3" y="12.5" width="8.5" height="8.5" rx="1.2" fill="#00A4EF" />
          <rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1.2" fill="#FFB900" />
        </svg>
      );
    case "windows":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3" y="3" width="8.5" height="8.5" rx="1" fill="#0078D4" />
          <rect x="12.5" y="3" width="8.5" height="8.5" rx="1" fill="#0078D4" />
          <rect x="3" y="12.5" width="8.5" height="8.5" rx="1" fill="#0078D4" />
          <rect x="12.5" y="12.5" width="8.5" height="8.5" rx="1" fill="#0078D4" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"
            stroke="#D97757"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.6" fill="#D97757" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 2.5C12.9 7.8 16.2 11.1 21.5 12C16.2 12.9 12.9 16.2 12 21.5C11.1 16.2 7.8 12.9 2.5 12C7.8 11.1 11.1 7.8 12 2.5Z"
            fill="url(#gemini-grad)"
          />
          <defs>
            <linearGradient id="gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4285F4" />
              <stop offset="0.55" stopColor="#7C5CFF" />
              <stop offset="1" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M12 3.5L19.5 19.5H15.8L12 11.1L8.2 19.5H4.5L12 3.5Z"
            fill="#2563EB"
          />
          <path d="M8.5 16.2H15.5" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "museai":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M7.5 16V8.5L12 13.5L16.5 8.5V16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "sql":
      return <Database className={className} aria-hidden="true" />;
    case "hradmin":
      return <Briefcase className={className} aria-hidden="true" />;
    case "hrms":
      return <Users className={className} aria-hidden="true" />;
    case "efiling":
      return <FileArchive className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "fasih":
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case "ebmn":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "troubleshooting":
      return <Wrench className={className} aria-hidden="true" />;
    case "maintenance":
      return <Settings2 className={className} aria-hidden="true" />;
    case "infrastructure":
    case "networking":
      return <Network className={className} aria-hidden="true" />;
    case "uml":
      return <GitBranch className={className} aria-hidden="true" />;
    case "crud":
      return <Code2 className={className} aria-hidden="true" />;
    case "data":
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <HardDrive className={className} aria-hidden="true" />;
  }
}
