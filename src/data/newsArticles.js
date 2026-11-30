const A = '/assets/';

export const newsCategories = ['Barchasi', 'Tanlovlar', 'Tadbirlar', 'E’lonlar', 'Yo‘riqnoma', 'Tashkilotchilar'];

export const newsArticles = [
  {
    slug: 'ovoz-nafas', category: 'Tanlovlar', date: 'Platforma · namuna', image: `${A}news-vocal.webp`,
    title: '«Ovoz va nafas» tanloviga arizalar ochildi · Namuna',
    summary: 'Vokal yo‘nalishidagi tanlov e’loni qanday ko‘rinishi va unda qatnashish uchun kerakli ma’lumotlar bilan tanishing.',
    body: [
      'Bu sahifadagi tanlov materiali platforma imkoniyatlarini ko‘rsatish uchun namuna sifatida berilgan.',
      'Tanlov kartasida yo‘nalish, qatnashish talablari, yosh chegarasi, format va muhim sanalar bir joyda ko‘rsatiladi. Ariza yuborishdan oldin tashkilotchi e’lon qilgan nizomni diqqat bilan o‘qing.',
      'Rasmiy muddat va shartlarni tanlovning o‘z sahifasidan tekshiring.'
    ],
  },
  {
    slug: 'yosh-ijrochilar', category: 'Tadbirlar', date: 'Platforma · namuna', image: `${A}news-stage.webp`,
    title: 'Yosh ijrochilar uchun ochiq mashg‘ulot · Namuna',
    summary: 'Ijodiy mashg‘ulot e’loni orqali tadbir dasturi va qatnashuv tartibini qanday tushunarli yetkazish mumkinligini ko‘ring.',
    body: [
      'Bu tadbir tavsifi platforma ko‘rinishini namoyish etuvchi namunaviy materialdir.',
      'Tadbir e’lonida kimlar qatnashishi, uchrashuv formati, joyi va kerakli tayyorgarlik haqida aniq ma’lumot berish tavsiya etiladi.',
      'Tashkilotchi yangilanishlarni e’lon sahifasida ishtirokchilarga yetkazishi mumkin.'
    ],
  },
  {
    slug: 'ariza-tekshiruv', category: 'E’lonlar', date: 'Platforma · namuna', image: `${A}news-conditions-book.webp`,
    title: 'Ariza yuborishdan oldin tekshiruv ro‘yxati · Namuna',
    summary: 'Arizani yakunlashdan oldin ma’lumotlar va ilovalarni tekshirish uchun qisqa eslatma.',
    body: [
      'Ushbu eslatma ariza topshirish jarayonini tushuntiruvchi namunaviy materialdir.',
      'Ism-familiya va aloqa ma’lumotlarini tekshiring, kerakli fayllarni to‘g‘ri formatda yuklang, tavsif va mualliflik ma’lumotlarini to‘ldiring.',
      'Yuborishdan avval tanlov nizomida ko‘rsatilgan barcha talablarni yana bir bor ko‘rib chiqing.'
    ],
  },
  {
    slug: 'tanlov-shartlari', category: 'Yo‘riqnoma', date: 'Platforma qo‘llanmasi', image: `${A}contest-instruments-dutar.jpg`,
    title: 'Tanlov shartlarini qanday o‘qish kerak?',
    summary: 'Yo‘nalish, yosh, format va muddatlarni solishtirib, o‘zingizga mos tanlovni tanlang.',
    body: [
      'Avval tanlovning yo‘nalishi va ishtirokchi uchun belgilangan yosh chegarasini tekshiring.',
      'Ariza topshirish sanasi, taqdim etiladigan ish turi, baholash mezonlari va qatnashish formatiga alohida e’tibor bering.',
      'Agar ma’lumot yetarli bo‘lmasa, tanlov tashkilotchisiga murojaat qiling.'
    ],
  },
  {
    slug: 'ijodiy-ish', category: 'Yo‘riqnoma', date: 'Platforma qo‘llanmasi', image: `${A}dance.jpg`,
    title: 'Ijodiy ishingizni taqdim etishga tayyorlang',
    summary: 'Taqdimot, tavsif va fayllarni tanlov talablariga mos tayyorlash bo‘yicha amaliy tavsiyalar.',
    body: [
      'Ishingizni yuborishdan oldin tanlov nizomida talab qilingan format va hajmni aniqlang.',
      'Qisqa tavsifda g‘oya, foydalanilgan usul va ishning o‘ziga xos jihatini sodda ifodalang. Fayl nomini aniq belgilang va yuborilgan nusxani saqlab qo‘ying.',
      'Foto yoki video taqdimot ishlatayotgan bo‘lsangiz, tasvir va ovoz sifatini tekshiring.'
    ],
  },
  {
    slug: 'tashkilotchi-eloni', category: 'Tashkilotchilar', date: 'Platforma qo‘llanmasi', image: `${A}museum.jpg`,
    title: 'Tashkilotchilar uchun: e’lonni to‘liq tayyorlash',
    summary: 'Tanlov e’lonida ishtirokchilar izlaydigan muhim ma’lumotlarni bir joyga jamlang.',
    body: [
      'Tashkilotchi nomi, tanlov yo‘nalishi, kimlar qatnashishi, ariza muddati va tanlov formatini aniq kiriting.',
      'Baholash mezonlari, sovrinlar, aloqa usuli va natijalarni e’lon qilish tartibini tushunarli bayon qiling.',
      'E’lonni joylashdan oldin barcha sanalar va hujjatlardagi ma’lumotlarni qayta tekshiring.'
    ],
  },
];
