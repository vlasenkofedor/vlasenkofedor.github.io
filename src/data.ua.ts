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

const uiLabels: ResumeUiLabels = {
  availabilityTitle: "Доступність",
  summaryTitle: "Про мене",
  featuredProjectsTitle: "Ключові проєкти (End-to-End)",
  workExperienceTitle: "Досвід роботи",
  technologiesUsed: "Технології:",
  educationTitle: "Освіта",
  skillsTitle: "Навички",
  skillsTechnical: "Технічні",
  skillsOthers: "Інфраструктура та інструменти",
  skillsProfessional: "Управлінські та професійні",
  interestTitle: "Інтереси",
  examplesTitle: "Приклади коду",
  languageTitle: "Мови",
  volunteerTitle: "Волонтерство та спільнота",
  exportPdfTitle: "Завантажити PDF",
  exportPdfAria: "Експортувати резюме в PDF",
  shareTitle: "Поділитися резюме",
  shareText: "Резюме Федора Власенка",
  openProjectPrefix: "Відкрити",
  switchLanguageTitle: "English version",
  switchLanguageAria: "Перейти на англійську версію резюме",
  pdfFilename: "CV_FedorVlasenko_UA.pdf",
  pageTitle: "Федір Власенко — Senior Software Engineer | Software Architect | CTO",
};

const introInfo: IntroInfo = {
  name: "Федір Власенко",
  title: "Senior Software Engineer | Software Architect | CTO",
  location: "Київ, Україна",
  description: "",
  image: "fedor.png",
};

