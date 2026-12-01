import type {
  ExperienceItem,
  ProjectItem,
  ServiceItem,
  SiteSetting,
  SkillGroup,
  StoryItem,
} from '@/types';

export const FALLBACK_SETTING: SiteSetting = {
  siteName: 'denisptra',
  ownerName: 'Deni Trio Saputra',
  headlineTop: 'Frontend Engineering',
  headlineBottom: 'Meets Clear UI/UX',
  roleTitle: 'Software Engineer · Frontend & UI/UX Designer',
  shortBio:
    'Computer Science student & Software Engineer (~3 years) building operations dashboards, web apps, and visual systems.',
  aboutHeading: 'From Figma Sketch to Live Web App',
  aboutDescription:
    'Building fast interfaces, analytics dashboards, and brand systems—with experience across Perum DAMRI, PT Altindo, SGA, and Diskominfo Depok.',
  location: 'Jakarta, Indonesia',
  email: 'denitri0609@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/denisptra/',
  githubUrl: 'https://github.com/denisptra',
  instagramUrl: 'https://instagram.com/denisptra',
  yearsExp: '~3 Years',
  cvUrl: '/cv/Deni-Trio-Saputra-CV-2026.pdf',
  themePreset: 'obsidian-lime',
  customAccentHex: '#95EC33',
  cardStyle: 'soft-rounded',
};

