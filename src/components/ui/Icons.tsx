import type { IconName } from "@/lib/services";

const paths: Record<IconName, React.ReactNode> = {
  globe: (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M5 16h22M16 5c3.2 3.4 4.8 7 4.8 11S19.2 23.6 16 27c-3.2-3.4-4.8-7-4.8-11S12.8 8.4 16 5z" />
    </>
  ),
  target: (
    <>
      <circle cx="16" cy="16" r="11" />
      <circle cx="16" cy="16" r="6" />
      <path d="M16 16l9-9M21 7h4v4" />
    </>
  ),
  pin: (
    <>
      <path d="M16 28s-8-7.6-8-14a8 8 0 1116 0c0 6.4-8 14-8 14z" />
      <circle cx="16" cy="14" r="3" />
    </>
  ),
  layers: (
    <>
      <path d="M16 5l11 6-11 6-11-6 11-6z" />
      <path d="M5 16l11 6 11-6M5 21l11 6 11-6" />
    </>
  ),
  pen: (
    <>
      <path d="M6 26l3.5-1 14-14-2.5-2.5-14 14L6 26z" />
      <path d="M19 10l3 3M5 28h22" />
    </>
  ),
  refresh: (
    <>
      <path d="M25 12a10 10 0 00-17.6-3.4M7 20a10 10 0 0017.6 3.4" />
      <path d="M7 4v5h5M25 28v-5h-5" />
    </>
  ),
  gauge: (
    <>
      <path d="M5 22a11 11 0 1122 0" />
      <path d="M16 22l6-8M9 22h1M22 22h1M16 11v1" />
    </>
  ),
  plug: (
    <>
      <path d="M11 4v6M21 4v6M8 10h16v4a8 8 0 01-16 0v-4zM16 22v6" />
    </>
  ),
};

export function ServiceIcon({ name, className = "h-8 w-8" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.3-.3z" />
    </svg>
  );
}
