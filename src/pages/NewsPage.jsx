import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Heart, Search, Share2, Sparkles } from 'lucide-react';
import { newsArticles, newsCategories } from '../data/newsArticles.js';

const pageSize = 4;
const favoriteKey = 'milliy-news-favorites';

function readFavorites() {
  try { return JSON.parse(localStorage.getItem(favoriteKey) || '[]'); } catch { return []; }
}

function NewsCard({ article, index, saved, onToggle }) {
  return (
    <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: .42, delay: (index % 4) * .045 }} className="news-card group relative flex min-h-[380px] flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0b1b2b] transition duration-300 hover:-translate-y-1 hover:border-gold/35">
      <Link to={`/news/${article.slug}`} className="relative block h-[190px] overflow-hidden" aria-label={`${article.title} — batafsil`}>
        <img src={article.image} alt={article.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061321]/75 via-transparent to-[#061321]/10" />
        <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#061321]/70 px-3 py-1.5 text-[9px] text-gold backdrop-blur">{article.category}</span>
      </Link>
      <button type="button" aria-label={saved ? 'Saqlanganlardan olib tashlash' : 'Yangilikni saqlash'} aria-pressed={saved} onClick={() => onToggle(article.slug)} className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full border backdrop-blur transition ${saved ? 'border-gold/55 bg-gold text-[#061321]' : 'border-white/20 bg-[#061321]/65 text-white/80 hover:border-gold/50 hover:text-gold'}`}><Heart size={15} fill={saved ? 'currentColor' : 'none'} /></button>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="flex items-center gap-2 text-[9px] text-white/45"><CalendarDays size={12} className="text-gold" />{article.date}</span>
        <Link to={`/news/${article.slug}`} className="mt-3 block"><h2 className="news-card-title font-editorial text-[20px] leading-[1.2] text-cream transition group-hover:text-gold">{article.title}</h2></Link>
        <p className="mt-2 line-clamp-3 text-[10px] leading-5 text-white/55">{article.summary}</p>
        <Link to={`/news/${article.slug}`} className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-[9px] font-semibold uppercase tracking-[.13em] text-white/50 transition hover:text-gold"><span>Batafsil o‘qish</span><ArrowRight size={14} className="text-gold transition group-hover:translate-x-1" /></Link>
      </div>
    </motion.article>
  );
}

export default function NewsPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState('Barchasi');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [onlySaved, setOnlySaved] = useState(false);
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState(readFavorites);
  const [copied, setCopied] = useState(false);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [slug]);

  useEffect(() => { try { localStorage.setItem(favoriteKey, JSON.stringify(favorites)); } catch { /* storage is optional */ } }, [favorites]);
  useEffect(() => { setPage(1); }, [category, search, sort, onlySaved]);

  const article = slug ? newsArticles.find((item) => item.slug === slug) : null;
  const featured = newsArticles[0];
  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const items = newsArticles.filter((item) => {
      const categoryMatch = category === 'Barchasi' || item.category === category;
      const savedMatch = !onlySaved || favorites.includes(item.slug);
      const queryMatch = !query || `${item.title} ${item.summary} ${item.category}`.toLocaleLowerCase().includes(query);
      return categoryMatch && savedMatch && queryMatch;
    });
    if (sort === 'oldest') items.reverse();
    if (sort === 'alphabetical') items.sort((a, b) => a.title.localeCompare(b.title, 'uz'));
    return items;
  }, [category, search, sort, onlySaved, favorites]);

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((saved) => saved !== id) : [...current, id]);
  }

  async function shareArticle() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: article.title, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    } catch { /* Share sheet dismissed or clipboard unavailable. */ }
  }

  if (slug) {
    if (!article) return <main className="news-page min-h-[70svh] px-4 pb-16 pt-32 text-cream"><div className="mx-auto max-w-[900px] rounded-3xl border border-white/10 bg-[#0b1b2b] p-8"><h1 className="font-editorial text-4xl">Yangilik topilmadi</h1><Link to="/news" className="mt-5 inline-flex items-center gap-2 text-[12px] text-gold">Yangiliklarga qaytish <ArrowRight size={14} /></Link></div></main>;
    const isSaved = favorites.includes(article.slug);
    return (
      <main className="news-page min-h-screen bg-[#061321] pb-16 pt-28 text-cream sm:pt-32">
        <article className="mx-auto w-[min(1020px,calc(100%-32px))] sm:w-[min(1020px,calc(100%-56px))]">
          <Link to="/news" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/65 transition hover:border-gold/40 hover:text-gold"><ArrowLeft size={14} /> Barcha yangiliklar</Link>
          <header className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-[#0b1b2b]">
            <div className="relative h-[250px] sm:h-[380px]"><img src={article.image} alt={article.title} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#061321] via-[#061321]/20 to-transparent" /><span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-[#061321]/70 px-3 py-1.5 text-[9px] text-gold backdrop-blur">{article.category}</span></div>
            <div className="px-5 pb-6 pt-2 sm:px-9 sm:pb-9">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-white/45"><span className="inline-flex items-center gap-2"><CalendarDays size={12} className="text-gold" />{article.date}</span><span className="inline-flex items-center gap-2"><Sparkles size={12} className="text-gold" />MILLIY TANLOVLAR</span></div>
              <h1 className="mt-4 max-w-[820px] font-editorial text-[clamp(32px,5vw,58px)] leading-[1.08]">{article.title}</h1>
              <p className="mt-4 max-w-[760px] text-[13px] leading-7 text-white/65">{article.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2"><button onClick={() => toggleFavorite(article.slug)} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/70 transition hover:border-gold/45 hover:text-gold"><Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />{isSaved ? 'Saqlanganlardan olib tashlash' : 'Saqlab qo‘yish'}</button><button onClick={shareArticle} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[10px] text-white/70 transition hover:border-gold/45 hover:text-gold">{copied ? <Check size={14} /> : <Share2 size={14} />}{copied ? 'Havola nusxalandi' : 'Ulashish'}</button></div>
            </div>
          </header>
          <div className="news-detail-copy mx-auto mt-8 max-w-[760px] space-y-5 text-[13px] leading-7 text-white/75 sm:text-[14px]">{article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="mx-auto mt-10 flex max-w-[760px] flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center"><Link to="/news" className="inline-flex items-center gap-2 text-[11px] text-gold"><ArrowLeft size={14} /> Barcha yangiliklar</Link><Link to="/contact" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-gold px-5 text-[10px] font-semibold text-[#061321]">Savolingiz bormi? Bog‘laning <ArrowUpRight size={13} /></Link></div>
        </article>
      </main>
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize);
  return (
    <main className="news-page min-h-screen bg-[#061321] pb-16 pt-28 text-cream sm:pt-32">
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-56px))]">
        <section className="news-hero image-copy-contrast relative isolate overflow-hidden rounded-[24px] border border-white/10 bg-[#0b1b2b] p-6 sm:p-10 lg:p-12">
          <img src="/assets/news-stage.webp" alt="Sahna va madaniy tadbir" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061321] via-[#061321]/90 to-[#061321]/35" />
          <p className="flex items-center gap-3 text-[9px] font-semibold tracking-[.23em] text-gold"><span className="h-px w-8 bg-gold" />YANGILIKLAR LENTASI</p>
          <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_.7fr] lg:items-end">
            <div><h1 className="max-w-[660px] font-editorial text-[clamp(38px,6vw,72px)] leading-[1.02] tracking-[-.035em]">Madaniyatdan <em className="text-gold">xabardor bo‘ling.</em></h1><p className="mt-4 max-w-[540px] text-[12px] leading-6 text-white/65 sm:text-[14px]">Platforma yangiliklari, tanlov e’lonlari va ijodiy jarayonlar haqidagi materiallar bir sahifada.</p></div>
            <label className="relative block"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Sarlavha yoki mavzu bo‘yicha izlash" className="min-h-12 w-full rounded-full border border-white/15 bg-[#061321]/65 pl-11 pr-4 text-[11px] text-cream outline-none transition placeholder:text-white/40 focus:border-gold/50" /></label>
          </div>
          <div className="mt-7 flex flex-wrap gap-2 text-[9px] text-white/70"><span className="rounded-full border border-white/15 bg-[#061321]/40 px-3 py-1.5">{newsArticles.length} ta material</span><span className="rounded-full border border-white/15 bg-[#061321]/40 px-3 py-1.5">Tanlov · madaniyat · imkoniyat</span></div>
        </section>

        {!search && category === 'Barchasi' && !onlySaved && <section className="news-feature mt-6 grid overflow-hidden rounded-[22px] border border-white/10 bg-[#0b1b2b] md:grid-cols-[1.05fr_.95fr]">
          <Link to={`/news/${featured.slug}`} className="relative min-h-[230px] overflow-hidden sm:min-h-[300px]"><img src={featured.image} alt={featured.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]" /><div className="absolute inset-0 bg-gradient-to-t from-[#061321]/85 via-transparent to-[#061321]/10" /><span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#061321]/70 px-3 py-1.5 text-[9px] text-gold">TANLOV NAMUNASI</span></Link>
          <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10"><p className="flex items-center gap-2 text-[9px] uppercase tracking-[.18em] text-gold"><Sparkles size={13} />TAVSIYA ETILGAN</p><span className="mt-4 flex items-center gap-2 text-[9px] text-white/45"><CalendarDays size={12} className="text-gold" />{featured.date}</span><Link to={`/news/${featured.slug}`}><h2 className="mt-3 font-editorial text-[clamp(25px,3vw,39px)] leading-[1.15] text-cream">{featured.title}</h2></Link><p className="mt-3 text-[11px] leading-6 text-white/55">{featured.summary}</p><Link to={`/news/${featured.slug}`} className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-gold/40 px-4 text-[10px] font-medium text-gold transition hover:bg-gold hover:text-[#061321]">Maqolani o‘qish <ArrowUpRight size={14} /></Link></div>
        </section>}

        <section className="mt-8">
          <div className="news-toolbar flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="news-category-rail flex gap-2 overflow-x-auto pb-1">
              {newsCategories.map((item) => <button key={item} onClick={() => { setCategory(item); setOnlySaved(false); }} aria-pressed={!onlySaved && category === item} className={`shrink-0 rounded-full border px-3.5 py-2 text-[10px] transition ${!onlySaved && category === item ? 'border-gold bg-gold text-[#061321]' : 'border-white/12 text-white/60 hover:border-gold/45 hover:text-gold'}`}>{item}</button>)}
              <button onClick={() => { setOnlySaved((value) => !value); setCategory('Barchasi'); }} aria-pressed={onlySaved} className={`shrink-0 rounded-full border px-3.5 py-2 text-[10px] transition ${onlySaved ? 'border-gold bg-gold text-[#061321]' : 'border-white/12 text-white/60 hover:border-gold/45 hover:text-gold'}`}><span className="inline-flex items-center gap-1.5"><Heart size={12} fill={onlySaved ? 'currentColor' : 'none'} />Sevimlilar ({favorites.length})</span></button>
            </div>
            <div className="flex items-center justify-between gap-4 text-[10px] text-white/50 lg:justify-end"><span>{filtered.length} ta material</span><label className="flex items-center gap-2">Saralash<select value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-9 rounded-full border border-white/15 bg-[#0b1b2b] px-3 text-[10px] text-cream outline-none focus:border-gold/50"><option value="newest">Yangi avval</option><option value="oldest">Eski avval</option><option value="alphabetical">Alifbo bo‘yicha</option></select></label></div>
          </div>

          {shown.length ? <div className="news-grid mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{shown.map((item, index) => <NewsCard key={item.slug} article={item} index={index} saved={favorites.includes(item.slug)} onToggle={toggleFavorite} />)}</div> : <div className="contact-panel mt-5 rounded-2xl border border-white/10 bg-[#0b1b2b] p-8 text-center"><Search size={22} className="mx-auto text-gold" /><h2 className="mt-3 font-editorial text-2xl">Mos material topilmadi</h2><p className="mt-2 text-[11px] text-white/55">Qidiruv so‘zi yoki filtrni o‘zgartirib ko‘ring.</p><button onClick={() => { setSearch(''); setCategory('Barchasi'); setOnlySaved(false); }} className="mt-4 rounded-full border border-gold/35 px-4 py-2 text-[10px] text-gold">Filtrlarni tozalash</button></div>}

          {totalPages > 1 && <nav aria-label="Yangiliklar sahifalari" className="mt-7 flex items-center justify-center gap-2"><button disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} aria-label="Oldingi sahifa" className="grid size-10 place-items-center rounded-full border border-white/15 text-white/60 transition enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-35"><ArrowLeft size={14} /></button>{Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => <button key={number} aria-current={page === number ? 'page' : undefined} onClick={() => setPage(number)} className={`grid size-10 place-items-center rounded-full border text-[10px] transition ${page === number ? 'border-gold bg-gold text-[#061321]' : 'border-white/15 text-white/65 hover:border-gold/45 hover:text-gold'}`}>{number}</button>)}<button disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} aria-label="Keyingi sahifa" className="grid size-10 place-items-center rounded-full border border-white/15 text-white/60 transition enabled:hover:border-gold enabled:hover:text-gold disabled:opacity-35"><ArrowRight size={14} /></button></nav>}
        </section>

        <section className="news-contact-cta mt-10 flex flex-col justify-between gap-5 rounded-[20px] border border-gold/20 bg-gradient-to-r from-[#10284a] to-[#0b1b2b] p-5 sm:flex-row sm:items-center sm:p-7"><div><p className="text-[9px] uppercase tracking-[.18em] text-gold">SAVOLINGIZ BORMI?</p><h2 className="mt-1 font-editorial text-2xl">Biz bilan bog‘laning</h2><p className="mt-1 text-[10px] text-white/55">Tanlov, tadbir yoki platforma haqida murojaat qoldiring.</p></div><Link to="/contact" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-gold px-5 text-[10px] font-semibold text-[#061321]">Aloqa sahifasiga o‘tish <ArrowRight size={14} /></Link></section>
      </div>
    </main>
  );
}
