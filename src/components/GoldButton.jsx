import React from 'react';
import { ArrowRight } from 'lucide-react';
export default function GoldButton({children,secondary=false,onClick,href='#',icon=true}){return <a href={href} onClick={onClick} className={`group inline-flex min-h-10 items-center justify-center gap-3 rounded-full border border-gold px-5 text-[11px] tracking-wide text-cream transition duration-300 hover:bg-gold hover:text-ink ${secondary?'bg-transparent':'bg-gold/10'}`}>{children}{icon&&<ArrowRight size={14} className="transition-transform group-hover:translate-x-1"/>}</a>}
