import { BRAND_CONFIG } from '../config/brand';
import { WhatsAppIcon } from './Icons';

export function FloatingWhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 h-14 w-14">
      {/* Halo circular dourado discreto em expansão contínua */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#D6A52E] animate-whatsapp-halo"
      />

      <a
        href={BRAND_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agende seu horário na Mara Barber pelo WhatsApp"
        title="Agende seu horário pelo WhatsApp"
        className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E8C35D]/75 bg-gradient-to-br from-[#E8C35D] via-[#D6A52E] to-[#B8871B] text-[#080808] shadow-[0_10px_28px_rgba(0,0,0,0.6),0_0_20px_rgba(214,165,46,0.22)] transition-transform duration-200 hover:scale-110 active:scale-95 animate-whatsapp-pulse focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <WhatsAppIcon className="h-7 w-7 shrink-0 text-[#080808]" />
      </a>
    </div>
  );
}
