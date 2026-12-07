import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../config/brand';
import { WhatsAppIcon } from './Icons';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#D6A52E]/15 bg-[#080808]"
    >
      {/* Brilho ambiente dourado sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[340px] w-[420px] rounded-full bg-[#D6A52E]/6 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Apresentação objetiva e CTA em destaque */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:col-span-6"
          >
            {/* Identificação BARBEARIA DESDE 1990 */}
            <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D6A52E]">
              <span className="h-[1px] w-6 bg-[#C71920]" aria-hidden="true" />
              <span>{BRAND_CONFIG.since}</span>
              <span className="h-[1px] w-6 bg-[#D6A52E]/40" aria-hidden="true" />
            </div>

            {/* Título Principal */}
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[3.1rem] [text-wrap:balance]">
              SEU ESTILO MERECE O MELHOR.
            </h1>

            {/* Subtítulo */}
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Tradição, qualidade e cuidado em cada detalhe. Há mais de três décadas cuidando do visual masculino.
            </p>

            {/* Destaque visual da frase: CONTINUO PERTINHO DE VOCÊ! */}
            <div className="mt-5 inline-flex flex-col items-start">
              <p className="font-serif text-base font-semibold italic tracking-wide text-[#E8C35D] sm:text-lg">
                CONTINUO PERTINHO DE VOCÊ!
              </p>
              <div className="mt-1.5 flex w-44 items-center gap-1.5" aria-hidden="true">
                <span className="h-[2px] w-9 bg-[#C71920]" />
                <span className="h-[1px] flex-1 bg-gradient-to-r from-[#D6A52E] to-transparent" />
              </div>
            </div>

            {/* Botão principal de agendamento pelo WhatsApp */}
            <div className="mt-6 flex w-full flex-col items-start gap-2.5">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden rounded-sm bg-gradient-to-r from-[#C89620] via-[#D6A52E] to-[#E6BE53] px-6 py-3.5 sm:px-7 sm:py-4 text-xs sm:text-sm font-bold tracking-[0.08em] text-[#080808] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 animate-subtle-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-shimmer"
                />
                <WhatsAppIcon className="relative h-5 w-5 shrink-0 text-[#080808]" />
                <span className="relative">AGENDE SEU HORÁRIO PELO WHATSAPP</span>
              </a>

              <p className="text-xs tracking-wide text-zinc-400">
                WhatsApp oficial <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums text-zinc-300">{BRAND_CONFIG.whatsappDisplay}</span>
              </p>
            </div>
          </motion.div>

          {/* Coluna Direita: Fotografia oficial da Mara Barber sem filtros ou cortes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-lg border border-[#D6A52E]/35 bg-[#101010] shadow-[0_14px_38px_rgba(0,0,0,0.65)]">
              <img
                src={BRAND_CONFIG.professionalPhotoUrl}
                alt="Mara Barber — profissional barbeira com tesoura e pente na barbearia"
                width={1402}
                height={1122}
                referrerPolicy="no-referrer"
                className="block h-auto w-full select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