export const FALLBACK_STORIES: StoryItem[] = [
  {
    documentId: 'story-damri-tv',
    title: 'Cerita Bikin Dashboard TV Monitor di DAMRI dari Nol',
    slug: 'cerita-bikin-dashboard-tv-monitor-di-damri',
    mood: 'Magang',
    excerpt:
      'Dari supervisor yang rekap Excel tiap pagi, sampai layar TV ruang kontrol nampilin data KM produksi secara otomatis.',
    readTime: '4 min read',
    likes: 18,
    tags: ['DAMRI', 'Next.js', 'Dashboard'],
    isPinned: true,
    publishedDate: '2026-11-18',
    body: `Waktu awal masuk magang di Perum DAMRI SBU Transbusway, salah satu hal yang paling sering kelihatan itu laporan harian yang masih ngandelin file Excel berlapis-lapis.

Tiap pagi orang operasional harus ngecek pencapaian KM produksi lawan KM kontrak. Kebayang kan ribetnya kalau harus buka sheet sana-sini cuma buat lihat rute mana yang lagi aman dan mana yang butuh perhatian cepat.

### Ide awalnya simpel banget
Gua kepikiran: *"Gimana kalau datanya dirangkum ke satu dashboard yang langsung kebaca dalam 5 detik, terus ada mode TV monitor yang muter otomatis di dinding ruang kontrol?"*

Dari situ gua mulai ngulik tampilan di Figma dulu biar kontras warnanya nyaman dilihat dari jarak beberapa meter, lanjut bangun pakai **Next.js, TypeScript, dan PostgreSQL**. Bagian paling seru itu pas ngetes slide otomatisnya supaya nggak patah-patah pas dipajang seharian.

### Pelajaran yang nempel banget
Ternyata bikin aplikasi buat dipakai orang operasional beneran itu beda jauh sama tugas kuliah. Yang penting bukan seberapa canggih animasinya, tapi apakah angkanya langsung jelas pas orang lagi buru-buru.`,
  },
  {
    documentId: 'story-code-design',
    title: 'Kenapa Gua Suka Gabungin Ngoding sama Desain UI/UX',
    slug: 'kenapa-gua-suka-gabungin-ngoding-sama-desain',
    mood: 'Desain',
    excerpt:
      'Banyak yang nanya mending fokus frontend atau desain. Menurut gua, dua-duanya bikin proses bikin produk jadi nyambung.',
    readTime: '3 min read',
    likes: 14,
    tags: ['UI/UX', 'Figma', 'Frontend'],
    isPinned: true,
    publishedDate: '2026-11-10',
    body: `Sering banget dapet pertanyaan, *"Lu tuh sebenernya programmer apa desainer sih?"* Jujur jawabannya dua-duanya, dan bukan karena nggak bisa milih.

Pas gua desain di Figma, gua udah otomatis kebayang struktur komponen React-nya bakal kayak gimana, state apa aja yang berubah, sampai responsif di layar HP nanti bakal patah atau nggak. Sebaliknya, pas lagi ngoding frontend, mata desainer ikut ngejaga biar jarak antar elemen, ukuran font, sama kontras warna nggak asal jadi.

### Nggak perlu kaku sama label
Di proyek kayak PT Altindo Mitra Perkasa gua banyak main di visual brand & deck, sedangkan di Diskominfo Depok dan DAMRI gua lebih banyak nyemplung ke kode dan database. Pengalaman nyebrang dua dunia itu yang bikin gua paling enjoy ngerjain produk dari sketsa awal sampai live di browser.`,
  },
  {
    documentId: 'story-diskominfo',
    title: 'Catatan Magang di Diskominfo Depok & Pelajaran Lapangan',
    slug: 'catatan-magang-diskominfo-depok',
    mood: 'Magang',
    excerpt:
      'Pengalaman pertama nyentuh aplikasi internal pemerintahan pakai Laravel sambil ikut beresin urusan jaringan kantor.',
    readTime: '3 min read',
    likes: 11,
    tags: ['Diskominfo', 'Laravel', 'GovTech'],
    isPinned: false,
    publishedDate: '2026-10-24',
    body: `Magang di Dinas Komunikasi dan Informatika (Diskominfo) Kota Depok tahun 2024 kemarin jadi salah satu momen paling ngebuka wawasan gua soal dunia kerja IT yang sebenarnya.

Di sana gua nggak cuma ngerjain fitur aplikasi internal berbasis **Laravel**, tapi juga belajar gimana alur koordinasi sama staf teknis lain waktu ada kendala di database atau jaringan lokal kantor.

### Hal kecil yang ternyata krusial
Kadang error di lapangan bukan cuma soal bug di baris kode, tapi bisa dari struktur tabel yang kurang rapi atau koneksi jaringan yang putus. Pengalaman ini ngajarin gua buat selalu mikirin sistem secara utuh, nggak cuma dari sisi layar monitor sendiri.`,
  },
  {
    documentId: 'story-tempat-cerita',
    title: 'Nulis Ini Tengah Malam: Kenapa Portfolio Butuh Tempat Cerita',
    slug: 'kenapa-portfolio-butuh-tempat-cerita',
    mood: 'Kehidupan',
    excerpt:
      'CV dan list project itu penting, tapi kadang orang juga pengen tahu cara kita mikir tanpa harus kaku banget.',
    readTime: '2 min read',
    likes: 21,
    tags: ['Strapi CMS', 'Stories', 'Random'],
    isPinned: false,
    publishedDate: '2026-11-28',
    body: `Kebanyakan website portfolio isinya cuma kartu project, daftar tech stack, terus tombol kontak. Nggak salah sih, emang itu intinya.

Cuma gua ngerasa ada yang kurang kalau nggak ada ruang buat cerita santai. Bukan blog formal yang isinya tutorial panjang nan kaku, tapi semacam catatan pribadi—entah soal progress kuliah di Cakrawala University, pengalaman mimpin divisi media di SGA, atau sekadar curhatan habis begadang ngejar bug CSS jam 2 pagi.

Makanya gua pasang **Strapi CMS** di balik website ini. Jadi kapan pun lagi kepikiran sesuatu atau baru kelar ngerjain hal seru, tinggal buka panel CMS, ketik santai, klik publish, dan langsung muncul di sini.`,
  },
];

