import React from 'react';
import {motion} from 'framer-motion';
import {CalendarDays,ArrowRight} from 'lucide-react';
import { Link } from 'react-router-dom';
import {news} from '../data/content.js';
import GoldButton from '../components/GoldButton.jsx';

export default function News(){
  return <section id="news" className="bg-[#081726] py-24 md:py-32">
    <div className="mx-auto w-[88%] max-w-[1300px]">
      <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[9px] tracking-[3px] text-gold"><span className="h-px w-7 bg-gold"/>YANGILIKLAR</p>
          <h2 className="font-editorial text-[clamp(38px,5vw,68px)] leading-none">Yangiliklar <em className="text-gold">lentasi</em></h2>
          <p className="mt-5 max-w-md text-xs leading-7 text-slate-400">Platformadagi eng so‘nggi yangiliklar, e’lonlar va muhim voqealar bilan tanishing.</p>
        </div>
        <GoldButton secondary href="/news">Barcha yangiliklar</GoldButton>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {news.map((n,i)=><motion.div key={n.title} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[.02] transition hover:-translate-y-1 hover:border-gold/30">
          <div className="relative h-56 overflow-hidden"><img src={n.image} alt={n.category} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/><span className="absolute left-4 top-4 rounded-full border border-white/20 bg-ink/50 px-3 py-1 text-[9px] text-gold backdrop-blur">{n.category}</span></div>
          <Link to={`/news/${['ovoz-nafas','yosh-ijrochilar','ariza-tekshiruv'][i] || 'ovoz-nafas'}`} className="relative block p-5"><span className="flex items-center gap-2 text-[9px] text-slate-500"><CalendarDays size={12} className="text-gold"/>{n.date}</span><h3 className="mt-4 min-h-[55px] font-editorial text-xl leading-tight text-cream">{n.title}</h3><span className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[9px] tracking-widest text-slate-500">BATAFSIL O‘QISH<ArrowRight size={14} className="text-gold transition group-hover:translate-x-1"/></span></Link>
        </motion.div>)}
      </div>
    </div>
  </section>;
}
