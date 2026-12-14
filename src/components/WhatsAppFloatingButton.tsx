import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../config/business';
import { trackConversionEvent } from '../services/analytics';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Talk to Crown Filters on WhatsApp"
      onClick={() => trackConversionEvent('whatsapp_click', { label: 'floating_button' })}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#80DDE5]/50 bg-[#073B5C] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1261A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFD0]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-water-ripple absolute inline-flex h-full w-full rounded-full bg-[#36BFD0]" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#36BFD0]" />
      </span>
      <MessageCircle className="h-4.5 w-4.5 text-[#80DDE5]" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