export const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    documentId: 'proj-damri-dashboard',
    slug: 'damri-dashboard-sbu-transbusway',
    title: 'Dashboard SBU Transbusway & TV Monitor',
    organization: 'Perum DAMRI Busway Indonesia',
    role: 'Software Development Intern',
    year: '2026',
    category: 'Dashboard',
    featured: true,
    sortOrder: 1,
    mockupType: 'damri-dashboard',
    summary:
      'Operations analytics PoC tracking production vs. contract mileage across Daily/Weekly/Monthly/Yearly views, plus an auto-rotating TV monitor.',
    challenge:
      'Supervisors had to reconcile multi-sheet Excel exports daily to monitor corridor mileage against contract targets.',
    solution:
      'Built a unified analytics dashboard with time-horizon aggregations and a wall-mounted TV mode displaying multi-month trends.',
    impact:
      'Replaced manual daily spreadsheet prep and brought live fleet visibility to the operations room.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    metrics: [
      { label: 'Time Horizons', value: '4 Views', unit: 'D / W / M / Y' },
      { label: 'TV Display', value: 'Auto-Rotate', unit: 'Control Room' },
      { label: 'Workflow', value: 'Zero Excel', unit: 'Live Sync' },
    ],
  },
  {
    documentId: 'proj-damri-landing',
    slug: 'damri-transbusway-landing-page',
    title: 'DAMRI Transbusway Company Profile',
    organization: 'Perum DAMRI Busway Indonesia',
    role: 'Frontend Engineer & UI/UX Designer',
    year: '2026',
    category: 'Web App',
    featured: true,
    sortOrder: 2,
    mockupType: 'damri-landing',
    summary:
      'Official public company profile landing page for DAMRI Transbusway Indonesia, built for fast mobile access and clear service info.',
    challenge:
      'SBU Transbusway needed a dedicated, fast web presence for public transit updates and partnership visibility.',
    solution:
      'Designed in Figma and implemented in Next.js + Tailwind CSS with semantic HTML and responsive navigation.',
    impact:
      'Established an accessible public portal for SBU Transbusway service information.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Figma'],
    metrics: [
      { label: 'Layout', value: 'Responsive', unit: 'Mobile First' },
      { label: 'Contrast', value: 'AA+', unit: 'Accessible' },
      { label: 'Speed', value: 'Fast', unit: 'Static + SSR' },
    ],
  },
  {
    documentId: 'proj-diskominfo-depok',
    slug: 'diskominfo-depok-internal-app',
    title: 'GovTech Internal Service App',
    organization: 'Diskominfo Kota Depok',
    role: 'Application & Infrastructure Intern',
    year: '2024',
    category: 'Web App',
    featured: true,
    sortOrder: 3,
    mockupType: 'diskominfo-gov',
    summary:
      'Laravel internal web modules, relational database upkeep, and network infrastructure support at Diskominfo Kota Depok.',
    challenge:
      'Internal departmental workflows needed reliable web modules alongside steady database and local network uptime.',
    solution:
      'Built and maintained Laravel features, collaborated on database maintenance, and supported office network troubleshooting.',
    impact:
      'Supported internal government digitalization and kept day-to-day services running smoothly.',
    techStack: ['Laravel', 'PHP', 'PostgreSQL', 'REST API'],
    metrics: [
      { label: 'Stack', value: 'Laravel', unit: 'MVC + SQL' },
      { label: 'Scope', value: 'Apps & Infra', unit: 'May–Jul 2024' },
      { label: 'Focus', value: 'GovTech', unit: 'Internal Ops' },
    ],
  },
  {
    documentId: 'proj-altindo-branding',
    slug: 'pt-altindo-visual-branding',
    title: 'Corporate Brand & Presentation System',
    organization: 'PT Altindo Mitra Perkasa',
    role: 'Graphic Designer (Part-Time)',
    year: '2025–2026',
    category: 'UI/UX & Brand',
    featured: true,
    sortOrder: 4,
    mockupType: 'altindo-brand',
    summary:
      'Visual identity, social campaigns, promotional materials, and executive presentation decks for an engineering and construction firm.',
    challenge:
      'B2B engineering clients expect consistent, authoritative visual communication across tender decks and social channels.',
    solution:
      'Created a unified visual system covering grid rules, typography, social templates, and executive slide decks.',
    impact:
      'Unified corporate branding across digital channels and client presentations over 13 months.',
    techStack: ['Figma', 'Brand Systems', 'Presentation Design'],
    metrics: [
      { label: 'Duration', value: '13 Mos', unit: 'Part-Time' },
      { label: 'Scope', value: 'Brand + Deck', unit: 'Multi-channel' },
      { label: 'Sector', value: 'B2B Eng', unit: 'Construction' },
    ],
  },
  {
    documentId: 'proj-denisptra-cms',
    slug: 'denisptra-portfolio-strapi-cms',
    title: 'denisptra — Portfolio & Strapi 5 CMS',
    organization: 'Personal Engineering Product',
    role: 'Full-Stack Engineer & UI/UX Designer',
    year: '2026',
    category: 'Web App',
    featured: true,
    sortOrder: 5,
    mockupType: 'strapi-cms',
    summary:
      'Interactive portfolio with Three.js 3D scroll scenes, Lenis smooth scroll, sticky stacking cards, and Strapi 5 CMS for personal stories.',
    challenge:
      'Static portfolios make publishing casual notes slow while hiding behind rigid templates.',
    solution:
      'Built a Next.js 15 frontend driven by Strapi 5 APIs with open-source SEO, Sitemap, Audit Logs, and Revision History.',
    impact:
      'Publishes new personal stories and updates portfolio styling directly from Strapi in seconds.',
    techStack: ['Next.js 15', 'Three.js', 'TypeScript', 'Strapi 5'],
    metrics: [
      { label: 'CMS', value: 'Strapi 5', unit: 'Headless API' },
      { label: '3D WebGL', value: 'Three.js', unit: 'Scroll Sync' },
      { label: 'Motion', value: 'Lenis + FM', unit: '60fps' },
    ],
    repoUrl: 'https://github.com/denisptra',
  },
];

