export interface SocialLinks {
  email: string;
  github?: string;
  linkedin?: string;
  resumeUrl?: string;
}

export interface Profile {
  fullName: string;
  displayName: string;
  roleHeadline: string;
  availability: string;
  location: string;
  timezone: string;
  portraitYear: string;
  siteUrl: string;
  heroSummary: string;
  aboutLead: string;
  aboutParagraphs: string[];
  stats: { value: string; lines: [string, string] }[];
  recognitions: {
    title: string;
    detail: string;
    image?: string;
    imagePosition?: string;
  }[];
  links: SocialLinks;
}

export interface TimelineItem {
  period: string;
  category: "Education" | "Leadership" | "Experience";
  title: string;
  organization: string;
  location?: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface SkillGroup {
  label: string;
  technical: boolean;
  items: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  simulationType: 0 | 1 | 2;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  type: string;
  text: string;
  tags: string[];
  year: string;
  role: string;
  /** Optional website logo displayed on the front project card (e.g. "/projects/recipebook-logo.png"). */
  logo?: string;
  /** Optional full screenshot displayed on the project detail page (e.g. "/projects/recipebook-preview.png"). */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: {
    headline: string;
    challenge: string;
    solution: string;
    highlights: string[];
    outcome: string;
  };
}

export interface CertificateItem {
  year: string;
  title: string;
  issuer: string;
  summary: string;
  credentialUrl?: string;
  image?: string;
}

export interface TrainingPhoto {
  src: string;
  /** CSS object-position for thumbnail framing (e.g. "center 55%") */
  position?: string;
}

export interface TrainingItem {
  title: string;
  organizer: string;
  year: string;
  description: string;
  images: TrainingPhoto[];
}

export interface CapstonePhotoSlot {
  index: string;
  label: string;
  caption: string;
  /** Optional photo path (e.g. "/projects/semilator-ui.jpg"). Leave undefined to show placeholder. */
  src?: string;
  /** Optional CSS object-position for thumbnail framing (e.g. "center 78%"). */
  position?: string;
}

export interface CapstoneProject {
  status: string;
  period: string;
  title: string;
  subtitle: string;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  photos: CapstonePhotoSlot[];
}

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "Get to know me" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "What I do" },
  { id: "projects", label: "Projects" },
  { id: "trainings", label: "Achievements" },
] as const;

export const profile: Profile = {
  fullName: "Conie Besinan Lariego",
  displayName: "Conie Lariego",
  roleHeadline:
    "BS Computer Engineering Senior · Full-Stack Developer · QA & Data Analytics",
  availability: "Open to Full-Time & Internship Roles · Remote / Cebu",
  location: "Cebu, Philippines",
  timezone: "GMT+8",
  portraitYear: "2026",
  // TODO: Replace with your final deployed domain once live
  siteUrl: "https://conielariego.com",
  heroSummary:
    "I build clean, responsive web applications where thoughtful design meets dependable engineering—focused on usability, quality assurance, and data-informed decisions.",
  aboutLead:
    "I’m Conie Besinan Lariego, a Computer Engineering student and full-stack developer who cares deeply about craft and reliability.",
  aboutParagraphs: [
    "I’m pursuing a Bachelor of Science in Computer Engineering at Cebu Technological University–Danao Campus, where I’ve built a strong foundation in full-stack web development, quality assurance, and data analytics.",
    "I enjoy turning complex requirements into interfaces that feel effortless. Whether working independently or collaborating across a team, I bring curiosity, structured problem-solving, and high attention to detail.",
  ],
  stats: [
    { value: "10+", lines: ["Projects", "completed"] },
    { value: "8+", lines: ["Certifications", "& awards"] },
    { value: "4th", lines: ["Year level", "BS CpE"] },
  ],
  recognitions: [
    {
      title: "Consistent Dean’s Lister",
      detail: "Academic excellence in BS Computer Engineering",
      image: "/recognitions/deans-lister.jpg",
      imagePosition: "center 40%",
    },
    {
      title: "DOST Scholar",
      detail: "National STEM merit scholarship recipient",
      image: "/recognitions/dost-scholar.jpg",
      imagePosition: "center 78%",
    },
    {
      title: "Student Leader",
      detail: "Collaborative campus & tech leadership",
      image: "/recognitions/student-leader.jpg",
      imagePosition: "center 75%",
    },
  ],
  links: {
    email: "conie0517@gmail.com",
    github: "https://github.com/Coniebl",
    linkedin: "https://www.linkedin.com/in/conie-lariego-326594414/",
    // Resume PDF stored in public/Conie-Lariego-Resume.pdf
    resumeUrl: "/Conie-Lariego-Resume.pdf",
  },
};

