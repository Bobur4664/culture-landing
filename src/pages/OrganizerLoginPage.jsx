import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react';

const officialPortal = 'https://xandatanlov.unisergroup.uz/';

export default function OrganizerLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState(false);

  function submitLogin(event) {
    event.preventDefault();
    setNotice(true);
  }

  return (
    <section className="organizer-login-page relative isolate min-h-[calc(100svh-92px)] overflow-hidden px-4 py-10 text-cream sm:px-6 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 size-[420px] rounded-full bg-[#1768dc]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 size-[440px] rounded-full bg-gold/[.08] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-[1040px]">
        <Link to="/" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-[11px] text-white/65 transition hover:border-gold/40 hover:text-gold">
          <ArrowLeft size={14} />
          <span>Bosh sahifa</span>
        </Link>

        <div className="organizer-login-shell mt-7 grid overflow-hidden rounded-[26px] border border-white/10 bg-[#091827] shadow-[0_28px_100px_rgba(0,0,0,.32)] md:mt-10 md:grid-cols-[.94fr_1.06fr]">
          <div className="organizer-login-visual relative isolate flex min-h-[330px] flex-col justify-between overflow-hidden bg-[#061321] p-6 sm:p-9 md:min-h-[610px] md:p-11">
            <img src="/assets/heritage-panorama.png" alt="Samarqand me’moriy obidalari" className="absolute inset-0 z-0 h-full w-full object-cover" />
            <div className="absolute inset-0 z-[1] bg-[linear-gradient(145deg,rgba(4,17,34,.92),rgba(7,30,60,.72)_55%,rgba(4,17,34,.9))]" />
            <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_80%_20%,rgba(38,112,200,.35),transparent_48%)]" />

            <div className="relative z-10">
              <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.24em] text-gold"><Sparkles size={13} /> MILLIY TANLOVLAR · PLATFORMASI</p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[10px] text-white/75 backdrop-blur-sm">
                <ShieldCheck size={13} className="text-gold" />
                <span>Tashkilotchilar uchun xavfsiz kabinet</span>
              </div>
            </div>

            <div className="relative z-10 mt-12 max-w-[390px]">
              <p className="text-[9px] uppercase tracking-[.23em] text-white/50">G‘oyadan imkoniyatgacha</p>
              <h1 className="mt-3 font-editorial text-[clamp(34px,5vw,58px)] font-normal leading-[1.02] tracking-[-.035em] text-cream">
                Tanlovingizni <em className="text-gold">boshqaring.</em>
              </h1>
              <p className="mt-4 max-w-[360px] text-[12px] leading-6 text-white/65 sm:text-[13px]">
                E’lonlar, ishtirokchilar va tanlov jarayonini yagona kabinetda kuzatib boring.
              </p>
            </div>

            <div className="relative z-10 mt-10 flex items-center gap-2 text-[9px] uppercase tracking-[.18em] text-white/45">
              <span className="size-1.5 rounded-full bg-gold" />
              Ijod · Imkoniyat · Natija
            </div>
          </div>

          <div className="organizer-login-form-panel flex items-center justify-center px-5 py-9 sm:px-9 md:px-12 md:py-12">
            <div className="w-full max-w-[390px]">
              <div className="mb-7">
                <p className="text-[9px] font-semibold uppercase tracking-[.22em] text-gold">Tashkilotchi kabineti</p>
                <h2 className="mt-2 font-editorial text-3xl leading-tight text-cream sm:text-[38px]">Xush kelibsiz</h2>
                <p className="mt-2 text-[12px] leading-5 text-white/55">Kabinetga kirish uchun ma’lumotlaringizni kiriting.</p>
              </div>

              <form onSubmit={submitLogin} className="space-y-4">
                <label className="block text-[10px] font-medium text-white/75">
                  Elektron pochta
                  <span className="relative mt-2 block">
                    <Mail size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/80" />
                    <input
                      type="email"
                      name="email"
                      autoComplete="username"
                      required
                      value={email}
                      onChange={(event) => { setEmail(event.target.value); setNotice(false); }}
                      placeholder="name@example.com"
                      className="organizer-login-input min-h-12 w-full rounded-xl border border-white/10 bg-white/[.035] pl-10 pr-4 text-[12px] text-cream outline-none transition placeholder:text-white/30 focus:border-gold/55 focus:bg-white/[.055]"
                    />
                  </span>
                </label>

                <label className="block text-[10px] font-medium text-white/75">
                  Parol
                  <span className="relative mt-2 block">
                    <LockKeyhole size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/80" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      autoComplete="current-password"
                      required
                      minLength={6}
                      onChange={() => setNotice(false)}
                      placeholder="Kamida 6 ta belgi"
                      className="organizer-login-input min-h-12 w-full rounded-xl border border-white/10 bg-white/[.035] pl-10 pr-12 text-[12px] text-cream outline-none transition placeholder:text-white/30 focus:border-gold/55 focus:bg-white/[.055]"
                    />
                    <button type="button" aria-label={showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish'} onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-white/45 transition hover:bg-white/5 hover:text-cream">
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </span>
                </label>

                <div className="flex items-center justify-between gap-3 pt-1 text-[10px]">
                  <label className="flex cursor-pointer items-center gap-2 text-white/55">
                    <input type="checkbox" className="size-3.5 accent-[#d9a441]" />
                    <span>Meni eslab qol</span>
                  </label>
                  <a href={officialPortal} target="_blank" rel="noreferrer" className="text-gold transition hover:text-cream">Parolni unutdingizmi?</a>
                </div>

                <button type="submit" className="group mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 text-[12px] font-semibold text-[#061321] shadow-[0_10px_28px_rgba(217,164,65,.14)] transition hover:-translate-y-0.5 hover:bg-[#efbd5c] focus-visible:outline-gold">
                  Kabinetga kirish
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {notice && (
                  <div role="status" className="rounded-xl border border-gold/25 bg-gold/[.07] p-3.5 text-[10px] leading-5 text-white/75">
                    Bu sayt uchun kirish serveri hali ulanmagan. Rasmiy kabinetda davom eting: <a href={officialPortal} target="_blank" rel="noreferrer" className="font-semibold text-gold underline decoration-gold/40 underline-offset-2">platformani ochish</a>.
                  </div>
                )}
              </form>

              <div className="my-6 flex items-center gap-3 text-[9px] uppercase tracking-[.18em] text-white/30"><span className="h-px flex-1 bg-white/10" /><span>yoki</span><span className="h-px flex-1 bg-white/10" /></div>
              <a href={officialPortal} target="_blank" rel="noreferrer" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/12 px-4 text-[11px] text-white/65 transition hover:border-gold/35 hover:text-cream">
                Rasmiy platformaga o‘tish <ArrowUpRight size={13} />
              </a>
              <p className="mt-6 text-center text-[9px] leading-5 text-white/35">Tashkilotchi profilingiz yo‘qmi? <a href={`${officialPortal}#organizers`} target="_blank" rel="noreferrer" className="text-gold/90 hover:text-gold">Hamkorlik haqida bilib oling</a></p>
              <Link to="/" className="mx-auto mt-5 flex w-fit items-center gap-1.5 text-[10px] text-white/40 transition hover:text-gold">Bosh sahifaga qaytish <ArrowUpRight size={12} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
