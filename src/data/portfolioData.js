// Centraliza toda tu información aquí para facilitar la personalización

export const personalInfo = {
  name: "Tu Nombre",
  title: "Desarrollador Full Stack",
  initials: "TN", // Para el avatar circular
  email: "tu.email@ejemplo.com",
  phone: "+1 234 567 890",
  location: "Ciudad, País",
  profileImage: "/profile.jpg", // Opcional: coloca tu foto en /public/profile.jpg
  social: {
    linkedin: "https://linkedin.com/in/tu-perfil",
    github: "https://github.com/tu-usuario",
    twitter: "https://twitter.com/tu-usuario"
  }
}

export const about = {
  intro: "Soy un desarrollador apasionado con [X] años de experiencia en el desarrollo de aplicaciones web modernas. Me especializo en crear experiencias de usuario excepcionales utilizando las últimas tecnologías y mejores prácticas.",
  
  main: "Mi enfoque se centra en escribir código limpio, escalable y mantenible. Me encanta resolver problemas complejos y convertirlos en soluciones simples y elegantes.",
  
  hobbies: "Cuando no estoy programando, disfruto de [tus hobbies], aprender nuevas tecnologías y contribuir a proyectos de código abierto."
}

export const experiences = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    company: "Empresa Tecnológica ABC",
    period: "Enero 2022 - Presente",
    description: [
      "Lideré el desarrollo de una plataforma de e-commerce que maneja 100k+ usuarios diarios",
      "Implementé arquitectura de microservicios con Node.js y React",
      "Mejoré el rendimiento de la aplicación en un 40% mediante optimizaciones",
      "Mentoricé a un equipo de 5 desarrolladores junior"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"]
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "StartUp XYZ",
    period: "Marzo 2020 - Diciembre 2021",
    description: [
      "Desarrollé aplicaciones web completas desde cero",
      "Integré APIs de terceros y sistemas de pago",
      "Colaboré con equipos de diseño para implementar interfaces atractivas",
      "Implementé pruebas automatizadas con Jest y Cypress"
    ],
    technologies: ["React", "Express", "MongoDB", "Tailwind CSS"]
  }
]

export const skillCategories = [
  {
    id: 1,
    title: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript/TypeScript", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "Vue.js", level: 70 }
    ]
  },
  {
    id: 2,
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 80 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 90 },
      { name: "GraphQL", level: 70 }
    ]
  },
  {
    id: 3,
    title: "Base de Datos",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "Redis", level: 70 }
    ]
  },
  {
    id: 4,
    title: "Herramientas",
    skills: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 75 },
      { name: "AWS", level: 70 },
      { name: "CI/CD", level: 75 },
      { name: "Jest/Testing", level: 80 }
    ]
  }
]

export const education = [
  {
    id: 1,
    degree: "Ingeniería en Ciencias de la Computación",
    institution: "Universidad Tecnológica",
    period: "2014 - 2018",
    description: "Promedio: 9.2/10. Especialización en Desarrollo de Software",
    achievements: [
      "Mejor proyecto de tesis del año",
      "Beca académica por excelencia",
      "Participación en competencias de programación"
    ]
  }
]

export const certifications = [
  {
    id: 1,
    name: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    year: "2023"
  },
  {
    id: 2,
    name: "Professional Scrum Master",
    issuer: "Scrum.org",
    year: "2022"
  },
  {
    id: 3,
    name: "Advanced React Patterns",
    issuer: "Frontend Masters",
    year: "2023"
  }
]

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Plataforma de comercio electrónico completa con carrito de compras, pasarela de pagos y panel de administración.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redux"],
    github: "https://github.com/tu-usuario/ecommerce",
    demo: "https://demo-ecommerce.com",
    image: "bg-gradient-to-br from-blue-400 to-blue-600"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones y tableros Kanban.",
    technologies: ["React", "Firebase", "Tailwind CSS", "Socket.io"],
    github: "https://github.com/tu-usuario/task-manager",
    demo: "https://demo-tasks.com",
    image: "bg-gradient-to-br from-purple-400 to-purple-600"
  }
]

