export const Instagram = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={p.className}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
);
export const TikTok = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={p.className}><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.77.12V9.77a5.7 5.7 0 1 0 4.91 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z"/></svg>
);
export const WhatsApp = (p: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={p.className}><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c.2 2.6 2.4 5 5 5.5l1-1.2 1.8.8-.4 1.6c-3.6.4-7.6-3.4-7.3-7l1.6-.4.8 1.8z" fill="currentColor" stroke="none"/></svg>
);
export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/stride_culture._", Icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com", Icon: TikTok },
  { label: "WhatsApp", href: "https://wa.me/", Icon: WhatsApp },
];
