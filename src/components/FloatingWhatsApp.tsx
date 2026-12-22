import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/94701013834"
      target="_blank"
      rel="noreferrer"
      aria-label="Connect with Yenuka on WhatsApp"
      title="Chat on WhatsApp (+94 70 101 3834)"
      className="fixed right-5 bottom-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/35 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_12px_28px_-6px_rgba(16,185,129,0.55)] transition-transform duration-200 hover:scale-108"
    >
      <MessageCircle className="h-5 w-5 fill-white/15" aria-hidden="true" />
    </a>
  );
}
