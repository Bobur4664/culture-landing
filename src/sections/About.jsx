import React,{useEffect,useRef,useState} from 'react';
import {motion,AnimatePresence,useScroll,useTransform,useSpring,useMotionValue,useMotionValueEvent,useInView} from 'framer-motion';
import {ArrowUpRight,Shield,Lightbulb,Globe2,MapPin,Search,Users,CalendarDays,UserRound,Trophy,FileText,Mail,ChevronLeft,ChevronRight,Check,Star} from 'lucide-react';
import {timeline} from '../data/content.js';
import uzbekistanMapSvg from '../assets/uzbekistan-regions.svg?raw';

/* har bir davr uchun rasm + qo'shimcha ma'lumot — timeline bilan bir xil uzunlikda (3 ta) */
const ERAS=[
  {image:'/assets/menu/timeline-ancient.png',place:'O‘zbekiston',fact:'Ijodiy tanlovlarni bir joyda jamlash platformaning asosiy g‘oyasiga aylandi.'},
  {image:'/assets/menu/timeline-putty.jpg',place:'Respublika',fact:'Tanlov qoidalari, arizalar va baholash bosqichlari raqamli kabinetlarda birlashtirildi.'},
  {image:'/assets/menu/timeline-modern.png',place:'Xalqaro',fact:'Katalog, ochiq natijalar va tashkilotchilar uchun xizmatlar bir-biri bilan bog‘landi.'},
];
const N=ERAS.length;
const IMPACT_STATS=[
  {value:'0',label:'Ishtirokchilar'},
  {value:'7',label:'Tadbirlar'},
  {value:'0',label:'G‘oliblar'},
  {value:'1',label:'Tashkilotlar'},
];
const IMPACT_CARDS=[
  {number:'01',title:'Bizning maqsadimiz',description:'Iste’dodlarni qo‘llab-quvvatlash, ijodiy salohiyatni yuzaga chiqarish, milliy madaniyat va san’atni rivojlantirish.',image:'/assets/timeline-ancient.png',icon:Shield,tag:'MAQSAD'},
  {number:'02',title:'Bizning qarashimiz',description:'O‘zbekistonda iqtidor va ijodni rag‘batlantiruvchi, keng qamrovli va xalqaro miqyosda tan olingan platformaga aylanish.',image:'/assets/timeline-crafts.png',icon:Lightbulb,tag:'QARASH'},
  {number:'03',title:'Bizning qadriyatlarimiz',description:'Adolatlilik · Shaffoflik · Ochiqlik · Teng imkoniyat · Rivojlanish',image:'/assets/timeline-modern.png',icon:Globe2,tag:'QADRIYATLAR'},
];

const REGIONS=[
  {code:'1703',name:'Andijon viloyati'},
  {code:'1706',name:'Buxoro viloyati'},
  {code:'1708',name:'Jizzax viloyati'},
  {code:'1710',name:'Qashqadaryo viloyati'},
  {code:'1712',name:'Navoiy viloyati'},
  {code:'1714',name:'Namangan viloyati'},
  {code:'1718',name:'Samarqand viloyati'},
  {code:'1722',name:'Surxondaryo viloyati'},
  {code:'1724',name:'Sirdaryo viloyati'},
  {code:'1726',name:'Toshkent shahar'},
  {code:'1727',name:'Toshkent viloyati'},
  {code:'1730',name:"Farg'ona viloyati"},
  {code:'1733',name:'Xorazm viloyati'},
  {code:'1735',name:"Qoraqalpog'iston Respublikasi"},
];

