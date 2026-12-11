export type LessonType = "lecture" | "lab";

export type Lesson = {
  pair: number; // number of the pair (1..6)
  subject: string;
  teacher: string;
  type: LessonType;
  room: string;
  subgroup?: string;
};

export type Day = {
  weekday: string; // Пн, Вт, ...
  date: number;
  lessons: Lesson[];
};

// Bell schedule: pair number -> time range
export const pairTimes: Record<number, string> = {
  1: "08:30 - 09:50",
  2: "10:05 - 11:25",
  3: "11:40 - 13:00",
  4: "13:15 - 14:35",
  5: "14:50 - 16:10",
  6: "16:25 - 17:45",
};

export const scheduleMonth = "Грудень 2026";
export const todayDate = 11; // hardcoded "today" (Friday)

const S = {
  mobile: "Проєктування та розробка мобільних додатків",
  embedded: "Програмування інтелектуальних вбудованих систем",
  business: "Бізнес-аналіз та розробка технологічних продуктів",
  mps: "Мікропроцесорні системи",
  distributed: "Технології розподілених систем та паралельних обчислень",
};

export const week: Day[] = [
  {
    weekday: "Пн",
    date: 7,
    lessons: [
      { pair: 2, subject: S.mps, teacher: "Гнатюк Роман Дмитрович", type: "lab", room: "214 V н.к.", subgroup: "I підгрупа" },
      { pair: 3, subject: S.distributed, teacher: "Литвин Марта Ігорівна", type: "lab", room: "301 XIX н.к.", subgroup: "I підгрупа" },
      { pair: 4, subject: S.distributed, teacher: "Литвин Марта Ігорівна", type: "lecture", room: "114 I н.к." },
    ],
  },
  {
    weekday: "Вт",
    date: 8,
    lessons: [
      { pair: 2, subject: S.mobile, teacher: "Савчук Олександр Ігорович", type: "lecture", room: "215 I н.к." },
      { pair: 3, subject: S.embedded, teacher: "Кравець Олексій Валерійович", type: "lab", room: "405 XXVIII н.к.", subgroup: "I підгрупа" },
      { pair: 4, subject: S.mobile, teacher: "Мельник Олег Андрійович", type: "lab", room: "501 IV н.к.", subgroup: "I підгрупа" },
    ],
  },
  {
    weekday: "Ср",
    date: 9,
    lessons: [
      { pair: 3, subject: S.business, teacher: "Ткачук Ірина Степанівна", type: "lab", room: "608 XIX н.к.", subgroup: "I підгрупа" },
      { pair: 4, subject: S.mps, teacher: "Гнатюк Роман Дмитрович", type: "lab", room: "214 V н.к.", subgroup: "I підгрупа" },
    ],
  },
  {
    weekday: "Чт",
    date: 10,
    lessons: [
      { pair: 1, subject: S.mps, teacher: "Гнатюк Роман Дмитрович", type: "lecture", room: "114 I н.к." },
      { pair: 2, subject: S.distributed, teacher: "Литвин Марта Ігорівна", type: "lecture", room: "325 IV н.к." },
    ],
  },
  {
    weekday: "Пт",
    date: 11,
    lessons: [
      { pair: 1, subject: S.embedded, teacher: "Бондар Іван Васильович", type: "lecture", room: "215 I н.к." },
      { pair: 2, subject: S.business, teacher: "Кузьмич Андрій Богданович", type: "lecture", room: "325 IV н.к." },
    ],
  },
];
