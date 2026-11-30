
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const chapters = [
  {
    year: 'BEFORE 4TH CENTURY',
    title: 'Ancient Era',
    description:
      'The first chapters of civilization along the Silk Road. A world of ancient cities, trade, ideas and cultural exchange.',
    image: '/assets/museum.jpg',
    number: '01',
  },
  {
    year: 'IV — IX CENTURY',
    title: 'Early Medieval',
    description:
      'Ideas, trade and knowledge crossing cultures. Central Asia becomes a meeting point of civilizations and discovery.',
    image: '/assets/pottery.jpg',
    number: '02',
  },
  {
    year: 'XIV — XV CENTURY',
    title: 'Timurid Renaissance',
    description:
      'A golden age of architecture, science, mathematics, literature and extraordinary artistic achievements.',
    image: '/assets/hero.jpg',
    number: '03',
  },
  {
    year: 'XVI — XIX CENTURY',
    title: 'Khanates Period',
    description:
      'Craft, poetry, architecture and traditions flourishing in the historic cities of Khiva, Bukhara and Kokand.',
    image: '/assets/dance.jpg',
    number: '04',
  },
  {
    year: 'XX — XXI CENTURY',
    title: 'Modern Uzbekistan',
    description:
      'Culture continues to evolve — preserving its roots while embracing new creative voices, ideas and possibilities.',
    image: '/assets/cinema.jpg',
    number: '05',
  },
];

export default function HeritageJourney() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  return (
    <section
      ref={sectionRef}
      id="heritage"
      className="relative h-[400vh] bg-[#061321]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">

        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(198,145,52,0.09),transparent_60%)]" />

        {/* Header */}
        <div className="relative z-10 mx-auto mb-12 w-[90%] max-w-[1500px] md:mb-16">
          <div className="mb-6 flex items-center gap-3 text-[9px] uppercase tracking-[3px] text-[#d9a441]">
            <span className="h-px w-9 bg-[#d9a441]" />
            Our heritage journey
          </div>

          <h2 className="max-w-[1000px] font-editorial text-[clamp(36px,5.8vw,88px)] leading-[1.04] tracking-[-0.04em] text-[#f5f0e7]">
            From Ancient Civilizations
            <br />
            <span className="italic text-[#d9a441]">
              to Modern Creativity
            </span>
          </h2>
        </div>

        {/* Horizontal timeline */}
        <motion.div
          style={{ x }}
          className="relative flex w-max gap-5 pl-[5vw] pr-[20vw]"
        >
          {chapters.map((chapter, index) => (
            <article
              key={chapter.number}
              className="image-copy-contrast group relative h-[420px] w-[72vw] max-w-[780px] shrink-0 overflow-hidden rounded-2xl border border-white/10 md:h-[440px] md:w-[60vw]"
            >
              <img
                src={chapter.image}
                alt={chapter.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#04101b]/95 via-[#04101b]/65 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04101b]/90 via-transparent to-[#04101b]/10" />

              <div className="absolute left-6 top-6 flex items-center gap-3 md:left-10 md:top-10">
                <span className="text-[10px] tracking-[3px] text-[#d9a441]">
                  {chapter.number}
                </span>
                <span className="h-px w-8 bg-[#d9a441]/50" />
                <span className="text-[9px] tracking-[2px] text-white/60">
                  {chapter.year}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 max-w-[580px] p-6 md:p-10">
                <h3 className="font-editorial text-[clamp(30px,4vw,58px)] leading-[1.05] text-[#f5f0e7]">
                  {chapter.title}
                </h3>

                <p className="mt-5 max-w-[430px] text-xs leading-7 text-white/65 md:text-sm md:leading-8">
                  {chapter.description}
                </p>

                <div className="mt-7 flex items-center gap-3 text-[9px] uppercase tracking-[2px] text-[#d9a441]">
                  Uzbekistan cultural heritage
                  <ArrowUpRight size={13} />
                </div>
              </div>

              <div className="absolute bottom-6 right-6 font-editorial text-5xl text-white/10 md:bottom-10 md:right-10 md:text-7xl">
                {chapter.number}
              </div>
            </article>
          ))}
        </motion.div>

        {/* Progress indicator */}
        <div className="absolute bottom-7 left-[5%] right-[5%] flex items-center gap-4">
          <span className="text-[9px] tracking-[2px] text-[#d9a441]">01</span>

          <div className="relative h-px flex-1 bg-white/10">
            <motion.div
              className="absolute left-0 top-0 h-px w-full origin-left bg-[#d9a441]"
              style={{ scaleX: scrollYProgress }}
            />
          </div>

          <span className="text-[9px] tracking-[2px] text-white/35">05</span>
        </div>
      </div>
    </section>
  );
}
