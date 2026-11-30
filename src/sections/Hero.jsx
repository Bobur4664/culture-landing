import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import GoldButton from '../components/GoldButton.jsx';
import { Link } from 'react-router-dom';

const DUR = 7;
const SLIDE_COPY = {
  UZ: [
    {
      label: 'Tanlovlar',
      place: 'O‘zbekiston · Respublika',
      title: 'Madaniyat va san’at tanlovlari — yagona',
      accent: 'platformada.',
      text: 'Milliy va xalqaro tanlovlar hamda madaniy tadbirlarni kashf eting. Arizalaringiz va natijalaringizni yagona kabinetda kuzating.'
    },
    {
      label: 'Tanlovlar',
      place: 'O‘zbekiston',
      title: 'Tanlovlar',
      accent: '',
      text: 'O‘zbekiston madaniy hayotidagi tanlovlar — iqtidor, ijod, mahorat va yutuqlar maydoni.'
    },
    {
      label: 'Nufuzli tanlovlar',
      place: 'Ariza topshirish',
      title: 'Nufuzli tanlovlar',
      accent: '',
      text: 'Xalqaro va respublika tanlovlarini toping, ariza yuboring va natijangizni tasdiqlang.'
    },

    {
      label: 'Tanlovlarni biz bilan tashkil eting!',
      place: 'Tanlov e’lon qilish',
      title: 'Tanlovlarni biz bilan tashkil eting!',
      accent: '',
      text: 'Platformada tanlov va madaniy tadbirlarni eʼlon qiling, arizalarni boshqaring va natijalarni ochiq taqdim eting.'
    },
  ],
  RU: [
    { label: 'Конкурсы', place: 'Узбекистан · Республика', title: 'Творческие конкурсы', accent: 'для каждого.', text: 'Участвуйте в конкурсах, демонстрируйте талант и открывайте новые возможности.' },
    { label: 'Направления', place: 'Музыка · Танец · Искусство', title: 'Выберите своё', accent: 'направление.', text: 'Инструментальное исполнение, национальный танец, сценическая речь, графика, иллюстрация и миниатюра.' },
    { label: 'Участие', place: 'Подача заявки', title: 'Первый шаг', accent: 'за вами.', text: 'Выберите конкурс, ознакомьтесь с условиями и отправьте заявку через платформу.' },
    { label: 'Организаторам', place: 'Публикация конкурса', title: 'Создайте конкурс', accent: 'на платформе.', text: 'Организаторы могут публиковать конкурсы и привлекать участников.' },
  ],
  EN: [
    { label: 'Contests', place: 'Uzbekistan · Nationwide', title: 'Creative contests', accent: 'for everyone.', text: 'Join contests, showcase your talent and discover new opportunities.' },
    { label: 'Categories', place: 'Music · Dance · Arts', title: 'Choose your', accent: 'discipline.', text: 'Instrumental performance, national dance, stage speech, graphics, book illustration and miniature art.' },
    { label: 'Participation', place: 'Application process', title: 'The first step', accent: 'is yours.', text: 'Choose a contest, review its requirements and submit your application through the platform.' },
    { label: 'Organizers', place: 'Publish a contest', title: 'Create a contest', accent: 'on the platform.', text: 'Organizers can announce contests and reach participants in one place.' },
  ]
};
const slides = [
  { image: '/assets/hero/slide-01-heritage.png' },
  { image: '/assets/hero/slide-02-crafts.png' },
  { image: '/assets/hero/slide-03-architecture.png' },
  { image: '/assets/hero/slide-04-performing-arts.png' },
];

/* harf-harf chiqadigan sarlavha */
const Chars = ({ text, cls = '', base }) => text.split(' ').map((w, wi) => (
  <span key={wi} className={`mr-[.22em] inline-block whitespace-nowrap ${cls}`}>
    {[...w].map((c, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[.1em] align-bottom">
        <motion.span className="inline-block" initial={{ y: '110%', rotate: 8 }} animate={{ y: 0, rotate: 0 }}
          transition={{ duration: .8, delay: base + wi * .12 + i * .025, ease: [.2, .7, .1, 1] }}>{c}</motion.span>
      </span>
    ))}
  </span>
));

/* magnit tugma */
function Magnetic({ children }) {
  const x = useMotionValue(0), y = useMotionValue(0), sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 });
  return <motion.div style={{ x: sx, y: sy }} className="inline-block"
    onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * .3); y.set((e.clientY - r.top - r.height / 2) * .4) }}
    onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>;
}

