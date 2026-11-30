import React from 'react';
import {motion} from 'framer-motion';

export default function Brand({footer=false,compact=false}){
  return (
    <a href="#top" aria-label="Ministry of Culture home" className="group flex items-center gap-3 no-underline">
      {/* Belgi: aylanuvchi sakkizburchakli yulduz + nuqtali halqa */}
      <span className={`relative grid shrink-0 place-items-center transition-all duration-500 ${compact?'size-10':'size-12'}`}>
        <motion.svg viewBox="0 0 48 48" aria-hidden className="absolute inset-0 size-full text-gold"
          animate={{rotate:360}} transition={{duration:28,repeat:Infinity,ease:'linear'}}>
          <circle cx="24" cy="24" r="22.5" fill="none" stroke="currentColor" strokeOpacity=".5" strokeDasharray="1.5 3.5"/>
          <rect x="9" y="9" width="30" height="30" fill="none" stroke="currentColor" strokeOpacity=".4"/>
          <rect x="9" y="9" width="30" height="30" fill="none" stroke="currentColor" strokeOpacity=".4" transform="rotate(45 24 24)"/>
        </motion.svg>
        <span className="absolute inset-[6px] rounded-full border border-gold/70 bg-[#061321]/70 shadow-[0_0_24px_rgba(217,164,65,.16)] transition-shadow duration-500 group-hover:shadow-[0_0_38px_rgba(217,164,65,.5)]"/>
        <span className="relative text-center leading-none text-gold">
          <span className="block text-[7px] transition-transform duration-500 group-hover:rotate-180">✦</span>
          <b className="block text-[10px] tracking-wider">UZ</b>
        </span>
      </span>

      <span className="leading-tight">
        <span className={`block text-[12px] font-medium ${footer?'text-cream':'bg-[linear-gradient(110deg,#f5f0e7_40%,#d9a441_50%,#f5f0e7_60%)] bg-[length:250%_100%] bg-clip-text text-transparent transition-[background-position] duration-1000 [background-position:100%_0] group-hover:[background-position:0%_0]'}`}>
          Ministry of Culture
        </span>
        <small className={`block overflow-hidden text-[10px] font-normal text-slate-400 transition-all duration-500 ${compact?'max-h-0 opacity-0':'max-h-5 opacity-100'}`}>
          of the Republic of Uzbekistan
        </small>
      </span>
    </a>
  );
}