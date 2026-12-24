export const profile = {
  name: 'Ahmed Khaled',
  email: 'ahmedabdelaziz2451@gmail.com',
  phone: '+20 150 171 1718',
  phoneHref: 'tel:+201501711718',
  linkedin: 'https://www.linkedin.com/in/ahmed-khaled-4b8485250',
  github: 'https://github.com/ahmed-khaled-4',
  cv: '/Ahmed_Khaled_CV.pdf',
};

// `skills` holds every skill the entry is evidence for. The Skills section
// reads it to show where each one was used, so keep names in step with
// `skillGroups` below.
export const jobs = [
  {
    company: 'Konecta Egypt',
    role: 'Full-stack developer intern',
    period: 'May to Aug 2025',
    award: 'Best Intern Across All Tracks',
    points: [
      'Picked company-wide, across every intern track, for technical contribution and leadership.',
      'Built and maintained production apps with React, Next.js, Node.js, Spring Boot and .NET, deployed through Docker and CI/CD.',
      'Designed and optimized PostgreSQL schemas and queries.',
      'Worked in Agile sprints with 8+ developers: code review, production debugging, features on deadline.',
    ],
    skills: ['React', 'Next.js', 'Node.js', 'Spring Boot', '.NET', 'PostgreSQL', 'Docker', 'CI/CD'],
  },
  {
    company: 'Waed Company',
    role: 'Backend developer',
    period: 'May 2024 to Apr 2025',
    points: [
      'Developed REST APIs with Node.js and Express in a MERN architecture.',
      'Implemented authentication, authorization, validation and centralized error handling.',
      'Designed MongoDB and PostgreSQL schemas, and added the structured logging used to trace production issues.',
    ],
    skills: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL'],
  },
];

export const education = {
  school: 'Zewail City of Science and Technology',
  degree: 'B.Sc. Computer Science, Software Development',
  period: '2022 to 2026',
};

export const projects = {
  pos: {
    title: 'Multi-tenant POS platform',
    period: 'Jul to Aug 2025',
    summary:
      'Many stores share one retail system without ever sharing data. I built it as event-driven microservices in two runtimes, behind a single gateway.',
    skills: ['.NET', 'Spring Boot', 'RabbitMQ', 'PostgreSQL', 'Docker', 'Traefik'],
  },
  iot: {
    title: 'IoT campus network',
    period: 'May 2026',
    summary:
      'A campus of 200 nodes speaking two protocols, bridged by 10 Node-RED floor gateways into ThingsBoard dashboards. Traffic is secured with TLS and DTLS, and all of it runs in Docker.',
    skills: ['Python', 'asyncio', 'MQTT', 'CoAP', 'Docker'],
    code: 'https://github.com/ahmed-khaled-4/IOT-Project',
  },
  ai: {
    title: 'AI comment generator',
    period: 'Dec 2025 to Jan 2026',
    summary:
      'One LLM agent documents your code and a second one checks its work, with security filtering and hallucination detection built in. It covers 20+ programming languages.',
    skills: ['Python', 'FastAPI', 'Ollama', 'CrewAI'],
    code: 'https://github.com/ahmed-khaled-4/ai-comment-generator',
  },
  sehhi: {
    title: 'Sehhi',
    period: 'Jan to Feb 2026',
    summary:
      'A cross-platform health app with offline caching, Firebase sign-in, persistent sessions and push notifications, built on a clean service and repository split.',
    skills: ['Flutter', 'Dart', 'Firebase'],
  },
  qassem: {
    title: 'Qassem',
    period: 'Since Sep 2025, in progress',
    summary:
      'A physics-driven single-player adventure game, and my graduation project. AI-based characters, event-driven mechanics, and gameplay systems tuned for performance.',
    skills: ['Unreal Engine 5', 'C++', 'Blueprint'],
  },
};

export const openSource = [
  {
    title: 'HabitForge',
    summary: 'Habit tracker with JWT auth and progress charts',
    skills: ['React', 'Express', 'SQLite'],
    url: 'https://github.com/ahmed-khaled-4/HabitForge',
  },
  {
    title: 'TuneTrail',
    summary: 'Music streaming app on the Audius API',
    skills: ['React', 'Node.js'],
    url: 'https://github.com/ahmed-khaled-4/TuneTrail',
  },
  {
    title: 'linknest',
    summary: 'Link shortener with analytics and password protection',
    skills: ['Node.js', 'Express'],
    url: 'https://github.com/ahmed-khaled-4/linknest',
  },
];

export const skillGroups = [
  { label: 'Backend', items: ['.NET', 'Spring Boot', 'Node.js', 'Express', 'FastAPI', 'REST APIs', 'RabbitMQ'] },
  { label: 'Frontend and mobile', items: ['React', 'Next.js', 'Flutter'] },
  { label: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Firebase'] },
  { label: 'Infrastructure', items: ['Docker', 'Traefik', 'CI/CD', 'MQTT', 'CoAP'] },
  { label: 'Languages', items: ['C#', 'Java', 'JavaScript', 'Python', 'Dart', 'C++'] },
];

export const alsoUsed = ['Linux', 'Git'];

// A framework is evidence for the language it is written in.
const impliedLanguages = {
  '.NET': 'C#',
  'Spring Boot': 'Java',
  React: 'JavaScript',
  'Node.js': 'JavaScript',
};

const evidence = [
  ...jobs.map((j) => ({ name: j.company, kind: j.role, href: '#experience', skills: j.skills })),
  ...Object.entries(projects).map(([id, p]) => ({
    name: p.title,
    kind: 'Project',
    href: `#project-${id}`,
    skills: p.skills,
  })),
  ...openSource.map((r) => ({ name: r.title, kind: 'Open source', href: r.url, skills: r.skills })),
];

export const usedIn = (skill) =>
  evidence.filter((e) => e.skills.some((s) => s === skill || impliedLanguages[s] === skill));
