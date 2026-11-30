
import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe2,
  Sparkles,
  MoveUpRight,
} from 'lucide-react';

export default function CultureBeyondBorders() {
  return (
    <section
      id="culture-global"
      className="relative overflow-hidden bg-ink py-20 text-cream sm:py-24"
    >
      <div className="mx-auto w-[88%] max-w-[1300px]">

        {/* TOP LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            <span className="text-[9px] uppercase tracking-[3px] text-gold">
              Uzbekistan · International cultural connection
            </span>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="max-w-[700px] font-editorial text-[clamp(38px,5.5vw,76px)] leading-[0.98] tracking-[-0.045em]">
              A culture without
              <br />
              <span className="italic text-gold">boundaries.</span>
            </h2>

            <p className="mt-6 max-w-[440px] text-sm leading-7 text-slate-400">
              Uzbekistan’s culture travels beyond borders — connecting people
              through art, heritage, ideas and the universal language of creativity.
            </p>

            <a
              href="#events"
              className="group mt-7 inline-flex items-center gap-3 text-[10px] text-cream transition hover:text-gold"
            >
              <span className="grid size-9 place-items-center rounded-full border border-gold/40 transition group-hover:bg-gold group-hover:text-ink">
                <ArrowUpRight size={14} />
              </span>
              <span>Explore cultural exchange</span>
            </a>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative"
          >
            <div className="group relative h-[300px] overflow-hidden rounded-sm border border-white/10 sm:h-[360px]">

              {/* IMAGE */}
              <motion.img
                src="/assets/timeline-science.png"
                alt="Uzbek cultural heritage and architecture"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 1.2 }}
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04101c]/80 via-[#04101c]/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04101c]/80 via-transparent to-[#04101c]/20" />

              {/* TOP META */}
              <div className="absolute left-5 top-5 flex items-center gap-2">
                <Globe2 size={13} className="text-gold" />
                <span className="text-[8px] tracking-[2px] text-white/70">
                  CULTURE IN MOTION
                </span>
              </div>

              {/* IMAGE TEXT */}
              <div className="absolute bottom-6 left-5 right-5">
                <span className="text-[9px] uppercase tracking-[2px] text-gold">
                  Silk Road · Modern World
                </span>

                <h3 className="mt-2 font-editorial text-3xl leading-none text-white sm:text-4xl">
                  One heritage.
                  <br />
                  <span className="italic text-gold">Many cultures.</span>
                </h3>
              </div>

              {/* CORNER DECOR */}
              <div className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/20 bg-black/10 backdrop-blur-sm transition group-hover:border-gold/50">
                <MoveUpRight size={14} className="text-white/70" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM INFORMATION */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

            <div className="flex items-center gap-3 py-5 sm:pr-5">
              <Sparkles size={15} className="shrink-0 text-gold" />
              <div>
                <p className="text-[10px] text-cream">Cultural dialogue</p>
                <p className="mt-1 text-[9px] text-slate-500">
                  Sharing traditions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 sm:px-5">
              <Globe2 size={15} className="shrink-0 text-gold" />
              <div>
                <p className="text-[10px] text-cream">Global presence</p>
                <p className="mt-1 text-[9px] text-slate-500">
                  Culture beyond borders
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 sm:pl-5">
              <ArrowUpRight size={15} className="shrink-0 text-gold" />
              <div>
                <p className="text-[10px] text-cream">Future generations</p>
                <p className="mt-1 text-[9px] text-slate-500">
                  Inspiring creativity
                </p>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