function ParticipantRegions({selected,onSelect}){
  const [query,setQuery]=useState('');
  const filtered=REGIONS.filter(({name})=>name.toLocaleLowerCase('uz').includes(query.toLocaleLowerCase('uz')));
  return <aside className="relative flex h-[58svh] min-h-[420px] flex-col overflow-hidden rounded-2xl border border-gold/25 bg-[#061321] p-3 text-white shadow-[0_24px_64px_rgba(0,0,0,.35)] sm:p-4 lg:min-h-[500px]">
    <div className="pointer-events-none absolute inset-0 opacity-[.05] [background-image:linear-gradient(rgba(217,164,65,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(217,164,65,.5)_1px,transparent_1px)] [background-size:26px_26px]"/>
    <div className="relative mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
      <h3 className="flex items-center gap-2 text-[11px] font-semibold leading-tight sm:text-xs"><Users size={15} className="shrink-0 text-gold"/>Hududlar bo‘yicha ishtirokchilar</h3>
      <span className="shrink-0 rounded-full border border-gold/20 px-2 py-1 text-[8px] text-white/50">14 hudud</span>
    </div>
    <label className="relative mb-3 flex items-center gap-2 rounded-lg border border-white/15 bg-white/[.025] px-3 py-2.5 text-white/50 transition focus-within:border-gold/60">
      <Search size={14}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Hududni qidirish…" aria-label="Hududni qidirish" className="min-w-0 flex-1 bg-transparent text-[10px] text-white outline-none placeholder:text-white/35"/>
    </label>
    <div className="relative min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1 [scrollbar-color:#9b7838_#0b1724] [scrollbar-width:thin]">
      {filtered.map(({name})=><button key={name} onClick={()=>onSelect(name)} className={`flex w-full items-center gap-2.5 rounded-full border px-3 py-2 text-left text-[10px] transition sm:text-[11px] ${selected===name?'border-gold/70 bg-gold/10 text-cream':'border-white/10 bg-white/[.025] text-slate-200 hover:border-gold/40 hover:bg-gold/[.04]'}`}>
        <MapPin size={12} className="shrink-0 text-gold"/><span className="min-w-0 flex-1 truncate">{name}</span><strong className="font-semibold text-white">0</strong><span aria-hidden="true" className="text-gold">→</span>
      </button>)}
      {!filtered.length&&<p className="rounded-xl border border-white/10 p-4 text-center text-[10px] text-white/45">Hudud topilmadi</p>}
    </div>
    <button onClick={()=>{onSelect('');setQuery('')}} className="relative mt-3 flex w-full items-center gap-2.5 rounded-full border border-gold/30 bg-white/[.025] px-3 py-2.5 text-left text-[10px] font-semibold transition hover:border-gold/70 hover:bg-gold/[.06] sm:text-[11px]">
      <MapPin size={12} className="text-gold"/><span className="flex-1">Barcha hududlar (14)</span><span className="text-gold">→</span>
    </button>
  </aside>;
}

function UzbekistanMap({selected,onSelect}){
  const mapRef=useRef(null);
  useEffect(()=>{
    const markers=mapRef.current?.querySelectorAll('.milliy-map-marker')||[];
    markers.forEach(marker=>marker.setAttribute('aria-pressed',String(marker.getAttribute('data-map-name')===selected)));
    const activeCode=REGIONS.find(region=>region.name===selected)?.code;
    mapRef.current?.querySelectorAll('.milliy-map-region').forEach(path=>path.classList.toggle('is-active',path.getAttribute('data-map-region')===activeCode));
  },[selected]);
  const selectFromMap=(event)=>{const marker=event.target.closest?.('.milliy-map-marker');if(marker)onSelect(marker.getAttribute('data-map-name')||'')};
  const keySelectFromMap=(event)=>{if(event.key!=='Enter'&&event.key!==' ')return;const marker=event.target.closest?.('.milliy-map-marker');if(marker){event.preventDefault();onSelect(marker.getAttribute('data-map-name')||'')}};
  return <div className="relative mt-5 w-full max-w-[460px] overflow-hidden rounded-xl border border-gold/15 bg-[#081726]/45 px-2 py-2 sm:mt-6 sm:px-3">
    <style>{`.uzbekistan-map-container>svg{width:100%;height:100%;display:block;overflow:visible}.uzbekistan-map-container .milliy-map-region{fill:#10263d;stroke:#d9a441;stroke-width:1.15;stroke-linejoin:round;transition:fill .25s ease,stroke .25s ease}.uzbekistan-map-container .milliy-map-region:hover,.uzbekistan-map-container .milliy-map-region.is-active{fill:#1a3c5a;stroke:#f4c66b;stroke-width:1.8}.uzbekistan-map-container .milliy-marker-hit{fill:transparent}.uzbekistan-map-container .milliy-marker-dot{fill:#081726;stroke:#d9a441;stroke-width:2;transition:fill .2s ease,stroke .2s ease}.uzbekistan-map-container .milliy-map-marker text{fill:#f5f0e7;font-size:10px;font-weight:700;pointer-events:none}.uzbekistan-map-container .milliy-map-marker:hover .milliy-marker-dot,.uzbekistan-map-container .milliy-map-marker[aria-pressed=true] .milliy-marker-dot{fill:#d9a441;stroke:#fff0c2}.uzbekistan-map-container .milliy-marker-leader{fill:none;stroke:#d9a441;stroke-width:1.5}`}</style>
    <div ref={mapRef} className="uzbekistan-map-container h-[190px] w-full sm:h-[250px]" onClick={selectFromMap} onKeyDown={keySelectFromMap} dangerouslySetInnerHTML={{__html:uzbekistanMapSvg}}/>
    <div className="flex items-center justify-between gap-2 px-1 text-[8px] text-white/50"><span className="truncate">{selected||'O‘zbekiston hududlari'}</span><span className="shrink-0 rounded-full border border-white/15 px-2 py-1">0 ishtirokchi</span></div>
  </div>;
}

