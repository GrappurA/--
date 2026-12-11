// Cover art is drawn in code (components/Cover.tsx); `cover` picks a variant
export type CoverVariant = "conference" | "hackathon" | "career" | "sport" | "library";

export type EventItem = {
  id: string;
  title: string;
  cover: CoverVariant;
  coverTitle: string;
  coverDate: string;
};

export type NewsItem = {
  id: string;
  date: string;
  category: string;
  title: string;
  cover: CoverVariant;
};

export const events: EventItem[] = [
  {
    id: "e1",
    title: "Наука і технології майбутнього: міжнародна конференція молодих дослідників",
    cover: "conference",
    coverTitle: "НАУКА І ТЕХНОЛОГІЇ МАЙБУТНЬОГО",
    coverDate: "16–17 грудня 2026",
  },
  {
    id: "e2",
    title: "Зимовий хакатон: 48 годин, команди до 4 осіб, призи від партнерів",
    cover: "hackathon",
    coverTitle: "WINTER HACK 2026",
    coverDate: "19–20 грудня 2026",
  },
  {
    id: "e3",
    title: "Ярмарок вакансій для студентів IT-спеціальностей",
    cover: "career",
    coverTitle: "ЯРМАРОК ВАКАНСІЙ",
    coverDate: "22 грудня 2026",
  },
  {
    id: "e4",
    title: "Новорічний турнір з волейболу між інститутами",
    cover: "sport",
    coverTitle: "КУБОК АКАДЕМІЇ",
    coverDate: "24 грудня 2026",
  },
  {
    id: "e5",
    title: "Ніч у бібліотеці: читання, настільні ігри та лекції",
    cover: "library",
    coverTitle: "НІЧ У БІБЛІОТЕЦІ",
    coverDate: "27 грудня 2026",
  },
];

export const news: NewsItem[] = [
  {
    id: "n1",
    date: "10 груд. 2026, 09:00",
    category: "МІЖНАРОДНА СПІВПРАЦЯ",
    title: "Академія підписала угоду про обмін студентами з трьома європейськими університетами",
    cover: "conference",
  },
  {
    id: "n2",
    date: "9 груд. 2026, 14:30",
    category: "СТУДЕНТСЬКЕ ЖИТТЯ",
    title: "Студенти ІКНІ перемогли у всеукраїнському чемпіонаті з програмування",
    cover: "hackathon",
  },
  {
    id: "n3",
    date: "8 груд. 2026, 11:15",
    category: "НАУКА",
    title: "У новому корпусі відкрили лабораторію вбудованих систем",
    cover: "library",
  },
];
