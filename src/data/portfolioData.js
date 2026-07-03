export const skills = {
  Frontend: [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'JavaScript', level: 95 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'HTML/CSS', level: 95 },
  ],
  Backend: [
    { name: 'Node.js', level: 75 },
    { name: 'Express', level: 70 },
    { name: 'Firebase', level: 80 },
    { name: 'Supabase', level: 65 },
  ],
  UIUX: [
    { name: 'Figma', level: 90 },
    { name: 'Adobe XD', level: 80 },
    { name: 'Framer', level: 85 },
  ],
  Tools: [
    { name: 'Git', level: 90 },
    { name: 'GitHub', level: 90 },
    { name: 'VS Code', level: 95 },
    { name: 'Postman', level: 85 },
  ],
};

export const softSkills = [
  "Leadership",
  "Communication",
  "Problem Solving",
  "Creativity"
];

export const projects = [
  {
    id: 1,
    title: "FinWise",
    description: "Smart Finance Dashboard for managing personal budgets and tracking investments in real-time.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000",
    featured: true
  },
  {
    id: 2,
    title: "Construction Marketplace",
    description: "A platform connecting contractors with material suppliers, featuring a bidding system and secure payments.",
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356f12?auto=format&fit=crop&q=80&w=1000",
    featured: true
  },
  {
    id: 3,
    title: "Healthcare App",
    description: "Telemedicine platform allowing patients to book appointments and consult with doctors via video call.",
    tech: ["React Native", "Firebase", "WebRTC"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000",
    featured: false
  },
  {
    id: 4,
    title: "Portfolio Website",
    description: "Award-winning personal portfolio website with smooth animations and a custom design system.",
    tech: ["React", "Vite", "Framer Motion", "Tailwind CSS"],
    github: "#",
    live: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    featured: true
  }
];

export const services = [
  {
    id: 1,
    title: "UI/UX Design",
    description: "Creating intuitive, user-centric interfaces. Wireframes, prototyping, and user research.",
    icon: "Layout"
  },
  {
    id: 2,
    title: "Frontend Development",
    description: "Building fast, responsive, and accessible web applications using modern frameworks.",
    icon: "Code"
  },
  {
    id: 3,
    title: "Brand Identity",
    description: "Designing cohesive visual systems, logos, and typography that represent your brand's core values.",
    icon: "Palette"
  },
  {
    id: 4,
    title: "Product Design",
    description: "End-to-end product design thinking, from concept to interaction design and design systems.",
    icon: "Smartphone"
  }
];

export const experience = [
  {
    id: 1,
    role: "Senior Software Engineer",
    company: "TechNova",
    period: "2023 - Present",
    description: "Leading frontend architecture and mentoring junior developers. Built scalable UI component libraries."
  },
  {
    id: 2,
    role: "UI/UX Designer & Developer",
    company: "Creative Agency",
    period: "2021 - 2023",
    description: "Designed and developed custom websites for high-profile clients. Improved client retention by 40%."
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "StartupX",
    period: "2019 - 2021",
    description: "Implemented responsive web designs and integrated RESTful APIs."
  }
];

export const statistics = [
  { label: "Years Experience", value: "5+" },
  { label: "Projects", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Dedication", value: "100%" }
];
