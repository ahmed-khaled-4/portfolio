export const profile = {
  name: 'Ahmed Khaled',
  email: 'ahmedabdelaziz2451@gmail.com',
  phone: '+20 150 171 1718',
  phoneHref: 'tel:+201501711718',
  linkedin: 'https://www.linkedin.com/in/ahmed-khaled-4b8485250',
  github: 'https://github.com/ahmed-khaled-4',
  // Change the version when the PDF changes, or browsers may keep showing their saved copy.
  cv: '/Ahmed_Khaled_CV.pdf?v=2026-12',
};

// `skills` holds every skill the entry is evidence for. The Skills section
// reads it to show where each one was used, so keep names in step with
// `skillGroups` below.
export const jobs = [
  {
    company: 'Batta Studios',
    role: 'Full-stack developer, freelance',
    period: 'Aug 2026 to now',
    url: 'https://battastudios.com/',
    headline: 'Building the games and sites that brands run as loyalty campaigns.',
    points: [
      'One half of a two-person team working with cafes and consumer brands.',
      'Contributed to two paid client deals closed in the first weeks.',
      'Built and run the game backend: accounts, player sessions, saved progress, leaderboards, analytics, and a rewards engine that issues redeemable discount codes.',
      'Designed, built and launched the company website as its only developer, including hosting, domain and CI/CD.',
    ],
    skills: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    company: 'Konecta Egypt',
    role: 'Full-stack developer intern',
    period: 'May to Aug 2025',
    headline: 'Best Intern Across All Tracks.',
    points: [
      'Picked company-wide, out of every intern track, for technical contribution and leadership.',
      'Built Cashier, the internship’s capstone platform, with five other engineers.',
      'Owned its Inventory Service, the PostgreSQL schemas behind it, and the Next.js admin and POS screens.',
      'Owned quality too: unit, integration, API and end-to-end tests covering every service endpoint.',
    ],
    // Backed by the Cashier project below, so it isn't counted twice.
    skills: [],
  },
  {
    company: 'Waed Company',
    role: 'Backend developer, web and mobile',
    period: 'May 2024 to Apr 2025',
    headline: 'Three products shipped for three clients.',
    points: [
      'Two web apps and one mobile app, all in production. I owned the backend on all three.',
      'Built the REST APIs in Node.js and Express, and modelled and optimized the MongoDB and PostgreSQL databases behind them.',
      'Delivered the Flutter app for iOS and Android, from state management to release builds.',
    ],
    skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Flutter', 'Dart'],
  },
];

export const education = {
  school: 'Zewail City of Science and Technology',
  degree: 'B.Sc. Computer Science, with a software development focus',
  period: 'Graduated June 2026',
};

export const projects = {
  cashier: {
    title: 'Cashier',
    period: 'May to Aug 2025, team of six',
    summary:
      'Many stores share one point-of-sale platform without ever sharing data. It runs as ten services, and I owned the one that keeps stock right in real time.',
    skills: [
      '.NET', 'Spring Boot', 'Next.js', 'React', 'RabbitMQ', 'PostgreSQL', 'Docker', 'Traefik',
      'JUnit 5', 'Jest', 'Postman',
    ],
    code: 'https://github.com/youssefahmed3/cashier',
  },
  predicore: {
    title: 'Predicore',
    period: 'Since June 2026, solo',
    summary:
      'A live World Cup 2026 predictions platform with real-time scoring, wildcards and private leagues. People have made 710 predictions across 7 leagues, and I’ve deployed it more than 60 times.',
    skills: ['Next.js', 'React', 'Prisma', 'Supabase', 'PostgreSQL', 'Redis', 'k6'],
    live: 'https://qwc-26.vercel.app/',
  },
  workhub: {
    title: 'WorkHub',
    period: 'Apr to May 2026, team of three',
    summary:
      'A multi-tenant SaaS backend on AWS. I wrote the Terraform that provisions its network, autoscaling Kubernetes cluster, database and Kafka, and built event processing that stays correct when messages repeat or fail.',
    skills: ['AWS', 'Terraform', 'Kubernetes', 'Kafka', 'Spring Boot', 'PostgreSQL', 'JUnit 5', 'Testcontainers'],
    code: 'https://github.com/Rehab-M-Esmail/WorkHub',
  },
  qassem: {
    title: 'Qassem',
    period: 'Sep 2025 to June 2026, team of three',
    summary:
      'My graduation project: the production backend for an Unreal Engine 5 game. It handles sign-in, saved progress and leaderboards, with monitoring and alerts throughout, and was load-tested against its performance targets.',
    skills: ['Node.js', 'Express', 'MongoDB', 'Prometheus', 'Grafana', 'Artillery', 'GitHub Actions'],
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
};

export const smallerProjects = [
  {
    title: 'Sehhi',
    summary: 'Health app with offline caching and push notifications',
    skills: ['Flutter', 'Dart', 'Firebase'],
  },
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
  { label: 'Backend', items: ['.NET', 'Spring Boot', 'Node.js', 'Express', 'FastAPI', 'RabbitMQ', 'Kafka'] },
  { label: 'Frontend and mobile', items: ['React', 'Next.js', 'Tailwind CSS', 'Flutter'] },
  { label: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Prisma'] },
  { label: 'Cloud', items: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions', 'Traefik'] },
  {
    label: 'Testing and monitoring',
    items: ['JUnit 5', 'Testcontainers', 'Jest', 'Postman', 'k6', 'Artillery', 'Prometheus', 'Grafana'],
  },
  { label: 'Languages', items: ['JavaScript', 'C#', 'Java', 'Python', 'Dart'] },
];

export const alsoUsed = 'TypeScript, SQL, Redux and React Query';

// A framework is evidence for the language it is written in.
const impliedLanguages = {
  '.NET': 'C#',
  'Spring Boot': 'Java',
  React: 'JavaScript',
  'Node.js': 'JavaScript',
};

// Everywhere a skill can be traced back to, in the order the page shows them.
export const places = [
  ...jobs.map((j) => ({ name: j.company, href: '#experience', skills: j.skills })),
  ...Object.entries(projects).map(([id, p]) => ({ name: p.title, href: `#project-${id}`, skills: p.skills })),
  ...smallerProjects.map((p) => ({ name: p.title, href: '#project-smaller', skills: p.skills })),
].filter((place) => place.skills.length > 0);

export const usedIn = (skill) =>
  places.filter((p) => p.skills.some((s) => s === skill || impliedLanguages[s] === skill));
