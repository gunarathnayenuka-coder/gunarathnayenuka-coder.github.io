import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/94701013834"
      target="_blank"
      rel="noreferrer"
      aria-label="Connect with Yenuka on WhatsApp"
      title="Chat on WhatsApp (+94 70 101 3834)"
      className="fixed right-5 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-108"
    >
      <MessageCircle className="h-6 w-6 fill-white/15" aria-hidden="true" />
    </a>
  );
}
