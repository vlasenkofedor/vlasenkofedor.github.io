import type {
  ResumeUiLabels,
  IntroInfo,
  AvailabilityItem,
  SocialMediaItem,
  ContactItem,
  FeaturedProjectItem,
  ExperienceItem,
  EducationItem,
  VolunteerItem,
  ExampleItem,
  SkillItem,
  LanguageItem,
  InterestItem,
  ResumeData,
} from "@/types/resume";

const introInfo: IntroInfo = {
  name: "Fedor Vlasenko",
  title: "Senior Software Engineer | Software Architect | CTO",
  location: "Kyiv, Ukraine",
  description: "",
  image: "fedor.png",
};

const availabilityInfo: AvailabilityItem[] = [
  { label: "Status", value: "Available immediately for remote work" },
  { label: "Location", value: "Kyiv, Ukraine (UTC+2 / UTC+3)" },
  { label: "Work format", value: "Remote, full-time, part-time, contract, freelance" },
  {
    label: "Roles",
    value:
      "Senior Backend Engineer, Software Architect, Technical Lead, AI Integration Engineer, Blockchain Engineer",
  },
  { label: "Communication", value: "Asynchronous and written communication preferred" },
  { label: "Payment options", value: "Payoneer, USDT, or other mutually agreed methods" },
  {
    label: "Open to",
    value:
      "Short-term projects, technical consulting, code audits, complex bug fixing, and long-term cooperation",
  },
];

const socialMediaInfo: SocialMediaItem[] = [
  {
    icon: "fas fa-code",
    link: "https://www.codewars.com/users/VlasenkoFedor",
    username: "VlasenkoFedor",
    displayName: "codewars/VlasenkoFedor",
  },
  {
    icon: "fab fa-linkedin",
    link: "https://linkedin.com/in/fedor-vlasenko",
    username: "fedor-vlasenko",
    displayName: "linkedin/fedor-vlasenko",
  },
  {
    icon: "fab fa-github",
    link: "https://github.com/vlasenkofedor",
    username: "vlasenkofedor",
    displayName: "github/vlasenkofedor",
  },
];

const contactInfo: ContactItem[] = [
  {
    icon: "fas fa-envelope",
    context: "vlasenkofedor@gmail.com",
    style: "font-size:23px;margin-right: 10px;",
    link: "mailto:vlasenkofedor@gmail.com",
  },
  {
    icon: "fas fa-square-phone",
    context: "+380674248788",
    style: "font-size:23px;margin-right: 10px;",
    link: "tel:+380674248788",
  },
  {
    icon: "fab fa-telegram",
    context: "@VlasenkoFedor",
    style: "font-size:23px;margin-right: 10px;",
    link: "https://t.me/VlasenkoFedor",
  },
];

const summaryInfo =
  "Senior Software Engineer, Software Architect, and CTO with 12+ years of professional software engineering experience building scalable backend architectures, high-load microservices, and web platforms using JavaScript, TypeScript, PHP, Go, and Rust. Passionate about system design, real-time media processing, blockchain tech, and applied AI systems. Extensive hands-on experience fine-tuning small language models (SLMs), building local LLM-powered static code analysis pipelines (synthetic analyzers, code property & dependency graphs), and orchestrating agentic workflows (OpenCode, Google Antigravity) across local and cloud environments. Software engineering has been both my profession and lifelong passion for over 20 years.";

