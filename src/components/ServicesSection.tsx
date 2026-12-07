import { motion } from 'motion/react';
import { MustacheIcon, ShearsIcon, StraightRazorIcon } from './Icons';

const SERVICES = [
  {
    number: '01',
    title: 'Cortes masculinos',
    description:
      'Precisão na tesoura e na máquina, respeitando o formato do rosto e o estilo de cada cliente.',
    Icon: ShearsIcon,
  },
  {
    number: '02',
    title: 'Barba',
    description:
      'Alinhamento cuidadoso, acabamento na navalha e atenção rigorosa aos contornos.',
    Icon: StraightRazorIcon,
  },
  {
    number: '03',
    title: 'Bigode',
    description:
      'Desenho e aparo artesanal com simetria e leveza para valorizar a expressão facial.',
    Icon: MustacheIcon,
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="border-b border-[#D6A52E]/15 bg-[#0B0B0B] py-9 sm:py-11 lg:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D6A52E]">
              <span className="h-[1px] w-6 bg-[#C71920]" aria-hidden="true" />
              <span>NOSSOS SERVIÇOS</span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              O essencial do cuidado masculino, feito com maestria.
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2 pb-1" aria-hidden="true">
            <span className="h-[2px] w-8 bg-[#C71920]" />
            <span className="h-[1px] w-16 bg-[#D6A52E]/40" />
          </div>
        </div>

        {/* Três serviços em uma única linha no computador */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {SERVICES.map(({ number, title, description, Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between rounded-sm border border-[#D6A52E]/25 bg-[#101010] p-5 transition-colors duration-200 hover:border-[#D6A52E]/60 hover:bg-[#141414]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#D6A52E]/35 bg-[#0A0A0A] text-[#D6A52E] transition-colors duration-200 group-hover:border-[#D6A52E] group-hover:bg-[#D6A52E]/10">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-serif text-xs font-medium tracking-widest text-zinc-500 tabular-nums group-hover:text-[#D6A52E] transition-colors">
                    {number}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-lg font-semibold tracking-wide text-white sm:text-xl">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