const PLATFORM_FEATURES=[
  {title:'O‘zingizga mos tanlov',description:'Yo‘nalish, yosh, hudud va ishtirok shartlari bo‘yicha qidiring.',icon:Search},
  {title:'Muhim sanalar',description:'E’lon qilingan tadbirlarni taqvimda kuzating.',icon:CalendarDays},
  {title:'Shaxsiy kabinet',description:'Arizalar, hujjatlar va tashkilotchi xabarlari bir joyda.',icon:UserRound},
  {title:'Tasdiqlangan natijalar',description:'E’lon qilingan o‘rinlar va baholash tartibi bilan tanishing.',icon:Trophy},
];

function PlatformFeatureMenu({active,onSelect}){
  return <div className="relative z-10 grid grid-cols-2 gap-2 lg:block lg:space-y-2.5">
    <p className="col-span-2 hidden max-w-xs text-xs leading-6 text-slate-300 lg:mb-4 lg:block">Tanlov izlashdan yakuniy natijagacha kerakli vositalar bir joyda.</p>
    {PLATFORM_FEATURES.map(({title,description,icon:Icon},i)=><button key={title} onClick={()=>onSelect(i)} aria-pressed={active===i} className={`group flex w-full items-center gap-2 rounded-xl border p-2.5 text-left transition duration-300 lg:gap-3 lg:rounded-2xl lg:p-3.5 ${active===i?'border-gold/70 bg-gold/[.09] shadow-[0_10px_30px_rgba(0,0,0,.18)]':'border-white/10 bg-[#071522]/55 hover:border-gold/35 hover:bg-white/[.035]'}`}>
      <span className={`grid size-8 shrink-0 place-items-center rounded-lg border transition lg:size-10 lg:rounded-xl ${active===i?'border-gold/40 bg-gold/15 text-gold':'border-white/10 bg-white/[.035] text-white/55 group-hover:text-gold'}`}><Icon size={16} strokeWidth={1.7}/></span>
      <span className="min-w-0 flex-1"><span className={`block text-[9px] font-semibold leading-tight sm:text-[10px] lg:text-xs ${active===i?'text-cream':'text-white/85'}`}>{title}</span><span className="mt-1 hidden text-[9px] leading-4 text-slate-400 lg:block">{description}</span></span>
      <ArrowUpRight size={14} className={`shrink-0 transition ${active===i?'text-gold':'text-white/30 group-hover:text-gold'}`}/>
    </button>)}
  </div>;
}

