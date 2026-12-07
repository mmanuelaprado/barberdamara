import { BRAND_CONFIG } from '../config/brand';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={BRAND_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agende seu horário na Mara Barber pelo WhatsApp"
      title="Agende seu horário pelo WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E8C35D]/70 bg-[#D6A52E] text-[#080808] shadow-[0_8px_24px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:scale-105 hover:bg-[#E8C35D] active:scale-95 animate-subtle-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <WhatsAppIcon className="h-7 w-7 shrink-0" />
    </a>
  );
}
