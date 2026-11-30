import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Award, Eye, Globe2, HeartHandshake,
  Layers3, Lightbulb, ShieldCheck, Sparkles, Target, Users,
} from 'lucide-react';
import '../styles/about-page.css';

const copy = {
  UZ: {
    crumb: 'Bosh sahifa', eyebrow: 'BIZ HAQIMIZDA', title: <>Iste’dod uchun <i>yangi maydon.</i></>,
    lead: 'Milliy tanlovlar — ijodkorlar, ishtirokchilar va tashkilotchilarni birlashtiradigan yagona raqamli platforma.',
    intro: 'Biz ijodiy g‘oyani imkoniyatga aylantirishni osonlashtiramiz: tanlovni topishdan boshlab, ariza topshirish va natijalarni kuzatishgacha bo‘lgan jarayon bir joyda.',
    cta: 'Tanlovlarni ko‘rish', second: 'Platforma qanday ishlaydi', badge: 'O‘zbekiston bo‘ylab ijodiy imkoniyatlar',
    missionLabel: 'MAQSADIMIZ', missionTitle: <>Har bir iste’dodga <i>imkoniyat.</i></>,
    mission: 'Hudud, tajriba yoki yo‘nalishidan qat’i nazar, ijodkorlar o‘z salohiyatini namoyon eta oladigan ochiq va tushunarli muhit yaratish.',
    visionLabel: 'YONDASHUVIMIZ', visionTitle: 'Tanlov jarayoni bir joyda',
    vision: 'Ishtirokchilar mos tanlovni izlaydi va arizasini kuzatadi. Tashkilotchilar esa tanlov shartlari hamda yangiliklarini ishtirokchilarga yetkazadi.',
    valuesLabel: 'TAMOYILLAR', valuesTitle: 'Ishonchga asoslangan platforma', values: ['Ochiq imkoniyat', 'Tushunarli jarayon', 'Adolatli baholash', 'Hududlar bo‘ylab qamrov'],
    processEyebrow: 'QANDAY ISHLAYDI', processTitle: <>G‘oyadan <i>natijagacha.</i></>, processLead: 'Ijodiy tanlovning muhim bosqichlari bitta sodda yo‘lda jamlangan.',
    steps: [
      ['01', 'Tanlovni toping', 'Yo‘nalish, yosh va hudud bo‘yicha sizga mos imkoniyatlarni ko‘ring.', 'Izlash oson'],
      ['02', 'Ariza yuboring', 'Tanlov shartlarini o‘qib, kerakli ma’lumot va hujjatlarni taqdim eting.', 'Tartibli qatnashuv'],
      ['03', 'Jarayonni kuzating', 'Muhim sanalar, bosqichlar va e’lon qilingan natijalarni tekshirib boring.', 'Hammasi bir joyda'],
    ],
    audienceEyebrow: 'PLATFORMA KIMLAR UCHUN', audienceTitle: 'Ijodiy jarayonning har ikki tomoni uchun',
    participants: 'Ishtirokchilar uchun', participantsText: 'Yangi tanlovlarni toping, shartlarini solishtiring va ijodingizni namoyish etish imkoniyatiga ega bo‘ling.',
    organizers: 'Tashkilotchilar uchun', organizersText: 'Tanlovingizni e’lon qiling, qatnashish tartibini tushuntiring va natijalarni ishtirokchilarga yetkazing.',
    participantCta: 'Tanlovlarni topish', organizerCta: 'Tashkilotchilar bo‘limi', closeEyebrow: 'BIRGALIKDA', closeTitle: <>Keyingi imkoniyat <i>sizdan boshlanadi.</i></>, closeText: 'O‘zingizga mos tanlovni toping yoki yangi ijodiy tashabbusingizni ishtirokchilar bilan bo‘lishing.',
    allContests: 'Tanlovlar katalogi',
  },
  EN: {
    crumb: 'Home', eyebrow: 'ABOUT US', title: <>A new stage <i>for talent.</i></>,
    lead: 'Milliy Tanlovlar is a digital platform connecting creators, participants, and contest organizers.',
    intro: 'We make it easier to turn a creative idea into an opportunity: discover a contest, apply, and follow updates in one place.',
    cta: 'Explore contests', second: 'How it works', badge: 'Creative opportunities across Uzbekistan',
    missionLabel: 'OUR PURPOSE', missionTitle: <>An opportunity <i>for every talent.</i></>,
    mission: 'We aim to make a clear and open space where people can share their abilities regardless of region, experience, or discipline.',
    visionLabel: 'OUR APPROACH', visionTitle: 'One place for the contest journey',
    vision: 'Participants discover opportunities and follow their applications. Organizers share contest rules and updates with applicants.',
    valuesLabel: 'OUR PRINCIPLES', valuesTitle: 'Built around trust', values: ['Open access', 'Clear process', 'Fair evaluation', 'Nationwide reach'],
    processEyebrow: 'HOW IT WORKS', processTitle: <>From idea <i>to outcome.</i></>, processLead: 'The key steps of a creative contest come together in one simple journey.',
    steps: [['01', 'Find a contest', 'Explore opportunities by discipline, age, and region.', 'Easy discovery'], ['02', 'Send an application', 'Review the requirements and submit the requested details.', 'A clear process'], ['03', 'Follow the journey', 'Keep up with dates, stages, and published results.', 'All in one place']],
    audienceEyebrow: 'WHO IT IS FOR', audienceTitle: 'For both sides of the creative process',
    participants: 'For participants', participantsText: 'Discover new contests, compare requirements, and find a place to share your creativity.',
    organizers: 'For organizers', organizersText: 'Publish your contest, explain how to participate, and share results with applicants.',
    participantCta: 'Find contests', organizerCta: 'For organizers', closeEyebrow: 'TOGETHER', closeTitle: <>The next opportunity <i>starts with you.</i></>, closeText: 'Find a contest that fits, or share your next creative initiative with participants.',
    allContests: 'Contest catalog',
  },
  RU: {
    crumb: 'Главная', eyebrow: 'О НАС', title: <>Новое пространство <i>для талантов.</i></>,
    lead: 'Milliy Tanlovlar — цифровая платформа, объединяющая авторов, участников и организаторов конкурсов.',
    intro: 'Мы упрощаем путь от творческой идеи к возможности: поиск конкурса, подача заявки и отслеживание результатов — в одном месте.',
    cta: 'Посмотреть конкурсы', second: 'Как это работает', badge: 'Творческие возможности по всему Узбекистану',
    missionLabel: 'НАША ЦЕЛЬ', missionTitle: <>Возможность <i>для каждого таланта.</i></>,
    mission: 'Мы создаём открытую и понятную среду, где можно проявить свой потенциал независимо от региона, опыта и направления.',
    visionLabel: 'НАШ ПОДХОД', visionTitle: 'Весь путь конкурса в одном месте',
    vision: 'Участники находят подходящие возможности и следят за заявками. Организаторы публикуют условия и новости конкурса.',
    valuesLabel: 'ПРИНЦИПЫ', valuesTitle: 'Платформа, основанная на доверии', values: ['Открытые возможности', 'Понятный процесс', 'Справедливая оценка', 'Охват регионов'],
    processEyebrow: 'КАК ЭТО РАБОТАЕТ', processTitle: <>От идеи <i>к результату.</i></>, processLead: 'Основные этапы творческого конкурса объединены в простой маршрут.',
    steps: [['01', 'Найдите конкурс', 'Смотрите возможности по направлению, возрасту и региону.', 'Легко найти'], ['02', 'Подайте заявку', 'Ознакомьтесь с требованиями и отправьте нужные данные.', 'Понятное участие'], ['03', 'Следите за ходом', 'Проверяйте даты, этапы и опубликованные результаты.', 'Всё в одном месте']],
    audienceEyebrow: 'ДЛЯ КОГО ПЛАТФОРМА', audienceTitle: 'Для обеих сторон творческого процесса',
    participants: 'Для участников', participantsText: 'Находите новые конкурсы, сравнивайте условия и открывайте возможности для творчества.',
    organizers: 'Для организаторов', organizersText: 'Публикуйте конкурс, рассказывайте об условиях и делитесь результатами с участниками.',
    participantCta: 'Найти конкурсы', organizerCta: 'Организаторам', closeEyebrow: 'ВМЕСТЕ', closeTitle: <>Следующая возможность <i>начинается с вас.</i></>, closeText: 'Найдите подходящий конкурс или поделитесь новой творческой инициативой.',
    allContests: 'Каталог конкурсов',
  },
};

