import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownWideNarrow, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  Clock3, Heart, MapPin, Mic2, Music2, Palette, Search, SlidersHorizontal,
  Sparkles, Theater, Users, X, BookOpen, RotateCcw, Info, Trophy,
} from 'lucide-react';
import { directions } from '../data/content.js';

const categories = ['Barchasi', 'Vokal', 'Raqs', 'Milliy cholg‘ular', 'Askiya', 'Tasviriy san’at', 'Adabiy ijod', 'Teatr', 'Meros', 'Sahna san’ati', 'Hunarmandchilik'];
const statuses = ['Barchasi', 'Qabul ochiq', 'Ovoz berish', 'Baholanmoqda'];
const regions = ['Barchasi', 'O‘zbekiston bo‘ylab', 'Samarqand', 'Toshkent', 'Farg‘ona', 'Buxoro', 'Namangan', 'Andijon'];
const categoryIcon = (category, size = 14) => {
  if (category === 'Vokal') return <Mic2 size={size} />;
  if (['Raqs', 'Askiya', 'Teatr'].includes(category)) return <Theater size={size} />;
  if (category.includes('cholg')) return <Music2 size={size} />;
  if (category.includes('san’at')) return <Palette size={size} />;
  if (category.includes('Adabiy')) return <BookOpen size={size} />;
  return <Sparkles size={size} />;
};
const parseAge = (value) => {
  const [min = 0, max = min] = value.split(/[–-]/).map((part) => Number.parseInt(part, 10));
  return { min, max };
};
const getDate = (item) => new Date(item.dateISO);
const dateLabel = (date) => {
  const lang = (() => { try { return localStorage.getItem('lang') || 'UZ'; } catch { return 'UZ'; } })();
  const months = {
    UZ: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'],
    EN: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    RU: ['янв.', 'февр.', 'мар.', 'апр.', 'май', 'июнь', 'июль', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
  };
  return `${date.getDate()} ${months[lang]?.[date.getMonth()] || months.UZ[date.getMonth()]} ${date.getFullYear()}`;
};

const initialFilters = { category: 'Barchasi', region: 'Barchasi', coverage: 'Barchasi', prestige: 'Barchasi', year: 'Barchasi', evaluation: 'Barchasi', format: 'Barchasi', payment: 'Barchasi', age: '' };

function FilterSelect({ label, value, onChange, options }) {
  return <label className="block"><span className="mb-1.5 block text-[10px] font-medium text-white/55">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-lg border border-white/10 bg-[#0a1b2b] px-3 py-2.5 text-[11px] text-cream outline-none transition focus:border-gold/55">{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}

function ContestCard({ item, index, favorite, onFavorite, onDetails }) {
  const date = getDate(item);
  return <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -2 }} transition={{ duration: .32, delay: Math.min(index * .025, .15) }} className="group flex min-h-[156px] overflow-hidden rounded-xl border border-white/[.1] bg-[#091a29] transition-colors duration-300 hover:border-gold/40 hover:bg-[#0b1d2d]">
    <a href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.title} tanlovini ochish`} style={{ width: 100, minWidth: 100 }} className="relative block shrink-0 overflow-hidden sm:w-[112px]">
        <img src={item.img} alt={item.alt} loading="lazy" decoding="async" style={{ objectPosition: item.imagePosition || 'center' }} className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
    </a>
    <div className="flex min-w-0 flex-1 flex-col p-3">
      <div className="flex items-start justify-between gap-2">
        <span className="inline-flex max-w-[calc(100%-56px)] items-center gap-1.5 truncate rounded-full border border-gold/20 bg-gold/[.07] px-2 py-1 text-[9px] text-gold">{categoryIcon(item.category, 11)}<span className="truncate">{item.category}</span></span>
        <div className="flex shrink-0 gap-1">
          <button type="button" aria-label={favorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'} aria-pressed={favorite} onClick={() => onFavorite(item.title)} className={`grid size-7 place-items-center rounded-full border transition ${favorite ? 'border-gold/50 bg-gold/10 text-gold' : 'border-white/10 text-white/45 hover:border-gold/50 hover:text-gold'}`}><Heart size={13} fill={favorite ? 'currentColor' : 'none'} /></button>
          <button type="button" aria-label={`${item.title} haqida batafsil`} onClick={() => onDetails(item)} className="grid size-7 place-items-center rounded-full border border-white/10 text-white/45 transition hover:border-gold/50 hover:text-gold"><Info size={13} /></button>
        </div>
      </div>
      <button type="button" onClick={() => onDetails(item)} className="mt-1.5 line-clamp-2 text-left font-editorial text-[18px] leading-[1.15] text-cream transition group-hover:text-gold">{item.title}</button>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] leading-4 text-white/60"><span className="flex items-center gap-1"><CalendarDays size={11} className="shrink-0 text-gold/80" />{dateLabel(date)}</span><span className="flex items-center gap-1"><Users size={11} className="shrink-0" />{item.age} yosh</span></div>
      <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 text-[10px] leading-4 text-white/55"><span className="flex shrink-0 items-center gap-1"><Clock3 size={11} className="text-gold/75" />{item.format}</span><span aria-hidden>·</span><span className="flex min-w-0 items-center gap-1"><MapPin size={11} className="shrink-0" /><span>{item.region}</span></span></div>
      <div className="mt-auto flex gap-1.5 pt-2">
        <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-gold px-3 text-[9px] font-semibold text-ink transition hover:bg-cream">Ishtirok etish<ArrowRight size={11} /></a>
        <button type="button" onClick={() => onDetails(item)} className="inline-flex min-h-8 items-center gap-1 rounded-full border border-white/10 px-3 text-[9px] text-white/65 transition hover:border-gold/45 hover:text-gold">Batafsil<Info size={11} /></button>
      </div>
    </div>
  </motion.article>;
}

export default function ContestsPage() {
  const chipsRef = useRef(null);
  const autoplayPauseUntil = useRef(0);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [status, setStatus] = useState('Barchasi');
  const [sort, setSort] = useState('Muddat yaqin');
  const [page, setPage] = useState(1);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [draft, setDraft] = useState(initialFilters);
  const [applied, setApplied] = useState(initialFilters);
  const [detail, setDetail] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('milliy-contest-favorites') || '{}'); } catch { return {}; }
  });

  useEffect(() => {
    const rail = chipsRef.current;
    if (!rail || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let movement = 0;
    const timer = window.setInterval(() => {
      if (performance.now() > autoplayPauseUntil.current && !rail.matches(':hover') && !rail.contains(document.activeElement)) {
        const end = rail.scrollWidth - rail.clientWidth;
        if (end > 0) {
          movement += 0.6;
          if (movement >= 1) {
            const pixels = Math.floor(movement);
            movement -= pixels;
            if (rail.scrollLeft >= end - 1) {
              rail.scrollTo({ left: 0, behavior: 'smooth' });
              autoplayPauseUntil.current = performance.now() + 900;
            } else rail.scrollLeft += pixels;
          }
        }
      }
    }, 30);
    const pause = () => { autoplayPauseUntil.current = performance.now() + 4500; };
    rail.addEventListener('pointerdown', pause);
    rail.addEventListener('wheel', pause, { passive: true });
    rail.addEventListener('focusin', pause);
    return () => {
      window.clearInterval(timer);
      rail.removeEventListener('pointerdown', pause);
      rail.removeEventListener('wheel', pause);
      rail.removeEventListener('focusin', pause);
    };
  }, []);

  const years = useMemo(() => ['Barchasi', ...new Set(directions.map((item) => String(getDate(item).getFullYear())))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('uz');
    return directions
      .filter((item) => category === 'Barchasi' || item.category === category)
      .filter((item) => applied.category === 'Barchasi' || item.category === applied.category)
      .filter((item) => status === 'Barchasi' || item.status === status)
      .filter((item) => applied.region === 'Barchasi' || item.region === applied.region)
      .filter((item) => applied.coverage === 'Barchasi' || item.coverage === applied.coverage)
      .filter((item) => applied.prestige === 'Barchasi' || item.prestige === applied.prestige)
      .filter((item) => applied.year === 'Barchasi' || String(getDate(item).getFullYear()) === applied.year)
      .filter((item) => applied.evaluation === 'Barchasi' || (applied.evaluation === 'Tavsifida qayd etilgan' && item.evaluation))
      .filter((item) => applied.format === 'Barchasi' || item.format === applied.format)
      .filter((item) => applied.payment === 'Barchasi' || item.payment === applied.payment)
      .filter((item) => !applied.age || (() => { const { min, max } = parseAge(item.age); const age = Number(applied.age); return min <= age && max >= age; })())
      .filter((item) => !q || [item.title, item.category, item.detail, item.format].some((text) => text.toLocaleLowerCase('uz').includes(q)))
      .sort((a, b) => sort === 'A–Z' ? a.title.localeCompare(b.title, 'uz') : getDate(a) - getDate(b));
  }, [query, category, status, applied, sort]);
  const pageSize = 10;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  const updateDraft = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const clearFilters = () => { setQuery(''); setCategory('Barchasi'); setStatus('Barchasi'); setSort('Muddat yaqin'); setDraft(initialFilters); setApplied(initialFilters); setPage(1); };
  const toggleFavorite = (title) => setFavorites((previous) => {
    const next = { ...previous, [title]: !previous[title] };
    try { localStorage.setItem('milliy-contest-favorites', JSON.stringify(next)); } catch { /* storage may be unavailable */ }
    return next;
  });

  const filterChips = [
    ...categories.map((name) => ({ name, icon: name === 'Barchasi' ? <SlidersHorizontal size={12} /> : categoryIcon(name, 12), type: 'category' })),
    ...statuses.slice(1).map((name) => ({ name, icon: name === 'Qabul ochiq' ? <CalendarDays size={12} /> : name === 'Ovoz berish' ? <Users size={12} /> : <Trophy size={12} />, type: 'status' })),
  ];
  const changeChip = (chip) => {
    if (chip.type === 'category') { setCategory(chip.name); updateDraft('category', chip.name); setApplied((current) => ({ ...current, category: chip.name })); }
    else setStatus((current) => current === chip.name ? 'Barchasi' : chip.name);
    setPage(1);
  };

  return (
    <main className="contests-page relative isolate min-h-screen overflow-hidden bg-ink text-cream">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(ellipse_at_55%_0%,rgba(217,164,65,.09),transparent_65%)]" />
      <div className="mx-auto w-[92%] max-w-[1360px] pb-20 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-2 flex items-center gap-2 text-[8px] uppercase tracking-[.27em] text-gold"><span className="h-px w-6 bg-gold/70" />Tanlovlar katalogi</p><h1 className="font-editorial text-[clamp(34px,4vw,54px)] leading-none tracking-[-.04em]">Arizalar qabul <em className="text-gold">qilinmoqda.</em></h1><p className="mt-2 text-[10px] text-white/45 sm:text-[11px]">Tanlovni toping, shartlarini ko‘ring va ishtirok eting.</p></div>
          <label className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.035] px-3.5 py-3 transition focus-within:border-gold/50 sm:max-w-[350px]"><Search size={14} className="shrink-0 text-gold" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Nomi, yo‘nalishi yoki tashkilotchi…" className="min-w-0 flex-1 bg-transparent text-[11px] text-cream outline-none placeholder:text-white/35" />{query && <button type="button" aria-label="Qidiruvni tozalash" onClick={() => { setQuery(''); setPage(1); }}><X size={13} className="text-white/45" /></button>}</label>
        </div>

        <div ref={chipsRef} className="contest-chip-rail -mx-[4vw] mt-4 flex items-center gap-2 overflow-x-auto px-[4vw] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:px-0" aria-label="Tanlov kategoriyalari va holati">
          {filterChips.map((chip) => {
            const active = chip.type === 'category' ? category === chip.name : status === chip.name;
            return <button key={`${chip.type}-${chip.name}`} onClick={() => changeChip(chip)} aria-pressed={active} className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[9px] transition ${active ? 'border-gold/50 bg-gold/10 text-gold' : 'border-white/10 bg-white/[.02] text-white/55 hover:border-gold/35 hover:text-cream'}`}>{chip.icon}{chip.name}</button>;
          })}
        </div>

        <div className="contest-catalog-layout mt-4 grid items-start gap-5">
          <aside className="contest-catalog-filters rounded-2xl border border-white/10 bg-[#081827]/85 p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-3"><h2 id="contest-filter-title" className="flex items-center gap-2 font-editorial text-lg"><SlidersHorizontal size={15} className="text-gold" />Filtrlar</h2><button type="button" onClick={clearFilters} className="flex items-center gap-1 text-[8px] text-white/40 transition hover:text-gold"><RotateCcw size={10} />Tozalash</button></div>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-1">
              <FilterSelect label="Yo‘nalish" value={draft.category} onChange={(value) => updateDraft('category', value)} options={categories.map((value) => ({ value, label: value }))} />
              <FilterSelect label="Hudud" value={draft.region} onChange={(value) => updateDraft('region', value)} options={regions.map((value) => ({ value, label: value }))} />
              <FilterSelect label="Format" value={draft.format} onChange={(value) => updateDraft('format', value)} options={['Barchasi', 'Onlayn', 'Oflayn'].map((value) => ({ value, label: value }))} />
              <label className="block"><span className="mb-1.5 block text-[9px] font-medium text-white/55">Yosh</span><input type="number" min="1" max="100" value={draft.age} onChange={(event) => updateDraft('age', event.target.value)} placeholder="Istalgan yosh" className="w-full rounded-lg border border-white/10 bg-[#0a1b2b] px-3 py-2.5 text-[10px] text-cream outline-none placeholder:text-white/35 focus:border-gold/55" /></label>
            </div>
            <div className="mt-3 border-t border-white/[.08] pt-2.5">
              <button type="button" aria-expanded={showMoreFilters} onClick={() => setShowMoreFilters((open) => !open)} className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-[10px] text-white/60 transition hover:text-gold"><span>{showMoreFilters ? 'Kamroq filtr' : 'Ko‘proq filtrlar'} <span className="text-white/35">(5)</span></span><ChevronDown size={13} className={`transition-transform ${showMoreFilters ? 'rotate-180' : ''}`} /></button>
              {showMoreFilters && <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-1">
                <FilterSelect label="Qamrov" value={draft.coverage} onChange={(value) => updateDraft('coverage', value)} options={['Barchasi', 'Respublika', 'Hududiy'].map((value) => ({ value, label: value }))} />
                <FilterSelect label="Nufuz maqomi" value={draft.prestige} onChange={(value) => updateDraft('prestige', value)} options={['Barchasi', 'Milliy', 'Hududiy'].map((value) => ({ value, label: value }))} />
                <FilterSelect label="Ro‘yxat yili" value={draft.year} onChange={(value) => updateDraft('year', value)} options={years.map((value) => ({ value, label: value }))} />
                <FilterSelect label="Baholash" value={draft.evaluation} onChange={(value) => updateDraft('evaluation', value)} options={['Barchasi', 'Tavsifida qayd etilgan'].map((value) => ({ value, label: value }))} />
                <FilterSelect label="To‘lovi" value={draft.payment} onChange={(value) => updateDraft('payment', value)} options={['Barchasi', 'Bepul'].map((value) => ({ value, label: value }))} />
              </div>}
            </div>
            <button type="button" onClick={() => { setCategory(draft.category); setApplied(draft); setPage(1); }} className="mt-3 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-full bg-gold px-4 text-[10px] font-semibold text-ink transition hover:bg-cream"><Check size={12} />Filtrlarni qo‘llash</button>
            <p className="mt-2 text-center text-[8px] text-white/35">{Number(draft.category !== 'Barchasi') + Number(draft.region !== 'Barchasi') + Number(draft.coverage !== 'Barchasi') + Number(draft.prestige !== 'Barchasi') + Number(draft.year !== 'Barchasi') + Number(draft.evaluation !== 'Barchasi') + Number(draft.format !== 'Barchasi') + Number(draft.payment !== 'Barchasi') + Number(Boolean(draft.age))} ta filtr tanlandi</p>
          </aside>

          <section aria-labelledby="contest-results-title" className="contest-catalog-results min-w-0">
            <div className="mb-3 flex items-end justify-between gap-3"><div><p className="text-[9px] uppercase tracking-[.22em] text-gold">Mos tanlovlar</p><h2 id="contest-results-title" className="mt-1 font-editorial text-xl sm:text-2xl">{filtered.length} ta tanlov</h2></div><button type="button" onClick={() => { setSort((current) => current === 'Muddat yaqin' ? 'A–Z' : 'Muddat yaqin'); setPage(1); }} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-white/55 transition hover:border-gold/40 hover:text-gold"><span className="hidden sm:inline">Saralash</span><ArrowDownWideNarrow size={12} className="text-gold" />{sort}<span>⌄</span></button></div>

            {filtered.length ? <motion.div layout className="contest-catalog-cards grid gap-3">
              <AnimatePresence mode="popLayout">{pageItems.map((item, index) => <ContestCard key={item.title} item={item} index={index} favorite={Boolean(favorites[item.title])} onFavorite={toggleFavorite} onDetails={setDetail} />)}</AnimatePresence>
            </motion.div> : <div className="grid min-h-56 place-items-center rounded-2xl border border-white/10 bg-white/[.02] p-6 text-center"><div><Search size={20} className="mx-auto text-gold" /><h3 className="mt-2 font-editorial text-lg">Tanlov topilmadi</h3><p className="mt-1 text-[9px] text-white/45">Filtrlarni o‘zgartiring yoki tozalang.</p><button type="button" onClick={clearFilters} className="mt-3 text-[9px] text-gold">Filtrlarni tozalash</button></div></div>}
            {filtered.length > pageSize && <nav aria-label="Tanlovlar sahifalari" className="mt-5 flex flex-wrap items-center justify-center gap-2"><button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} aria-label="Oldingi sahifa" className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 transition hover:border-gold/45 hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"><ChevronLeft size={15} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button type="button" key={pageNumber} aria-current={page === pageNumber ? 'page' : undefined} onClick={() => setPage(pageNumber)} className={`grid size-9 place-items-center rounded-full border text-[11px] transition ${page === pageNumber ? 'border-gold bg-gold text-ink' : 'border-white/10 text-white/60 hover:border-gold/45 hover:text-gold'}`}>{pageNumber}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} aria-label="Keyingi sahifa" className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 transition hover:border-gold/45 hover:text-gold disabled:cursor-not-allowed disabled:opacity-35"><ChevronRight size={15} /></button><span className="w-full text-center text-[9px] text-white/35">{page} / {pageCount} sahifa</span></nav>}
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-gold/20 bg-gold/[.045] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div><p className="text-[8px] uppercase tracking-[.2em] text-gold">Tashkilotchilar uchun</p><p className="mt-1 font-editorial text-lg">O‘z tanlovingizni e’lon qiling.</p></div><a href="https://xandatanlov.unisergroup.uz/#organizers?item=apply" target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center justify-center gap-2 self-start rounded-full border border-gold/45 px-4 text-[9px] text-cream transition hover:bg-gold hover:text-ink sm:self-auto">Tanlov joylashtirish<ArrowRight size={12} /></a></div>
      </div>

      <AnimatePresence>{detail && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setDetail(null); }} onKeyDown={(event) => { if (event.key === 'Escape') setDetail(null); }} className="fixed inset-0 z-[120] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm" role="presentation">
        <motion.section role="dialog" aria-modal="true" aria-labelledby="contest-dialog-title" initial={{ opacity: 0, y: 16, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} className="relative grid max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#091827] sm:grid-cols-[.8fr_1.2fr]">
          <div className="relative min-h-40 sm:min-h-full"><img src={detail.img} alt={detail.alt} style={{ objectPosition: detail.imagePosition || 'center' }} className="absolute inset-0 size-full object-cover" /><span className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent sm:bg-gradient-to-r" /></div>
          <div className="p-5 sm:p-6"><button type="button" aria-label="Yopish" onClick={() => setDetail(null)} className="absolute right-3 top-3 z-10 grid size-8 place-items-center rounded-full border border-white/15 bg-ink/70 text-white/70 hover:text-gold"><X size={15} /></button><span className="inline-flex items-center gap-1.5 text-[9px] text-gold">{categoryIcon(detail.category, 12)}{detail.category}</span><h2 id="contest-dialog-title" className="mt-2 pr-6 font-editorial text-2xl leading-tight sm:text-3xl">{detail.title}</h2><p className="mt-3 text-[11px] leading-6 text-white/55">{detail.detail}</p><div className="mt-4 grid grid-cols-2 gap-2 text-[9px] text-white/55"><span className="rounded-lg border border-white/[.08] p-2.5"><CalendarDays size={12} className="mb-1 text-gold" />{dateLabel(getDate(detail))}</span><span className="rounded-lg border border-white/[.08] p-2.5"><Users size={12} className="mb-1 text-gold" />{detail.age} yosh</span><span className="rounded-lg border border-white/[.08] p-2.5"><Clock3 size={12} className="mb-1 text-gold" />{detail.format}</span><span className="rounded-lg border border-white/[.08] p-2.5"><MapPin size={12} className="mb-1 text-gold" />{detail.region}</span><span className="col-span-2 rounded-lg border border-white/[.08] p-2.5"><Trophy size={12} className="mb-1 text-gold" />{detail.status} · {detail.coverage} qamrov · {detail.prestige} maqomi</span></div><a href={detail.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-full bg-gold px-4 text-[9px] font-semibold text-ink transition hover:bg-cream">Ishtirok etish<ArrowUpRight size={12} /></a></div>
        </motion.section>
      </motion.div>}</AnimatePresence>
    </main>
  );
}