const featuredProjects: FeaturedProjectItem[] = [
  {
    name: "avto-ocr",
    subtitle: "High-Performance Rust ALPR / Edge AI Platform",
    badge: "End-to-End · Open Source",
    banner: "projects/avto-ocr.webp",
    bannerAlt: "avto-ocr — High-Performance Rust ALPR and Edge AI Platform",
    primaryLink: "https://github.com/vlasenkofedor/avto-ocr",
    primaryLinkLabel: "github.com/vlasenkofedor/avto-ocr",
    primaryLinkIcon: "github",
    summary:
      "Native, CPU-optimized automatic license plate recognition service engineered in pure Rust (Tokio, Axum, ONNX Runtime, YOLO26n-pose, CCT-XS OCR) without Python or OpenCV runtime dependencies.",
    metrics: [
      "97.66% E2E exact match",
      "99.59% OCR exact match",
      "78.8 req/s · 60.22 ms p95",
      "4.65 MiB ONNX · 25.98 MiB bin",
    ],
    highlights: [
      "Achieved 97.66% end-to-end exact match on a 1,322-image Ukrainian hard-case benchmark and 99.59% OCR exact match on 2,419 unseen-plate samples.",
      "Delivered 78.8 requests/sec at 4 concurrent clients with 60.22 ms p95 latency on AMD Ryzen 9 9950X, with a 4.65 MiB ONNX model footprint and 25.98 MiB native release binary.",
      "Implemented multi-frame license plate tracking, temporal logit fusion, perspective correction, character normalization, and confidence-based rejection.",
      "Built reproducible benchmark and dataset-integrity audits (image-level duplicate detection, plate-identity overlap, confidence intervals, failure attribution), HTTP reliability tests, concurrency benchmarks, and production-readiness criteria.",
    ],
    scopeNote:
      "Scope: Ukrainian license plate recognition; Latin/EU-format support is implemented (real-world EU accuracy unvalidated). Long-duration soak testing, ARM hardware qualification, and event-level FAR validation remain ongoing.",
    techs: [
      "Rust",
      "Tokio",
      "Axum",
      "ONNX Runtime",
      "YOLO26n-pose",
      "CCT-XS OCR",
      "Edge AI",
      "Computer Vision",
    ],
  },
  {
    name: "Cupboard",
    subtitle: "Cloud 3D/2D Parametric Furniture CAD, CAM & AI Platform",
    badge: "End-to-End · Production SaaS",
    banner: "projects/cupboard.webp",
    bannerAlt: "Cupboard — Cloud 3D Parametric Furniture CAD Constructor in Dark Theme",
    primaryLink: "https://cupboard.website/",
    primaryLinkLabel: "cupboard.website",
    primaryLinkIcon: "globe",
    secondaryLinks: [
      {
        label: "3D Constructor",
        url: "https://cupboard.website/constructor",
        icon: "arrow-up-right",
      },
    ],
    summary:
      "Full-cycle browser-based parametric furniture CAD/CAM SaaS (Idea · Visualization · Production Docs) combining a Three.js WebGL 3D constructor, 1:1 WebAR, industrial CNC post-processors, and a deterministic Rust + fine-tuned Qwen 3B AI architect.",
    metrics: [
      "1 mm 3D/2D WebGL CAD",
      "1:1 WebAR (USDZ & GLB)",
      "CNC (MPR · CIX · PGM · DXF)",
      "Rust + Qwen 3B LoRA",
    ],
    highlights: [
      "Engineered a Three.js WebGL 2.0 3D/2D parametric CAD constructor (Vue 3, Quasar, TypeScript) with a cascading LayoutGraph solver, 10 door kinematics, edge-banding view, and client-side 1:1 WebAR export (iOS Quick Look USDZ & Android WebXR GLB).",
      "Built manufacturing engines: Web Worker 2D sheet nesting (up to 96.4% yield, grain & kerf aware), System 32 6-face drilling matrix (12 hole types), BOM/costing, 300 DPI print specs, and CNC/CAD exporters (Homag WoodWOP .mpr, Biesse .cix, SCM .pgm, DXF-CAM, Bazis, ViYarPro).",
      "Architected a Rust (Actix-web, Tokio, SQLx, PostgreSQL, Redis) backend supporting multi-tenant B2B white-label showcases, embeddable iFrame widget, PayPro Global billing, HMAC-signed CRM webhooks, and Telegram/WhatsApp/Email notifications.",
      "Designed an AI Architect pairing fine-tuned Qwen 3B LoRA (llama.cpp) and FastEmbed RAG with a deterministic Rust ConstraintEngine, SHA-256 idempotency, optimistic locking, and 5-language support (EN, UA, RU, DE, PL).",
    ],
    techs: [
      "Vue 3",
      "TypeScript",
      "Quasar",
      "Three.js",
      "WebGL",
      "WebAR",
      "Rust",
      "Actix-web",
      "PostgreSQL",
      "Redis",
      "llama.cpp",
      "FastEmbed",
      "Web Workers",
      "CNC / CAD",
    ],
  },
];

