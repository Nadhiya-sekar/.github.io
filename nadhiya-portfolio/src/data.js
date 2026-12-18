// =====================================================================
//  All portfolio content lives here. Edit this file to update the site.
// =====================================================================

export const profile = {
  name: 'Nadhiya Sekar',
  initials: 'NS',
  role: 'Full Stack Developer',
  focus: 'AI Integration · Healthcare (EHR, FHIR)',
  email: 'nadhiya007s@gmail.com',
  phone: '+91 63824 01185',
  phoneLink: 'tel:+916382401185',
  github: 'https://github.com/Nadhiya-sekar',
  linkedin: 'https://linkedin.com/in/nadhiyasekar-514b3724',
  leetcode: 'https://leetcode.com/u/Nadhiya123/',
  // Files in the public/ folder. BASE_URL keeps the paths correct on GitHub Pages.
  resume: `${import.meta.env.BASE_URL}Nadhiya_Sekar_Resume.pdf`,
  resumeFileName: 'Nadhiya_Sekar_Resume.pdf',
  photo: `${import.meta.env.BASE_URL}photo.jpg`,
}

export const stats = [
  { value: '2.5+', label: 'Years building production software' },
  { value: 'EHR', label: 'Healthcare product live in hospitals' },
  { value: 'Gen AI', label: 'Ericsson client project' },
  { value: '100%', label: 'STARS merit scholar, VIT' },
]

export const about = {
  eyebrow: 'A little about me',
  title: 'Engineering with purpose.',
  paragraphs: [
    "I'm Nadhiya Sekar, a Full Stack Developer who builds software people rely on every day. For 2.5+ years I've built Healdroid, a cloud EHR platform used in hospitals, and worked on a Generative AI project for Ericsson.",
    'I care about the whole journey: clean React.js and TypeScript screens, solid Spring Boot APIs and PostgreSQL data, and staying with the work after release until it runs smoothly.',
  ],
  quote: 'I enjoy exploring new technologies, experimenting with ideas, and turning interesting concepts into practical applications.',
}

// Extra words to highlight in text (all skills below are highlighted automatically too)
export const highlightTerms = ['EHR', 'FHIR', 'Healdroid', 'Ericsson', 'REST APIs', 'Keycloak', 'IAM', 'Python', 'Gen AI', 'LLM', 'NLP', 'Machine Learning', 'WhatsApp', 'JARs', 'role-based access control', 'role-based access']

export const strengths = [
  { title: 'End-to-end ownership', text: 'From requirement and wireframe to deployment and post-release verification.' },
  { title: 'Production mindset', text: 'Owns live issues across frontend, backend, API and database layers.' },
  { title: 'Works with users', text: 'Gathers requirements from doctors and staff, trains users, acts on feedback.' },
  { title: 'Always learning', text: 'Picks up new technology quickly and applies it in real projects.' },
]

// "Always learning" — what I've done, what I'm doing now, what's next
export const learning = {
  done: [
    'Shipped Healdroid EHR features to production: pharmacy, billing, clinical templates',
    'Built a Prompt Management System for the Ericsson Generative AI project',
    'Configured Keycloak IAM with users, roles, permissions and policies',
    'Completed the AI Tools & Claude Workshop (be10x, Dec 2026)',
  ],
  now: [
    'Building new Healdroid modules and supporting live hospital deployments',
    'Using Claude, GitHub Copilot and Kiro as add-on tools in daily development',
    'Strengthening React.js + TypeScript and Spring Boot microservices',
    'Learning data engineering fundamentals',
  ],
  next: [
    'Deeper Generative AI: LLM apps and reasoning workflows',
    'Modern Java systems and the latest Spring ecosystem',
    'Full stack with AI: AI features inside real products',
    'New frameworks and tools, tried hands-on in side projects',
  ],
}

export const skills = [
  { group: 'Frontend', items: ['React.js', 'TypeScript', 'Next.js', 'JavaScript', 'Material UI', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap'] },
  { group: 'Backend', items: ['Java 17', 'Spring Boot', 'Spring Cloud', 'Microservices', 'RESTful APIs', 'Python', 'Flask'] },
  { group: 'Databases & ORM', items: ['PostgreSQL', 'MySQL', 'SQL', 'MyBatis', 'Spring Data JPA', 'Hibernate'] },
  { group: 'Healthcare & Security', items: ['EHR Systems', 'HAPI FHIR', 'Clinical Workflows', 'Keycloak IAM', 'Role-Based Access'] },
  { group: 'AI & AI-Assisted Dev', items: ['Generative AI', 'Prompt Engineering', 'Claude', 'Gemini', 'GitHub Copilot', 'Kiro'] },
  { group: 'Tools, Cloud & Data', items: ['Git & GitHub', 'AWS', 'Azure Blob', 'Maven', 'Postman', 'IntelliJ IDEA', 'DBeaver', 'Tableau', 'Power BI'] },
]

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'AKNI.AI Private Ltd',
    period: 'June 2024 — Present',
    blocks: [
      {
        title: 'Healdroid — Cloud EHR Healthcare Product',
        points: [
          'Develop and maintain a cloud-based EHR platform supporting end-to-end clinical and hospital workflows.',
          'Build features with React.js, TypeScript, Next.js, Spring Boot, MyBatis and PostgreSQL.',
          'Design REST APIs and microservices for patients, encounters, pharmacy and clinical workflows.',
          'Convert paper-based hospital processes into digital features; prepare wireframes and UI flows.',
        ],
      },
      {
        title: 'Generative AI — Ericsson Client',
        period: 'Aug 2024 — Oct 2025',
        points: [
          'Backend Developer on a Gen AI healthcare project using Python, building chatbot services and APIs.',
          'Built a Prompt Management System with global templates and role-based access control.',
          'Implemented Role Admin features and Survey & Notification UI with embedded feedback forms.',
          'Integrated and tested Gemini and Claude models; logged prompt usage for analytics.',
        ],
      },
      {
        title: 'Keycloak IAM & Access Control',
        points: [
          'Configured Keycloak for identity and access management: users, roles, permissions and policies.',
          'Assigned role-based access so each user sees only what their role allows.',
        ],
      },
      {
        title: 'Deployment & Production Support',
        points: [
          'Build application JARs, patch them to servers and verify after deployment.',
          'Own live-site issues and production defects across all application layers.',
          'Gather requirements from end users, provide training and resolve technical issues.',
        ],
      },
    ],
  },
  {
    role: 'Data Analytics Intern (Virtual)',
    company: 'SmartInternz',
    period: 'May 2023 — Aug 2023',
    blocks: [
      { points: ['Analysed IT industry salaries and job roles in Tableau, building interactive dashboards to identify industry trends.'] },
    ],
  },
]

