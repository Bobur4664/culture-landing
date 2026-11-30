import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, animate, useMotionValue, useMotionTemplate, useTransform, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, Menu, X, Search, Languages, Sun, Moon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Brand from './Brand';

/* Menyu havolalariga mos preview rasmlari. */
const PICS = [
  '/assets/contest-voice-microphone.jpg', // Ministry contests
  '/assets/menu/timeline-ancient.png',    // Cultural heritage
  '/assets/menu/activities.jpg',          // Organizers
  '/assets/museum.jpg',                   // About the Ministry
  '/assets/dance.jpg',                    // Arts and culture
  '/assets/hero.jpg',                     // Prestigious contests
  '/assets/pottery.jpg',                  // Contact
  '/assets/cinema.jpg',                   // News
  '/assets/news-conditions-book.webp',     // Results
];

const NAV = {
  EN: [
    { label: 'Ministry', links: [['About us', 'Our mission and vision', '/about'], ['Contests', 'National creative contests', '/contests'], ['Cultural Heritage', 'History and identity', '/heritage'], ['For Organizers', 'Publish a contest on the platform', '/organizers']] },
    { label: 'Activities', links: [['Arts & Culture', 'Creative directions', '/activities'], ['Prestigious Contests', 'Recognized contests and opportunities', '/prestigious-contests']] },
    { label: 'Discover', links: [['Contact', 'Get in touch with us', '/contact'], ['News', 'Latest announcements', '/news'], ['Results', 'Winners and platform results', '/results']] },
  ],
  UZ: [
    { label: 'Vazirlik', links: [['Biz haqimizda', 'Maqsad va vazifalarimiz', '/about'], ['Tanlovlar', 'Milliy tanlovlarda ishtirok eting', '/contests'], ['Madaniy meros', 'Tariximiz va o‘zligimiz', '/heritage'], ['Tashkilotchilar uchun', 'Platformada tanlov e’lon qiling', '/organizers']] },
    { label: 'Faoliyat', links: [['San’at va madaniyat', 'Ijodiy yo‘nalishlar', '/activities'], ['Nufuzli tanlovlar', 'E’tirof etilgan tanlov va imkoniyatlar', '/prestigious-contests']] },
    { label: 'Kashf etish', links: [['Aloqa', 'Biz bilan bog‘laning', '/contact'], ['Yangiliklar', 'So‘nggi xabarlar', '/news'], ['Natijalar', 'G‘oliblar va platforma natijalari', '/results']] },
  ],
  RU: [
    { label: 'Министерство', links: [['О нас', 'Наша миссия и цели', '/about'], ['Конкурсы', 'Национальные творческие конкурсы', '/contests'], ['Культурное наследие', 'История и идентичность', '/heritage'], ['Организаторам', 'Опубликуйте конкурс на платформе', '/organizers']] },
    { label: 'Деятельность', links: [['Искусство и культура', 'Творческие направления', '/activities'], ['Престижные конкурсы', 'Признанные конкурсы и возможности', '/prestigious-contests']] },
    { label: 'Открыть', links: [['Контакты', 'Свяжитесь с нами', '/contact'], ['Новости', 'Последние новости', '/news'], ['Результаты', 'Победители и результаты платформы', '/results']] },
  ],
};
const TEXT = {
  EN: { contact: 'Contact us', menu: 'Menu', search: 'Search', close: 'Close' },
  UZ: { contact: 'Bog‘lanish', menu: 'Menyu', search: 'Qidiruv', close: 'Yopish' },
  RU: { contact: 'Связаться', menu: 'Меню', search: 'Поиск', close: 'Закрыть' },
};
const LANGS = ['EN', 'UZ', 'RU'], IDX = { EN: 0, UZ: 1, RU: 2 };
const FLAG = { EN: '🇬🇧 English', UZ: '🇺🇿 O‘zbekcha', RU: '🇷🇺 Русский' };

