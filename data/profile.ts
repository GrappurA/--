export const profile = {
  firstName: "Нікіта",
  middleName: "Дмитрович",
  lastName: "Буров",
  email: "nikita.burov.pp.2024@zta.demo",
  institute: "ІКНІ",
  group: "ПП-36",
  studyForm: "Денна",
  language: "Українська",
};

export const initials = `${profile.firstName[0]}${profile.lastName[0]}`;

// Dorm pass (sample values, change in one place)
export const dormPass = {
  dormNumber: "7",
  dormAddress: "вул. Академічна 4",
  validUntil: "31.08.2027",
  room: "214а",
  // Placeholder (no real person's photo); shown in a fixed 3:4 frame
  photo: "/pass/photo-placeholder.png",
};
