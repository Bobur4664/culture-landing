import React,{useLayoutEffect,useRef,useState} from 'react';
import {motion,useScroll,useTransform,useSpring,useMotionValue,useMotionValueEvent} from 'framer-motion';
import {ArrowUpRight} from 'lucide-react';
import {timeline,images} from '../data/content.js';

const N=timeline.length;

export default function HeritageTimeline(){
  const wrap=useRef(null),track=useRef(null),dist=useMotionValue(0),[a,setA]=useState(0);
  const {scrollYProgress:p}=useScroll({target:wrap,offset:['start start','end end']});
  const sm=useSpring(p,{stiffness:90,damping:28,mass:.4});
  const x=useTransform([sm,dist],([v,d])=>-v*d),bgX=useTransform(sm,[0,1],['0%','-42%']),bar=useTransform(sm,[0,1],[0,1]);
  useMotionValueEvent(p,'change',v=>setA(Math.min(N-1,Math.max(0,Math.floor(v*N)))));
  /* yo'l uzunligini o'lchash: gorizontal siljish masofasi */
  useLayoutEffect(()=>{const m=()=>dist.set(Math.max(0,track.current.scrollWidth-innerWidth));m();const ro=new ResizeObserver(m);ro.observe(track.current);addEventListener('resize',m);return()=>{ro.disconnect();removeEventListener('resize',m)}},[]);

  return <section id="heritage" className="relative bg-ink">
    <div ref={wrap} className="relative h-[380svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* panorama: sekinroq siljiydi (parallax) */}
        <motion.div aria-hidden style={{x:bgX,backgroundImage:`url('${images.panorama}')`}} className="absolute inset-y-0 left-0 w-[170%] bg-cover bg-center opacity-50"/>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#061321_0%,rgba(6,19,33,.55)_30%,rgba(6,19,33,.2)_100%),linear-gradient(0deg,#061321,transparent_35%,#061321)]"/>

        {/* gorizontal yo'l */}
        <motion.div ref={track} style={{x}} className="relative flex h-full w-max items-center gap-[4vw] px-[6vw] pt-10">
          <span aria-hidden className="pointer-events-none absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0"/>

          <div className="w-[82vw] shrink-0 md:w-[42vw]">
            <p className="mb-5 flex items-center gap-3 text-[9px] tracking-[3px] text-gold"><span className="h-px w-7 bg-gold"/>OUR HERITAGE JOURNEY</p>
            <h2 className="font-editorial text-[clamp(40px,6vw,92px)] leading-[.97] tracking-[-.04em]">From Ancient Civilizations<br/><em className="text-gold">to Modern Creativity</em></h2>
            <p className="mt-6 flex items-center gap-3 text-[10px] tracking-[3px] text-white/45">SCROLL TO TRAVEL <motion.span animate={{x:[0,12,0]}} transition={{duration:1.6,repeat:Infinity}} className="text-gold">→</motion.span></p>
          </div>

          {timeline.map((t,i)=>{const on=i===a;return (
            <motion.article key={t.name} animate={{opacity:on?1:.55,scale:on?1:.94,y:i%2?'11vh':'-11vh'}} transition={{duration:.6,ease:[.2,.7,.1,1]}}
              className={`relative w-[78vw] shrink-0 overflow-hidden rounded-2xl border p-6 backdrop-blur-md sm:w-[44vw] lg:w-[27vw] lg:p-8 ${on?'border-gold/60 bg-[#0a1b2c]/80':'border-white/10 bg-[#0a1b2c]/50'}`}>
              <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 select-none font-editorial text-[120px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,164,65,.25)]">0{i+1}</span>
              <span className={`relative block size-2.5 rounded-full transition-all duration-500 ${on?'bg-gold shadow-[0_0_20px_#d9a441]':'bg-white/30'}`}/>
              <p className="relative mt-6 text-[10px] tracking-[3px] text-gold">{t.dates}</p>
              <h3 className="relative mt-3 font-editorial text-[clamp(26px,2.6vw,38px)] leading-tight">{t.name}</h3>
              <p className="relative mt-3 text-xs leading-6 text-slate-300">{t.text}</p>
            </motion.article>);})}

          <div className="w-[70vw] shrink-0 md:w-[30vw]">
            <p className="font-editorial text-[clamp(28px,3.2vw,48px)] leading-tight">The journey <em className="text-gold">continues</em> with every generation.</p>
            <a href="#activities" className="group mt-6 inline-flex items-center gap-3 rounded-full border border-gold/50 py-2 pl-6 pr-2 text-xs text-cream transition hover:bg-gold/10">Explore directions<span className="grid size-10 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={16}/></span></a>
          </div>
        </motion.div>

        {/* pastki HUD: progress + hisoblagich */}
        <div className="absolute inset-x-0 bottom-7 mx-auto flex w-[88%] max-w-[1350px] items-center gap-5">
          <span className="font-editorial text-sm text-gold">0{a+1}<span className="text-white/30"> / 0{N}</span></span>
          <span className="relative h-px flex-1 bg-white/15"><motion.i style={{scaleX:bar}} className="absolute inset-0 origin-left bg-gold"/>
            {timeline.map((_,i)=><i key={i} style={{left:`${(i/(N-1))*100}%`}} className={`absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-500 ${i<=a?'bg-gold':'bg-white/30'}`}/>)}</span>
          <span className="hidden text-[9px] tracking-[2px] text-white/40 sm:block">{timeline[a].name.toUpperCase()}</span>
        </div>
      </div>
    </div>
  </section>;
}