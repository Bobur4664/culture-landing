import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, Mail, MapPin, MessageCircle, Phone, Send, Sparkles } from 'lucide-react';

const phone = '+998 93 508 31 05';
const email = 'info@milliytanlov.uz';
const address = 'Toshkent shahri, Yunusobod tumani, Minor MFY, Amir Temur shoh ko‘chasi, 107B-uy';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Tanlovda ishtirok etish', message: '' });
  const [readyToSend, setReadyToSend] = useState(false);
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);
  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`${form.topic} — ${form.name}`);
    const body = encodeURIComponent(`Ism: ${form.name}\nEmail: ${form.email}\nMavzu: ${form.topic}\n\n${form.message}`);
    return `mailto:${email}?subject=${subject}&body=${body}`;
  }, [form]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setReadyToSend(false);
  }

  return (
    <div className="contact-page min-h-screen overflow-hidden bg-[#061321] pb-16 pt-28 text-cream sm:pt-32">
      <div className="mx-auto w-[min(1160px,calc(100%-32px))] sm:w-[min(1160px,calc(100%-56px))]">
        <motion.section initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="contact-hero image-copy-contrast relative isolate overflow-hidden rounded-[26px] border border-white/10 bg-[#0b1b2b] p-6 sm:p-10 lg:p-14">
          <img src="/assets/heritage-panorama.png" alt="Samarqand me’moriy obidalari" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061321] via-[#061321]/95 to-[#061321]/55" />
          <div className="absolute -right-20 -top-32 -z-10 size-96 rounded-full border border-gold/15" />
          <p className="mb-5 flex items-center gap-3 text-[9px] font-semibold tracking-[.24em] text-gold"><span className="h-px w-8 bg-gold" />ALOQA · MILLIY TANLOVLAR</p>
          <div className="max-w-[720px]">
            <h1 className="font-editorial text-[clamp(38px,6vw,76px)] leading-[1.02] tracking-[-.035em]">Sizni tinglashga <em className="text-gold">tayyormiz.</em></h1>
            <p className="mt-5 max-w-[590px] text-[13px] leading-7 text-white/70 sm:text-[15px]">Savol, taklif yoki hamkorlik g‘oyangiz bormi? Bizga yozing — murojaatingizni kerakli jamoaga yo‘naltiramiz.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-[10px] text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2"><MessageCircle size={13} className="text-gold" />Bir joyda, aniq aloqa</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-2"><Clock3 size={13} className="text-gold" />Ish vaqti: 09:00–18:00</span>
          </div>
        </motion.section>

        <section className="contact-main mt-6 grid items-start gap-5 lg:grid-cols-[.88fr_1.12fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08, duration: .5 }} className="space-y-4">
            <div className="contact-panel rounded-[22px] border border-white/10 bg-[#0b1b2b] p-5 sm:p-7">
              <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-gold">BOG‘LANISH USULLARI</p>
              <h2 className="mt-2 font-editorial text-3xl leading-tight">Biz bilan aloqa</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a href={`tel:${phone.replaceAll(' ', '')}`} className="contact-detail group flex min-h-[76px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[.025] p-4 transition hover:-translate-y-0.5 hover:border-gold/35">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Phone size={17} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[9px] text-white/45">TELEFON</span><strong className="mt-1 block text-[12px] font-medium">{phone}</strong></span><ArrowUpRight size={14} className="text-white/35 transition group-hover:text-gold" />
                </a>
                <a href={`mailto:${email}`} className="contact-detail group flex min-h-[76px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[.025] p-4 transition hover:-translate-y-0.5 hover:border-gold/35">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Mail size={17} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[9px] text-white/45">ELEKTRON POCHTA</span><strong className="mt-1 block break-all text-[12px] font-medium">{email}</strong></span><ArrowUpRight size={14} className="text-white/35 transition group-hover:text-gold" />
                </a>
              </div>
            </div>

            <a href="https://maps.google.com/?q=Amir+Temur+107B+Tashkent" target="_blank" rel="noreferrer" className="contact-address image-copy-contrast group relative isolate flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#0b1b2b] p-5 sm:p-7">
              <img src="/assets/menu/about.jpg" alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061321]/95 via-[#061321]/75 to-[#061321]/45" />
              <span className="grid size-10 place-items-center rounded-xl border border-gold/25 bg-[#061321]/60 text-gold"><MapPin size={18} /></span>
              <span><span className="block text-[9px] uppercase tracking-[.18em] text-gold">BIZNING MANZIL</span><strong className="mt-2 block max-w-[410px] text-[13px] font-medium leading-6 text-white/90">{address}</strong><span className="mt-3 inline-flex items-center gap-2 text-[10px] text-white/60">Xaritada ko‘rish <ArrowUpRight size={13} className="text-gold" /></span></span>
            </a>

            <div className="contact-panel flex items-center gap-4 rounded-[20px] border border-white/10 bg-[#0b1b2b] p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><CalendarDays size={18} /></span>
              <span><span className="block text-[9px] text-white/45">ISH VAQTI</span><strong className="mt-1 block text-[12px] font-medium">Dushanba – Juma · 09:00 – 18:00</strong><span className="mt-1 block text-[10px] text-white/45">Shanba, yakshanba — dam olish kunlari</span></span>
            </div>

            <div className="contact-shortcuts grid gap-3 sm:grid-cols-2">
              <Link to="/contests" className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-[10px] text-white/70 transition hover:border-gold/35 hover:text-gold">Tanlovlarni ko‘rish <ArrowRight size={14} /></Link>
              <a href="https://xandatanlov.unisergroup.uz/#organizers" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-[10px] text-white/70 transition hover:border-gold/35 hover:text-gold">Tashkilotchilar uchun <ArrowUpRight size={14} /></a>
            </div>
          </motion.div>

          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .16, duration: .5 }} className="contact-panel rounded-[22px] border border-white/10 bg-[#0b1b2b] p-5 sm:p-8 lg:p-10">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-gold">ONLAYN MUROJAAT</p><h2 className="mt-2 font-editorial text-3xl leading-tight sm:text-4xl">Bizga yozing</h2><p className="mt-2 max-w-md text-[11px] leading-5 text-white/55">Mavzuni tanlang va xabaringizni qoldiring.</p></div>
              <span className="hidden size-11 shrink-0 place-items-center rounded-full border border-gold/20 text-gold sm:grid"><Sparkles size={17} /></span>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); setReadyToSend(true); }} className="grid gap-4 sm:grid-cols-2">
              <label className="contact-field block text-[10px] text-white/70">Ism va familiya *<input required maxLength={100} autoComplete="name" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Masalan, Aliyev Bekzod" className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#061321]/60 px-3.5 text-[11px] text-cream outline-none transition placeholder:text-white/30 focus:border-gold/55" /></label>
              <label className="contact-field block text-[10px] text-white/70">Elektron pochta *<input required type="email" maxLength={160} autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="name@example.com" className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#061321]/60 px-3.5 text-[11px] text-cream outline-none transition placeholder:text-white/30 focus:border-gold/55" /></label>
              <label className="contact-field block text-[10px] text-white/70 sm:col-span-2">Murojaat mavzusi<select value={form.topic} onChange={(event) => update('topic', event.target.value)} className="mt-2 min-h-11 w-full rounded-xl border border-white/10 bg-[#061321]/60 px-3.5 text-[11px] text-cream outline-none transition focus:border-gold/55"><option>Tanlovda ishtirok etish</option><option>Texnik yordam</option><option>Hamkorlik</option><option>Boshqa masala</option></select></label>
              <label className="contact-field block text-[10px] text-white/70 sm:col-span-2">Xabar matni *<textarea required minLength={10} maxLength={1200} rows={5} value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Murojaatingiz mazmunini qisqacha yozing..." className="mt-2 min-h-[142px] w-full resize-y rounded-xl border border-white/10 bg-[#061321]/60 px-3.5 py-3 text-[11px] leading-5 text-cream outline-none transition placeholder:text-white/30 focus:border-gold/55" /><span className="mt-1 block text-right text-[9px] text-white/35">{form.message.length} / 1200</span></label>
              <div className="sm:col-span-2">
                <p className="mb-4 text-[9px] leading-5 text-white/40">Yuborish tugmasi qurilmangizdagi email dasturini ochadi. Xabar u yerdan yuboriladi.</p>
                {readyToSend ? <div role="status" className="flex flex-col gap-3 rounded-xl border border-gold/25 bg-gold/[.07] p-4 sm:flex-row sm:items-center sm:justify-between"><span className="text-[10px] leading-5 text-white/75">Murojaatingiz email dasturida tayyorlandi. Yuborishni o‘sha yerda tasdiqlang.</span><a href={mailto} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-gold px-5 text-[10px] font-semibold text-[#061321]">Emailni ochish <Send size={13} /></a></div> : <button type="submit" className="group flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 text-[11px] font-semibold text-[#061321] transition hover:-translate-y-0.5 hover:bg-[#efbd5c] sm:w-auto">Murojaatni tayyorlash <ArrowRight size={15} className="transition group-hover:translate-x-1" /></button>}
              </div>
            </form>
          </motion.section>
        </section>
      </div>
    </div>
  );
}