const experinceInfo: ExperienceItem[] = [
  {
    workAt: "TECHWHIRL",
    link: "https://techwhirl.io",
    position: "CTO",
    duration: "May 2024 – Nov 2026",
    description:
      "• Architected and led the development of a high-performance crypto wallet and P2P exchange platform on the TRON blockchain.<br/>" +
      "• Fine-tuned and deployed lightweight models (including fine-tuned Qwen 2.5 3B) to power a universal, fault-tolerant bank statement and transaction parser.<br/>" +
      "• Engineered an automated project-level static code analysis system utilizing self-hosted/local LLMs, synthetic analyzers, and AST / call-and-dependency graphs to identify architectural flaws and security risks.<br/>" +
      "• Integrated autonomous AI coding agents and LLM tooling—including OpenCode and Google Antigravity across web and local environments—streamlining development loops and accelerating release cycles.<br/>" +
      "• Performed in-depth architectural audits and system-level code reviews, delivering actionable guidelines to elevate maintainability, security, and production readiness.",
    techs: [
      "Node.js",
      "Rust",
      "Fastify",
      "Sequelize",
      "Vue.js",
      "Quasar",
      "uWebSockets.js",
      "Kafka",
      "RabbitMQ",
      "Docker",
      "Redis",
      "PostgreSQL",
      "Grafana",
      "TRON Full Node",
      "gRPC",
      "Protobuf",
    ],
  },
  {
    workAt: "Zeus Electronics",
    link: "https://ze-us.xyz",
    position: "Tech Lead & Backend Developer",
    duration: "Sep 2015 – May 2024",
    description:
      "• Mentored software engineering teams and guided key architectural decisions for enterprise clients.<br/>" +
      "• Designed and deployed scalable text/video chat and low-latency video streaming infrastructure.<br/>" +
      "• Developed interactive gaming table engines & analytics for McDonald's Canadian branches.<br/>" +
      "• Engineered a specialized chromosome image processing application for Singapore Medical University.<br/>" +
      "• Built, optimized, and deployed distributed microservices and APIs on Linux infrastructure.",
    techs: [
      "Node.js",
      "Go",
      "Fastify",
      "Sequelize",
      "Vue.js",
      "Quasar",
      "Three.js",
      "Fabric.js",
      "Hyperledger Fabric",
      "uWebSockets.js",
      "WebRTC",
      "Mediasoup",
      "PHP",
      "Phalcon",
      "Yii",
      "Laravel",
      "Joomla",
      "ISPConfig",
      "RabbitMQ",
      "InfluxDB",
      "LDAP",
      "Docker",
      "MySQL",
      "Redis",
      "PostgreSQL",
      "Memcached",
      "BigQuery",
      "Firebase",
      "Linux",
    ],
  },
  {
    workAt: "MonsterLeads",
    link: "https://monsterleads.pro",
    position: "Backend Developer",
    duration: "Dec 2014 – Sep 2015",
    description:
      "• Architected OAuth authentication for affiliate partner platforms.<br/>" +
      "• Engineered an operator management, real-time monitoring, and analytics service for a Call Center system.",
    techs: ["PHP", "Node.js", "WebSockets", "MySQL", "SSH", "Asterisk", "AMI"],
  },
  {
    workAt: "Sparkle Design",
    link: "https://sparkledesign.com",
    position: "Full Stack Developer",
    duration: "Mar 2014 – Dec 2014",
    description:
      "• Developed web application functionality and core modules for Ukrainian banking institutions and enterprise clients.<br/>" +
      "• Refactored and modernized proprietary CMS systems used across client projects.",
    techs: [
      "PHP",
      "JavaScript",
      "jQuery",
      "SQL",
      "CSS3",
      "Bootstrap",
      "Smarty",
    ],
  },
];

const educationInfo: EducationItem[] = [
  {
    school: "Interregional Academy of Personnel Management",
    location: "Kyiv, Ukraine",
    title: "Management, Economics & Business Administration",
    duration: "1999 – 2007",
    description: "",
  },
];

const volunteerInfo: VolunteerItem[] = [
  {
    title: "Javascript Forum",
    duration: "2013 – 2022",
    profileLink: "https://javascript.ru/forum/members/27064-vlasenko-fedor",
  },
  {
    title: "Joomla Forum",
    duration: "2009 – 2021",
    profileLink: "https://joomlaforum.ru/index.php?action=profile;u=55080",
  },
  {
    title: "Habr Q&A",
    duration: "2020 – 2022",
    profileLink: "https://qna.habr.com/user/VlasenkoFedor",
  },
];

