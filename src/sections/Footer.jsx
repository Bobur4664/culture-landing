
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Instagram,
  Youtube,
  Facebook,
  Send,
  MapPin,
  Mail,
} from 'lucide-react';
import Brand from '../components/Brand.jsx';
import { images } from '../data/content.js';

const links = [
  {
    title: 'MINISTRY',
    items: [
      ['About us', '/about'],
      ['For organizers', '/organizers'],
      ['Our mission', '#cultural-impact'],
      ['Cultural policy', '#activities'],
      ['Heritage', '#heritage'],
    ],
  },
  {
    title: 'EXPLORE',
    items: [
      ['Culture & arts', '#culture'],
      ['Events & festivals', '#events'],
      ['News & stories', '/news'],
      ['Results', '/results'],
      ['International', '#culture-global'],
    ],
  },
];

const socials = [
  { Icon: Send, label: 'Telegram' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Youtube, label: 'YouTube' },
  { Icon: Facebook, label: 'Facebook' },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate overflow-hidden bg-[#030c16] text-[#f5f0e7]"
    >
      {/* Background image — more visible */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url('${images.footer}')` }}
      />

      {/* Softer overlays — image remains visible */}
      <div className="absolute inset-0 -z-10 bg-[#030c16]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#030c16]/95 via-[#030c16]/65 to-[#030c16]/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#030c16]/85 via-transparent to-[#030c16]/20" />

      {/* Gold top border */}
      <div className="absolute left-[5%] right-[5%] top-0 h-px bg-gradient-to-r from-transparent via-[#d9a441]/50 to-transparent" />

      <div className="relative mx-auto w-[90%] max-w-[1380px]">

        {/* Upper area */}
        <div className="grid gap-8 py-11 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr] lg:gap-12 lg:py-14">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Brand footer />

            <p className="mt-4 max-w-[290px] text-[12px] leading-6 text-white/70">
              Preserving our heritage. Inspiring creativity.
              Connecting Uzbekistan with the world.
            </p>
          </motion.div>

          {/* Navigation columns */}
          {links.map((column, i) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <h4 className="mb-5 text-[10px] font-medium tracking-[2px] text-[#d9a441]">
                {column.title}
              </h4>

              <div className="flex flex-col gap-3">
                {column.items.map(([label, href]) => href.startsWith('/') ? (
                  <Link key={label} to={href} className="group flex items-center gap-2 text-[12px] text-white/70 transition hover:text-white">
                    <span className="h-px w-0 bg-[#d9a441] transition-all duration-300 group-hover:w-3" />
                    {label}
                  </Link>
                ) : (
                  <a key={label} href={href} className="group flex items-center gap-2 text-[12px] text-white/70 transition hover:text-white"><span className="h-px w-0 bg-[#d9a441] transition-all duration-300 group-hover:w-3" />{label}</a>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-5 text-[10px] font-medium tracking-[2px] text-[#d9a441]">
              CONTACT
            </h4>

            <div className="flex flex-col gap-3.5">
              <div className="flex items-start gap-2.5 text-[12px] text-white/70">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#d9a441]" />
                Tashkent, Uzbekistan
              </div>

              <a
                href="mailto:info@milliytanlov.uz"
                className="flex items-center gap-2.5 text-[12px] text-white/70 transition hover:text-white"
              >
                <Mail size={15} className="shrink-0 text-[#d9a441]" />
                info@milliytanlov.uz
              </a>
            </div>

            {/* Social */}
            <div className="mt-5 flex gap-2">
              {socials.map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#footer"
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  className="grid size-9 place-items-center rounded-full border border-white/20 bg-black/10 text-white/65 backdrop-blur-sm transition hover:border-[#d9a441] hover:bg-[#d9a441] hover:text-[#030c16]"
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/20 py-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[10px] text-white/55">
            © 2026 Ministry of Culture of the Republic of Uzbekistan
          </span>

          <div className="flex gap-5 text-[10px] text-white/55">
            <a href="#footer" className="transition hover:text-[#d9a441]">
              Privacy Policy
            </a>
            <a href="#footer" className="transition hover:text-[#d9a441]">
              Terms
            </a>
            <a href="#footer" className="transition hover:text-[#d9a441]">
              Sitemap
            </a>
          </div>

          <span className="text-[9px] tracking-[1.5px] text-[#d9a441]/80">
            CULTURE · IDENTITY · FUTURE
          </span>
        </div>
      </div>
    </footer>
  );
}