const availabilityInfo: AvailabilityItem[] = [
  { label: "Статус", value: "Готовий до віддаленої роботи вже зараз" },
  { label: "Локація", value: "Київ, Україна (UTC+2 / UTC+3)" },
  { label: "Формат роботи", value: "Віддалено: full-time, part-time, контракт, фриланс" },
  {
    label: "Ролі",
    value:
      "Senior Backend Engineer, Software Architect, Technical Lead, AI Integration Engineer, Blockchain Engineer",
  },
  { label: "Комунікація", value: "Переважно асинхронна та письмова комунікація" },
  { label: "Оплата", value: "Payoneer, USDT або інші взаємно узгоджені способи" },
  {
    label: "Відкритий до",
    value:
      "Короткострокових проєктів, технічного консалтингу, аудитів коду, вирішення складних багів і довгострокової співпраці",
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
  "Senior Software Engineer, Software Architect та CTO з понад 12-річним комерційним досвідом створення масштабованих backend-архітектур, високонавантажених мікросервісів і вебплатформ на JavaScript, TypeScript, PHP, Go та Rust. Спеціалізуюся на системному дизайні, обробці медіа в реальному часі, блокчейн-технологіях і прикладних AI-системах. Маю глибокий практичний досвід донавчання малих мовних моделей (SLM), побудови локальних LLM-пайплайнів статичного аналізу коду (синтетичні аналізатори, графи властивостей і залежностей коду) та оркестрації агентних робочих процесів (OpenCode, Google Antigravity) у локальних і хмарних середовищах. Програмування — моя професія та справа життя вже понад 20 років.";

const featuredProjects: FeaturedProjectItem[] = [
  {
    name: "avto-ocr",
    subtitle: "Високопродуктивна Rust ALPR / Edge AI платформа",
    badge: "End-to-End · Open Source",
    banner: "projects/avto-ocr.webp",
    bannerAlt: "avto-ocr — високопродуктивна Rust ALPR та Edge AI платформа",
    primaryLink: "https://github.com/vlasenkofedor/avto-ocr",
    primaryLinkLabel: "github.com/vlasenkofedor/avto-ocr",
    primaryLinkIcon: "github",
    summary:
      "Нативний, оптимізований під CPU сервіс автоматичного розпізнавання номерних знаків на чистому Rust (Tokio, Axum, ONNX Runtime, YOLO26n-pose, CCT-XS OCR) без жодних runtime-залежностей Python чи OpenCV.",
    metrics: [
      "97.66% E2E exact match",
      "99.59% OCR exact match",
      "78.8 req/s · 60.22 ms p95",
      "4.65 MiB ONNX · 25.98 MiB bin",
    ],
    highlights: [
      "Досяг 97.66% end-to-end exact match на бенчмарку з 1 322 складних українських зображень і 99.59% OCR exact match на 2 419 нових (unseen) номерних знаках.",
      "Забезпечив 78.8 запитів/сек при 4 паралельних клієнтах із p95 латентністю 60.22 мс на AMD Ryzen 9 9950X за розміру моделей 4.65 MiB (ONNX) і нативного релізного бінарника 25.98 MiB.",
      "Реалізував багатокадровий трекінг номерів, часове злиття логітів (temporal logit fusion), корекцію перспективи, нормалізацію символів і відхилення за порогом впевненості.",
      "Побудував відтворювані бенчмарки й аудит цілісності датасетів (пошук дублікатів зображень, аналіз перетину номерів, довірчі інтервали, атрибуція помилок пайплайну), HTTP-тести надійності, бенчмарки конкурентності та критерії готовності до продакшену.",
    ],
    scopeNote:
      "Обсяг валідації: українські номерні знаки; підтримка латиниці/EU-форматів реалізована (точність на реальних EU-датасетах ще не валідована). Тривале soak-тестування, кваліфікація ARM і подієва валідація FAR тривають.",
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
    subtitle: "Хмарна 3D/2D параметрична CAD/CAM та AI-платформа для меблів",
    badge: "End-to-End · Production SaaS",
    banner: "projects/cupboard.webp",
    bannerAlt: "Cupboard — хмарний 3D параметричний CAD-конструктор меблів у темній темі",
    primaryLink: "https://cupboard.website/",
    primaryLinkLabel: "cupboard.website",
    primaryLinkIcon: "globe",
    secondaryLinks: [
      {
        label: "3D-конструктор",
        url: "https://cupboard.website/constructor",
        icon: "arrow-up-right",
      },
    ],
    summary:
      "Повноцикловий браузерний параметричний CAD/CAM SaaS для корпусних меблів (Ідея · Візуалізація · Документація), що поєднує 3D-конструктор на Three.js WebGL, 1:1 WebAR, промислові ЧПУ-постпроцесори та детермінованого AI-архітектора на Rust + донавченій Qwen 3B.",
    metrics: [
      "1 мм 3D/2D WebGL CAD",
      "1:1 WebAR (USDZ & GLB)",
      "ЧПУ (MPR · CIX · PGM · DXF)",
      "Rust + Qwen 3B LoRA",
    ],
    highlights: [
      "Розробив 3D/2D параметричний CAD-конструктор на Three.js WebGL 2.0 (Vue 3, Quasar, TypeScript) із каскадним графом залежностей LayoutGraph, 10 кінематиками дверей, візуалізацією кромкування та клієнтським 1:1 WebAR-експортом (iOS Quick Look USDZ та Android WebXR GLB).",
      "Створив виробничі рушії: 2D-розкрій листів у Web Worker (вихід до 96.4%, урахування напрямку текстури та пропилу), матрицю присадки System 32 по 6 гранях (12 типів отворів), BOM/кошторис, друк 300 DPI та ЧПУ/САПР-експортери (Homag WoodWOP .mpr, Biesse .cix, SCM .pgm, DXF-CAM, Базис, ViYarPro).",
      "Спроєктував backend на Rust (Actix-web, Tokio, SQLx, PostgreSQL, Redis) із мультитенантними B2B white-label вітринами, вбудованим iFrame-віджетом, білінгом PayPro Global, HMAC-вебхуками CRM та сповіщеннями в Telegram/WhatsApp/Email.",
      "Створив AI-архітектора, що поєднує донавчену Qwen 3B LoRA (llama.cpp) і FastEmbed RAG із детермінованим Rust ConstraintEngine, SHA-256 ідемпотентністю, оптимістичним блокуванням і підтримкою 5 мов (EN, UA, RU, DE, PL).",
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
    duration: "Трав 2024 – Лист 2026",
    description:
      "• Спроєктував та очолив розробку високопродуктивного криптогаманця й P2P-обмінника на блокчейні TRON.<br/>" +
      "• Донавчив і впровадив легковагові моделі (зокрема Qwen 2.5 3B) для універсального відмовостійкого парсера банківських виписок і транзакцій.<br/>" +
      "• Розробив автоматизовану систему проєктного статичного аналізу коду на базі локальних LLM, синтетичних аналізаторів та AST / графів викликів і залежностей для виявлення архітектурних дефектів і ризиків безпеки.<br/>" +
      "• Інтегрував автономних AI-агентів і LLM-інструменти (OpenCode, Google Antigravity у веб- та локальних середовищах), прискоривши цикли розробки й релізів.<br/>" +
      "• Проводив глибокі архітектурні аудити та системні код-рев'ю з практичними рекомендаціями щодо підтримуваності, безпеки та готовності до продакшену.",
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
    duration: "Вер 2015 – Трав 2024",
    description:
      "• Менторив інженерні команди та визначав ключові архітектурні рішення для корпоративних клієнтів.<br/>" +
      "• Спроєктував і розгорнув масштабовану інфраструктуру текстових/відеочатів і відеотрансляцій із низькою затримкою.<br/>" +
      "• Розробив рушії інтерактивних ігрових столів і систему аналітики для канадських ресторанів McDonald's.<br/>" +
      "• Створив спеціалізований застосунок обробки зображень хромосом для Сінгапурського медичного університету.<br/>" +
      "• Проєктував, оптимізував і розгортав розподілені мікросервіси та API на Linux-інфраструктурі.",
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
    duration: "Груд 2014 – Вер 2015",
    description:
      "• Спроєктував OAuth-автентифікацію для партнерських платформ.<br/>" +
      "• Розробив сервіс управління операторами, моніторингу в реальному часі та аналітики для кол-центру.",
    techs: ["PHP", "Node.js", "WebSockets", "MySQL", "SSH", "Asterisk", "AMI"],
  },
  {
    workAt: "Sparkle Design",
    link: "https://sparkledesign.com",
    position: "Full Stack Developer",
    duration: "Бер 2014 – Груд 2014",
    description:
      "• Розробляв функціонал і ключові модулі вебзастосунків для українських банків і корпоративних клієнтів.<br/>" +
      "• Провів рефакторинг і модернізацію пропрієтарних CMS-систем у клієнтських проєктах.",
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
    school: "Міжрегіональна академія управління персоналом (МАУП)",
    location: "Київ, Україна",
    title: "Менеджмент, економіка та бізнес-адміністрування",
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
    title: "Генератор холодного гаманця TRON",
    link: "https://github.com/vlasenkofedor/tron-paper-wallet",
  },
  {
    title: "Генератор адрес гаманців TRON",
    link: "https://github.com/vlasenkofedor/wallet_generator",
  },
  {
    title: "Інструмент відновлення доступу Joomla",
    link: "https://github.com/vlasenkofedor/Joomla_admin_login",
  },
  {
    title: "Менеджер груп користувачів Joomla",
    link: "https://github.com/vlasenkofedor/usergroup",
  },
  {
    title: "Інструмент відновлення доступу WordPress",
    link: "https://github.com/vlasenkofedor/wordpress_admin_login",
  },
  {
    title: "Алгоритм хрестиків-нуликів (Магічний квадрат)",
    link: "https://jsfiddle.net/vlasenkofedor/5ad26zc7/",
  },
  {
    title: "Реалізація патерну REST API",
    link: "https://qna.habr.com/q/852971#answer_item_1752483",
  },
  {
    title: "Скінченний автомат світлофора",
    link: "https://jsfiddle.net/vlasenkofedor/vfeYv/",
  },
  {
    title: "JS-компонент вкладок (Tabs)",
    link: "https://jsfiddle.net/vlasenkofedor/jLprM/",
  },
];

const skillInfo: SkillItem[] = [
  { name: "JavaScript / TypeScript", level: "Експерт" },
  { name: "PHP", level: "Просунутий" },
  { name: "Go", level: "Середній" },
  { name: "Rust", level: "Середній" },
];

const otherSkillInfo: string[] = [
  "Blockchain (TRON, Hyperledger Fabric)",
  "Хмарні сховища та AWS S3",
  "Docker і контейнеризація",
  "Nginx і балансування навантаження",
  "Мережеві протоколи (TCP/IP, WebSockets, WebRTC)",
  "Ollama та llama.cpp",
  "ONNX Runtime та Edge AI",
  "PostgreSQL і MySQL",
  "Git",
  "WebGL",
];

const proSkillInfo: string[] = [
  "Технічне лідерство",
  "Системна архітектура",
  "Agile / Scrum",
  "Інженерна культура та менторство",
  "Вирішення складних задач",
  "Управління командою",
];

const languageInfo: LanguageItem[] = [
  { name: "Англійська", rate: 3, level: "Читання технічної документації та асинхронна письмова комунікація" },
  { name: "Українська", rate: 5, level: "Рідна" },
  { name: "Російська", rate: 5, level: "Вільне володіння" },
];

const interestInfo: InterestItem[] = [
  {
    name: "Інтеграція AI",
    description: "Впровадження LLM та AI-інструментів у сучасну розробку ПЗ",
  },
  { name: "Алгоритми", description: "Структури даних і проєктування алгоритмів" },
  {
    name: "Робототехніка",
    description: "Мікрокомп'ютери, IoT та контролери",
    link: "https://www.linkedin.com/embed/feed/update/urn:li:share:6922474088674304000",
  },
];

const resumeDataUa: ResumeData = {
  locale: "ua",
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

export default resumeDataUa;