function PlatformFeaturePreview({active}){
  const [month,setMonth]=useState(2);
  const months=['Yanvar','Fevral','Mart','Aprel','May'];
  return <AnimatePresence mode="wait"><motion.aside key={active} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3}} className="relative flex h-[40svh] min-h-[300px] flex-col overflow-hidden rounded-2xl border border-gold/25 bg-[#071522]/90 p-3 shadow-[0_24px_64px_rgba(0,0,0,.35)] sm:h-[46svh] sm:min-h-[340px] sm:p-4 lg:h-[60svh] lg:min-h-[470px] lg:p-5">
    <div className="pointer-events-none absolute inset-0 opacity-[.045] [background-image:linear-gradient(rgba(217,164,65,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(217,164,65,.6)_1px,transparent_1px)] [background-size:28px_28px]"/>
    <div className="relative flex items-center justify-between border-b border-white/10 pb-3"><span className="text-[8px] tracking-[2px] text-gold">0{active+1} / 04</span><span className="text-[8px] tracking-[1.5px] text-white/35">PLATFORMA IMKONIYATLARI</span></div>
    <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center py-4">
      <h4 className="mb-4 text-center font-editorial text-2xl leading-tight text-cream sm:text-3xl">{['Tanlovingizni toping','Muhim sanalar bir joyda','Shaxsiy makon','Har bir natija tushunarli'][active]}</h4>
      {active===0&&<div className="w-full max-w-[470px]">
        <div className="flex items-center gap-3 rounded-full border border-gold/40 bg-[#0a1d30] px-4 py-3 text-[10px] text-white/50"><Search size={15} className="text-gold"/><span className="flex-1">Nomi yoki yo‘nalishi bo‘yicha</span><ArrowUpRight size={13} className="text-gold"/></div>
        <div className="my-3 flex justify-center gap-2">{['Yo‘nalish','Hudud','Yosh'].map(v=><span key={v} className="rounded-full border border-gold/30 px-3 py-1.5 text-[9px] text-cream/80">{v}⌄</span>)}</div>
        <div className="grid grid-cols-3 gap-2">{[['Musiqa',CalendarDays],['Badiiy so‘z',FileText],['Tasviriy san’at',Star]].map(([v,Icon])=><div key={v} className="flex h-24 flex-col justify-between rounded-xl border border-white/15 bg-white/[.025] p-3 text-[10px] text-cream"><Icon size={18} className="text-gold"/>{v}<ArrowUpRight size={12} className="self-end text-gold"/></div>)}</div>
        <a href="/contests" className="mt-4 flex items-center justify-center gap-2 rounded-full border border-gold/45 bg-gold/[.08] py-2.5 text-[10px] font-semibold text-cream transition hover:bg-gold/15">Tanlovlarni ko‘rish<ArrowUpRight size={13}/></a>
      </div>}
      {active===1&&<div className="w-full max-w-[390px] rounded-2xl border border-white/15 bg-[#0a1d30]/85 p-4">
        <div className="mb-4 flex items-center justify-between"><button aria-label="Oldingi oy" onClick={()=>setMonth(m=>Math.max(0,m-1))} className="grid size-7 place-items-center rounded-lg border border-white/10 text-gold"><ChevronLeft size={15}/></button><strong className="text-xs text-cream">{months[month]} 2026</strong><button aria-label="Keyingi oy" onClick={()=>setMonth(m=>Math.min(months.length-1,m+1))} className="grid size-7 place-items-center rounded-lg border border-white/10 text-gold"><ChevronRight size={15}/></button></div>
        <div className="grid grid-cols-7 gap-y-2 text-center text-[9px] text-white/50">{['Du','Se','Ch','Pa','Ju','Sh','Ya'].map(d=><span key={d} className="pb-1 text-gold/80">{d}</span>)}{Array.from({length:35},(_,i)=><span key={i} className={`mx-auto grid size-7 place-items-center rounded-lg ${[7,14,21].includes(i)?'bg-gold/15 text-gold':'text-cream/80'}`}>{i<3?'':i-2}</span>)}</div>
        <div className="mt-3 border-t border-white/10 pt-2">{['7-mart — Arizalar qabulining boshlanishi','14-mart — Arizalar qabulining yakunlanishi'].map(item=><div key={item} className="flex gap-2 border-b border-white/[.07] py-2 text-[9px] text-slate-300"><CalendarDays size={13} className="shrink-0 text-gold"/>{item}</div>)}</div>
      </div>}
      {active===2&&<div className="w-full max-w-[420px] rounded-2xl border border-white/15 bg-[#0a1d30]/85 p-4 sm:p-5">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4"><span className="grid size-10 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold"><UserRound size={18}/></span><div className="flex-1"><strong className="block text-[11px] text-cream">Ishtirokchi profili</strong><span className="text-[9px] text-white/45">Shaxsiy kabinet</span></div><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[8px] text-emerald-300">Faol</span></div>
        <p className="mt-4 text-[10px] font-semibold text-cream">Arizangiz holati</p><div className="my-5 flex items-center"><div className="grid size-7 place-items-center rounded-full border border-gold bg-gold/15 text-gold"><Check size={13}/></div><span className="h-px flex-1 bg-gold/50"/><div className="grid size-7 place-items-center rounded-full border border-gold bg-[#0a1d30] text-gold">•</div><span className="h-px flex-1 bg-white/15"/><div className="grid size-7 place-items-center rounded-full border border-white/20 text-white/50">○</div></div><div className="mb-4 flex justify-between text-[8px] text-slate-400"><span>Yuborildi</span><span>Ko‘rib chiqilmoqda</span><span>Natija</span></div>
        <div className="space-y-2">{[[FileText,'Ariza nusxasi','Yuborilgan arizaning PDF fayli'],[Mail,'Tashkilotchidan xabar','Arizangiz bo‘yicha yangiliklar']].map(([Icon,title,sub])=><div key={title} className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2.5"><Icon size={15} className="text-gold"/><span className="flex-1"><b className="block text-[9px] text-cream">{title}</b><small className="text-[8px] text-white/45">{sub}</small></span><ArrowUpRight size={12} className="text-gold"/></div>)}</div>
      </div>}
      {active===3&&<div className="w-full max-w-[460px]">
        <div className="mb-3 grid grid-cols-3 gap-2">{[['1','Ishtirokchi 01','92.4 ball'],['2','Ishtirokchi 02','87.6 ball'],['3','Ishtirokchi 03','85.9 ball']].map(([rank,name,score])=><div key={rank} className="rounded-xl border border-white/15 bg-[#0a1d30]/85 p-3 text-center"><span className="mx-auto mb-2 grid size-7 place-items-center rounded-full bg-gold/15 font-editorial text-sm text-gold">{rank}</span><b className="block text-[8px] text-cream">{name}</b><span className="text-[8px] text-slate-400">{score}</span></div>)}</div>
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0a1d30]/85 text-[8px]"><div className="grid grid-cols-4 bg-gold/[.10] px-3 py-2 text-gold"><span>Ishtirokchi</span><span className="text-center">Hakamlar</span><span className="text-center">Ovozlar</span><span className="text-right">Yakuniy</span></div>{[['Ishtirokchi 01','90.8','94.0','92.4'],['Ishtirokchi 02','86.9','88.3','87.6'],['Ishtirokchi 03','84.1','87.7','85.9']].map(row=><div key={row[0]} className="grid grid-cols-4 border-t border-white/[.07] px-3 py-3 text-slate-300"><span>{row[0]}</span>{row.slice(1).map((v,i)=><span key={i} className="text-center">{v}</span>)}</div>)}</div>
        <p className="mt-3 text-center text-[9px] text-white/45">Hisoblash usuli tanlov nizomiga bog‘liq.</p>
      </div>}
    </div>
    <div className="relative flex items-center justify-center gap-2 border-t border-white/10 pt-3 text-[9px] text-white/45"><span className="size-1.5 rounded-full bg-gold"/>{['Mos tanlovlarni toping','Sanani belgilang','Arizangizni kuzating','Natijalarni ko‘ring'][active]}<span className="ml-2 h-px w-7 bg-gold/50"/></div>
  </motion.aside></AnimatePresence>;
}