export const FALLBACK_EXPERIENCES: ExperienceItem[] = [
  {
    documentId: 'exp-damri',
    company: 'Perum DAMRI Busway Indonesia',
    role: 'Software Development Intern',
    location: 'Jakarta, Indonesia',
    type: 'Internship',
    periodLabel: 'Oct 2026 – Present',
    startDate: '2026-10-01',
    isCurrent: true,
    sortOrder: 1,
    highlights: [
      'Built a PoC Operations analytics dashboard (production vs. contract KM across Daily/Weekly/Monthly/Yearly views), replacing manual Excel reports.',
      'Built a TV-display monitoring view with multi-month productivity trends and auto-rotating slides.',
      'Built the DAMRI Transbusway company profile landing page for public information.',
    ],
  },
  {
    documentId: 'exp-altindo',
    company: 'PT Altindo Mitra Perkasa',
    role: 'Graphic Designer (Part-Time)',
    location: 'Bekasi, Indonesia',
    type: 'Work',
    periodLabel: 'Jan 2025 – Feb 2026',
    startDate: '2025-01-01',
    isCurrent: false,
    sortOrder: 2,
    highlights: [
      'Designed visual branding and digital communication assets for an engineering, construction, and trading firm.',
      'Created social campaigns, promotional materials, and executive presentation decks.',
    ],
  },
  {
    documentId: 'exp-sga',
    company: 'Student Government Association (SGA)',
    role: 'Head of Media & Information Division',
    location: 'Cakrawala University · Jakarta',
    type: 'Organization',
    periodLabel: 'Dec 2024 – Jan 2026',
    startDate: '2024-12-01',
    isCurrent: false,
    sortOrder: 3,
    highlights: [
      'Led campus-wide communication and publication strategy across student programs.',
      'Coordinated cross-division publications and maintained structured digital archives.',
    ],
  },
  {
    documentId: 'exp-diskominfo',
    company: 'Diskominfo Kota Depok',
    role: 'Application & Infrastructure Intern',
    location: 'Depok, West Java',
    type: 'Internship',
    periodLabel: 'May 2024 – Jul 2024',
    startDate: '2024-05-01',
    isCurrent: false,
    sortOrder: 4,
    highlights: [
      'Contributed to Laravel internal government web applications and feature enhancements.',
      'Assisted with database management and daily network infrastructure maintenance.',
    ],
  },
  {
    documentId: 'edu-cakrawala',
    company: 'Cakrawala University',
    role: 'B.Sc. in Computer Science',
    location: 'Jakarta, Indonesia',
    type: 'Education',
    periodLabel: 'Sep 2024 – Dec 2026',
    startDate: '2024-09-01',
    isCurrent: true,
    sortOrder: 5,
    highlights: [
      'Focused on Software Engineering, UI/UX Design, Database Systems, and Web Architecture.',
      'Prior training: Pesantren Teknologi Informasi dan Komunikasi — Junior Web Developer Certificate (2023–2024).',
    ],
  },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    documentId: 'svc-1',
    number: '01',
    title: 'UI/UX & Product Design',
    slug: 'ui-ux-product-design',
    description:
      'Figma interfaces, design tokens, and readable analytics dashboards.',
    highlights: ['Design Systems', 'Prototyping', 'Dashboards'],
    mockupKey: 'ui-ux',
    sortOrder: 1,
  },
  {
    documentId: 'svc-2',
    number: '02',
    title: 'Frontend Engineering',
    slug: 'frontend-engineering',
    description:
      'Fast, responsive web apps built with Next.js, React, Vue.js, and TypeScript.',
    highlights: ['Next.js & React', 'TypeScript', 'Tailwind & Three.js'],
    mockupKey: 'frontend',
    sortOrder: 2,
  },
  {
    documentId: 'svc-3',
    number: '03',
    title: 'Backend, APIs & CMS',
    slug: 'backend-apis-cms',
    description:
      'Express.js & Laravel REST APIs backed by PostgreSQL, Prisma, and Strapi 5.',
    highlights: ['Express & Laravel', 'PostgreSQL & Prisma', 'Strapi 5 CMS'],
    mockupKey: 'backend',
    sortOrder: 3,
  },
  {
    documentId: 'svc-4',
    number: '04',
    title: 'Brand & Visual Systems',
    slug: 'brand-visual-systems',
    description:
      'Corporate identities, executive slide decks, and TV telemetry displays.',
    highlights: ['Visual Branding', 'Slide Decks', 'TV Monitoring UI'],
    mockupKey: 'brand',
    sortOrder: 4,
  },
];