const examples: ExampleItem[] = [
  { title: "TRON Event", link: "https://github.com/vlasenkofedor/tron-event" },
  {
    title: "TRON Cold Wallet Generator",
    link: "https://github.com/vlasenkofedor/tron-paper-wallet",
  },
  {
    title: "TRON Wallet Address Generator",
    link: "https://github.com/vlasenkofedor/wallet_generator",
  },
  {
    title: "Joomla Admin Recovery Tool",
    link: "https://github.com/vlasenkofedor/Joomla_admin_login",
  },
  {
    title: "Joomla User Group Manager",
    link: "https://github.com/vlasenkofedor/usergroup",
  },
  {
    title: "WordPress Admin Recovery Tool",
    link: "https://github.com/vlasenkofedor/wordpress_admin_login",
  },
  {
    title: "Tic Tac Toe Algorithm (Magic Square)",
    link: "https://jsfiddle.net/vlasenkofedor/5ad26zc7/",
  },
  {
    title: "REST API Pattern Implementation",
    link: "https://qna.habr.com/q/852971#answer_item_1752483",
  },
  {
    title: "Traffic Light State Machine",
    link: "https://jsfiddle.net/vlasenkofedor/vfeYv/",
  },
  {
    title: "Tabs JS Component",
    link: "https://jsfiddle.net/vlasenkofedor/jLprM/",
  },
];

const skillInfo: SkillItem[] = [
  { name: "JavaScript / TypeScript", level: "Expert" },
  { name: "PHP", level: "Advanced" },
  { name: "Go", level: "Intermediate" },
  { name: "Rust", level: "Intermediate" },
];

const otherSkillInfo: string[] = [
  "Blockchain (TRON, Hyperledger Fabric)",
  "Cloud Storage & AWS S3",
  "Docker & Containers",
  "Nginx & Load Balancing",
  "Network Protocols (TCP/IP, WebSockets, WebRTC)",
  "Ollama & llama.cpp",
  "ONNX Runtime & Edge AI",
  "PostgreSQL & MySQL",
  "Git",
  "WebGL",
];

const proSkillInfo: string[] = [
  "Technical Leadership",
  "System Architecture",
  "Agile / Scrum",
  "Engineering Culture & Mentorship",
  "Problem Solving",
  "Team Management",
];

const languageInfo: LanguageItem[] = [
  { name: "English", rate: 3, level: "Reading technical documentation & async written communication" },
  { name: "Ukrainian", rate: 5, level: "Native" },
  { name: "Russian", rate: 5, level: "Native" },
];

const interestInfo: InterestItem[] = [
  {
    name: "AI Integration",
    description: "Integrating LLMs & AI tools into modern software engineering",
  },
  { name: "Algorithms", description: "Data structures & algorithm design" },
  {
    name: "Robotics",
    description: "Microcomputers, IoT & controllers",
    link: "https://www.linkedin.com/embed/feed/update/urn:li:share:6922474088674304000",
  },
];

const uiLabels: ResumeUiLabels = {
  availabilityTitle: "Availability",
  summaryTitle: "Summary",
  featuredProjectsTitle: "Featured End-to-End Projects",
  workExperienceTitle: "Work Experience",
  technologiesUsed: "Technologies used:",
  educationTitle: "Education",
  skillsTitle: "Skills",
  skillsTechnical: "Technical",
  skillsOthers: "Others",
  skillsProfessional: "Professional",
  interestTitle: "Interest",
  examplesTitle: "Code examples",
  languageTitle: "Language",
  volunteerTitle: "Volunteer Experience",
  exportPdfTitle: "Export PDF",
  exportPdfAria: "Export to PDF",
  shareTitle: "Share resume",
  shareText: "Resume of Fedor Vlasenko",
  openProjectPrefix: "Open",
  switchLanguageTitle: "Українська версія",
  switchLanguageAria: "Switch to Ukrainian version",
  pdfFilename: "CV_FedorVlasenko.pdf",
  pageTitle: "Fedor Vlasenko — Senior Software Engineer | Software Architect | CTO",
};

const resumeData: ResumeData = {
  locale: "en",
  ui: uiLabels,
  introInfo,
  availabilityInfo,
  socialMediaInfo,
  contactInfo,
  summaryInfo,
  featuredProjects,
  experinceInfo,
  educationInfo,
  volunteerInfo,
  examples,
  skillInfo,
  otherSkillInfo,
  proSkillInfo,
  languageInfo,
  interestInfo,
};

export default resumeData;
