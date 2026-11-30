import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowDownWideNarrow, ArrowRight, ArrowUpRight, Award, Bookmark, CalendarDays,
  Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Filter, MapPin,
  Medal, Search, Share2, ShieldCheck, Sparkles, Trophy, Users, X,
} from 'lucide-react';
import { directions } from '../data/content.js';

const categories = ['Barchasi', ...new Set(directions.map((item) => item.category))];
const coverages = ['Barchasi', 'Respublika', 'Hududiy'];
const statuses = ['Barchasi', 'Qabul ochiq', 'Ovoz berish', 'Baholanmoqda'];
const dateOf = (item) => new Date(item.dateISO);
const dateLabel = (item) => dateOf(item).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tashkent' });
const contestId = (title) => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ʻ|ʼ|‘|’|`/g, '').toLocaleLowerCase('uz').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function ContestDetailPage({ item }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('milliy-prestigious-saved') || '{}')[contestId(item.title)] === true; } catch { return false; }
  });
  const [copied, setCopied] = useState(false);
  const formatted = (date) => date.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Tashkent' });
  const tabs = [['overview', 'Tanlov'], ['journey', 'Qatnashish yo‘li'], ['rules', 'Talablar'], ['awards', 'Sovrinlar']];
  const facts = [[CalendarDays, 'Tanlov kuni', formatted(dateOf(item))], [MapPin, 'Hudud', item.region], [Users, 'Yosh toifasi', `${item.age} yosh`], [Sparkles, 'Format', item.format], [Trophy, 'Ishtirok', item.payment]];
  const currentStage = item.status === 'Qabul ochiq' ? 0 : item.status === 'Baholanmoqda' || item.status === 'Ovoz berish' ? 1 : 2;
  const stages = [
    { title: 'Shartlar bilan tanishing', text: 'Nizomni o‘qing, yosh va format talablarini tekshiring.', icon: Check },
    { title: item.status === 'Qabul ochiq' ? 'Ariza yuboring' : 'Tanlov jarayoni', text: item.status === 'Qabul ochiq' ? 'Rasmiy ariza sahifasida ishtirok uchun ma’lumotlarni yuboring.' : 'Tanlovning joriy holatini kuzatib boring.', icon: Sparkles },
    { title: 'Natijalarni kuzating', text: 'Natijalar e’lon qilinganda tashkilotchi sahifasidan tanishing.', icon: Trophy },
  ];
  const toggleSaved = () => setSaved((previous) => {
    const next = !previous;
    try { const stored = JSON.parse(localStorage.getItem('milliy-prestigious-saved') || '{}'); localStorage.setItem('milliy-prestigious-saved', JSON.stringify({ ...stored, [contestId(item.title)]: next })); } catch { /* storage may be unavailable */ }
    return next;
  });
  const shareContest = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.assign(`mailto:?subject=${encodeURIComponent(item.title)}&body=${encodeURIComponent(window.location.href)}`); }
  };

  return <main className="prestigious-page min-h-screen overflow-hidden bg-ink pb-16 text-cream">
    <section className="relative isolate overflow-hidden border-b border-white/[.08] pt-24 sm:pt-28">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_22%,rgba(217,164,65,.12),transparent_38%),linear-gradient(130deg,#061321,#0a1b2a_65%,#071421)]" />
      <div className="mx-auto w-[92%] max-w-[1360px] pb-8 pt-4 sm:pb-10">
        <Link to="/prestigious-contests" className="inline-flex items-center gap-2 text-[10px] text-white/45 transition hover:text-gold"><ArrowRight size={13} className="rotate-180 text-gold" />Nufuzli tanlovlar</Link>
        <div className="mt-6 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,.88fr)] lg:gap-10">
          <div className="order-2 lg:order-1">
            <p className="flex items-center gap-2 text-[9px] uppercase tracking-[.25em] text-gold"><span className="size-1.5 rounded-full bg-gold" />{item.prestige} tanlovi <span className="text-white/25">/</span> {item.category}</p>
            <h1 className="mt-3 max-w-3xl font-editorial text-[clamp(38px,6vw,72px)] leading-[.98] tracking-[-.045em]">{item.title}</h1>
            <p className="mt-4 max-w-2xl text-[12px] leading-6 text-white/60 sm:text-[13px]">{item.detail}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2"><span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[9px] ${item.status === 'Qabul ochiq' ? 'border-emerald-300/20 bg-emerald-300/[.07] text-emerald-200' : 'border-white/10 bg-white/[.035] text-white/60'}`}><span className="size-1.5 rounded-full bg-current" />{item.status}</span><span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/50">{item.coverage}</span><span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/50">{item.age} yosh</span></div>
            <div className="mt-6 flex flex-wrap gap-2">{item.status === 'Qabul ochiq' && <a href={item.href.includes('#') ? item.href : `${item.href}#apply`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-gold px-5 text-[10px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-cream">Ariza topshirish<ArrowUpRight size={14} /></a>}<button type="button" onClick={toggleSaved} aria-pressed={saved} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[10px] transition ${saved ? 'border-gold/55 bg-gold/[.08] text-gold' : 'border-white/15 text-white/65 hover:border-gold/40 hover:text-gold'}`}><Bookmark size={13} fill={saved ? 'currentColor' : 'none'} />{saved ? 'Saqlangan' : 'Saqlab qo‘yish'}</button><button type="button" onClick={shareContest} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/65 transition hover:border-gold/40 hover:text-gold">{copied ? <Check size={13} /> : <Share2 size={13} />}{copied ? 'Havola nusxalandi' : 'Ulashish'}</button></div>
          </div>
          <div className="group relative order-1 min-h-[230px] overflow-hidden rounded-[22px] border border-gold/25 bg-[#081522] sm:min-h-[340px] lg:order-2 lg:min-h-[410px]">
            <img src={item.img} alt={item.alt} fetchPriority="high" style={{ objectPosition: item.imagePosition || 'center' }} className="absolute inset-0 size-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.025]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061321] via-[#061321]/5 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/55 px-3 py-1.5 text-[9px] uppercase tracking-[.18em] text-gold backdrop-blur">{item.category}</span>
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6"><div><p className="text-[8px] uppercase tracking-[.24em] text-white/50">Tanlov sanasi</p><p className="mt-1 font-editorial text-xl sm:text-2xl">{dateLabel(item)}</p></div><span className="font-editorial text-5xl text-white/25 sm:text-7xl">{String(directions.indexOf(item) + 1).padStart(2, '0')}</span></div>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[.09] bg-[#091a29] sm:grid-cols-3 lg:grid-cols-5">{facts.map(([Icon, label, value], index) => <div key={label} className={`flex min-w-0 items-center gap-2.5 p-3.5 sm:p-4 ${index > 0 ? 'border-l border-white/[.07]' : ''} ${index === 4 ? 'col-span-2 border-t border-white/[.07] sm:col-span-1 sm:border-t-0' : ''}`}><Icon size={15} className="shrink-0 text-gold" /><div className="min-w-0"><p className="text-[8px] text-white/40">{label}</p><p className="mt-0.5 truncate text-[10px] font-medium text-cream">{value}</p></div></div>)}</div>
      </div>
    </section>

    <div className="mx-auto mt-5 w-[92%] max-w-[1360px]">
      {item.title.includes('Namuna') && <div className="mb-4 flex items-start gap-2 rounded-xl border border-gold/20 bg-gold/[.07] px-4 py-3 text-[10px] leading-5 text-white/65"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold" />Bu namuna tanlov. Ariza jarayonini sinash uchun yaratilgan; rasmiy ishtirok yoki to‘lovni anglatmaydi.</div>}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_350px]">
        <section className="min-w-0 overflow-hidden rounded-2xl border border-white/[.09] bg-[#091a29]">
          <div className="flex flex-col gap-3 border-b border-white/[.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"><div><p className="text-[8px] uppercase tracking-[.23em] text-gold">Tanlov markazi</p><p className="mt-1 text-[10px] text-white/40">Kerakli bo‘limni tanlab, ma’lumotni shu sahifada ko‘ring.</p></div><div role="tablist" aria-label="Tanlov ma’lumotlari" className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-white/[.08] bg-[#061421] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{tabs.map(([key, label], index) => <button key={key} type="button" role="tab" id={`tab-${key}`} aria-selected={activeTab === key} aria-controls="contest-tab-panel" onClick={() => setActiveTab(key)} className={`shrink-0 rounded-lg px-3 py-2 text-[9px] transition sm:px-3.5 ${activeTab === key ? 'bg-gold text-ink' : 'text-white/45 hover:text-cream'}`}><span className="mr-1.5 text-[8px] opacity-60">0{index + 1}</span>{label}</button>)}</div></div>
          <AnimatePresence mode="wait"><motion.div key={activeTab} role="tabpanel" id="contest-tab-panel" aria-labelledby={`tab-${activeTab}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .2 }} className="min-h-[340px] p-5 sm:p-7">
            {activeTab === 'overview' && <div><p className="text-[8px] uppercase tracking-[.22em] text-gold">Tanlov haqida</p><h2 className="mt-2 max-w-2xl font-editorial text-2xl sm:text-3xl">Iste’dodingiz uchun <em className="text-gold">yangi maydon</em></h2><p className="mt-4 max-w-3xl text-[11px] leading-6 text-white/55">{item.detail} Tanlov yo‘nalishi — {item.category.toLocaleLowerCase('uz')}. Tanlov tafsilotlari va topshirish muddatini tashkilotchi e’lon qilgan nizomdan tekshiring.</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-white/[.08] bg-[#071522] p-4"><p className="text-[8px] uppercase tracking-[.18em] text-white/35">Kimlar uchun</p><p className="mt-2 text-[12px] font-medium">{item.age} yosh oralig‘idagi ishtirokchilar</p><p className="mt-1 text-[10px] text-white/40">Hudud: {item.region}</p></div><div className="rounded-xl border border-white/[.08] bg-[#071522] p-4"><p className="text-[8px] uppercase tracking-[.18em] text-white/35">Format va to‘lov</p><p className="mt-2 text-[12px] font-medium">{item.format} · {item.payment}</p><p className="mt-1 text-[10px] text-white/40">Yo‘nalish: {item.category}</p></div></div></div>}
            {activeTab === 'journey' && <div><p className="text-[8px] uppercase tracking-[.22em] text-gold">Tanlov jarayoni</p><h2 className="mt-2 font-editorial text-2xl sm:text-3xl">Qatnashish <em className="text-gold">bosqichlari</em></h2><p className="mt-2 text-[10px] text-white/45">Joriy holat: <span className="text-gold">{item.status}</span></p><div className="relative mt-7 space-y-3 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-white/10">{stages.map(({ title, text, icon: Icon }, index) => <article key={title} className={`relative flex gap-4 rounded-xl border p-4 transition ${index === currentStage ? 'border-gold/35 bg-gold/[.055]' : 'border-white/[.06] bg-[#071522]/70'}`}><span className={`z-10 grid size-10 shrink-0 place-items-center rounded-full border ${index < currentStage ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200' : index === currentStage ? 'border-gold/40 bg-gold text-ink' : 'border-white/10 bg-[#071522] text-white/35'}`}>{index < currentStage ? <Check size={15} /> : <Icon size={15} />}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-[12px] font-semibold">{title}</h3>{index === currentStage && <span className="rounded-full bg-gold/10 px-2 py-1 text-[8px] text-gold">Hozirgi bosqich</span>}</div><p className="mt-1 text-[10px] leading-5 text-white/45">{text}</p></div></article>)}</div></div>}
            {activeTab === 'rules' && <div><p className="text-[8px] uppercase tracking-[.22em] text-gold">Talablar va mezonlar</p><h2 className="mt-2 font-editorial text-2xl sm:text-3xl">Ariza oldidan <em className="text-gold">tekshirib chiqing</em></h2><p className="mt-3 max-w-2xl text-[10px] leading-5 text-white/45">Taqdim etiladigan materiallar va baholash mezonlarini tanlov nizomi belgilaydi. Quyida platformada mavjud bo‘lgan asosiy ma’lumotlar.</p><div className="mt-5 divide-y divide-white/[.07] rounded-xl border border-white/[.08] bg-[#071522]">{[[Users, 'Yosh chegarasi', `${item.age} yosh`], [MapPin, 'Hudud', item.region], [Sparkles, 'Ishtirok formati', item.format], [Trophy, 'To‘lov', item.payment], [ShieldCheck, 'Baholash tartibi', item.evaluation ? 'Tashkilotchi belgilaydi; nizomdan tekshiring' : 'Tafsilotlarda e’lon qilinadi']].map(([Icon, label, value]) => <div key={label} className="flex items-center justify-between gap-3 px-4 py-3"><span className="flex items-center gap-2 text-[10px] text-white/45"><Icon size={13} className="text-gold/75" />{label}</span><span className="text-right text-[10px] text-cream">{value}</span></div>)}</div></div>}
            {activeTab === 'awards' && <div className="flex min-h-[280px] flex-col justify-center rounded-xl border border-gold/15 bg-[radial-gradient(ellipse_at_85%_10%,rgba(217,164,65,.1),transparent_40%),#071522] p-5 sm:p-7"><Award size={24} className="text-gold" /><p className="mt-5 text-[8px] uppercase tracking-[.22em] text-gold">E’tirof va rag‘bat</p><h2 className="mt-2 font-editorial text-2xl sm:text-3xl">Sovrinlar <em className="text-gold">haqida</em></h2><p className="mt-3 max-w-2xl text-[10px] leading-5 text-white/50">Sovrinlar va taqdirlash tartibi bo‘yicha ma’lumot hozircha platformada kiritilmagan. Tashkilotchi e’lon qilgan rasmiy nizomni tekshiring.</p></div>}
          </motion.div></AnimatePresence>
        </section>

        <aside className="lg:sticky lg:top-5 lg:self-start"><div className="overflow-hidden rounded-2xl border border-gold/25 bg-[#091a29] shadow-2xl shadow-black/20"><div className="flex items-center justify-between border-b border-white/[.08] px-5 py-4"><span className="flex items-center gap-2 text-[9px] uppercase tracking-[.19em] text-gold"><Clock3 size={14} />Holat paneli</span><span className={`rounded-full px-2.5 py-1 text-[8px] ${item.status === 'Qabul ochiq' ? 'bg-emerald-300/10 text-emerald-200' : 'bg-white/[.07] text-white/55'}`}>{item.status}</span></div><div className="p-5"><p className="text-[8px] uppercase tracking-[.2em] text-white/35">Tanlov sanasi</p><p className="mt-2 font-editorial text-3xl">{formatted(dateOf(item))}</p><p className="mt-2 text-[10px] leading-5 text-white/45">Ariza muddati, hujjatlar va yakuniy sanalar rasmiy nizomda beriladi.</p>{item.status === 'Qabul ochiq' ? <a href={item.href.includes('#') ? item.href : `${item.href}#apply`} target="_blank" rel="noreferrer" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-4 text-[10px] font-semibold text-ink transition hover:bg-cream">Ariza yuborish<ArrowUpRight size={14} /></a> : <div className="mt-4 rounded-xl border border-white/[.08] bg-white/[.025] px-3 py-3 text-[9px] leading-5 text-white/50">Hozir ariza qabul qilinmayapti. Tanlov holatini kuzatib boring.</div>}<div className="mt-5 border-t border-white/[.08] pt-4"><p className="text-[8px] uppercase tracking-[.2em] text-white/35">Tanlov profili</p><div className="mt-3 space-y-3">{[[MapPin, item.region], [Users, `${item.age} yosh`], [Sparkles, item.format], [Trophy, item.payment]].map(([Icon, value]) => <div key={value} className="flex items-center gap-2 text-[10px] text-white/55"><Icon size={13} className="text-gold/75" />{value}</div>)}</div></div></div></div><Link to="/prestigious-contests" className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-[9px] text-white/45 transition hover:border-gold/35 hover:text-gold"><ArrowRight size={12} className="rotate-180" />Boshqa tanlovlarni ko‘rish</Link></aside>
      </div>
      <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/[.08] bg-[#091a29] p-4 sm:flex-row sm:items-center sm:px-6"><div><p className="text-[8px] uppercase tracking-[.2em] text-gold">Keyingi imkoniyat</p><p className="mt-1 text-[10px] text-white/45">Boshqa tanlovlarni ham ko‘rib, o‘zingizga mosini tanlang.</p></div><Link to="/prestigious-contests" className="inline-flex min-h-9 items-center gap-2 rounded-full border border-gold/35 px-4 text-[9px] text-gold transition hover:bg-gold hover:text-ink">Katalogga qaytish<ArrowRight size={12} /></Link></div>
    </div>
  </main>;
}

function ContestTile({ item, index }) {
  const open = item.status === 'Qabul ochiq';
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .28, delay: Math.min(index * .025, .16) }} whileHover={{ y: -3 }} className="group relative grid min-h-[188px] overflow-hidden rounded-2xl border border-white/[.1] bg-[#091a29] transition-colors hover:border-gold/40 hover:bg-[#0b1d2d] sm:grid-cols-[142px_minmax(0,1fr)]">
      <div className="relative min-h-[126px] overflow-hidden sm:min-h-full">
        <img src={item.img} alt={item.alt} loading="lazy" decoding="async" style={{ objectPosition: item.imagePosition || 'center' }} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061321]/55 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#091a29]/20" />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-gold/30 bg-ink/75 px-2 py-1 text-[9px] text-gold backdrop-blur"><Medal size={11} />{item.prestige === 'Milliy' ? 'Milliy' : 'Hududiy'}</span>
      </div>
      <div className="flex min-w-0 flex-col p-4 sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5 text-[9px]">
          <span className="rounded-full bg-white/[.07] px-2.5 py-1 text-white/65">{item.category}</span>
          <span className={`rounded-full px-2.5 py-1 ${open ? 'bg-emerald-400/10 text-emerald-300' : 'bg-gold/10 text-gold'}`}>{item.status}</span>
          <span className="rounded-full bg-gold/[.08] px-2.5 py-1 text-gold/75">Tanlangan</span>
        </div>
        <h2 className="mt-2 font-editorial text-[21px] leading-tight tracking-[-.02em] text-cream transition-colors group-hover:text-gold">{item.title}</h2>
        <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-white/55">{item.detail}</p>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[10px] text-white/55">
          <span className="inline-flex items-center gap-1.5"><CalendarDays size={12} className="text-gold/80" />{dateLabel(item)}</span>
          <span className="inline-flex items-center gap-1.5"><Users size={12} />{item.age} yosh</span>
          <span className="inline-flex items-center gap-1.5"><MapPin size={12} />{item.region}</span>
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {open && <a href={`${item.href}${item.href.includes('#') ? '' : '#apply'}`} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2 rounded-full bg-gold px-4 text-[10px] font-semibold text-ink transition hover:bg-cream">Ariza yuborish<ArrowRight size={13} /></a>}
          <Link to={`/prestigious-contests/${contestId(item.title)}`} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/75 transition hover:border-gold/45 hover:text-gold">Batafsil<ArrowUpRight size={13} /></Link>
        </div>
      </div>
      <span aria-hidden className="pointer-events-none absolute bottom-2 right-3 font-editorial text-4xl leading-none text-white/[.035]">{String(index + 1).padStart(2, '0')}</span>
    </motion.article>
  );
}

export default function PrestigiousContestsPage() {
  const { id } = useParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [coverage, setCoverage] = useState('Barchasi');
  const [status, setStatus] = useState('Barchasi');
  const [sort, setSort] = useState('Yaqin muddat');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const selectedContest = id ? directions.find((item) => contestId(item.title) === id) : null;
  const pageSize = 8;

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('uz');
    return directions
      .filter((item) => item.prestige === 'Milliy' || item.coverage === 'Hududiy')
      .filter((item) => category === 'Barchasi' || item.category === category)
      .filter((item) => coverage === 'Barchasi' || item.coverage === coverage)
      .filter((item) => status === 'Barchasi' || item.status === status)
      .filter((item) => !q || [item.title, item.category, item.detail, item.region].some((value) => value.toLocaleLowerCase('uz').includes(q)))
      .sort((a, b) => sort === 'A–Z' ? a.title.localeCompare(b.title, 'uz') : dateOf(a) - dateOf(b));
  }, [query, category, coverage, status, sort]);
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const pageItems = results.slice((page - 1) * pageSize, page * pageSize);
  const openCount = directions.filter((item) => item.status === 'Qabul ochiq').length;
  const nationalCount = directions.filter((item) => item.prestige === 'Milliy').length;

  const reset = () => { setQuery(''); setCategory('Barchasi'); setCoverage('Barchasi'); setStatus('Barchasi'); setSort('Yaqin muddat'); setPage(1); };
  const setCategoryAndFirstPage = (value) => { setCategory(value); setPage(1); };

  if (id) {
    if (selectedContest) return <ContestDetailPage item={selectedContest} />;
    return <main className="grid min-h-[70svh] place-items-center bg-ink px-5 text-center text-cream"><div><p className="text-[10px] uppercase tracking-[.25em] text-gold">Tanlov topilmadi</p><h1 className="mt-3 font-editorial text-4xl">Bu tanlov mavjud emas</h1><Link to="/prestigious-contests" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-[11px] font-semibold text-ink">Nufuzli tanlovlarga qaytish<ArrowRight size={14} /></Link></div></main>;
  }

  return (
    <main className="prestigious-page relative min-h-screen overflow-hidden bg-ink text-cream">
      <section className="relative isolate overflow-hidden border-b border-white/[.08]">
        <img src="/assets/heritage-panorama.png" alt="O‘zbekiston madaniy merosi" fetchpriority="high" className="absolute inset-0 -z-20 size-full object-cover object-center" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#061321_0%,rgba(6,19,33,.96)_33%,rgba(6,19,33,.52)_68%,rgba(6,19,33,.2)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
        <div className="mx-auto grid min-h-[410px] w-[90%] max-w-[1360px] items-center gap-10 pb-14 pt-32 sm:pt-36 lg:min-h-[470px] lg:grid-cols-[1.1fr_.9fr] lg:pb-16 lg:pt-40">
          <div>
            <a href="/" className="inline-flex items-center gap-2 text-[10px] text-white/55 transition hover:text-gold"><span className="text-gold">Bosh sahifa</span><span>/</span><span>Tanlovlar</span></a>
            <p className="mt-8 flex items-center gap-2 text-[9px] uppercase tracking-[.28em] text-gold"><Sparkles size={12} />Saralangan imkoniyatlar</p>
            <h1 className="mt-4 max-w-3xl font-editorial text-[clamp(44px,7vw,86px)] leading-[.98] tracking-[-.045em]">Nufuzli <em className="text-gold">tanlovlar.</em></h1>
            <p className="mt-5 max-w-xl text-[13px] leading-6 text-white/70 sm:text-[15px]">Respublika miqyosidagi tanlovlarni kashf eting, o‘zingizga mos yo‘nalishni tanlang va yutuq sari ilk qadamni qo‘ying.</p>
            <a href="#prestigious-catalog" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-gold px-5 text-[11px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-cream">Tanlovlarni ko‘rish<ArrowRight size={14} /></a>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:self-end lg:pb-2">
            <div className="rounded-2xl border border-white/15 bg-ink/50 p-3 backdrop-blur-md sm:p-4"><Trophy size={17} className="text-gold" /><p className="mt-4 font-editorial text-2xl sm:text-3xl">{directions.length}</p><p className="mt-1 text-[9px] leading-4 text-white/50 sm:text-[10px]">tanlov katalogda</p></div>
            <div className="rounded-2xl border border-white/15 bg-ink/50 p-3 backdrop-blur-md sm:p-4"><CalendarDays size={17} className="text-gold" /><p className="mt-4 font-editorial text-2xl sm:text-3xl">{openCount}</p><p className="mt-1 text-[9px] leading-4 text-white/50 sm:text-[10px]">ariza qabulida</p></div>
            <div className="rounded-2xl border border-white/15 bg-ink/50 p-3 backdrop-blur-md sm:p-4"><ShieldCheck size={17} className="text-gold" /><p className="mt-4 font-editorial text-2xl sm:text-3xl">{nationalCount}</p><p className="mt-1 text-[9px] leading-4 text-white/50 sm:text-[10px]">milliy maqomda</p></div>
          </div>
        </div>
      </section>

      <section id="prestigious-catalog" className="mx-auto w-[92%] max-w-[1360px] pb-20 pt-9 sm:pt-12">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end md:justify-between">
          <div><p className="text-[9px] uppercase tracking-[.24em] text-gold">Tanlovlar katalogi</p><h2 className="mt-2 font-editorial text-[clamp(28px,3.5vw,44px)] leading-tight">Sizga mos imkoniyatni <em className="text-gold">toping</em></h2><p className="mt-2 text-[11px] text-white/50">Nufuz darajasi va yo‘nalishlar bo‘yicha saralangan tanlovlar.</p></div>
          <label className="flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[.035] px-3.5 transition focus-within:border-gold/50 md:max-w-[340px]"><Search size={15} className="shrink-0 text-gold" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Tanlov yoki yo‘nalishni qidiring" className="min-w-0 flex-1 bg-transparent text-[11px] text-cream outline-none placeholder:text-white/35" />{query && <button type="button" aria-label="Qidiruvni tozalash" onClick={() => { setQuery(''); setPage(1); }}><X size={13} /></button>}</label>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Tanlov yo‘nalishlari">
            {categories.slice(0, 7).map((name) => <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategoryAndFirstPage(name)} className={`shrink-0 rounded-full border px-3.5 py-2 text-[10px] transition ${category === name ? 'border-gold bg-gold text-ink' : 'border-white/10 bg-white/[.025] text-white/60 hover:border-gold/45 hover:text-cream'}`}>{name}</button>)}
          </div>
          <button type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[10px] text-white/65 transition hover:border-gold/40 hover:text-gold"><Filter size={13} />Filtrlar<ChevronDown size={12} className={`transition-transform ${filtersOpen ? 'rotate-180' : ''}`} /></button>
        </div>
        <AnimatePresence initial={false}>{filtersOpen && <motion.div initial={{ opacity: 0, height: 0, y: -6 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -6 }} className="overflow-hidden"><div className="grid gap-3 rounded-2xl border border-white/10 bg-[#091a29] p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label className="text-[10px] text-white/55">Miqyos<select value={coverage} onChange={(event) => { setCoverage(event.target.value); setPage(1); }} className="mt-1.5 block min-h-10 w-full rounded-lg border border-white/10 bg-[#061321] px-3 text-[11px] text-cream outline-none focus:border-gold/50">{coverages.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="text-[10px] text-white/55">Tanlov holati<select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="mt-1.5 block min-h-10 w-full rounded-lg border border-white/10 bg-[#061321] px-3 text-[11px] text-cream outline-none focus:border-gold/50">{statuses.map((value) => <option key={value}>{value}</option>)}</select></label>
          <button type="button" onClick={reset} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/65 hover:border-gold/40 hover:text-gold"><X size={12} />Tozalash</button>
        </div></motion.div>}</AnimatePresence>

        <div className="mb-4 mt-6 flex items-end justify-between gap-3"><p className="text-[11px] text-white/60"><span className="font-semibold text-cream">{results.length}</span> ta tanlov topildi</p><button type="button" onClick={() => { setSort((current) => current === 'Yaqin muddat' ? 'A–Z' : 'Yaqin muddat'); setPage(1); }} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-[10px] text-white/55 transition hover:border-gold/40 hover:text-gold"><ArrowDownWideNarrow size={13} className="text-gold" />{sort}</button></div>

        {results.length ? <motion.div layout className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>{pageItems.map((item, index) => <ContestTile key={`${item.title}-${item.category}`} item={item} index={index} />)}</AnimatePresence>
        </motion.div> : <div className="grid min-h-56 place-items-center rounded-2xl border border-white/10 bg-white/[.02] p-6 text-center"><div><Search size={20} className="mx-auto text-gold" /><h3 className="mt-3 font-editorial text-xl">Tanlov topilmadi</h3><p className="mt-1 text-[11px] text-white/50">Qidiruv yoki filtrlash shartlarini o‘zgartirib ko‘ring.</p><button type="button" onClick={reset} className="mt-3 text-[10px] text-gold">Barcha tanlovlarni ko‘rsatish</button></div></div>}

        {pageCount > 1 && <nav aria-label="Tanlovlar sahifalari" className="mt-8 flex flex-wrap items-center justify-center gap-2"><button type="button" aria-label="Oldingi sahifa" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 hover:border-gold/40 hover:text-gold disabled:opacity-30"><ChevronLeft size={15} /></button>{Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => <button type="button" key={n} aria-current={page === n ? 'page' : undefined} onClick={() => setPage(n)} className={`grid size-9 place-items-center rounded-full border text-[11px] ${page === n ? 'border-gold bg-gold text-ink' : 'border-white/10 text-white/60 hover:border-gold/40'}`}>{n}</button>)}<button type="button" aria-label="Keyingi sahifa" disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} className="grid size-9 place-items-center rounded-full border border-white/10 text-white/60 hover:border-gold/40 hover:text-gold disabled:opacity-30"><ChevronRight size={15} /></button><span className="w-full text-center text-[9px] text-white/35">{page} / {pageCount} sahifa</span></nav>}

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gold/20 bg-[linear-gradient(115deg,rgba(217,164,65,.09),rgba(255,255,255,.015))] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"><div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/[.08] text-gold"><Award size={18} /></span><div><p className="text-[9px] uppercase tracking-[.2em] text-gold">Tashkilotchilar uchun</p><h3 className="mt-1 font-editorial text-xl">Nufuzli tanlovingizni e’lon qiling</h3><p className="mt-1 text-[10px] text-white/50">Yangi iste’dodlarga imkoniyat eshigini oching.</p></div></div><a href="https://xandatanlov.unisergroup.uz/#organizers?item=apply" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-full bg-gold px-4 text-[10px] font-semibold text-ink transition hover:bg-cream sm:self-auto">Hamkorlikni boshlash<ArrowUpRight size={13} /></a></div>
        <p className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-white/40"><Clock3 size={13} className="mt-0.5 shrink-0 text-gold/70" />Ariza muddati va ishtirok shartlarini tanlov sahifasida tekshirib chiqing. Tanlovlarni tashkilotchilar e’lon qiladi.</p>
      </section>

    </main>
  );
}
