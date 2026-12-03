import { socials } from '../config/site';

const paths: Record<string, string> = {
  facebook: 'M13.5 21v-7.5h2.5l.5-3h-3V8.6c0-.9.3-1.5 1.6-1.5H16.7V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.3v3h2.5V21h2.7Z',
  youtube: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z',
  linkedin: 'M6.5 8.7a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM5 10h3v9H5v-9Zm5 0h2.9v1.3c.4-.8 1.4-1.5 2.9-1.5 3 0 3.6 2 3.6 4.600V19h-3v-4.100c0-1 0-2.300-1.400-2.300s-1.600 1.100-1.600 2.200V19h-3v-9Z',
  crunchbase: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm4.200 5.200a2.800 2.800 0 1 0 0 5.600c.9 0 1.600-.4 2.100-1h-1.200a1.500 1.500 0 1 1 0-3.600h1.200a2.700 2.700 0 0 0-2.100-1Zm6.100 0v5.600h1.300V9.200h-1.300Z',
  f6s: 'M6 5h12v3H9.500v2.500H16v3H9.500V19H6V5Z',
  medium: 'M4 7.500c0-.2-.1-.4-.2-.5L2.300 5.200V5H7l3.600 8L13.800 5H18.500v.2l-1.300 1.200c-.1.100-.2.300-.2.500v9c0 .2.100.4.200.5l1.300 1.200v.2h-6.500v-.2l1.300-1.300c.1-.1.100-.2.100-.5V9.200l-3.600 9.100h-.5L6.200 9.200v6.100c0 .3.100.6.300.8l1.700 2v.2H3.300v-.2l1.700-2c.2-.2.300-.5.300-.8V7.500Z',
  x: 'M17.800 4h2.900l-6.300 7.200L21.800 20h-5.800l-4.500-5.900L6.300 20H3.400l6.700-7.700L2.900 4h5.900l4.100 5.400L17.800 4Zm-1 14.300h1.600L7.900 5.600H6.200l10.600 12.700Z',
};

export default function Socials({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.id}>
          {s.url ? (
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Avenquo on ${s.label}`}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paths[s.id]} /></svg>
            </a>
          ) : (
            <span
              title={`${s.label} link not set yet`}
              aria-label={`${s.label} (link not set)`}
              className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-white/15 text-slate-500/50"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paths[s.id]} /></svg>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
