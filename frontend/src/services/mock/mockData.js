export const student = {
  name: "Estudante de demonstração",
  course: "Desenvolvimento de Sistemas",
  module: "2º Módulo",
  className: "DS-2A",
};

export const teacher = {
  name: "Docente de demonstração",
  role: "Professor",
  subject: "Banco de Dados e Desenvolvimento de Sistemas",
  school: "ETEC (dados demonstrativos)",
};

export const teacherClasses = [
  { id: 1, time: "19:00", subject: "Banco de Dados", className: "DS-2A", room: "Laboratório 3", attendance: "Pendente" },
  { id: 2, time: "20:40", subject: "Banco de Dados", className: "DS-2B", room: "Laboratório 3", attendance: "Pendente" },
  { id: 3, time: "22:20", subject: "Projeto Integrador", className: "DS-3A", room: "Sala 8", attendance: "Agendada" },
];

export const attendance = {
  percentage: 92,
  absences: 7,
  totalClasses: 88,
};

export const nextClass = {
  subject: "Banco de Dados",
  teacher: "Docente de demonstração",
  time: "19:00",
  room: "Laboratório 3",
};

export const grades = [
  { subject: "Banco de Dados", teacher: "Docente A", grade: "B", progress: 82 },
  { subject: "Programação", teacher: "Docente B", grade: "MB", progress: 94 },
  { subject: "Web", teacher: "Docente C", grade: "B", progress: 86 },
  { subject: "Engenharia de Software", teacher: "Docente D", grade: "B", progress: 80 },
];

export const schedule = [
  { day: "Segunda", time: "19:00", subject: "Banco de Dados", room: "Lab 3", teacher: "Docente A" },
  { day: "Terça", time: "19:00", subject: "Programação", room: "Lab 2", teacher: "Docente B" },
  { day: "Quarta", time: "19:00", subject: "Web", room: "Lab 1", teacher: "Docente C" },
  { day: "Quinta", time: "19:00", subject: "Engenharia de Software", room: "Sala 8", teacher: "Docente D" },
];

export const subjects = [
  { name: "Banco de Dados", teacher: "Docente A", attendance: 91, grade: "B" },
  { name: "Programação", teacher: "Docente B", attendance: 96, grade: "MB" },
  { name: "Web", teacher: "Docente C", attendance: 94, grade: "B" },
  { name: "Engenharia de Software", teacher: "Docente D", attendance: 88, grade: "B" },
];