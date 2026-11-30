const asset = (name) => `/assets/${name}`;
export const images = {
    hero: asset('slide-01-heritage.png'),
    hero2: asset('slide-02-crafts.png'),
    hero3: asset('slide-03-architecture.png'),


    registan: asset('museum.jpg'),
    dance: asset('dance.jpg'),
    pottery: asset('pottery.jpg'),
    cinema: asset('cinema.jpg'),
    books: asset('books.jpg'),

    museum: asset('museum.jpg'),
    crafts: asset('pottery.jpg'),
    orchestra: asset('cinema.jpg'),
    city: asset('hero.jpg'),

    panorama: asset('heritage-panorama.png'),
    ornament: asset('hero-ornament-frame-transparent.png'),
    footer: asset('footer-skyline.png'),
};


export const directions = [
    { category: 'Vokal', title: 'Ovoz sehri', iconName: 'Music', img: asset('news-vocal.webp'), alt: 'Vokal tanlovi uchun mikrofon', detail: 'Ishtirokchi bitta qo‘shiqni jonli ijroda taqdim etadi. Ijro uch daqiqadan oshmasligi tavsiya etiladi. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '26 dekabr 2026, 09:58 · UTC+5', dateISO: '2026-12-26T09:58:00+05:00', age: '16–30', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-voice' },
    { category: 'Raqs', title: 'Milliy raqs jilosi', iconName: 'Theater', img: images.dance, alt: 'Milliy raqs tanlovi', detail: 'Yakka ijrochi yoki jamoa bitta raqs kompozitsiyasini taqdim etadi. Sahna maydonidan samarali foydalanish baholanadi. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '31 dekabr 2026, 09:58 · UTC+5', dateISO: '2026-12-31T09:58:00+05:00', age: '15–32', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-dance' },
    { category: 'Milliy cholg‘ular', title: 'Meros ohanglari', iconName: 'Music', img: asset('contest-instruments-dutar.jpg'), imagePosition: '88% center', alt: 'Dutor va milliy cholg‘ular tanlovi', detail: 'Milliy cholg‘uda bitta asarni ijro eting. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '5 yanvar 2027, 09:58 · UTC+5', dateISO: '2027-01-05T09:58:00+05:00', age: '16–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: false, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-instruments' },
    { category: 'Askiya', title: 'Sahna jamoalari · Namuna', iconName: 'Theater', img: asset('cinema.jpg'), alt: 'Sahna ortidagi ijodiy jamoa', detail: 'Ariza va hisobot jarayonini sinash uchun namuna tanlov. Ishtirokchilar sahna chiqishi va jamoaviy ijrosi bo‘yicha baholanadi.', date: '9 yanvar 2027, 23:59 · UTC+5', dateISO: '2027-01-09T23:59:00+05:00', age: '16–35', format: 'Oflayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/namuna-tanlov-jamoa' },
    { category: 'Tasviriy san’at', title: 'Ranglar dunyosi', iconName: 'Palette', img: images.crafts, alt: 'Tasviriy san’at tanlovi', detail: 'Bitta mualliflik asarini taqdim eting. Nomi, texnikasi, o‘lchami va g‘oyasi hakamlar tomonidan baholanadi. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '10 yanvar 2027, 09:58 · UTC+5', dateISO: '2027-01-10T09:58:00+05:00', age: '16–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-painting' },
    { category: 'Adabiy ijod', title: 'Yangi hikoya', iconName: 'BookOpen', img: images.books, alt: 'Adabiy ijod tanlovi', detail: 'Muallif bitta mustaqil hikoyani taqdim etadi. Matnga qisqa sarlavha va ikki jumlalik izoh qo‘shing. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '15 yanvar 2027, 09:58 · UTC+5', dateISO: '2027-01-15T09:58:00+05:00', age: '17–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: false, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-literature' },
    { category: 'Teatr', title: 'Sahna yulduzlari', iconName: 'Film', img: asset('contest-theatre-masks.jpg'), imagePosition: '82% center', alt: 'Teatr niqoblari va sahna san’ati', detail: 'Yakka ijroda bitta sahna monologini taqdim eting. Bepul ishtirok. Ariza topshirishdan oldin nizom bilan tanishing.', date: '17 yanvar 2027, 09:58 · UTC+5', dateISO: '2027-01-17T09:58:00+05:00', age: '16–30', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/contests/milliy-blue-theatre' },
    { category: 'Meros', title: 'Me’moriy meros · Namuna', iconName: 'Sparkles', img: asset('timeline-ancient.png'), alt: 'O‘zbekiston tarixiy me’moriy merosi', detail: 'Tarixiy obida yoki me’moriy meros haqida ijodiy loyiha taqdim eting. Namuna tanlov; hakamlar loyiha mazmunini baholaydi.', date: '22 yanvar 2027, 18:00 · UTC+5', dateISO: '2027-01-22T18:00:00+05:00', age: '18–35', format: 'Onlayn', status: 'Ovoz berish', region: 'Samarqand', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Sahna san’ati', title: 'Yosh sahna ijrochilari · Namuna', iconName: 'Theater', img: asset('hero/slide-04-performing-arts.png'), alt: 'Sahna san’ati va ijro', detail: 'Yosh ijrochilar sahna chiqishini taqdim etadi. Ishtirokchilar ijro mahorati bo‘yicha baholanadi. Namuna tanlov.', date: '28 yanvar 2027, 18:00 · UTC+5', dateISO: '2027-01-28T18:00:00+05:00', age: '14–25', format: 'Oflayn', status: 'Baholanmoqda', region: 'Toshkent', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Hunarmandchilik', title: 'Milliy naqshlar · Namuna', iconName: 'Palette', img: asset('timeline-crafts.png'), alt: 'Milliy hunarmandchilik va naqshlar', detail: 'Milliy naqsh va hunarmandchilik an’analaridan ilhomlangan asar taqdim eting. Namuna tanlov; ishtirok bepul.', date: '3 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-03T18:00:00+05:00', age: '16–40', format: 'Onlayn', status: 'Qabul ochiq', region: 'Farg‘ona', coverage: 'Hududiy', prestige: 'Milliy', evaluation: false, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Vokal', title: 'Yosh ovozlar · Namuna', iconName: 'Music', img: asset('menu/activities.jpg'), alt: 'Yosh xonandalar va vokal ijrosi', detail: 'Yakka ijrochi bir qo‘shiqni taqdim etadi. Ijro mahorati va sahnadagi ishonch baholanadi. Namuna tanlov.', date: '8 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-08T18:00:00+05:00', age: '14–24', format: 'Onlayn', status: 'Qabul ochiq', region: 'Buxoro', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Raqs', title: 'Raqs sahnasi · Namuna', iconName: 'Theater', img: asset('menu/events.jpg'), alt: 'Madaniy tadbir va raqs chiqishi', detail: 'Yakka ijrochi yoki jamoa milliy raqs kompozitsiyasini taqdim etadi. Chiqish uyg‘unligi hakamlar tomonidan baholanadi. Namuna tanlov.', date: '12 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-12T18:00:00+05:00', age: '15–30', format: 'Oflayn', status: 'Qabul ochiq', region: 'Namangan', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Milliy cholg‘ular', title: 'Cholg‘ular navosi · Namuna', iconName: 'Music', img: asset('menu/heritage.jpg'), alt: 'Milliy cholg‘u va madaniy meros', detail: 'Milliy cholg‘uda ijro etilgan asarni yozuv yoki jonli chiqish shaklida taqdim eting. Namuna tanlov.', date: '16 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-16T18:00:00+05:00', age: '16–35', format: 'Onlayn', status: 'Baholanmoqda', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Askiya', title: 'So‘z ustalari · Namuna', iconName: 'Theater', img: asset('menu/news.png'), alt: 'Ijodiy so‘z va sahna chiqishi', detail: 'Ishtirokchilar qisqa askiya chiqishini taqdim etadi. Mazmun, topqirlik va sahna madaniyati hisobga olinadi. Namuna tanlov.', date: '20 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-20T18:00:00+05:00', age: '18–40', format: 'Oflayn', status: 'Ovoz berish', region: 'Andijon', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: false, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Tasviriy san’at', title: 'Rang va shakl · Namuna', iconName: 'Palette', img: asset('menu/timeline-arts.png'), alt: 'Tasviriy san’at va rangtasvir', detail: 'Muallif bitta tasviriy san’at asarini izohi bilan taqdim etadi. Asarning g‘oyasi va texnikasi baholanadi. Namuna tanlov.', date: '24 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-24T18:00:00+05:00', age: '16–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'Samarqand', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Adabiy ijod', title: 'Yangi qalam · Namuna', iconName: 'BookOpen', img: asset('menu/timeline-crafts.jpg'), alt: 'Ijod va adabiy meros', detail: 'Qisqa hikoya yoki she’riy asar yuboring. Mualliflik va badiiy ifoda hakamlar tomonidan baholanadi. Namuna tanlov.', date: '28 fevral 2027, 18:00 · UTC+5', dateISO: '2027-02-28T18:00:00+05:00', age: '16–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'O‘zbekiston bo‘ylab', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Teatr', title: 'Sahna talqini · Namuna', iconName: 'Theater', img: asset('menu/timeline-modern.png'), alt: 'Teatr va sahna san’ati', detail: 'Yakka ijrochi sahna monologi yoki qisqa epizodni taqdim etadi. Ifoda va ijro mahorati baholanadi. Namuna tanlov.', date: '4 mart 2027, 18:00 · UTC+5', dateISO: '2027-03-04T18:00:00+05:00', age: '17–35', format: 'Oflayn', status: 'Qabul ochiq', region: 'Toshkent', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Meros', title: 'Qadimiy shaharlar · Namuna', iconName: 'Sparkles', img: asset('menu/timeline-ancient.png'), alt: 'O‘zbekiston qadimiy shaharlari va me’morchiligi', detail: 'O‘zbekistonning tarixiy obidalari haqida foto yoki qisqa ijodiy hikoya taqdim eting. Namuna tanlov.', date: '8 mart 2027, 18:00 · UTC+5', dateISO: '2027-03-08T18:00:00+05:00', age: '18–40', format: 'Onlayn', status: 'Baholanmoqda', region: 'Buxoro', coverage: 'Respublika', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Hunarmandchilik', title: 'Usta va shogird · Namuna', iconName: 'Palette', img: asset('menu/timeline-putty.jpg'), alt: 'An’anaviy hunarmandchilik mahorati', detail: 'An’anaviy hunarmandchilik namunasini va tayyorlash jarayonini tanishtiring. Namuna tanlov; ishtirok bepul.', date: '12 mart 2027, 18:00 · UTC+5', dateISO: '2027-03-12T18:00:00+05:00', age: '18–45', format: 'Oflayn', status: 'Qabul ochiq', region: 'Farg‘ona', coverage: 'Hududiy', prestige: 'Hududiy', evaluation: false, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
    { category: 'Sahna san’ati', title: 'Ijodkorlar uchrashuvi · Namuna', iconName: 'Theater', img: asset('menu/timeline-science.png'), alt: 'Ijodkorlar va sahna san’ati', detail: 'Ijodkorlar sahna asari yoki chiqish g‘oyasini taqdim etadi. Loyiha mazmuni va ijro imkoniyati baholanadi. Namuna tanlov.', date: '16 mart 2027, 18:00 · UTC+5', dateISO: '2027-03-16T18:00:00+05:00', age: '18–35', format: 'Onlayn', status: 'Qabul ochiq', region: 'Namangan', coverage: 'Hududiy', prestige: 'Milliy', evaluation: true, payment: 'Bepul', href: 'https://xandatanlov.unisergroup.uz/#contests' },
];
export const eventSlides = [
    { title: 'Ovoz va sahna · Namuna', subtitle: 'Platforma namoyishi uchun tanlov kartasi', date: '27 noyabr 2026', place: 'Individual', image: images.cinema, tag: 'Vokal' },
    { title: 'Raqs jilosi · Namuna', subtitle: 'Milliy raqs tanlovi', date: '28 noyabr 2026', place: 'Respublika', image: images.dance, tag: 'Raqs' },
    { title: 'Fortepiano ustalari · Namuna', subtitle: 'Ijrochilik tanlovi', date: '29 noyabr 2026', place: 'Respublika', image: images.books, tag: 'Fortepiano' },
];
export const timeline = [
  {
    name: 'E’lon qiling',
    dates: 'Tashkilotchilar uchun',
    title: 'Tadbirlar tashkil eting, ko‘proq ishtirokchilar jalb qiling!',
    text: 'Tanlov va madaniy tadbirlaringizni platformada eʼlon qiling.',
    features: ['Keng auditoriya', 'Tezkor roʻyxatdan oʻtish']
  },
  {
    name: 'Ishtirokchilar',
    dates: 'Hududlar bo‘yicha',
    title: 'Ishtirokchilar xaritasi',
    text: 'Barcha tanlovlar ishtirokchilari O‘zbekiston hududlari bo‘yicha.'
  },
  {
    name: 'Imkoniyatlar',
    dates: 'Platforma imkoniyatlari',
    title: 'Ijodga vaqt. Qolganiga qulaylik.',
    text: 'Tanlov izlashdan yakuniy natijagacha kerakli vositalar bir joyda.'
  }
];
export const news = [
    { date: 'Platforma', title: '«Ovoz va nafas» tanloviga arizalar ochildi · Namuna', image: asset('news-vocal.webp'), category: 'Tanlovlar' },
    { date: 'Platforma', title: 'Yosh ijrochilar uchun ochiq mashg‘ulot · Namuna', image: asset('news-stage.webp'), category: 'Tadbirlar' },
    { date: 'Platforma', title: 'Ariza yuborishdan oldin tekshiruv ro‘yxati · Namuna', image: asset('news-conditions-book.webp'), category: 'E’lonlar' },
];


// src/data/content.js

export const contestCategories = [
  'Barchasi', 'Respublika', 'Raqs jilosi', 'Fortepiano', 'Ijodiy loyiha', 
  'Vokal ijrosi', 'Cholg‘u ijrochiligi', 'Milliy raqs', 'Sahna nutqi'
];

export const contestsData = [
  { id: 1, title: 'Ovozlar festivali · Namuna', category: 'Vokal', region: 'Respublika', date: '2026-09-17T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/card-vocal.webp', isFavorite: false },
  { id: 2, title: 'Raqs oqshomi · Namuna', category: 'Milliy raqs', region: 'Respublika', date: '2026-09-20T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/card-dance.webp', isFavorite: false },
  { id: 3, title: 'Xalq sahnasi · Namuna', category: 'Sahna ijrosi', region: 'Toshkent', date: '2026-09-23T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/hero-dance.webp', isFavorite: false },
  { id: 4, title: 'Cholg‘ular ohangi · Namuna', category: 'Cholg‘u ijrosi', region: 'Respublika', date: '2026-09-26T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/card-piano.webp', isFavorite: false },
  { id: 5, title: 'Ijodkor nigohi · Namuna', category: 'Ijodiy loyiha', region: 'Samarqand', date: '2026-09-29T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/hero-innovation.webp', isFavorite: false },
  { id: 6, title: 'Maqom nafasi · Namuna', category: 'Maqom', region: 'Buxoro', date: '2026-10-02T15:43:00', status: 'Faol', views: 35, image: '/assets/emerald/dutar.webp', isFavorite: false },
  { id: 7, title: 'Sahna mahorati · Namuna', category: 'Teatr', region: 'Respublika', date: '2026-10-05T15:43:00', status: 'Faol', views: 35, image: '/assets/milliy/home-2026/category-theatre.webp', isFavorite: false },
  { id: 8, title: 'Yosh ijrochilar · Namuna', category: 'Musiqa', region: 'Toshkent', date: '2026-10-08T15:43:00', status: 'Faol', views: 35, image: '/assets/milliy/home-2026/hero-vocal.webp', isFavorite: false },
  { id: 9, title: 'San’at va hunarmandlik · Namuna', category: 'Amaliy san’at', region: 'Farg‘ona', date: '2026-10-11T15:43:00', status: 'Yakunlangan', views: 35, image: '/assets/milliy/home-2026/category-painting.webp', isFavorite: false },
  { id: 10, title: 'Yangi sahna · Namuna', category: 'Asar va ijro', region: 'Respublika', date: '2026-10-14T15:43:00', status: 'Faol', views: 35, image: '/assets/milliy/home-2026/hero-vocal.webp', isFavorite: false },
];

export const filterOptions = {
  yonalish: ['Barchasi', 'Vokal', 'Raqs', 'Cholg‘u', 'Teatr', 'Tasviriy san’at'],
  hudud: ['Barchasi', 'Toshkent', 'Samarqand', 'Buxoro', 'Farg‘ona', 'Respublika'],
  qamrov: ['Barchasi', 'Respublika', 'Xalqaro', 'Hududiy'],
  baholash: ['Barchasi', 'Hakamlar', 'Ochiq ovoz berish'],
  format: ['Barchasi', 'Onlayn', 'Oflayn', 'Gibrid'],
  tolovi: ['Barchasi', 'Bepul', 'To‘lovlik'],
};