export const FALLBACK_SKILLS: SkillGroup[] = [
  {
    documentId: 'skill-fe',
    category: 'Frontend',
    sortOrder: 1,
    items: [
      { name: 'Next.js & React', detail: 'App Router, SSR/ISR, Server Actions' },
      { name: 'TypeScript', detail: 'Strict type contracts & Zod validation' },
      { name: 'Vue.js & Tailwind CSS', detail: 'Component systems & responsive layouts' },
      { name: 'Three.js & Motion', detail: 'WebGL 3D scenes, Lenis, Framer Motion' },
    ],
  },
  {
    documentId: 'skill-be',
    category: 'Backend',
    sortOrder: 2,
    items: [
      { name: 'Express.js & Node.js', detail: 'REST APIs, proxies & input validation' },
      { name: 'Laravel (PHP)', detail: 'MVC internal apps & GovTech modules' },
      { name: 'Strapi 5 Headless CMS', detail: 'Content modeling, SEO & open-source plugins' },
    ],
  },
  {
    documentId: 'skill-db',
    category: 'Database',
    sortOrder: 3,
    items: [
      { name: 'PostgreSQL', detail: 'Relational modeling & reporting queries' },
      { name: 'Prisma ORM', detail: 'Type-safe schema migrations & queries' },
      { name: 'MySQL & SQLite', detail: 'Operational & CMS databases' },
    ],
  },
  {
    documentId: 'skill-design',
    category: 'Design',
    sortOrder: 4,
    items: [
      { name: 'UI/UX & Figma', detail: 'Design tokens, auto-layout, interactive flows' },
      { name: 'Brand & Visual Systems', detail: 'Corporate decks, visual identity, typography' },
      { name: 'Analytics DataViz', detail: 'KPI dashboards & TV telemetry displays' },
    ],
  },
  {
    documentId: 'skill-cert',
    category: 'Certification',
    sortOrder: 5,
    items: [
      { name: 'Junior Web Developer', detail: 'Pesantren Teknologi Informasi dan Komunikasi (2024)' },
      { name: 'Operator Komputer Muda', detail: 'Certified Technical Proficiency' },
      { name: 'Samsung Innovation Campus', detail: 'Software & Innovation Program' },
    ],
  },
];