export const projects = [
  {
    mono: 'H', tag: 'Healthcare · Professional', featured: true,
    title: 'Healdroid Healthcare Platform',
    desc: 'Full-stack Electronic Health Record platform running in hospitals, covering patient management, encounters, clinical workflows and hospital operations.',
    highlights: [
      'Specialty Orthopaedic and OG clinical templates with OPD visit notes',
      'Paper-based hospital processes converted into digital workflows',
      'Live production support and user training at hospital sites',
    ],
    stack: ['React.js', 'TypeScript', 'Next.js', 'Spring Boot', 'MyBatis', 'PostgreSQL'],
  },
  {
    mono: 'AI', tag: 'Generative AI · Professional',
    title: 'Ericsson GenAI Project',
    desc: 'Prompt Management System with global templates, role-based access and Role Admin, plus Python backend APIs for chatbot and AI-driven features.',
    stack: ['Python', 'React.js', 'Gemini', 'Claude'],
  },
  {
    mono: 'Rx', tag: 'Healthcare · Professional',
    title: 'Pharmacy Billing & Reports',
    desc: 'Pharmacy billing with GST reports, validations, daily summaries and an expense report with charts, with Tamil translations and print previews.',
    stack: ['React.js', 'Spring Boot', 'SQL'],
  },
  {
    mono: 'IAM', tag: 'Security · Professional',
    title: 'Keycloak Access Control',
    desc: 'Identity and access management with users, roles, permissions and policies, giving each role exactly the access it needs.',
    stack: ['Keycloak', 'Spring Boot', 'RBAC'],
  },
  {
    mono: 'WA', tag: 'Integration · Professional',
    title: 'Notifications & WhatsApp',
    desc: 'Order summaries, patient information and daily summaries, with WhatsApp OTP verification and OP appointment reminders.',
    stack: ['WhatsApp API', 'Spring Boot'],
  },
  {
    mono: 'ML', tag: 'Machine Learning · Academic',
    title: 'Crime Rate Detection',
    desc: 'Machine learning model that forecasts high-risk areas accurately, supporting strategic planning for crime prevention.',
    stack: ['Python', 'Machine Learning', 'Data Analytics'],
  },
  {
    mono: '</>', tag: 'NLP & ML · Academic',
    title: 'CodeLang Identifier',
    desc: 'Detects the programming language of a code snippet using NLP and ML algorithms, and recommends languages for developers.',
    stack: ['Python', 'NLP', 'ML'],
  },
  {
    mono: 'BI', tag: 'Data Analytics · Internship',
    title: 'IT Salary Analysis',
    desc: 'Interactive Tableau dashboards analysing IT industry salaries and job roles to reveal industry trends.',
    stack: ['Tableau', 'Data Visualization'],
  },
]

export const beyond = [
  { title: 'Technology Explorer', text: 'I explore new technologies, experiment with AI tools and apply what I learn in real projects.' },
  { title: 'Workshop Participant', text: 'I join technical workshops such as the AI Tools & Claude Workshop and IBM Design Thinking.' },
  { title: 'Team Player', text: 'I work with developers, testers and end users to ship features people actually use.' },
  { title: 'Problem Solver', text: 'I enjoy finding the root cause and fixing it, at work and on LeetCode.' },
]

export const education = [
  { years: '2020 — 2024', school: 'Vellore Institute of Technology (VIT)', detail: 'B.Tech, Computer Science and Engineering (Data Science) · CGPA 7.96/10', note: '100% STARS Scholarship on merit, funding full B.Tech studies' },
  { years: '2020', school: 'Government Higher Secondary School', detail: 'Higher Secondary · 83.16%', note: 'District topper among rural government school students' },
  { years: '2018', school: 'Government High School', detail: 'SSLC · 91.3%' },
]

export const certifications = [
  { name: 'AI Tools & Claude Workshop', by: 'be10x', date: 'Dec 2026' },
  { name: 'Data Analytics with IBM Cognos', by: 'SmartInternz Externship (NEAT)', date: 'Jul 2023' },
  { name: 'Design Thinking (CEDTH1IN)', by: 'IBM Developer Skills Network, SmartBridge', date: 'Jul 2023' },
]
