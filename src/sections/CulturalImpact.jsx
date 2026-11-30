
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Shield,
  Lightbulb,
  Globe2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

const stats = [
  { value: '23', label: 'Tanlovlar' },
  { value: '463', label: 'Ishtirokchilar' },
  { value: '41', label: 'G‘oliblar' },
  { value: '2', label: 'Tashkilotchilar' },
];

const cards = [
  {
    number: '01',
    title: 'Ishtirok et',
    description: 'Protecting our heritage and keeping centuries of history alive for generations to come.',
    image: '/assets/timeline-ancient.png',
    icon: Shield,
    tag: 'TANLOV',
  },
  {
    number: '02',
    title: 'Ijod qiling',
    description: 'Empowering artists, supporting creativity and bringing new cultural ideas to life.',
    image: '/assets/timeline-crafts.png',
    icon: Lightbulb,
    tag: 'IJOD',
  },
  {
    number: '03',
    title: 'Tashkil eting',
    description: 'Sharing Uzbekistan’s culture and building bridges between people around the world.',
    image: '/assets/timeline-modern.png',
    icon: Globe2,
    tag: 'PLATFORMA',
  },
];

export default function CulturalImpact() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id="cultural-impact"
      className="relative overflow-hidden bg-[#061321] pt-16 pb-8 md:pt-20 md:pb-10"
    >
      {/* Ambient light */}
      <div className="pointer-events-none absolute -left-52 top-20 h-[400px] w-[400px] rounded-full bg-[#d9a441]/[0.045] blur-[130px]" />
      <div className="pointer-events-none absolute -right-52 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/[0.035] blur-[130px]" />

      <div className="relative mx-auto w-[90%] max-w-[1400px]">

        {/* Top heading */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-4 flex items-center gap-3 text-[9px] uppercase tracking-[3px] text-[#d9a441]">
              <Sparkles size={13} />
              Platforma raqamlarda
            </div>

            <h2 className="font-editorial text-[clamp(36px,5vw,66px)] leading-[.98] tracking-[-.045em] text-[#f5f0e7]">
              Tanlovlar.
              <br />
              <span className="italic text-[#d9a441]">Imkoniyatlar.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:justify-self-end md:pb-2"
          >
            <p className="max-w-[420px] text-xs leading-6 text-white/45">
              Ijodiy tanlovlar, ishtirokchilar va tashkilotchilar uchun yagona platforma.
            </p>

            <a
              href="#culture-global"
              className="group mt-4 inline-flex items-center gap-2 text-[10px] text-[#d9a441]"
            >
              Platformani ko‘rish
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Compact statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 grid grid-cols-2 border-y border-white/[0.09] sm:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`relative py-5 ${
                i !== 0 ? 'sm:border-l sm:border-white/[0.09] sm:pl-6' : ''
              } ${i >= 2 ? 'border-t border-white/[0.09] sm:border-t-0' : ''}`}
            >
              <div className="font-editorial text-2xl text-[#f5f0e7] md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-[9px] tracking-[.5px] text-white/40">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 30 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.35 + i * 0.12,
                }}
                whileHover={{ y: -5 }}
                className="image-copy-contrast group relative h-[300px] overflow-hidden rounded-xl border border-white/[0.09] bg-[#091827] sm:h-[330px]"
              >
                {/* Image */}
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.07]"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#03101b] via-[#03101b]/55 to-[#03101b]/10 transition-opacity duration-500 group-hover:from-[#03101b]/95" />

                {/* Hover light */}
                <div className="absolute inset-0 bg-[#d9a441]/0 transition-colors duration-500 group-hover:bg-[#d9a441]/[0.04]" />

                {/* Top line */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                  <span className="text-[9px] tracking-[2px] text-white/60">
                    {card.number} / 03
                  </span>

                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/70 transition-all duration-300 group-hover:border-[#d9a441] group-hover:bg-[#d9a441] group-hover:text-[#061321]">
                    <ArrowUpRight size={14} />
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Icon
                      size={14}
                      strokeWidth={1.5}
                      className="text-[#d9a441]"
                    />
                    <span className="text-[8px] tracking-[2px] text-[#d9a441]">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[32px] leading-none text-[#f5f0e7]">
                    {card.title}
                  </h3>

                  <p className="mt-3 max-w-[330px] text-[11px] leading-5 text-white/60">
                    {card.description}
                  </p>

                  {/* Bottom decorative line */}
                  <div className="mt-5 flex items-center gap-3 border-t border-white/15 pt-3">
                    <span className="text-[8px] tracking-[1.5px] text-white/35">
                      CULTURE / {card.number}
                    </span>

                    <span className="ml-auto h-px w-8 bg-[#d9a441]/60 transition-all duration-500 group-hover:w-16" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer strip */}
        <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <span className="text-[8px] tracking-[2px] text-white/30">
            PRESERVE · INSPIRE · CONNECT
          </span>

          <span className="text-[9px] tracking-[2px] text-[#d9a441]">
            CULTURAL IMPACT
          </span>
        </div>
      </div>
    </section>
  );
}
