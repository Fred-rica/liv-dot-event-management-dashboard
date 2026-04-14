import { CSSProperties } from "react";

interface IconProps {
  size?: number;
  style?: CSSProperties;
}

function dims(size: number | undefined, defaultSize: number) {
  return { width: size ?? defaultSize, height: size ?? defaultSize };
}

export function CrewIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

export function StreamIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
    </svg>
  );
}

export function TicketIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>
    </svg>
  );
}

export function ImageIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>
  );
}

export function CalendarIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>
    </svg>
  );
}

export function CheckIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 14)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}

export function XIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 14)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}

export function LiveDotIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="5"/>
    </svg>
  );
}

export function ArrowRightIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  );
}

export function ArrowLeftIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
    </svg>
  );
}

export function LockIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 14)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  );
}

export function SunIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
    </svg>
  );
}

export function MoonIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>
  );
}

export function SearchIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 14)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
    </svg>
  );
}

export function ChevronRightIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 16)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}

export function PlayIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 18)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  );
}

export function ClockIcon({ size, style }: IconProps) {
  return (
    <svg {...dims(size, 28)} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="10"/>
    </svg>
  );
}

/** Lookup for requirement icon type → component. */
export const REQUIREMENT_ICONS = {
  crew: CrewIcon,
  stream: StreamIcon,
  ticket: TicketIcon,
  image: ImageIcon,
  calendar: CalendarIcon,
} as const;
