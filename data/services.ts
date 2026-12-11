export type ServiceIcon = "dorm-applicants" | "dorm-students" | "union";

export type Service = {
  id: string;
  title: string;
  icon: ServiceIcon;
};

export const services: Service[] = [
  { id: "applicants", title: "Поселення вступників", icon: "dorm-applicants" },
  { id: "students", title: "Поселення студентів", icon: "dorm-students" },
  { id: "union", title: "Сервіси Колегії та профкому", icon: "union" },
];