function CulturalImpact(){
  const ref=useRef(null),visible=useInView(ref,{once:true,amount:.15});
  return <section ref={ref} id="cultural-impact" className="relative overflow-hidden bg-[#061321] pb-12 pt-20 md:pb-16 md:pt-24">
    <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#d9a441]/[0.04] blur-[100px]"/>
    <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.025] blur-[100px]"/>
    <div className="relative mx-auto w-[90%] max-w-[1400px]">
      <div className="grid gap-6">
        <motion.div initial={{opacity:0,y:20}} animate={visible?{opacity:1,y:0}:{}} transition={{duration:.7}}>
          <h2 className="font-editorial text-[clamp(32px,4.3vw,58px)] leading-[.98] tracking-[-.045em] text-[#f5f0e7]">Biz <span className="italic text-[#d9a441]">haqimizda</span></h2>
          <p className="mt-4 max-w-[620px] text-[12px] leading-6 text-white/60">Milliy tanlovlar — iqtidor, ijod va madaniyatni rivojlantiruvchi yagona platforma.</p>
          <a href="https://xandatanlov.unisergroup.uz/#about-services-title" className="group mt-4 inline-flex items-center gap-2 rounded-full border border-[#d9a441]/55 px-4 py-2 text-[10px] text-[#d9a441] transition hover:bg-[#d9a441]/10">Platforma haqida<ArrowUpRight size={12} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></a>
        </motion.div>
      </div>
      <motion.div initial={{opacity:0,y:15}} animate={visible?{opacity:1,y:0}:{}} transition={{duration:.65,delay:.2}} className="mt-7 grid grid-cols-2 border-y border-white/[0.09] sm:grid-cols-4">
        {IMPACT_STATS.map((stat,i)=><div key={stat.label} className={`py-4 ${i!==0?'sm:border-l sm:border-white/[0.09] sm:pl-5':''} ${i>=2?'border-t border-white/[0.09] sm:border-t-0':''}`}>
          <div className="font-editorial text-[26px] leading-none text-[#f5f0e7]">{stat.value}</div><p className="mt-1.5 text-[9px] text-white/40">{stat.label}</p>
        </div>)}
      </motion.div>
      <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {IMPACT_CARDS.map((card,i)=>{const Icon=card.icon;return <motion.article key={card.number} initial={{opacity:0,y:20}} animate={visible?{opacity:1,y:0}:{}} transition={{duration:.6,delay:.3+i*.1}} whileHover={{y:-4}} className="image-copy-contrast group relative h-[230px] overflow-hidden rounded-lg border border-white/[0.09] bg-[#091827] sm:h-[250px]">
          <motion.img src={card.image} alt={card.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" whileHover={{scale:1.06}} transition={{duration:.8}}/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#03101b] via-[#03101b]/45 to-[#03101b]/10"/><div className="absolute inset-0 bg-[#d9a441]/0 transition-colors duration-500 group-hover:bg-[#d9a441]/[0.045]"/>
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between"><span className="text-[8px] tracking-[2px] text-white/55">{card.number} / 03</span><span className="grid size-7 place-items-center rounded-full border border-white/20 text-white/70 transition-all duration-300 group-hover:border-[#d9a441] group-hover:bg-[#d9a441] group-hover:text-[#061321]"><ArrowUpRight size={12}/></span></div>
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5"><div className="mb-2 flex items-center gap-2"><Icon size={13} strokeWidth={1.5} className="text-[#d9a441]"/><span className="text-[8px] tracking-[1.8px] text-[#d9a441]">{card.tag}</span></div><h3 className="font-editorial text-[28px] leading-none text-[#f5f0e7]">{card.title}</h3><p className="mt-2 max-w-[300px] text-[10px] leading-[1.65] text-white/55">{card.description}</p><div className="mt-3 flex items-center gap-2 border-t border-white/15 pt-2.5"><span className="text-[7px] tracking-[1.5px] text-white/30">TANLOV / {card.number}</span><span className="ml-auto h-px w-6 bg-[#d9a441]/50 transition-all duration-500 group-hover:w-12"/></div></div>
        </motion.article>})}
      </div>
      <div className="mt-5 flex items-center justify-between"><span className="text-[7px] tracking-[2px] text-white/25">MAQSAD · QARASH · QADRIYATLAR</span><span className="text-[8px] tracking-[2px] text-[#d9a441]/80">MILLIY TANLOVLAR</span></div>
    </div>
  </section>;
}

export default function About(){
  const wrap=useRef(null),[a,setA]=useState(0),[selectedRegion,setSelectedRegion]=useState(''),[featureIndex,setFeatureIndex]=useState(0);
  const {scrollYProgress:sp}=useScroll({target:wrap,offset:['start start','end end']});
  useMotionValueEvent(sp,'change',v=>{if(window.innerWidth>=1024)setA(Math.min(N-1,Math.max(0,Math.floor(v*N))))});
  const fill=useSpring(sp,{stiffness:100,damping:30,mass:.3});
  const jump=i=>{if(window.innerWidth<1024){setA(i);return}const el=wrap.current;if(!el)return;const top=el.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:top+(el.offsetHeight-innerHeight)*((i+.5)/N),behavior:'smooth'})};

  /* rasm kartasining 3D og'ishi */
  const mx=useMotionValue(0),my=useMotionValue(0),rx=useSpring(useTransform(my,[-.5,.5],[5,-5]),{stiffness:120,damping:18}),ry=useSpring(useTransform(mx,[-.5,.5],[-6,6]),{stiffness:120,damping:18});
  const tilt=e=>{const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5)};
  const e=timeline[a],x=ERAS[a];

  return <section id="about" className="relative bg-[#081726]">
    <CulturalImpact />

    {/* ===== 2. STICKY MADANIY SAYOHAT: scroll davrlarni almashtiradi ===== */}
    <div ref={wrap} className="about-story light-dark-section relative lg:h-[320svh]">
      <div className="relative min-h-[100svh] lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-0 lg:overflow-hidden">
        <AnimatePresence>
          <motion.div key={a} initial={{opacity:0}} animate={{opacity:.2}} exit={{opacity:0}} transition={{duration:1}} className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl" style={{backgroundImage:`url('${x.image}')`}}/>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_60%_50%,transparent,#081726_85%)]"/>

        <div className="relative mx-auto flex min-h-[100svh] w-[88%] max-w-[1350px] flex-col pb-6 pt-[88px] lg:h-full lg:min-h-0 lg:pt-24">
          <div className="flex items-end justify-between border-b border-white/10 pb-4">
            <div><p className="text-[9px] tracking-[2.8px] text-gold">{a===2?'PLATFORMA IMKONIYATLARI':'TASHKILOTCHILAR UCHUN'}</p><h3 className="mt-2 font-editorial text-2xl md:text-4xl">{a===2?<>Ijodga vaqt. <span className="italic text-gold">Qolganiga qulaylik.</span></>:'Tadbir va tanlovlarni boshqaring'}</h3></div>
            <div className="flex items-baseline gap-2 font-editorial"><span className="relative h-10 w-14 overflow-hidden text-4xl text-gold"><AnimatePresence mode="popLayout"><motion.span key={a} initial={{y:'100%'}} animate={{y:0}} exit={{y:'-100%'}} transition={{duration:.5,ease:[.2,.7,.1,1]}} className="absolute inset-0">0{a+1}</motion.span></AnimatePresence></span><span className="text-sm text-white/30">/ 0{N}</span></div>
          </div>

          <div className={`grid min-h-0 flex-1 items-center gap-5 py-4 lg:gap-10 ${a===2?'lg:grid-cols-[170px_.9fr_1.1fr]':'lg:grid-cols-[210px_1fr_1.1fr]'}`}>
            {/* chap: davrlar relsi */}
            <nav aria-label="Tashkilotchilar bosqichlari" className="relative flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:overflow-visible">
              <span className="absolute bottom-3 left-[6px] top-3 hidden w-px bg-white/10 lg:block"><motion.i style={{scaleY:fill}} className="absolute inset-0 origin-top bg-gold"/></span>
              {timeline.map((t,i)=><button key={t.name} onClick={()=>jump(i)} aria-current={i===a} className={`group relative flex shrink-0 items-center gap-4 rounded-full border px-4 py-2 text-left transition lg:rounded-none lg:border-0 lg:px-0 lg:py-3 ${i===a?'border-gold text-gold':'border-white/15 text-white/45 hover:text-white/80'}`}>
                <span className={`relative hidden size-[13px] shrink-0 rounded-full border transition-all duration-500 lg:block ${i<=a?'border-gold bg-gold':'border-white/30 bg-[#081726]'}`}>{i===a&&<span className="absolute -inset-1.5 animate-ping rounded-full border border-gold/60"/>}</span>
                <span className="text-[11px] lg:hidden">0{i+1}</span>
                <span className="hidden lg:block"><span className="block text-xs">{t.name}</span><span className="block text-[9px] tracking-widest opacity-60">{t.dates}</span></span>
              </button>)}
            </nav>

            {a===2?<>
            <PlatformFeatureMenu active={featureIndex} onSelect={setFeatureIndex}/>
            <PlatformFeaturePreview active={featureIndex}/>
            </>:<>
            {/* o'rta: matn */}
            <div className="relative min-h-[210px] lg:min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div key={a} initial={{opacity:0,y:34}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-22,transition:{duration:.25}}} transition={{duration:.7,ease:[.2,.7,.1,1]}} className="relative">
                  <span aria-hidden className="pointer-events-none absolute -top-10 left-0 select-none font-editorial text-[clamp(110px,17vw,260px)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,164,65,.2)] lg:-left-6">0{a+1}</span>
                  <p className="relative text-[10px] tracking-[3px] text-gold">{e.dates}</p>
                  <h4 className={`relative mt-3 font-editorial leading-[1.05] tracking-[-.03em] ${a===1?'text-[clamp(34px,3.8vw,54px)]':'text-[clamp(28px,3.2vw,46px)]'}`}>{e.title||e.name}</h4>
                  <p className="relative mt-4 max-w-md text-sm leading-7 text-slate-300">{e.text}</p>
                  {a===1&&<UzbekistanMap selected={selectedRegion} onSelect={setSelectedRegion}/>}
                  {a!==1&&<div className="relative mt-4 flex flex-wrap gap-2">
                    <a href="https://xandatanlov.unisergroup.uz/#organizers?item=apply" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2.5 text-[10px] font-semibold text-ink transition hover:bg-[#efbd5c]">Tadbir tashkil etish<ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a>
                    <a href="https://xandatanlov.unisergroup.uz/#organizers?item=conditions" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/20 px-4 py-2.5 text-[10px] text-cream transition hover:border-gold hover:text-gold">Hamkorlik shartlari</a>
                  </div>}
                  {e.features&&<div className="relative mt-4 hidden max-w-md gap-3 border-t border-white/10 pt-4 text-xs sm:grid sm:grid-cols-[90px_1fr]"><span className="text-[9px] tracking-[2px] text-gold">AFZALLIKLAR</span><span className="leading-6 text-slate-300">{e.features.join(' · ')}</span></div>}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* o'ng: rasm kartasi (3D) */}
            {a===1?<ParticipantRegions selected={selectedRegion} onSelect={setSelectedRegion}/>:<div className="[perspective:1200px]" onMouseMove={tilt} onMouseLeave={()=>{mx.set(0);my.set(0)}}>
              <motion.div style={{rotateX:rx,rotateY:ry}} className="relative h-[30svh] overflow-hidden rounded-2xl border border-gold/30 shadow-[0_30px_80px_rgba(0,0,0,.5)] lg:h-[60svh]">
                {ERAS.map((s,i)=><motion.div key={s.image} initial={false} animate={{clipPath:i<=a?'inset(0% 0 0 0)':'inset(100% 0 0 0)',scale:i===a?1:1.12}} transition={{duration:1,ease:[.76,0,.24,1]}} style={{zIndex:i}} className="absolute inset-0"><img src={s.image} alt={timeline[i].name} loading={i?'lazy':'eager'} decoding="async" className="size-full object-cover"/></motion.div>)}
                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#071525]/85 via-transparent to-transparent"/>
                {['left-3 top-3 border-l border-t','right-3 top-3 border-r border-t','bottom-3 left-3 border-b border-l','bottom-3 right-3 border-b border-r'].map(c=><i key={c} className={`pointer-events-none absolute z-20 size-5 border-gold/80 ${c}`}/>)}
                <p className="absolute bottom-5 left-5 z-20 font-editorial text-lg text-cream">{e.name}</p>
              </motion.div>
            </div>}
            </>}
          </div>
          <p className="hidden text-center text-[8px] tracking-[3px] text-white/30 md:block">BOSQICHLARNI KO‘RISH ↓</p>
        </div>
      </div>
    </div>

  </section>;
}
