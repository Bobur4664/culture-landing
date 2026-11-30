import React,{useRef,useState} from 'react';
import {motion,useMotionValue,useSpring} from 'framer-motion';
import {Landmark,Theater,Palette,Film,BookOpen,Music,Mic,ArrowUpRight,Sparkles,CalendarDays,Users,MonitorPlay} from 'lucide-react';
import {directions} from '../data/content.js';

const icons={Landmark,Theater,Palette,Film,BookOpen,Music,Mic};
const ease=[.2,.7,.1,1];

export default function Directions(){
  const [a,setA]=useState(null),[last,setLast]=useState(0),[category,setCategory]=useState('Barchasi'),box=useRef(null),tm=useRef(null);
  const limitedDirections = directions.slice(0, 7);

  const visibleDirections = category === 'Barchasi'
  ? limitedDirections
  : limitedDirections.filter(item => item.category === category);
  const categories=['Barchasi',...new Set(directions.map(item=>item.category))];
  const mx=useMotionValue(0),my=useMotionValue(0),rot=useMotionValue(0);
  const sx=useSpring(mx,{stiffness:150,damping:20}),sy=useSpring(my,{stiffness:150,damping:20}),sr=useSpring(rot,{stiffness:120,damping:12});
  /* kursor ortidan ergashuvchi rasm: pozitsiya + harakat tezligiga qarab egilish */
  const move=e=>{const r=box.current.getBoundingClientRect();mx.set(e.clientX-r.left);my.set(e.clientY-r.top);rot.set(Math.max(-9,Math.min(9,e.movementX*.5)));clearTimeout(tm.current);tm.current=setTimeout(()=>rot.set(0),90)};
  const on=i=>{setA(i);setLast(i)},show=a!==null;

  return <section id="activities" className="relative overflow-hidden bg-[#061321] py-24 md:py-32">
    <div className="pointer-events-none absolute -left-52 top-0 size-[600px] rounded-full bg-[#d9a441]/[.05] blur-[140px]"/>
    <div className="relative mx-auto w-[90%] max-w-[1400px]">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <motion.p initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[3px] text-[#d9a441]"><span className="h-px w-9 bg-[#d9a441]"/>Tanlovlar katalogi</motion.p>
          <h2 className="font-editorial text-[clamp(40px,5.6vw,88px)] leading-[1] tracking-[-.045em] text-[#f5f0e7]">
            {['Arizalar qabul qilinayotgan','tanlovlar'].map((l,r)=><span key={r} className={`block overflow-hidden pb-[.1em] ${r?'italic text-[#d9a441]':''}`}><motion.span className="block" initial={{y:'110%'}} whileInView={{y:0}} viewport={{once:true}} transition={{duration:1,delay:r*.15,ease}}>{l}</motion.span></span>)}
          </h2>
        </div>
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:.3}} className="max-w-sm">
          <p className="text-sm leading-7 text-[#aebbc9]">Hozirda ariza qabul qilinayotgan tanlovlar bilan tanishing va ishtirok eting.</p>
          <a href="https://xandatanlov.unisergroup.uz/#contests" className="group mt-6 inline-flex items-center gap-3 rounded-full border border-[#d9a441]/60 py-2 pl-6 pr-2 text-xs text-[#f5f0e7] transition hover:bg-[#d9a441]/10">Barcha tanlovlar<span className="grid size-9 place-items-center rounded-full bg-[#d9a441] text-[#061321] transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={15}/></span></a>
        </motion.div>
      </div>

      {/* RO'YXAT + kursorga ergashuvchi rasm */}
      <div ref={box} onMouseMove={move} onMouseLeave={()=>setA(null)} className="relative mt-14 md:mt-20">
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Tanlov kategoriyalari">
          {categories.map(item=><button key={item} type="button" aria-pressed={category===item} onClick={()=>{setCategory(item);setA(null);setLast(0)}} className={`rounded-full border px-4 py-2 text-[10px] transition ${category===item?'border-gold bg-gold text-ink':'border-white/15 text-white/65 hover:border-gold/50 hover:text-cream'}`}>{item}</button>)}
        </div>
        <motion.div aria-hidden style={{x:sx,y:sy,rotate:sr}} animate={{opacity:show?1:0,scale:show?1:.6}} transition={{duration:.35,ease}}
          className="pointer-events-none absolute left-0 top-0 z-20 -ml-[140px] -mt-[185px] hidden h-[370px] w-[280px] overflow-hidden rounded-2xl border border-[#d9a441]/40 shadow-[0_30px_80px_rgba(0,0,0,.6)] md:block">
          {visibleDirections.map((d,i)=><motion.img key={d.title} src={d.img} alt="" loading="lazy" decoding="async" animate={{opacity:a===i?1:0,scale:a===i?1:1.25}} transition={{duration:.55,ease}} className="absolute inset-0 size-full object-cover"/>)}
          <div className="absolute inset-0 bg-gradient-to-t from-[#061321]/70 via-transparent to-transparent"/>
        </motion.div>

        {visibleDirections.map((d,i)=>{const Icon=icons[d.iconName]||Sparkles,act=a===i;return (
          <motion.article key={d.title} onMouseEnter={()=>on(i)} onFocusCapture={()=>on(i)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setA(null)}}
            initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.8,delay:i*.07,ease}}
            className="group relative block border-t border-white/10 py-5 md:py-7">
            <motion.i initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:1.3,delay:.2+i*.1}} className="absolute left-0 top-0 h-px w-full origin-left bg-[#d9a441]/50"/>
            <motion.div animate={{opacity:show&&!act?.3:1}} transition={{duration:.4}}>
              <div className="flex items-center gap-4 md:gap-8">
                <span className={`w-8 text-[10px] tracking-[2px] transition-colors ${act?'text-[#d9a441]':'text-white/35'}`}>0{i+1}</span>
                <div className="min-w-0 flex-1">
                  <span className="mb-2 block text-[8px] uppercase tracking-[2px] text-[#d9a441]/80">{d.category}</span>
                  <motion.h3 animate={{x:act?26:0}} transition={{duration:.5,ease}} className={`font-editorial text-[clamp(26px,4.5vw,68px)] leading-none tracking-[-.04em] transition-colors duration-300 ${act?'text-[#d9a441]':'text-[#f5f0e7]'}`}><a href={d.href} target="_blank" rel="noreferrer" className="outline-none focus-visible:underline">{d.title.replace('\n',' ')}</a></motion.h3>
                </div>
                <Icon size={22} strokeWidth={1.4} className="hidden text-[#d9a441] md:block"/>
                <img src={d.img} alt="" loading="lazy" decoding="async" className="size-14 rounded-lg object-cover md:hidden"/>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${act?'rotate-45 border-[#d9a441] bg-[#d9a441] text-[#061321]':'border-white/20 text-white/60'}`}><ArrowUpRight size={16}/></span>
              </div>
              <div className={`grid transition-[grid-template-rows] duration-500 max-md:!grid-rows-[1fr] ${act?'grid-rows-[1fr]':'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden pl-12 md:pl-[4.5rem]">
                  <p className="max-w-2xl pt-3 text-sm leading-7 text-slate-300">{d.detail}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[9px] text-white/50">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={12} className="text-[#d9a441]"/>{d.date}</span>
                    <span className="inline-flex items-center gap-1.5"><Users size={12} className="text-[#d9a441]"/>{d.age}</span>
                    <span className="inline-flex items-center gap-1.5"><MonitorPlay size={12} className="text-[#d9a441]"/>{d.format}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`${d.href}#apply`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#d9a441] px-4 py-2 text-[10px] font-semibold text-[#061321] transition hover:bg-[#efbd5c]">Ishtirok etish<ArrowUpRight size={12}/></a>
                    <a href={d.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[10px] text-[#f5f0e7] transition hover:border-[#d9a441] hover:text-[#d9a441]">Batafsil<ArrowUpRight size={12}/></a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.article>);})}
        <div className="border-t border-white/10"/>
      </div>

      <div className="mt-8 flex items-center justify-between text-[9px] uppercase tracking-[2px] text-white/30"><span>07 tanlov · O‘zbekiston</span><span className="text-[#d9a441]">TANLOV / 0{(a??last)+1}</span></div>
    </div>
  </section>;
}
