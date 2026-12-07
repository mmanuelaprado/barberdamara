import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './Icons';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D6A52E]/15 bg-[#080808]/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-3 items-center gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Esquerda: Navegação em linha única no desktop (espaçador no mobile para centralizar a logo) */}
        <div className="justify-self-start">
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-300"
          >
            <a
              href="#inicio"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#D6A52E] focus-visible:outline-none focus-visible:text-[#D6A52E]"
            >
              Início
            </a>
            <a
              href="#servicos"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#D6A52E] focus-visible:outline-none focus-visible:text-[#D6A52E]"
            >
              Serviços
            </a>
            <a
              href="#endereco"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#D6A52E] focus-visible:outline-none focus-visible:text-[#D6A52E]"
            >
              Novo Endereço
            </a>
            <a
              href="#instagram"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#D6A52E] focus-visible:outline-none focus-visible:text-[#D6A52E]"
            >
              Instagram
            </a>
          </nav>
        </div>

        {/* Centro: Apenas UMA logo oficial, centralizada e proporcional */}
        <a
          href="#inicio"
          className="justify-self-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52E]"
          aria-label="Mara Barber — Início"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Direita: Ação principal de agendamento */}
        <div className="justify-self-end flex items-center shrink-0">
          <a
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-[#D6A52E]/60 bg-[#D6A52E]/10 px-3.5 py-2 sm:px-4 text-xs font-semibold tracking-wider text-[#E8C35D] transition-all duration-200 hover:bg-[#D6A52E] hover:text-[#080808] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52E]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Agendar</span>
          </a>
        </div>
      </div>
    </header>
  );
}
