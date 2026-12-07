import { MapPin } from 'lucide-react';
import { BRAND_CONFIG, DEVELOPER_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './Icons';

export function Footer() {
  return (
    <footer className="bg-[#080808] text-zinc-300">
      {/* Filete decorativo clássico dourado e vermelho */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#C71920]/70 via-[#D6A52E] to-[#C71920]/70" />

      <div className="mx-auto max-w-6xl px-4 pt-9 pb-24 sm:px-6 sm:pt-11 sm:pb-24 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Logo e Identificação da Barbearia */}
          <div className="flex flex-col items-start gap-3">
            <BrandLogo variant="footer" />
            <p className="text-sm font-medium tracking-[0.14em] text-[#D6A52E]">
              Barbearia desde 1990.
            </p>
          </div>

          {/* Endereço e WhatsApp da barbearia */}
          <div className="flex flex-col gap-2 text-sm text-zinc-400 sm:items-end sm:text-right">
            <p className="flex items-start gap-2 leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A52E]" aria-hidden="true" />
              <span>{BRAND_CONFIG.address}</span>
            </p>
            <p>
              WhatsApp:{' '}
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white transition-colors hover:text-[#D6A52E] tabular-nums"
              >
                {BRAND_CONFIG.whatsappDisplay}.
              </a>
            </p>
          </div>
        </div>

        {/* Frase final */}
        <div className="mt-7 border-t border-[#D6A52E]/20 pt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-sm sm:text-base font-medium tracking-[0.14em] text-[#E8C35D]">
            TRADIÇÃO QUE SE RENOVA. ESTILO QUE PERMANECE.
          </p>
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Mara Barber
          </p>
        </div>

        {/* Assinatura minimalista da desenvolvedora — somente o ícone é clicável */}
        <div className="mt-4 border-t border-[#D6A52E]/10 pt-4 flex items-center justify-center sm:justify-end">
          <span className="inline-flex items-center gap-1.5 font-sans text-xs font-normal tracking-wide text-[#D6A52E]/85">
            <span>Desenvolvido por Manuela Prado</span>
            <a
              href={DEVELOPER_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Conversar com ${DEVELOPER_CONFIG.name} pelo WhatsApp`}
              title="WhatsApp de Manuela Prado"
              className="inline-flex items-center justify-center text-[#D6A52E]/90 transition-transform duration-200 hover:scale-110 hover:text-[#E8C35D] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6A52E] rounded-sm"
            >
              <WhatsAppIcon className="h-[15px] w-[15px] shrink-0" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
