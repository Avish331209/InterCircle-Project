import {
  Code2,
  Database,
  GitBranch,
  Github,
  Globe,
  Layers,
  Send,
  Server,
  Terminal,
} from 'lucide-react';
import type {SkillIconKey} from '../data';

interface TechIconProps {
  icon: SkillIconKey;
  className?: string;
}

export function TechIcon({icon, className = 'w-5 h-5'}: TechIconProps) {
  switch (icon) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.6 4.2c.8 1.3-.9 2.3-1.2 3.3-.2.8.4 1.5.9 2.2M15.4 3c.6 1.2-.5 2.1-.9 3.1-.3.8 0 1.4.4 2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M6.5 11.5h9.5v3.2a4.75 4.75 0 0 1-9.5 0v-3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 12.2h1.6a1.9 1.9 0 0 1 0 3.8H15.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M5 20h12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M14.7 9.6a3.5 3.5 0 1 0 0 4.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 11.2v4.3a1.5 1.5 0 0 1-2.8.8M16.2 11.8c-.3-.5-.9-.8-1.6-.8-.9 0-1.6.5-1.6 1.2 0 .9.8 1.2 1.7 1.5 1 .3 1.7.7 1.7 1.6 0 1-.8 1.6-1.9 1.6-.9 0-1.7-.4-2-1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m4.5 3.5 1.4 15.2L12 20.5l6.1-1.8 1.4-15.2h-15Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8h7l-.3 3.2h-6l.3 3 2.5.8 2.5-.8.2-1.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="m4.5 3.5 1.4 15.2L12 20.5l6.1-1.8 1.4-15.2h-15Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.3 8h7.4l-.6 6.2L12 15.3l-3.1-1.1M9 11.1h6.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bootstrap':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 8h3.4a2 2 0 0 1 0 4H9.5V8Zm0 4h3.9a2.1 2.1 0 0 1 0 4.2H9.5V12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 5c-4.5.3-11.5 2.5-13.5 9-.8 2.6.8 5.2 3.6 5.5 5.4.6 9.9-4.5 9.9-14.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 17.5c2.2-3.5 5.7-6.2 9.5-8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'servlets':
      return <Server className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'jsp':
      return <Globe className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'mysql':
      return <Database className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'sql':
      return <Layers className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'github':
      return <Github className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'intellij':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 8.5h2.2M9.1 8.5v5.5M8 14h2.2M15.4 8.5v3.8a1.9 1.9 0 0 1-3.1 1.4M7.5 17.2h5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'vscode':
      return <Code2 className={className} strokeWidth={1.65} aria-hidden="true" />;
    case 'postman':
      return <Send className={className} strokeWidth={1.65} aria-hidden="true" />;
    default:
      return <Terminal className={className} strokeWidth={1.65} aria-hidden="true" />;
  }
}
