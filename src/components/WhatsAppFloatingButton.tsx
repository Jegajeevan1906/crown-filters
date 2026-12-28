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
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#80DDE5]/50 bg-[#073B5C] text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1261A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFD0] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
    >
      <span className="relative hidden h-2.5 w-2.5 sm:flex">
        <span className="animate-water-ripple absolute inline-flex h-full w-full rounded-full bg-[#36BFD0]" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#36BFD0]" />
      </span>
      <MessageCircle className="h-5 w-5 text-[#80DDE5] sm:h-4.5 sm:w-4.5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