export const timelineItems: TimelineItem[] = [
  {
    period: "2023 – Present",
    category: "Education",
    title: "B.S. in Computer Engineering",
    organization: "Cebu Technological University – Danao Campus",
    location: "Danao City, Cebu",
    highlights: [
      "Consistent Dean’s Lister and DOST-SEI Undergraduate Merit Scholar.",
      "Relevant coursework: Software Engineering, Web Development, Database Management Systems, Data Analytics, and Computer Systems.",
    ],
  },
  {
    period: "2024 – Present",
    category: "Leadership",
    // TODO: Update with exact student organization title & role
    title: "Student Organization Leader",
    organization: "CTU–Danao Student Leadership & Tech Initiatives",
    location: "Cebu, Philippines",
    highlights: [
      "Coordinated student events, technical workshops, and collaborative project planning across engineering cohorts.",
      "Mentored peers on web fundamentals, presentation workflows, and team delivery.",
    ],
    isPlaceholder: true,
  },
  {
    period: "Jun 2026 – Aug 2026",
    category: "Experience",
    title: "Full-Stack Developer Intern",
    organization: "Lifewood Data Technology",
    location: "Cebu, Philippines",
    highlights: [
      "Co-developed LifeLeads, an AI-driven web CRM that aggregates 1,000+ localized leads and automates lead generation workflows with a centralized dashboard.",
      "Led Figma UI/UX redesigns and modernized an internal HRIS into a role-based platform with global settings, payroll management, and an employee self-service portal.",
      "Built a Python and Google Colab AI agent integrated with WhatsApp to automate HR email scraping, department segregation, candidate filtering, and application tracking.",
      "Transformed raw client datasets into strategic project plans and interactive Power BI visualizations for actionable insights.",
    ],
  },
  {
    period: "2025 – 2026",
    category: "Experience",
    title: "Full-Stack Developer & QA Contributor (Projects / Capstone)",
    organization: "Independent & Academic Engineering Projects",
    location: "Cebu, Philippines",
    highlights: [
      "Designed and shipped responsive React, Next.js, and Node.js applications backed by MySQL and Supabase.",
      "Applied structured QA testing (cross-browser, responsive, keyboard accessibility) and Power BI reporting workflows.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Core strengths",
    technical: false,
    items: [
      "Problem solving",
      "Critical thinking",
      "Collaboration",
      "Detail-oriented",
      "Adaptability",
      "Time management",
    ],
  },
  {
    label: "Languages",
    technical: true,
    items: ["JavaScript", "TypeScript", "Java", "SQL"],
  },
  {
    label: "Frontend & UI",
    technical: true,
    items: ["React", "Next.js", "Vite", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend & Databases",
    technical: true,
    items: ["Node.js", "REST APIs", "MySQL", "Supabase"],
  },
  {
    label: "QA, Data & Workflow",
    technical: true,
    items: [
      "Manual & UI QA",
      "Power BI",
      "Git / GitHub",
      "Figma",
      "Microsoft Office",
      "AI-Assisted Dev Tools",
    ],
  },
];

export const services: ServiceItem[] = [
  {
    index: "01",
    title: "Full-Stack Web Engineering",
    description:
      "Responsive, accessible web applications built with React, Next.js, and Node.js—balancing editorial polish with reliable architecture.",
    simulationType: 0,
  },
  {
    index: "02",
    title: "Quality Assurance & Accessibility",
    description:
      "Methodical functional, cross-browser, and keyboard accessibility testing that catches edge cases early and keeps releases dependable.",
    simulationType: 1,
  },
  {
    index: "03",
    title: "Data Analytics & Reporting",
    description:
      "Cleaning, structuring, and visualizing raw datasets in Power BI and SQL to surface clear, actionable insights for stakeholders.",
    simulationType: 2,
  },
];

export const projectData: ProjectItem[] = [
  {
    index: "01",
    slug: "bookandgo",
    title: "Book&Go",
    type: "Event management platform",
    text: "A Cebu community event discovery and registration platform with sign-in-free booking, instant QR ticket passes, and a dedicated staff check-in portal.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    year: "2026",
    role: "Full-stack developer",
    logo: "/projects/bookandgo-logo.png",
    image: "/projects/bookandgo-preview.png",
    liveUrl: "https://event-management-two-rust.vercel.app/",
    githubUrl: "https://github.com/Coniebl/EventManagement",
    caseStudy: {
      headline: "Frictionless event discovery, sign-in-free registration, and instant QR check-in.",
      challenge:
        "Community tech meetups and workshops often lose attendees to clunky account-creation gates and slow manual check-in lists at the door.",
      solution:
        "Built a full-stack Next.js event management platform where guests can browse upcoming Cebu events, reserve a free spot in seconds without signing up, retrieve their QR pass anytime, and check in seamlessly via a protected staff portal.",
      highlights: [
        "Implemented public event discovery with live venue/event search, capacity progress bars, and Cebu local time (UTC+8) scheduling.",
        "Built sign-in-free attendee registration that generates instant QR tickets with quick ticket-code lookup.",
        "Created a protected organizer and staff portal for managing events, viewing registrations, and scanning QR passes at the door.",
      ],
      outcome:
        "Delivered a fast, responsive event platform with dark/light theming that removes registration friction for attendees while streamlining door operations for organizers.",
    },
  },
  {
    index: "02",
    slug: "lifeleads",
    title: "LifeLeads",
    type: "Lead generation automation",
    text: "An automated lead generation and client tracking platform that streamlines discovering, qualifying, and monitoring potential clients for the company.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Automation"],
    year: "2026",
    role: "Full-stack developer",
    logo: "/projects/lifeleads-logo.png",
    image: "/projects/lifeleads-preview.png",
    liveUrl: "https://life-leads-eta.vercel.app/",
    githubUrl: "https://github.com/Coniebl/LifeLeads",
    caseStudy: {
      headline: "Automating the company’s lead generation and client pipeline from discovery to conversion.",
      challenge:
        "Manually sourcing, organizing, and following up with potential clients across scattered spreadsheets slows down outreach and causes promising leads to slip through the cracks.",
      solution:
        "Engineered a protected full-stack workspace that automates the company’s lead generation for potential clients—centralizing prospect capture, client record management, and conversion tracking in one cohesive platform.",
      highlights: [
        "Automated lead generation workflows to continuously surface and organize potential clients for the company.",
        "Implemented secure, authenticated workspace access to protect client records and real-time lead activity.",
        "Designed clean, data-driven monitoring views to support strategic conversion and seamless client onboarding.",
      ],
      outcome:
        "Replaced repetitive manual prospecting with an automated lead generation system that lets the team focus on building relationships and converting high-value leads.",
    },
  },
  {
    index: "03",
    slug: "recipebook",
    title: "RecipeBook",
    type: "Web application",
    text: "A warm, accessible recipe collection built for effortless browsing, ingredient filtering, and saving favorites in the kitchen.",
    tags: ["React", "Vite", "REST API", "CSS"],
    year: "2024",
    role: "Frontend developer",
    logo: "/projects/recipebook-logo.svg",
    image: "/projects/recipebook-preview.png",
    liveUrl: "https://recipe-book-eight-roan.vercel.app/",
    githubUrl: "https://github.com/Coniebl/RecipeBook",
    caseStudy: {
      headline: "Readable, kitchen-friendly recipe discovery on any device.",
      challenge:
        "Many recipe websites bury ingredients and steps under heavy layouts that are difficult to read quickly on a phone while cooking.",
      solution:
        "Created a lightweight, mobile-first recipe web application with fast search, clear typography, and one-tap saving for favorite dishes.",
      highlights: [
        "Integrated external recipe API data with clean loading, empty, and error states.",
        "Prioritized scannable typography, clear ingredient checklists, and keyboard accessibility.",
        "Optimized layout spacing for single-handed mobile browsing.",
      ],
      outcome:
        "Produced a fast, accessible frontend experience focused on readability, visual warmth, and clean component architecture.",
    },
  },
  {
    index: "04",
    slug: "bookease",
    title: "BookEase",
    type: "Hotel booking system",
    text: "An intuitive reservation platform that simplifies room discovery, availability checks, and end-to-end booking management.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    year: "2024",
    role: "Product designer & full-stack developer",
    logo: "/projects/bookease-logo.png",
    image: "/projects/bookease-preview.png",
    liveUrl: "https://coniebl.github.io/Bookease/",
    githubUrl: "https://github.com/Coniebl/Bookease",
    caseStudy: {
      headline: "Making hotel room search and booking management effortless.",
      challenge:
        "Traditional booking forms create friction with multi-step guesswork around room availability, pricing clarity, and booking confirmations.",
      solution:
        "Designed and engineered an intuitive reservation workflow featuring clear room comparisons, date-based availability filtering, and streamlined reservation tracking.",
      highlights: [
        "Mapped user journeys in Figma before translating them into reusable UI components.",
        "Built availability filtering and reservation state handling to prevent double-booking edge cases.",
        "Verified responsive layouts and form validation across mobile and desktop viewports.",
      ],
      outcome:
        "Reduced booking flow complexity into a clear, guided experience suitable for both guests and property managers.",
    },
  },
];

export const capstoneProject: CapstoneProject = {
  status: "Ongoing Capstone",
  period: "Jan 2026 – Present",
  title: "Semilator",
  subtitle: "Computer Vision & IoT Commercial Ecosystem",
  role: "Co-Developer & Researcher",
  description:
    "An ongoing BS Computer Engineering capstone building an automated fingerling-counting machine powered by edge computer vision, seamlessly paired with a cross-platform mobile companion app and product portal.",
  highlights: [
    "Engineered the core real-time fingerling tracking system on a Raspberry Pi using YOLOv8 machine learning models.",
    "Built end-to-end hardware-software integration connecting the physical automation machine to a cross-platform mobile application.",
    "Collaborated on physical product design, form factor, and a responsive landing page serving as the mobile app download portal.",
  ],
  tags: ["Raspberry Pi", "YOLOv8", "Computer Vision", "IoT", "Mobile App"],
  photos: [
    {
      index: "01",
      label: "Kiosk & App Interface",
      caption: "Semilator touch interface with camera & dataset testing mode",
      src: "/projects/semilator-ui.jpg",
      position: "center 50%",
    },
    {
      index: "02",
      label: "Hardware Prototype",
      caption: "Physical acrylic enclosure, fingerling channels, and live test rig",
      src: "/projects/semilator-prototype.jpg",
      position: "center 78%",
    },
    {
      index: "03",
      label: "3D CAD & Camera Layout",
      caption: "Internal overhead camera field-of-view and multi-lane chute design",
      src: "/projects/semilator-cad.jpg",
      position: "center 50%",
    },
  ],
};

export const certificates: CertificateItem[] = [
  {
    year: "2024",
    title: "Programming Java NC III",
    issuer: "Call Center Academy · TESDA (240 Hours)",
    summary:
      "TESDA-accredited training covering object-oriented analysis, design, Java application development, and workplace quality standards.",
    credentialUrl: "",
    image: "/certificates/java-nc3.jpg",
  },
  {
    year: "2026",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    summary:
      "Foundational certification in cyber threat awareness, network defense principles, online privacy, and protecting digital systems.",
    credentialUrl: "",
    image: "/certificates/cisco-cybersecurity.jpg",
  },
  {
    year: "2026",
    title: "AI Empowerment for Communities",
    issuer: "VJAL Institute · Apeejay Stya University",
    summary:
      "Completed the Artificial Intelligence for Communities Workshop focused on practical AI applications and community empowerment.",
    credentialUrl: "",
    image: "/certificates/vjal-ai.jpg",
  },
  {
    year: "2026",
    title: "Fabsiklaban Competition · DESIGN NEXT 2026",
    issuer: "FabLab UP Cebu · DTI & Design Week Philippines",
    summary:
      "Developed and presented an innovation prototype during FAB10: FabLab UP Cebu’s 10th Anniversary Celebration.",
    credentialUrl: "",
    image: "/certificates/fabsiklaban-2026.jpg",
  },
  {
    year: "2022",
    title: "SURGE 2022 Engineering Symposium",
    issuer: "UP Engineering Society · 4 Sessions Attended",
    summary:
      "Active participation across four sessions of SURGE 2022: Bringing Engineering to the Filipino Youth.",
    credentialUrl: "",
    image: "/certificates/surge-2022.jpg",
  },
  {
    year: "2026",
    title: "DOST Scholars’ Leadership Training",
    issuer: "DOST SA CTU & DOST SA UP Cebu · DOST Region 7",
    summary:
      "Completed collaborative leadership training for DOST scholars from CTU and UP Cebu at the DOST Region 7 S&T Complex.",
    credentialUrl: "",
    image: "/certificates/dost-leadership-2026.jpg",
  },
  {
    year: "2025",
    title: "Resource Speaker · Campus Journalism Seminar-Workshop",
    issuer: "B. Durano Integrated School · DepEd Cebu",
    summary:
      "Recognized as guest speaker for the Sports Writing session, mentoring student journalists on clear, engaging storytelling.",
    credentialUrl: "",
    image: "/certificates/speaker-journalism-2025.jpg",
  },
  {
    year: "2025",
    title: "AMBIT: Campus Journalism Seminar-Workshop",
    issuer: "The Working Hand · CTU–Danao Campus",
    summary:
      "Participated in an annual campus journalism seminar-workshop strengthening editorial communication and collaborative publication skills.",
    credentialUrl: "",
    image: "/certificates/ambit-iv-2025.jpg",
  },
];

export const trainingSlides: TrainingItem[] = [
  {
    title: "Fabsiklaban 2026",
    organizer: "Capstone Innovation Showcase",
    year: "2026",
    description:
      "Showcased Semilator, our Computer Engineering capstone project—demonstrating end-to-end hardware-software integration and live system presentation.",
    images: [
      { src: "/trainings/fabsiklaban-1.jpg", position: "center 35%" },
      { src: "/trainings/fabsiklaban-2.jpg", position: "center 48%" },
      { src: "/trainings/fabsiklaban-3.jpg", position: "center 78%" },
      { src: "/trainings/fabsiklaban-4.jpg", position: "center 42%" },
    ],
  },
  {
    title: "TechSTART CyberSafe",
    organizer: "DOST START · Cybersecurity Session",
    year: "2025",
    description:
      "Participated in “Don’t Get Fooled! Cybersecurity in the Age of Digital Deception,” focusing on digital safety, threat awareness, and secure online practices.",
    images: [{ src: "/trainings/techstart-1.jpg", position: "center" }],
  },
  {
    title: "Ideathon",
    organizer: "Innovation & Pitching Event",
    year: "2025",
    description:
      "Collaborated on rapid problem discovery, solution framing, and team pitching under time constraints.",
    images: [
      { src: "/trainings/ideathon-1.jpg", position: "center 42%" },
      { src: "/trainings/ideathon-2.jpg", position: "center 40%" },
      { src: "/trainings/ideathon-3.jpg", position: "center 35%" },
    ],
  },
  {
    title: "DOST Scholar Leadership Training",
    organizer: "DOST Scholars Leadership Program",
    year: "2025",
    description:
      "Strengthened collaborative leadership, community impact planning, and communication alongside fellow DOST scholars.",
    images: [
      { src: "/trainings/dost-leadership-1.jpg", position: "center 45%" },
      { src: "/trainings/dost-leadership-2.jpg", position: "center 50%" },
      { src: "/trainings/dost-leadership-3.jpg", position: "center 76%" },
    ],
  },
  {
    title: "AMBIT",
    organizer: "The Working Hand · Annual Campus Journalism Seminar-Workshop",
    year: "2025",
    description:
      "Participated in an annual campus journalism seminar-workshop at CTU–Danao Campus, sharpening editorial writing, news storytelling, and collaborative publication skills alongside fellow campus journalists.",
    images: [
      { src: "/trainings/ambit-1.jpg", position: "center 42%" },
      { src: "/trainings/ambit-2.jpg", position: "center 38%" },
      { src: "/trainings/ambit-3.jpg", position: "center 52%" },
    ],
  },
];