const rise = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

export default function AboutPage() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroImageY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 58]);
  const heroImageScale = reduceMotion ? 1 : 1.08;
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'UZ'; } catch { return 'UZ'; }
  });
  const t = copy[lang] || copy.UZ;

  useEffect(() => {
    const sync = event => setLang(event.detail || (() => { try { return localStorage.getItem('lang') || 'UZ'; } catch { return 'UZ'; } })());
    window.addEventListener('langchange', sync);
    return () => window.removeEventListener('langchange', sync);
  }, []);

  return (
    <div className="about-page" id="about-top">
      <section className="about-hero" ref={heroRef}>
        <motion.div className="about-hero-image" style={{ y: heroImageY, scale: heroImageScale }} aria-hidden="true" />
        <div className="about-hero-shade" aria-hidden="true" />
        <div className="about-hero-orbit" aria-hidden="true"><span/><i/><b/></div>
        <div className="about-shell about-hero-content">
          <motion.div initial="hidden" animate="visible" variants={rise} transition={{ duration: .65, ease: [.2, .7, .1, 1] }}>
            <div className="about-breadcrumb"><Link to="/">{t.crumb}</Link><span>/</span><span>{t.eyebrow}</span></div>
            <p className="about-eyebrow"><span />{t.eyebrow}</p>
            <motion.h1 initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: .8, delay: .08 }}>{t.title}</motion.h1>
            <p className="about-lead">{t.lead}</p>
            <p className="about-intro">{t.intro}</p>
            <div className="about-actions">
              <Link className="about-button about-button-gold" to="/contests">{t.cta}<ArrowUpRight size={16}/></Link>
              <a className="about-button about-button-quiet" href="#about-journey">{t.second}<ArrowDown size={15}/></a>
            </div>
          </motion.div>
          <motion.div className="about-hero-aside" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .8, delay: .15 }}>
            <div className="about-hero-index">01 <span>/ 04</span></div>
            <div className="about-hero-note"><Sparkles size={17}/><span>{t.badge}</span></div>
          </motion.div>
        </div>
        <div className="about-hero-bottom about-shell"><span>MILLIY TANLOVLAR</span><span>IJOD · IMKONIYAT · NATIJA</span></div>
      </section>

      <section className="about-shell about-purpose" aria-labelledby="about-purpose-title">
        <motion.div className="about-purpose-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise} transition={{ duration: .55 }}>
          <p className="about-eyebrow"><span />{t.missionLabel}</p>
          <h2 id="about-purpose-title">{t.missionTitle}</h2>
          <p>{t.mission}</p>
        </motion.div>
        <motion.div className="about-purpose-side" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise} transition={{ duration: .55, delay: .12 }}>
          <div className="about-icon-orbit"><Target size={30} strokeWidth={1.35}/><span /></div>
          <div><p className="about-eyebrow"><span />{t.visionLabel}</p><h3>{t.visionTitle}</h3><p>{t.vision}</p></div>
        </motion.div>
      </section>

      <section className="about-values-wrap">
        <div className="about-shell about-values">
          <div className="about-values-head"><div><p className="about-eyebrow"><span />{t.valuesLabel}</p><h2>{t.valuesTitle}</h2></div><p className="about-values-mark">M<br/>T</p></div>
          <div className="about-value-list">{t.values.map((value, i) => {
            const icons = [Globe2, ShieldCheck, Eye, Users]; const Icon = icons[i];
            return <motion.div key={value} className="about-value" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .5 }} variants={rise} transition={{ duration: .45, delay: i * .06 }}><span className="about-value-num">0{i + 1}</span><Icon size={19} strokeWidth={1.5}/><span>{value}</span><ArrowUpRight className="about-value-arrow" size={17}/></motion.div>;
          })}</div>
        </div>
      </section>

      <section className="about-shell about-journey" id="about-journey">
        <div className="about-section-heading"><div><p className="about-eyebrow"><span />{t.processEyebrow}</p><h2>{t.processTitle}</h2></div><p>{t.processLead}</p></div>
        <div className="about-steps">{t.steps.map(([number, title, description, note], i) => {
          const Icon = [Layers3, Lightbulb, Award][i];
          return <motion.article key={number} className="about-step" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={rise} transition={{ duration: .5, delay: i * .09 }}>
            <div className="about-step-top"><span>{number}</span><Icon size={22} strokeWidth={1.45}/></div><h3>{title}</h3><p>{description}</p><div className="about-step-foot"><span>{note}</span><span className="about-step-line"/></div>
          </motion.article>;
        })}</div>
      </section>

      <section className="about-shell about-audience">
        <div className="about-section-heading"><div><p className="about-eyebrow"><span />{t.audienceEyebrow}</p><h2>{t.audienceTitle}</h2></div></div>
        <div className="about-audience-grid">
          <article className="about-audience-card about-audience-participants"><span className="about-audience-icon"><Users size={22}/></span><span className="about-audience-no">01</span><h3>{t.participants}</h3><p>{t.participantsText}</p><Link to="/contests">{t.participantCta}<ArrowUpRight size={15}/></Link></article>
          <article className="about-audience-card about-audience-organizers"><span className="about-audience-icon"><HeartHandshake size={22}/></span><span className="about-audience-no">02</span><h3>{t.organizers}</h3><p>{t.organizersText}</p><a href="https://xandatanlov.unisergroup.uz/#organizers?item=apply" target="_blank" rel="noreferrer">{t.organizerCta}<ArrowUpRight size={15}/></a></article>
        </div>
      </section>

      <section className="about-shell about-closing">
        <div><p className="about-eyebrow"><span />{t.closeEyebrow}</p><h2>{t.closeTitle}</h2><p>{t.closeText}</p></div>
        <Link className="about-button about-button-gold" to="/contests">{t.allContests}<ArrowUpRight size={16}/></Link>
      </section>
    </div>
  );
}
