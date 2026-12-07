import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { InstagramIcon, WhatsAppIcon } from './Icons';

function toInstagramEmbedUrl(postUrl: string): string | null {
  try {
    const parsed = new URL(postUrl);
    if (!parsed.hostname.includes('instagram.com')) {
      return null;
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    return `https://www.instagram.com${cleanPath}/embed`;
  } catch {
    return null;
  }
}

export function AddressSection() {
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  const hasProfileUrl = Boolean(BRAND_CONFIG.instagramProfileUrl.trim());
  const validEmbedUrls = BRAND_CONFIG.instagramPostUrls
    .map(toInstagramEmbedUrl)
    .filter((url): url is string => Boolean(url));

  return (
    <section
      id="endereco"
      className="relative border-b border-[#D6A52E]/20 bg-[#080808] py-9 sm:py-11 lg:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Bloco compacto do Novo Endereço */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between rounded-sm border border-[#D6A52E]/40 bg-gradient-to-br from-[#13110C] via-[#0E0D0A] to-[#0A0A0A] p-6 sm:p-8 lg:col-span-7"
          >
            <span aria-hidden="true" className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#D6A52E]" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b-2 border-r-2 border-[#C71920]" />

            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6A52E]/45 bg-[#D6A52E]/10 text-[#E8C35D]">
                  <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-bold tracking-wide text-[#E8C35D] sm:text-3xl">
                  ESTAMOS DE CASA NOVA!
                </h2>
              </div>

              <p className="mt-4 font-serif text-lg font-medium text-white sm:text-xl">
                {BRAND_CONFIG.address}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                O mesmo cuidado de sempre, agora em nosso novo endereço. Continuamos pertinho de você!
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BRAND_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#D6A52E] bg-transparent px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#E8C35D] transition-all duration-200 hover:bg-[#D6A52E] hover:text-[#080808] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52E]"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>COMO CHEGAR</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D6A52E] px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-[#080808] transition-colors duration-200 hover:bg-[#E8C35D] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>AGENDAR HORÁRIO</span>
              </a>
            </div>
          </motion.div>

          {/* Bloco agrupado de Instagram & Contato */}
          <motion.div
            id="instagram"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-sm border border-[#D6A52E]/25 bg-[#0F0F0F] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#D6A52E]/35 bg-[#151515] text-[#D6A52E]">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-xl font-semibold tracking-wide text-white sm:text-2xl">
                  ACOMPANHE A MARA BARBER
                </h2>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                Confira nossos trabalhos, novidades e acompanhe nosso dia a dia.
              </p>
            </div>

            <div className="mt-6">
              {hasProfileUrl ? (
                <a
                  href={BRAND_CONFIG.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#D6A52E] bg-[#14120D] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#E8C35D] transition-all duration-200 hover:bg-[#D6A52E] hover:text-[#080808] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52E]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>SIGA NOSSO INSTAGRAM</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPendingNotice((prev) => !prev)}
                  className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#D6A52E] bg-[#14120D] px-5 py-2.5 text-xs font-bold tracking-[0.12em] text-[#E8C35D] transition-all duration-200 hover:bg-[#D6A52E] hover:text-[#080808] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52E]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>SIGA NOSSO INSTAGRAM</span>
                </button>
              )}

              {!hasProfileUrl && showPendingNotice && (
                <p
                  role="status"
                  className="mt-3 rounded-sm border border-[#D6A52E]/25 bg-[#141414] px-3.5 py-2.5 text-xs leading-relaxed text-zinc-300"
                >
                  O link oficial do perfil no Instagram está sendo finalizado. Para agendar agora, utilize o botão do WhatsApp.
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Área oficial para publicações reais do Instagram (exibida apenas quando links reais estiverem configurados) */}
        {validEmbedUrls.length > 0 && (
          <div className="mt-6 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {validEmbedUrls.map((embedUrl) => (
              <div
                key={embedUrl}
                className="overflow-hidden rounded-sm border border-[#D6A52E]/25 bg-[#111111]"
              >
                <iframe
                  src={embedUrl}
                  title="Publicação oficial Mara Barber no Instagram"
                  className="h-[420px] w-full border-0"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
