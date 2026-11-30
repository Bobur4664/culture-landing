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
  { value: '1,500+', label: 'Heritage sites' },
  { value: '120+', label: 'Cultural events' },
  { value: '40+', label: 'Global partnerships' },
  { value: '1.2M+', label: 'Annual visitors' },
];

const cards = [
  {
    number: '01',
    title: 'Preserve',
    description: 'Protecting our heritage and keeping centuries of history alive.',
    image: '/assets/timeline-ancient.png',
    icon: Shield,
    tag: 'HERITAGE',
  },
  {
    number: '02',
    title: 'Inspire',
    description: 'Empowering artists and bringing new cultural ideas to life.',
    image: '/assets/timeline-crafts.png',
    icon: Lightbulb,
    tag: 'CREATIVITY',
  },
  {
    number: '03',
    title: 'Connect',
    description: 'Sharing Uzbekistan’s culture and connecting people worldwide.',
    image: '/assets/timeline-modern.png',
    icon: Globe2,
    tag: 'GLOBAL CULTURE',
  },
];

export default function CulturalImpact() {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id="cultural-impact"
      className="relative overflow-hidden bg-[#061321] py-12 md:py-16"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#d9a441]/[0.04] blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.025] blur-[100px]" />

      <div className="relative mx-auto w-[90%] max-w-[1400px]">

        {/* Compact header */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-4 flex items-center gap-2 text-[9px] uppercase tracking-[2.5px] text-[#d9a441]">
              <Sparkles size={13} />
              The cultural footprint
            </div>

            <h2 className="font-editorial text-[clamp(32px,4.3vw,58px)] leading-[.98] tracking-[-.045em] text-[#f5f0e7]">
              Small actions.
              <br />
              <span className="italic text-[#d9a441]">
                A lasting legacy.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:justify-self-end"
          >
            <p className="max-w-[380px] text-[11px] leading-6 text-white/45">
              Culture is measured not only by what we preserve,
              but by the lives we inspire and the connections we create.
            </p>

            <a
              href="#culture-global"
              className="group mt-3 inline-flex items-center gap-2 text-[9px] text-[#d9a441]"
            >
              Explore our mission
              <ArrowUpRight
                size={12}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>

        {/* Compact stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-7 grid grid-cols-2 border-y border-white/[0.09] sm:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-4 ${
                i !== 0 ? 'sm:border-l sm:border-white/[0.09] sm:pl-5' : ''
              } ${
                i >= 2
                  ? 'border-t border-white/[0.09] sm:border-t-0'
                  : ''
              }`}
            >
              <div className="font-editorial text-[26px] leading-none text-[#f5f0e7]">
                {stat.value}
              </div>

              <p className="mt-1.5 text-[9px] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Compact cards */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: 0.3 + i * 0.1,
                }}
                whileHover={{ y: -4 }}
                className="group relative h-[230px] overflow-hidden rounded-lg border border-white/[0.09] bg-[#091827] sm:h-[250px]"
              >
                {/* Image */}
                <motion.img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#03101b] via-[#03101b]/45 to-[#03101b]/10" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#d9a441]/0 transition-colors duration-500 group-hover:bg-[#d9a441]/[0.045]" />

                {/* Card top */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="text-[8px] tracking-[2px] text-white/55">
                    {card.number} / 03
                  </span>

                  <span className="grid size-7 place-items-center rounded-full border border-white/20 text-white/70 transition-all duration-300 group-hover:border-[#d9a441] group-hover:bg-[#d9a441] group-hover:text-[#061321]">
                    <ArrowUpRight size={12} />
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <div className="mb-2 flex items-center gap-2">
                    <Icon
                      size={13}
                      strokeWidth={1.5}
                      className="text-[#d9a441]"
                    />

                    <span className="text-[8px] tracking-[1.8px] text-[#d9a441]">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="font-editorial text-[28px] leading-none text-[#f5f0e7]">
                    {card.title}
                  </h3>

                  <p className="mt-2 max-w-[300px] text-[10px] leading-[1.65] text-white/55">
                    {card.description}
                  </p>

                  {/* Minimal bottom detail */}
                  <div className="mt-3 flex items-center gap-2 border-t border-white/15 pt-2.5">
                    <span className="text-[7px] tracking-[1.5px] text-white/30">
                      CULTURE / {card.number}
                    </span>

                    <span className="ml-auto h-px w-6 bg-[#d9a441]/50 transition-all duration-500 group-hover:w-12" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Minimal footer */}
        <div className="mt-5 flex items-center justify-between">
          <span className="text-[7px] tracking-[2px] text-white/25">
            PRESERVE · INSPIRE · CONNECT
          </span>

          <span className="text-[8px] tracking-[2px] text-[#d9a441]/80">
            CULTURAL IMPACT
          </span>
        </div>
      </div>
    </section>
  );
}
