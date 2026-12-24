'use client';

import { useEffect, useState } from 'react';

/**
 * Edit these three values with your real contact details.
 *  - phone: number to call, any format (e.g. 01712345678)
 *  - whatsapp: number with country code and no + or spaces (e.g. 8801712345678)
 *  - messenger: your Facebook page username (the part after facebook.com/ or m.me/)
 * Set a value to '' to hide that button.
 */
const CONTACT = {
  phone: '01700000000',
  whatsapp: '8801700000000',
  messenger: 'yourpage',
};

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#fff" aria-hidden>
    <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.1.37 2.3.57 3.6.57a1 1 0 011 1V20a1 1 0 01-1 1C10.6 21 3 13.4 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1L6.6 10.8z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" aria-hidden>
    <path d="M20 11.5a8.5 8.5 0 01-12.6 7.4L3.5 20l1.2-3.7A8.5 8.5 0 1120 11.5z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    <path
      fill="#fff"
      d="M9.2 7.9c-.3 0-.6.1-.8.4-.4.5-.7 1.1-.5 1.9.3 1.3 1.5 3 3 4.1 1 .8 2.2 1.4 3.3 1.5.8.1 1.5-.2 1.9-.8.1-.2.1-.5-.1-.6l-1.3-.8c-.2-.1-.5-.1-.7.1l-.5.6c-.1.1-.3.2-.5.1-.9-.4-2-1.4-2.6-2.5-.1-.2-.1-.3 0-.5l.4-.5c.1-.2.2-.4.1-.6l-.6-1.4c-.1-.3-.3-.5-.6-.5z"
    />
  </svg>
);

const MessengerIcon = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden>
    <path fill="#fff" d="M12 2.5C6.7 2.5 2.5 6.5 2.5 11.6c0 2.7 1.2 5.1 3.1 6.7V22l3.4-1.9c.9.3 1.9.4 3 .4 5.3 0 9.5-4 9.5-9.1S17.3 2.5 12 2.5z" />
    <path fill="#1b85e8" d="M5.9 14.3l4.2-4.5 2.7 2.4 4.3-2.4-4.3 4.8-2.7-2.4z" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden>
    <path fill="#fff" d="M4.5 3h15A2.5 2.5 0 0122 5.5v9a2.5 2.5 0 01-2.5 2.5H11l-4.6 3.9a.6.6 0 01-1-.46V17h-.9A2.5 2.5 0 012 14.5v-9A2.5 2.5 0 014.5 3z" />
    <circle cx="7.5" cy="10" r="1.25" fill="#ff6b6b" />
    <circle cx="12" cy="10" r="1.25" fill="#ff6b6b" />
    <circle cx="16.5" cy="10" r="1.25" fill="#ff6b6b" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
    <path d="M5 5l14 14M19 5L5 19" />
  </svg>
);

/** Floating contact button: tap the chat bubble to reveal Call, WhatsApp and Messenger, tap again to hide. */
export default function ContactWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const actions = [
    CONTACT.messenger && { label: 'Messenger', href: `https://m.me/${CONTACT.messenger}`, bg: '#1b85e8', icon: <MessengerIcon />, external: true },
    CONTACT.whatsapp && { label: 'WhatsApp', href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`, bg: '#4ce06c', icon: <WhatsAppIcon />, external: true },
    CONTACT.phone && { label: 'Call us', href: `tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`, bg: '#00e08a', icon: <PhoneIcon />, external: false },
  ].filter(Boolean) as { label: string; href: string; bg: string; icon: React.ReactNode; external: boolean }[];

  if (actions.length === 0) return null;

  const circle = 'relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_8px_20px_-4px_rgba(0,0,0,0.45)]';
  const tip =
    'pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 opacity-0 shadow-lg transition-opacity duration-150 before:absolute before:left-full before:top-1/2 before:-translate-y-1/2 before:border-y-[6px] before:border-l-[6px] before:border-y-transparent before:border-l-white before:content-[""]';

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      {/* Top of the stack is the first action: Call, then WhatsApp, then Messenger. */}
      {[...actions].reverse().map((a, i) => {
        const order = actions.length - 1 - i; // 0 = closest to the toggle
        return (
          <a
            key={a.label}
            href={a.href}
            target={a.external ? '_blank' : undefined}
            rel={a.external ? 'noopener noreferrer' : undefined}
            aria-label={a.label}
            tabIndex={open ? 0 : -1}
            className={`group ${circle} transition-[opacity,transform,visibility] duration-300 ease-out hover:scale-105 ${
              open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible translate-y-4 scale-75 opacity-0'
            }`}
            style={{ backgroundColor: a.bg, transitionDelay: `${open ? order * 60 : (actions.length - 1 - order) * 40}ms` }}
          >
            {a.icon}
            <span className={`${tip} group-hover:opacity-100 group-focus-visible:opacity-100`}>{a.label}</span>
          </a>
        );
      })}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Hide contact options' : 'Contact us'}
        className={`group ${circle} cursor-pointer bg-lime-500 transition hover:scale-105 hover:bg-lime-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
      >
        <span className={`absolute transition-all duration-300 ${open ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
          <ChatIcon />
        </span>
        <span className={`absolute transition-all duration-300 ${open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}>
          <CloseIcon />
        </span>
        {open && <span className={`${tip} group-hover:opacity-100`}>Hide</span>}
      </button>
    </div>
  );
}