/* route lar — active highlight uchun */
const SECTIONS = [
  ['/', ['Home', 'Bosh sahifa', 'Главная']],
  ['/about', ['About', 'Vazirlik', 'О нас']],
  ['/contests', ['Contests', 'Tanlovlar', 'Конкурсы']],
  ['/prestigious-contests', ['Prestigious contests', 'Nufuzli tanlovlar', 'Престижные конкурсы']],
  ['/heritage', ['Heritage', 'Meros', 'Наследие']],
  ['/activities', ['Activities', 'Faoliyat', 'Деятельность']],
  ['/events', ['Events', 'Tadbirlar', 'События']],
  ['/news', ['News', 'Yangiliklar', 'Новости']],
  ['/contact', ['Contact', 'Aloqa', 'Контакты']],
  ['/organizers', ['For organizers', 'Tashkilotchilar uchun', 'Организаторам']],
  ['/results', ['Results', 'Natijalar', 'Результаты']],
];

const list = { open: { transition: { staggerChildren: .05, delayChildren: .3 } }, closed: { transition: { staggerChildren: .015, staggerDirection: -1 } } };
const item = { open: { opacity: 1, y: 0, transition: { duration: .55, ease: [.2, .7, .1, 1] } }, closed: { opacity: 0, y: 22, transition: { duration: .2 } } };