/* suzib yuruvchi oltin zarralar */
function Dust() {
  const dots = useMemo(() => Array.from({ length: 22 }, () => ({ l: Math.random() * 100, s: 2 + Math.random() * 3, d: 9 + Math.random() * 10, t: Math.random() * 8 })), []);
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
    {dots.map((d, i) => <motion.i key={i} className="absolute bottom-[-10px] rounded-full bg-gold blur-[1px]"
      style={{ left: `${d.l}%`, width: d.s, height: d.s }} animate={{ y: [0, -900], opacity: [0, .7, 0], x: [0, 20, -10] }}
      transition={{ duration: d.d, delay: d.t, repeat: Infinity, ease: 'linear' }} />)}
  </div>;
}

export default function Hero() {
  const ref = useRef(null);
  const [st, setSt] = useState({ cur: 0, prev: 0, o: '80% 50%' });
  const [paused, setPaused] = useState(false), [ready, setReady] = useState(false), [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') || 'EN' } catch { return 'EN' } });
  useEffect(() => { const h = e => setLang(e.detail || 'EN'); window.addEventListener('langchange', h); return () => window.removeEventListener('langchange', h) }, []);
  const copy = SLIDE_COPY[lang] || SLIDE_COPY.EN;
  const { cur, prev, o } = st;
  const s = { ...slides[cur], ...copy[cur] };

  const go = (i, origin = '80% 50%') => setSt(v => i === v.cur ? v : { cur: i, prev: v.cur, o: origin });
  const step = d => go((cur + d + slides.length) % slides.length);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgScale = useTransform(p, [0, 1], [1, 1.15]), cy = useTransform(p, [0, .7], [0, -60]), co = useTransform(p, [0, .4, .85], [1, 1, 0]);
  const mx = useMotionValue(0), my = useMotionValue(0), px = useSpring(mx, { stiffness: 40, damping: 18 }), py = useSpring(my, { stiffness: 40, damping: 18 });
  const nx = useTransform(px, v => v * 1.8);

  useEffect(() => { const t = setTimeout(() => setReady(true), 1700); return () => clearTimeout(t) }, []);
  useEffect(() => { if (paused) return; const t = setTimeout(() => step(1), DUR * 1000); return () => clearTimeout(t) }, [cur, paused]);
  const base = ready ? .1 : 1.5;

  return (
    <motion.section id="top" ref={ref} style={{ touchAction: 'pan-y' }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); mx.set(0); my.set(0) }}
      onMouseMove={e => { mx.set((e.clientX / innerWidth - .5) * -30); my.set((e.clientY / innerHeight - .5) * -18) }}
      onPanEnd={(_, i) => Math.abs(i.offset.x) > 90 && step(i.offset.x < 0 ? 1 : -1)}
      className="relative isolate h-[100svh] min-h-[720px] max-h-[1100px] overflow-hidden bg-[#061321]">

      {/* FON: yangi rasm eski rasm ustiga aylana (iris) bo'lib ochiladi */}
      <motion.div style={{ scale: bgScale, x: px, y: py }} className="absolute -inset-10 z-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${slides[prev].image}")` }} />
        <motion.div key={cur}
          initial={{ clipPath: `circle(0% at ${o})`, scale: 1.18 }}
          animate={{ clipPath: `circle(150% at ${o})`, scale: 1, transition: { clipPath: { duration: 1.5, ease: [.7, 0, .2, 1] }, scale: { duration: DUR + 1.5, ease: 'linear' } } }}
          className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${s.image}")` }} />
      </motion.div>

      {/* qoraytirish */}
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,rgba(3,12,22,.93)_0%,rgba(3,12,22,.6)_45%,rgba(3,12,22,.12)_100%)]" />
      <div className="absolute inset-0 z-[2] bg-[linear-gradient(0deg,#061321_0%,rgba(6,19,33,.5)_22%,transparent_55%,rgba(6,19,33,.4)_100%)]" />
      <Dust />

      {/* ulkan kontur raqam (bob raqami) */}
      <AnimatePresence mode="wait">
        <motion.span key={cur} style={{ x: nx }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }} transition={{ duration: .9 }}
          className="pointer-events-none absolute bottom-[-6vw] left-[2%] z-[3] select-none font-editorial text-[34vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,164,65,.22)]">
          0{cur + 1}
        </motion.span>
      </AnimatePresence>

      {/* MATN */}
      <motion.div style={{ y: cy, opacity: co }} className="relative z-10 mx-auto flex h-full w-[88%] max-w-[1400px] items-center pb-40 pt-24 lg:pb-24">
        <div className="max-w-[640px] lg:w-[54%]">
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3 }}
            className="mb-7 flex items-center gap-3 text-[10px] uppercase tracking-[3px] text-gold">
            <span className="h-px w-8 bg-gold" />MILLIY TANLOVLAR · PLATFORMASI
          </motion.p>
          <AnimatePresence mode="wait">
            <motion.div key={cur} exit={{ opacity: 0, y: -20, transition: { duration: .3 } }}>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: base }} className="mb-4 text-[11px] tracking-[2px] text-white/55">
              </motion.p>
              <h1 className="font-editorial text-[clamp(42px,6.6vw,104px)] font-light leading-[.95] tracking-[-.045em] text-cream">
                <span className="block"><Chars text={s.title} base={base} /></span>
                <span className="block"><Chars text={s.accent} cls="italic text-gold" base={base + .3} /></span>
              </h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: base + .9 }}
                className="mt-6 max-w-[440px] text-[13px] leading-8 text-slate-300 sm:text-sm">{s.text}</motion.p>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: base + 1.1 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                {cur === 3 ? (
                  <>
                    <Link
                      to="/organizer/login"
                      className="flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-medium text-[#0E3A8A] shadow-lg transition hover:scale-105"
                    >
                      <svg
                        width="18"
                        height="18"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4.418 0-8 2.239-8 5h16c0-2.761-3.582-5-8-5z"
                        />
                      </svg>

                      Tashkilotchi kabinetiga kirish
                      <ArrowUpRight size={18} />
                    </Link>

                    <a
                      href="#how-it-works"
                      className="flex items-center gap-3 rounded-full border border-white/50 px-8 py-4 text-sm text-white transition hover:border-gold hover:text-gold"
                    >
                      Jarayon qanday ishlaydi?
                    </a>
                  </>
                ) : (
                  <>
                    <Magnetic>
                      <GoldButton href="#about">
                        Ijod yo‘lingizni boshlang
                      </GoldButton>
                    </Magnetic>

                    <a
                      href="#activities"
                      className="rounded-full border border-white/25 px-6 py-3 text-sm text-white transition hover:border-gold hover:text-gold"
                    >
                      Tanlovlarni ko‘rish
                    </a>

                    <a
                      href="#platform"
                      className="rounded-full border border-white/25 px-6 py-3 text-sm text-white transition hover:border-gold hover:text-gold"
                    >
                      Platforma haqida
                    </a>
                  </>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* VERTIKAL KENGAYUVCHI PANELLAR */}
      {/* VERTIKAL KENGAYUVCHI PANELLAR */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.9, duration: 1, ease: [0.2, 0.7, 0.1, 1] }}
        className="absolute inset-x-[6%] bottom-16 z-20 flex h-24 gap-2 lg:inset-x-auto lg:bottom-auto lg:right-[5%] lg:top-1/2 lg:h-[62vh] lg:w-[40%] lg:-translate-y-1/2 lg:gap-3"
      >
        {slides.map((sl, i) => {
          const on = i === cur;
          const slideCopy = copy[i] || copy[0];
          const label = slideCopy?.label || `Slide ${i + 1}`;
          const place = slideCopy?.place || '';

          return (
            <motion.button
              key={sl.image}
              onClick={(e) =>
                go(
                  i,
                  `${(e.clientX / innerWidth) * 100}% ${(e.clientY / innerHeight) * 100}%`
                )}
              aria-label={label}
              animate={{ flexGrow: on ? 5 : 1 }}
              transition={{ type: 'spring', stiffness: 140, damping: 20 }}
              style={{ flexBasis: 0 }}
              className={`group relative min-w-0 overflow-hidden rounded-2xl border text-left ${on ? 'border-gold/70' : 'border-white/15'
                }`}
            >
              <img
                src={sl.image}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover transition duration-700 ${on
                  ? 'scale-105'
                  : 'scale-100 brightness-50 group-hover:brightness-75'
                  }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />

              <span className="absolute left-3 top-3 font-editorial text-xs text-gold">
                0{i + 1}
              </span>

              {!on && (
                <span className="absolute bottom-3 left-3 hidden text-[10px] tracking-[3px] text-white/80 [writing-mode:vertical-rl] lg:block rotate-180">
                  {String(label).toUpperCase()}
                </span>
              )}

              {on && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="absolute inset-x-0 bottom-0 p-3 lg:p-5"
                >
                  <p className="font-editorial text-base text-cream lg:text-2xl">
                    {label}
                  </p>

                  <p className="mt-1 hidden text-[11px] text-slate-300 lg:block">
                    {place}
                  </p>
                </motion.div>
              )}

              {on && (
                <motion.i
                  key={cur + String(paused)}
                  initial={{ scaleX: paused ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused ? 0 : DUR, ease: 'linear' }}
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold"
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* chap pastki boshqaruv */}
      <div className="absolute bottom-8 left-[6%] z-30 hidden items-center gap-4 lg:flex">
        <button onClick={() => step(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:bg-gold hover:text-ink"><ChevronLeft size={17} /></button>
        <button onClick={() => step(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:bg-gold hover:text-ink"><ChevronRight size={17} /></button>
        <span className="ml-2 flex items-center gap-2 text-[9px] tracking-[3px] text-white/40"><ArrowDown size={12} className="animate-bounce text-gold" />KO‘PROQ KASHF ETING</span>
      </div>
    </motion.section>
  );
}
