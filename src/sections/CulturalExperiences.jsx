import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { images } from '../data/content.js';

const list = [
  {
    name: 'Heritage',
    title: 'Heritage & Monuments',
    desc: 'Discover architectural masterpieces, ancient cities and timeless stories that shaped Uzbekistan.',
    image: images.registan,
    tag: 'History & Architecture',
  },
  {
    name: 'Performing Arts',
    title: 'Performing Arts',
    desc: 'Experience the rhythm, movement and emotion of Uzbek dance, music and theatre traditions.',
    image: images.dance,
    tag: 'Music & Dance',
  },
  {
    name: 'Craftsmanship',
    title: 'Crafts & Artisans',
    desc: 'Explore handmade ceramics, intricate embroidery, textiles and generations of craftsmanship.',
    image: images.pottery,
    tag: 'Art & Craft',
  },
  {
    name: 'Cinema',
    title: 'Cinema & Media',
    desc: 'Discover stories, filmmakers and creative voices bringing Uzbek culture to the world.',
    image: images.cinema,
    tag: 'Film & Creativity',
  },
  {
    name: 'Literature',
    title: 'Literature & Publishing',
    desc: 'Journey through poetry, manuscripts and the literary heritage of great Uzbek thinkers.',
    image: images.books,
    tag: 'Books & Knowledge',
  },
];

export default function CulturalExperiences() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="culture"
      className="relative overflow-hidden bg-ink py-24 md:py-32"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-15%] top-[10%] h-[500px] w-[500px] rounded-full bg-blue-900/10 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-[88%] max-w-[1300px]">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mb-12 grid gap-8 md:grid-cols-2 md:items-end"
        >
          <div>
            <p className="mb-5 flex items-center gap-3 text-[9px] uppercase tracking-[3px] text-gold">
              <span className="h-px w-8 bg-gold" />
              Cultural Experiences
            </p>

            <h2 className="font-editorial text-[clamp(38px,5vw,72px)] leading-[.98] tracking-[-.04em] text-cream">
              Experience the
              <br />
              <span className="italic text-gold">
                extraordinary.
              </span>
            </h2>
          </div>

          <div className="max-w-lg md:justify-self-end">
            <p className="text-sm leading-7 text-slate-400">
              A living heritage of creativity, craftsmanship and traditions —
              connecting Uzbekistan’s past with its future.
            </p>

            <div className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-wider text-gold">
              <Sparkles size={14} />
              Discover the extraordinary
            </div>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="flex min-h-[430px] flex-col gap-3 lg:flex-row">
          {list.map((item, i) => {
            const isActive = active === i;

            return (
              <motion.article
                key={item.name}
                layout
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setActive(i);
                }}
                transition={{
                  layout: {
                    duration: 0.55,
                    type: 'spring',
                    stiffness: 100,
                    damping: 22,
                  },
                }}
                className={`image-copy-contrast group relative min-h-[330px] cursor-pointer overflow-hidden rounded-xl border outline-none transition-colors duration-500
                  ${
                    isActive
                      ? 'border-gold/50 lg:flex-[3.5]'
                      : 'border-white/10 lg:flex-1'
                  }`}
              >
                {/* IMAGE */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  animate={{
                    scale: isActive ? 1.06 : 1.01,
                    filter: isActive
                      ? 'brightness(.85)'
                      : 'brightness(.42) saturate(.7)',
                  }}
                  transition={{ duration: 0.8 }}
                />

                {/* overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061321] via-[#061321]/30 to-[#061321]/5" />

                <div
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isActive ? 'opacity-0' : 'opacity-100'
                  } bg-[#061321]/25`}
                />

                {/* Number */}
                <span className="absolute left-4 top-4 z-10 text-[9px] tracking-[2px] text-white/70">
                  0{i + 1}
                </span>

                {/* Arrow */}
                <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-500 group-hover:border-gold group-hover:text-gold">
                  <ArrowUpRight size={15} />
                </span>

                {/* Collapsed title */}
                {!isActive && (
                  <div className="absolute inset-0 hidden items-center justify-center lg:flex">
                    <span className="rotate-[-90deg] whitespace-nowrap font-editorial text-[24px] text-cream transition-colors duration-300 group-hover:text-gold">
                      {item.name}
                    </span>
                  </div>
                )}

                {/* Expanded content */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    {isActive && (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.35 }}
                      >
                        <span className="text-[9px] uppercase tracking-[2px] text-gold">
                          {item.tag}
                        </span>

                        <h3 className="mt-2 font-editorial text-2xl text-cream sm:text-3xl">
                          {item.title}
                        </h3>

                        <p className="mt-3 max-w-md text-xs leading-6 text-slate-300">
                          {item.desc}
                        </p>

                        <span className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-ink">
                          <ArrowUpRight size={15} />
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Active gold line */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[2px] bg-gold"
                  animate={{ width: isActive ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </motion.article>
            );
          })}
        </div>

        {/* Footer indicator */}
        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-[9px] tracking-[2px] text-slate-500">
            SELECT AN EXPERIENCE
          </span>

          <div className="flex items-center gap-2">
            {list.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Select experience ${i + 1}`}
                className={`h-[3px] transition-all duration-500 ${
                  active === i
                    ? 'w-8 bg-gold'
                    : 'w-3 bg-white/20 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <span className="font-editorial text-sm text-gold">
            0{active + 1} / 05
          </span>
        </div>
      </div>
    </section>
  );
}