export default function Header({ openSearch }) {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('lang') || 'UZ' } catch { return 'UZ' } });
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' } });
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme) } catch { } }, [theme]);

  const [open, setOpen] = useState(false), [shrunk, setShrunk] = useState(false), [pv, setPv] = useState(0);
  const nav = NAV[lang], t = TEXT[lang], li = IDX[lang];
  const links = nav.flatMap(g => g.links);

  const location = useLocation();
  const navigate = useNavigate();
  const active = location.pathname;

  /* ---- ochilish progressi (0 = kapsula, 1 = to'liq panel) ---- */
  const p = useMotionValue(0), L = useMotionValue(0), B = useMotionValue(0), R = useTransform(p, [0, 1], [30, 32]);
  const ix = useTransform([p, L], ([a, b]) => b * (1 - a)), ib = useTransform([p, B], ([a, b]) => b * (1 - a));
  const clip = useMotionTemplate`inset(0px ${ix}px ${ib}px ${ix}px round ${R}px)`;
  const capOp = useTransform(p, [0, .3], [1, 0]), barOp = useTransform(p, [.4, .8], [0, 1]);
  const capEv = useTransform(p, v => v > .15 ? 'none' : 'auto'), panEv = useTransform(p, v => v > .05 ? 'auto' : 'none'), vis = useTransform(p, v => v < .002 ? 'hidden' : 'visible');
  const capBorder = useTransform(p, [0, .3], ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)']);
  useEffect(() => { const c = animate(p, open ? 1 : 0, { duration: open ? .8 : .62, ease: open ? [.76, 0, .24, 1] : [.65, 0, .35, 1] }); return () => c.stop() }, [open]);

  /* kapsula o'lchamlariga moslab clip-path hisoblash */
  const panelRef = useRef(null), capRef = useRef(null);
  useLayoutEffect(() => {
    const m = () => { const P = panelRef.current, C = capRef.current; if (!P || !C) return; L.set(Math.max(0, (P.offsetWidth - C.offsetWidth) / 2)); B.set(Math.max(0, P.offsetHeight - C.offsetHeight)) };
    m(); const ro = new ResizeObserver(m); ro.observe(panelRef.current); ro.observe(capRef.current); addEventListener('resize', m);
    return () => { ro.disconnect(); removeEventListener('resize', m) };
  }, []);

  const { scrollY, scrollYProgress } = useScroll(), ring = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollY, 'change', v => setShrunk(v > 80));

  const changeLang = useCallback(c => { setLang(c); try { localStorage.setItem('lang', c) } catch { } document.documentElement.lang = c.toLowerCase(); dispatchEvent(new CustomEvent('langchange', { detail: c })) }, []);
  useEffect(() => { const k = e => { if (e.key === 'Escape') setOpen(false) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; if (open) setPv(0); return () => { document.body.style.overflow = '' } }, [open]);

  /* Link bosilganda panelni yopish va route ga o'tish */
  const goto = (e, to) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      if (/^https?:\/\//i.test(to)) window.location.assign(to);
      else navigate(to);
    }, 520);
  };

  const label = (SECTIONS.find(([to]) => to === active) || SECTIONS[0])[1][li];
  const cur = links[pv];

  return (<>
    {/* orqa fon */}
    <motion.button aria-label={t.close} onClick={() => setOpen(false)} initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: .5 }}
      style={{ pointerEvents: open ? 'auto' : 'none' }} className="fixed inset-0 z-[90] cursor-default bg-[#020912]/80 backdrop-blur-md" />

    <div className="pointer-events-none fixed inset-x-0 top-3 z-[100] flex justify-center px-3 sm:top-5">
      <motion.div initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .8, delay: 1.4, ease: [.2, .7, .1, 1] }}
        className="relative w-[min(1120px,100%)] [filter:drop-shadow(0_24px_50px_rgba(0,0,0,.55))]">

        {/* ===== PANEL: kapsula shaklidan kengayadi ===== */}
        <motion.div ref={panelRef} aria-hidden={!open} style={{ clipPath: clip, WebkitClipPath: clip, pointerEvents: panEv, visibility: vis }}
          className="relative max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-[32px] border border-white/[.12] bg-[#061321]/[.97]">
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_-10%,rgba(217,164,65,.16),transparent_60%)]" />

          <motion.div style={{ opacity: barOp }} className="relative flex h-14 items-center justify-between px-3 sm:px-5">
            <Brand compact />
            <button onClick={() => setOpen(false)} aria-label={t.close} className="group flex items-center gap-2 rounded-full border border-white/12 py-2 pl-4 pr-2 text-[10px] text-white/70 transition hover:border-[#d9a441]/60 hover:text-[#d9a441]">
              {t.close}<span className="grid size-7 place-items-center rounded-full bg-[#d9a441] text-[#061321] transition-transform duration-500 group-hover:rotate-90"><X size={14} /></span>
            </button>
          </motion.div>

          <motion.div variants={list} initial={false} animate={open ? 'open' : 'closed'} className="relative grid gap-8 p-5 pt-3 sm:p-8 sm:pt-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="space-y-6">
              {nav.map((g, gi) => {
                const offset = nav.slice(0, gi).reduce((count, group) => count + group.links.length, 0);
                return (
                <div key={g.label}>
                  <motion.p variants={item} className="mb-1 flex items-center gap-3 text-[9px] tracking-[3px] text-[#d9a441]"><span className="h-px w-6 bg-[#d9a441]/70" />{g.label.toUpperCase()}</motion.p>
                  {g.links.map(([title, , to], i) => {
                    const n = offset + i; return (
                      <motion.div key={to + title} variants={item}>
                        <Link to={to} tabIndex={open ? 0 : -1} onClick={e => goto(e, to)} onMouseEnter={() => setPv(n)} onFocus={() => setPv(n)}
                          className="group flex items-baseline justify-between gap-4 border-b border-white/[.07] py-2.5">
                          <span className="flex items-baseline gap-4"><small className={`w-5 font-sans text-[10px] transition-colors ${pv === n ? 'text-[#d9a441]' : 'text-white/25'}`}>0{n + 1}</small>
                          <span className={`font-editorial text-[clamp(19px,2.2vw,30px)] leading-tight transition-all duration-300 group-hover:translate-x-2 ${pv === n ? 'text-[#d9a441]' : 'text-cream/70'}`}>{title}</span></span>
                          <ArrowUpRight size={18} className="shrink-0 -translate-x-2 text-[#d9a441] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      </motion.div>);
                  })}
                </div>);
              })}
            </div>

            <div className="flex flex-col gap-4">
              {/* har bir havola uchun alohida rasm */}
              <motion.div variants={item} className="relative hidden h-[320px] overflow-hidden rounded-2xl border border-white/10 lg:block">
                {PICS.map((src, n) => (
                  <motion.img key={src} src={src} alt="" loading={n===pv?'eager':'lazy'} decoding="async" initial={false}
                    animate={{ opacity: pv === n ? 1 : 0, scale: pv === n ? 1 : 1.14, filter: pv === n ? 'blur(0px)' : 'blur(6px)' }} transition={{ duration: .8, ease: [.2, .7, .1, 1] }}
                    className="absolute inset-0 size-full object-cover" />))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061321] via-[#061321]/15 to-transparent" />
                <span className="absolute right-4 top-4 font-editorial text-5xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(245,240,231,.5)]">0{pv + 1}</span>
                <motion.div key={pv + lang} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }} className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-editorial text-2xl text-cream">{cur[0]}</p><p className="mt-1 text-[11px] text-slate-300">{cur[1]}</p>
                </motion.div>
              </motion.div>

              <motion.div variants={item} className="relative flex rounded-full border border-white/10 bg-white/[.03] p-1">
                {LANGS.map(c => (<button key={c} onClick={() => changeLang(c)} className={`relative flex-1 rounded-full py-2.5 text-[10px] transition ${lang === c ? 'text-[#061321]' : 'text-white/55 hover:text-white'}`}>
                  {lang === c && <motion.span layoutId="lang-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} className="absolute inset-0 rounded-full bg-[#d9a441]" />}<span className="relative">{FLAG[c]}</span></button>))}
              </motion.div>

              <motion.div variants={item} className="flex gap-2">
                {openSearch && <button onClick={() => { setOpen(false); setTimeout(openSearch, 650) }} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/12 text-[11px] text-white/70 transition hover:border-[#d9a441]/60 hover:text-[#d9a441]"><Search size={14} />{t.search}</button>}
                <Link to="/contact" onClick={e => goto(e, '/contact')} className="group relative flex h-12 flex-[1.4] items-center justify-center gap-2 overflow-hidden rounded-full bg-[#d9a441] text-[11px] font-medium text-[#061321]">
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/45 transition-all duration-700 group-hover:left-[130%]" />
                  <span className="relative flex items-center gap-2">{t.contact}<ArrowUpRight size={14} /></span></Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* ===== KAPSULA (yopiq holat) ===== */}
        <motion.div ref={capRef} style={{ opacity: capOp, pointerEvents: capEv, borderColor: capBorder }}
          className="site-header-capsule absolute left-1/2 top-0 z-10 flex -translate-x-1/2 items-center gap-2 rounded-[30px] border p-2">
          <Link to="/" onClick={e => goto(e, '/')} aria-label="Home" className="group grid size-10 shrink-0 place-items-center rounded-full border border-[#d9a441]/60 text-[#d9a441] transition hover:bg-[#d9a441] hover:text-[#061321]">
            <span className="text-center leading-none"><span className="block text-[7px] transition-transform duration-500 group-hover:rotate-180">✦</span><b className="block text-[10px]">UZ</b></span>
          </Link>
          <div className="relative mx-1 h-5 min-w-[96px] overflow-hidden text-[11px] sm:mx-3 sm:min-w-[124px]" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={label} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: .35, ease: [.2, .7, .1, 1] }} className="absolute inset-0 flex items-center gap-2 whitespace-nowrap text-cream"><i className="size-1.5 rounded-full bg-[#d9a441]" />{label}</motion.span>
            </AnimatePresence>
          </div>
          {!shrunk && openSearch && <button onClick={openSearch} aria-label={t.search} className="hidden size-10 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-[#d9a441] sm:grid"><Search size={15} /></button>}
          <button onClick={() => setTheme(v => v === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme" className="grid size-10 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-[#d9a441]"><Sun size={14} className={theme === 'light' ? 'hidden' : 'block'} /><Moon size={14} className={theme === 'light' ? 'block' : 'hidden'} /></button>
          <button onClick={() => changeLang(LANGS[(LANGS.indexOf(lang) + 1) % 3])} aria-label="Language" className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[10px] text-white/70 transition hover:bg-white/10 hover:text-[#d9a441]"><Languages size={13} className="text-[#d9a441]" />{lang}</button>
          <button onClick={() => setOpen(true)} aria-expanded={open} aria-label={t.menu} className="relative grid size-10 shrink-0 place-items-center rounded-full bg-[#d9a441] text-[#061321] transition hover:scale-105">
            <svg viewBox="0 0 40 40" className="pointer-events-none absolute -inset-[3px] size-[46px] -rotate-90"><motion.circle cx="20" cy="20" r="19" fill="none" stroke="#f5f0e7" strokeWidth="1.5" strokeLinecap="round" style={{ pathLength: ring }} opacity=".85" /></svg>
            <Menu size={16} />
          </button>
        </motion.div>
      </motion.div>
    </div>
  </>);
}
