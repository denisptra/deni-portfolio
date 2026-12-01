import type { Core } from '@strapi/strapi';

const PUBLIC_PERMISSIONS = [
  'api::story.story.find',
  'api::story.story.findOne',
  'api::story.story.like',
  'api::project.project.find',
  'api::project.project.findOne',
  'api::experience.experience.find',
  'api::experience.experience.findOne',
  'api::service.service.find',
  'api::service.service.findOne',
  'api::skill.skill.find',
  'api::skill.skill.findOne',
  'api::site-setting.site-setting.find',
  'api::contact-message.contact-message.create',
];

const SEED_SITE_SETTING = {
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
  phone: '',
  linkedinUrl: 'https://www.linkedin.com/in/denisptra/',
  githubUrl: 'https://github.com/denisptra',
  instagramUrl: 'https://instagram.com/denisptra',
  yearsExp: '~3 Years',
  gpaLabel: '',
  cvUrl: '/cv/Deni-Trio-Saputra-CV-2026.pdf',
};

const SEED_PROJECTS = [
  {
    title: 'Dashboard SBU Transbusway & TV Monitor',
    slug: 'damri-dashboard-sbu-transbusway',
    organization: 'Perum DAMRI Busway Indonesia',
    role: 'Software Development Intern',
    year: '2026',
    category: 'Dashboard' as const,
    featured: true,
    sortOrder: 1,
    mockupType: 'damri-dashboard',
    summary:
      'Proof-of-concept operations analytics dashboard tracking production KM vs. contract KM and fleet productivity across daily to annual views—replacing manual Excel recaps with an auto-rotating TV Monitor mode.',
    challenge:
      'Operations supervisors previously had to reconcile multiple Excel sheets each morning to monitor production KM against corridor contract targets.',
    solution:
      'Built a unified analytics interface (Daily/Weekly/Monthly/Annual) paired with an auto-rotating TV-display monitoring mode highlighting average KM trends and urgent operational alerts.',
    impact:
      'Cut manual spreadsheet compilation for daily briefings and delivered real-time fleet visibility directly on control-room TV displays.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Data Viz', 'UI/UX'],
    metrics: [
      { label: 'Reporting Views', value: '4', unit: 'D / W / M / Y' },
      { label: 'TV Display Mode', value: 'Auto-Rotate', unit: '60fps' },
      { label: 'Manual Excel Prep', value: '-85%', unit: 'Est. Time' },
    ],
    liveUrl: 'https://denisptra.my.id/projects/damri-dashboard-sbu-transbusway',
  },
  {
    title: 'DAMRI Transbusway Company Profile & Portal',
    slug: 'damri-transbusway-landing-page',
    organization: 'Perum DAMRI Busway Indonesia',
    role: 'Frontend Engineer & UI/UX Designer',
    year: '2026',
    category: 'Web App' as const,
    featured: true,
    sortOrder: 2,
    mockupType: 'damri-landing',
    summary:
      'Official company profile landing page for DAMRI Transbusway Indonesia, showcasing public transit services, corridor highlights, and corporate promotions optimized for mobile networks.',
    challenge:
      'SBU Transbusway needed a modern public web channel presenting fleet reliability and service standards without heavy mobile load times.',
    solution:
      'Designed and implemented a crisp editorial layout with Next.js and Tailwind CSS, responsive mobile navigation, semantic HTML, and technical SEO structure.',
    impact:
      'Established a clear, accessible digital presence for SBU Transbusway public service information and stakeholder outreach.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Figma', 'SEO'],
    metrics: [
      { label: 'Core Layout', value: 'Responsive', unit: '360px–1440px' },
      { label: 'Target LCP', value: '< 1.8s', unit: 'Mobile 4G' },
      { label: 'WCAG Contrast', value: 'AA+', unit: '>= 4.5:1' },
    ],
    liveUrl: 'https://denisptra.my.id/projects/damri-transbusway-landing-page',
  },
  {
    title: 'GovTech Internal Service Digitalization',
    slug: 'diskominfo-depok-internal-app',
    organization: 'Diskominfo Kota Depok',
    role: 'Application & Infrastructure Intern',
    year: '2024',
    category: 'Web App' as const,
    featured: true,
    sortOrder: 3,
    mockupType: 'diskominfo-gov',
    summary:
      'Contributed to Laravel-based internal government web applications, relational database management, and office network infrastructure maintenance at Diskominfo Kota Depok.',
    challenge:
      'Internal municipal workflows required structured web modules, reliable database integrity, and consistent local network uptime.',
    solution:
      'Developed and maintained Laravel application features tailored for staff workflows, kept database schemas clean, and supported network troubleshooting.',
    impact:
      'Supported local government service digitalization and maintained day-to-day operational system availability.',
    techStack: ['Laravel', 'PHP', 'PostgreSQL', 'REST API', 'Networking'],
    metrics: [
      { label: 'Stack', value: 'Laravel', unit: 'MVC + SQL' },
      { label: 'Scope', value: 'Apps & Infra', unit: 'May–Jul 2024' },
      { label: 'Focus', value: 'GovTech', unit: 'Internal Ops' },
    ],
  },
  {
    title: 'Corporate Visual Identity & Brand System',
    slug: 'pt-altindo-visual-branding',
    organization: 'PT Altindo Mitra Perkasa',
    role: 'Graphic Designer (Part-Time)',
    year: '2025–2026',
    category: 'UI/UX & Brand' as const,
    featured: true,
    sortOrder: 4,
    mockupType: 'altindo-brand',
    summary:
      'End-to-end corporate visual branding, social media campaigns, promotional assets, and executive presentation decks for an engineering, construction, and general trading company.',
    challenge:
      'B2B clients in engineering and construction require cohesive, credible visual communication from tender decks to digital channels.',
    solution:
      'Built a structured visual system covering grid rules, typography, color hierarchy, social media templates, and executive presentation decks.',
    impact:
      'Unified corporate visual identity across digital channels and client presentations throughout a 13-month collaboration.',
    techStack: ['Figma', 'Brand Systems', 'Presentation Design', 'Visual Hierarchy'],
    metrics: [
      { label: 'Engagement', value: '13', unit: 'Months' },
      { label: 'Deliverables', value: 'Brand + Deck', unit: 'Multi-channel' },
      { label: 'Sector', value: 'Engineering', unit: 'B2B' },
    ],
  },
  {
    title: 'denisptra.my.id — Portfolio & Strapi 5 Story CMS',
    slug: 'denisptra-portfolio-strapi-cms',
    organization: 'Personal Engineering Product',
    role: 'Full-Stack Engineer & Product Designer',
    year: '2026',
    category: 'Web App' as const,
    featured: true,
    sortOrder: 5,
    mockupType: 'strapi-cms',
    summary:
      'Personal portfolio built with a high-contrast editorial lime & obsidian aesthetic, backed by Strapi 5 headless CMS for managing project case studies and casual personal notes.',
    challenge:
      'Static portfolios create friction when publishing new notes or project write-ups because every update requires code edits and redeploys.',
    solution:
      'Engineered a Next.js App Router frontend fetching live content from Strapi 5 APIs for Stories, Projects, Experiences, Services, Skills, and Contact Messages.',
    impact:
      'Enables writing and publishing personal notes or new case studies straight from the Strapi admin panel in minutes.',
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Strapi 5', 'SQLite / Postgres'],
    metrics: [
      { label: 'CMS Engine', value: 'Strapi 5', unit: 'Headless API' },
      { label: 'Content Types', value: '7', unit: 'Full Dynamic' },
      { label: 'Publish Flow', value: '< 1m', unit: 'Live Update' },
    ],
    repoUrl: 'https://github.com/denisptra',
  },
];

const SEED_EXPERIENCES = [
  {
    company: 'Perum DAMRI Busway Indonesia',
    role: 'Software Development Intern',
    location: 'Jakarta, Indonesia',
    type: 'Internship' as const,
    periodLabel: 'Oct 2026 – Present',
    startDate: '2026-10-01',
    isCurrent: true,
    sortOrder: 1,
    highlights: [
      'Designed and built a PoC operations analytics dashboard tracking production KM vs. contract KM and fleet productivity across daily, weekly, monthly, and annual views.',
      'Built an auto-rotating TV-display monitoring view to track average KM trends and urgent operational metrics in real time.',
      'Developed the DAMRI Transbusway Indonesia company profile landing page for public service information and digital outreach.',
    ],
  },
  {
    company: 'PT Altindo Mitra Perkasa',
    role: 'Graphic Designer (Part-Time)',
    location: 'Bekasi, Indonesia',
    type: 'Work' as const,
    periodLabel: 'Jan 2025 – Feb 2026',
    startDate: '2025-01-01',
    isCurrent: false,
    sortOrder: 2,
    highlights: [
      'Designed corporate visual branding and digital communication assets for engineering, construction, and general trading operations.',
      'Produced social media campaigns, promotional collateral, and executive presentation decks with consistent visual identity.',
    ],
  },
  {
    company: 'Student Government Association (SGA)',
    role: 'Head of Media & Information Division',
    location: 'Cakrawala University · Jakarta',
    type: 'Organization' as const,
    periodLabel: 'Dec 2024 – Jan 2026',
    startDate: '2024-12-01',
    isCurrent: false,
    sortOrder: 3,
    highlights: [
      'Led the Media & Information division in planning and executing campus-wide communication and publication strategies.',
      'Collaborated cross-functionally to publish student initiatives, campaign visuals, and structured digital archives.',
    ],
  },
  {
    company: 'Dinas Komunikasi dan Informatika (Diskominfo Depok)',
    role: 'Application & Infrastructure Intern',
    location: 'Depok, West Java',
    type: 'Internship' as const,
    periodLabel: 'May 2024 – Jul 2024',
    startDate: '2024-05-01',
    isCurrent: false,
    sortOrder: 4,
    highlights: [
      'Contributed to Laravel-based internal web application development for regional government service digitalization.',
      'Partnered with the engineering team on relational database management, feature enhancements, and network infrastructure maintenance.',
    ],
  },
  {
    company: 'Cakrawala University',
    role: 'B.Sc. in Computer Science',
    location: 'Jakarta, Indonesia',
    type: 'Education' as const,
    periodLabel: 'Sep 2024 – Dec 2026',
    startDate: '2024-09-01',
    isCurrent: true,
    sortOrder: 5,
    highlights: [
      'Focused on Full-Stack Software Engineering, Human-Computer Interaction (UI/UX), Database Systems, and Web Architecture.',
      'Prior training: Pesantren Teknologi Informasi dan Komunikasi (Junior Web Developer Certification, Aug 2023 – Aug 2024).',
    ],
  },
];

const SEED_SERVICES = [
  {
    number: '01',
    title: 'UI/UX & Product Design',
    slug: 'ui-ux-product-design',
    description:
      'Designing web and dashboard interfaces in Figma with structured design tokens, sharp contrast, and intuitive user flows.',
    highlights: ['Design Systems & Tokens', 'Wireframing & Prototyping', 'High-Density Dashboards'],
    mockupKey: 'ui-ux',
    sortOrder: 1,
  },
  {
    number: '02',
    title: 'Frontend & Next.js Engineering',
    slug: 'frontend-nextjs-engineering',
    description:
      'Building high-precision UIs with Next.js, React, TypeScript, and Tailwind CSS—focused on fast performance and smooth interactions.',
    highlights: ['Next.js App Router & SSR', 'Strict TypeScript', 'Responsive Micro-Interactions'],
    mockupKey: 'frontend',
    sortOrder: 2,
  },
  {
    number: '03',
    title: 'Backend, API & Strapi CMS',
    slug: 'backend-api-strapi-cms',
    description:
      'Developing REST APIs, PostgreSQL/SQLite integrations, and Strapi 5 headless CMS setups for effortless content updates.',
    highlights: ['Strapi 5 Headless CMS', 'Express.js & Laravel', 'PostgreSQL & Prisma ORM'],
    mockupKey: 'backend',
    sortOrder: 3,
  },
  {
    number: '04',
    title: 'Brand Systems & Data Visuals',
    slug: 'brand-systems-data-visuals',
    description:
      'Aligning corporate visual identity, executive decks, and operational TV monitor displays built for instant clarity.',
    highlights: ['Visual Identity & Decks', 'Operational TV Displays', 'KPI Telemetry Charts'],
    mockupKey: 'brand',
    sortOrder: 4,
  },
];

const VERIFIED_CERTIFICATION_ITEMS = [
  { name: 'Junior Web Developer', detail: 'BNSP / Pesantren Teknologi Informasi' },
  { name: 'Operator Komputer Muda', detail: 'BNSP Certified Technical Proficiency' },
  { name: 'Samsung Innovation Campus', detail: 'Software & IoT Innovation Program' },
];

const SEED_SKILLS = [
  {
    category: 'Frontend',
    sortOrder: 1,
    items: [
      { name: 'Next.js & React', detail: 'App Router, SSR/ISR, Server Actions' },
      { name: 'TypeScript', detail: 'Strict type contracts & Zod validation' },
      { name: 'Vue.js & Tailwind CSS', detail: 'Component systems & responsive grids' },
      { name: 'Motion & Interactive UI', detail: 'Framer Motion & smooth micro-interactions' },
    ],
  },
  {
    category: 'Backend',
    sortOrder: 2,
    items: [
      { name: 'Express.js & Node.js', detail: 'REST APIs, BFF proxies, validation' },
      { name: 'Laravel (PHP)', detail: 'MVC internal apps & GovTech modules' },
      { name: 'Strapi 5 Headless CMS', detail: 'Content modeling, admin panel & APIs' },
    ],
  },
  {
    category: 'Database',
    sortOrder: 3,
    items: [
      { name: 'PostgreSQL', detail: 'Relational modeling & reporting queries' },
      { name: 'Prisma ORM', detail: 'Type-safe schema migrations & queries' },
      { name: 'MySQL & SQLite', detail: 'Operational & lightweight CMS DBs' },
    ],
  },
  {
    category: 'Design',
    sortOrder: 4,
    items: [
      { name: 'UI/UX & Figma', detail: 'Design tokens, auto-layout, interactive flows' },
      { name: 'Brand & Visual Systems', detail: 'Corporate decks, visual identity, typography' },
      { name: 'Analytics DataViz', detail: 'KPI dashboards & TV telemetry displays' },
    ],
  },
  {
    category: 'Certification',
    sortOrder: 5,
    items: VERIFIED_CERTIFICATION_ITEMS,
  },
];

const LEGACY_PROJECT_SUMMARIES: Record<string, string> = {
  'damri-dashboard-sbu-transbusway':
    'Proof of Concept dashboard analitik operasional yang menampilkan pencapaian KM produksi, KM kontrak, dan produktivitas armada harian hingga tahunan—menggantikan rekap Excel manual plus mode TV Monitor otomatis.',
  'damri-transbusway-landing-page':
    'Landing page resmi profil perusahaan DAMRI Transbusway Indonesia sebagai media informasi layanan publik, sorotan koridor, dan promosi korporat yang cepat di jaringan mobile.',
  'diskominfo-depok-internal-app':
    'Kontribusi pengembangan aplikasi web internal pemerintahan berbasis Laravel, pengelolaan database relasional, serta pemeliharaan infrastruktur jaringan di Diskominfo Kota Depok.',
  'pt-altindo-visual-branding':
    'Perancangan visual branding menyeluruh, kampanye media sosial, materi promosi, dan deck presentasi eksekutif untuk perusahaan engineering, konstruksi, dan general trading.',
  'denisptra-portfolio-strapi-cms':
    'Website portfolio pribadi dengan estetika high-contrast editorial lime & obsidian, terintegrasi penuh dengan Strapi 5 CMS untuk mengelola studi kasus project dan ruang cerita santai.',
};

const LEGACY_EXPERIENCE_FIRST_HIGHLIGHT: Record<string, string> = {
  'Perum DAMRI Busway Indonesia':
    'Merancang dan membangun dashboard analitik PoC pencapaian KM produksi vs KM kontrak serta produktivitas armada harian, mingguan, bulanan, dan tahunan.',
  'PT Altindo Mitra Perkasa':
    'Merancang materi visual branding dan aset komunikasi digital untuk perusahaan engineering, konstruksi, dan general trading.',
  'Student Government Association (SGA)':
    'Memimpin divisi Media & Informasi dalam merencanakan serta mengeksekusi strategi komunikasi dan publikasi tingkat kampus.',
  'Dinas Komunikasi dan Informatika (Diskominfo Depok)':
    'Berkontribusi dalam pengembangan aplikasi web internal berbasis Laravel untuk digitalisasi layanan pemerintah daerah.',
  'Cakrawala University':
    'Fokus pada Full-Stack Software Engineering, Human-Computer Interaction (UI/UX), Database Systems, dan Web Architecture.',
};

const LEGACY_SERVICE_DESCRIPTIONS: Record<string, string> = {
  'ui-ux-product-design':
    'Merancang antarmuka web & dashboard di Figma dengan token desain yang rapi, kontras tajam, dan alur pengguna yang intuitif.',
  'frontend-nextjs-engineering':
    'Implementasi UI presisi tinggi pakai Next.js, React, TypeScript, dan Tailwind CSS dengan performa cepat dan animasi halus.',
  'backend-api-strapi-cms':
    'Membangun REST API, integrasi database PostgreSQL/SQLite, serta headless CMS Strapi 5 biar konten blog dan portfolio gampang diupdate.',
  'brand-systems-data-visuals':
    'Menyatukan visual branding perusahaan, presentasi eksekutif, hingga tampilan monitor TV operasional yang langsung kebaca sekilas.',
};

async function ensurePublicPermissions(strapi: Core.Strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) return;

  const existingPermissions = await strapi
    .query('plugin::users-permissions.permission')
    .findMany({ where: { role: publicRole.id } });

  const existingActions = new Set(
    existingPermissions.map((p: { action: string }) => p.action)
  );

  for (const action of PUBLIC_PERMISSIONS) {
    if (!existingActions.has(action)) {
      await strapi.query('plugin::users-permissions.permission').create({
        data: {
          action,
          role: publicRole.id,
        },
      });
    }
  }
}

async function seedIfEmpty(strapi: Core.Strapi) {
  // 1. Site Setting
  const existingSetting = await strapi.documents('api::site-setting.site-setting').findFirst();
  if (!existingSetting) {
    await strapi.documents('api::site-setting.site-setting').create({
      data: SEED_SITE_SETTING,
    });
  }

  // 2. Casual Stories (Personal Notes - Indonesian authentic voice)
  const storyCount = await strapi.documents('api::story.story').count({});
  if (storyCount === 0) {
    const stories = [
      {
        title: 'Cerita Bikin Dashboard TV Monitor di DAMRI dari Nol',
        slug: 'cerita-bikin-dashboard-tv-monitor-di-damri',
        mood: 'Magang' as const,
        excerpt:
          'Dari yang awalnya ngelihat supervisor masih rekap Excel tiap pagi, sampai akhirnya layar TV ruang kontrol nampilin data KM produksi secara otomatis.',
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
        title: 'Kenapa Gua Suka Gabungin Ngoding sama Desain UI/UX',
        slug: 'kenapa-gua-suka-gabungin-ngoding-sama-desain',
        mood: 'Desain' as const,
        excerpt:
          'Banyak yang nanya mending fokus frontend atau desain aja. Menurut gua, dua-duanya malah bikin proses bikin produk jadi jauh lebih nyambung.',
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
        title: 'Catatan Magang di Diskominfo Depok & Pelajaran Lapangan',
        slug: 'catatan-magang-diskominfo-depok',
        mood: 'Magang' as const,
        excerpt:
          'Pengalaman pertama nyentuh aplikasi internal pemerintahan pakai Laravel sambil sesekali ikut beresin urusan jaringan kantor.',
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
        title: 'Nulis Ini Tengah Malam: Kenapa Portfolio Butuh Tempat Cerita',
        slug: 'kenapa-portfolio-butuh-tempat-cerita',
        mood: 'Kehidupan' as const,
        excerpt:
          'CV dan list project itu penting, tapi kadang orang juga pengen tahu cara kita mikir dan cerita di balik layar tanpa harus kaku banget.',
        readTime: '2 min read',
        likes: 21,
        tags: ['Strapi CMS', 'Cerita', 'Random'],
        isPinned: false,
        publishedDate: '2026-11-28',
        body: `Kebanyakan website portfolio isinya cuma kartu project, daftar tech stack, terus tombol kontak. Nggak salah sih, emang itu intinya.

Cuma gua ngerasa ada yang kurang kalau nggak ada ruang buat cerita santai. Bukan blog formal yang isinya tutorial panjang nan kaku, tapi semacam catatan pribadi—entah soal progress kuliah di Cakrawala University, pengalaman mimpin divisi media di SGA, atau sekadar curhatan habis begadang ngejar bug CSS jam 2 pagi.

Makanya gua pasang **Strapi CMS** di balik website ini. Jadi kapan pun lagi kepikiran sesuatu atau baru kelar ngerjain hal seru, tinggal buka panel CMS, ketik santai, klik publish, dan langsung muncul di sini.`,
      },
    ];

    for (const story of stories) {
      await strapi.documents('api::story.story').create({
        data: story,
        status: 'published',
      });
    }
  }

  // 3. Projects
  const projectCount = await strapi.documents('api::project.project').count({});
  if (projectCount === 0) {
    for (const project of SEED_PROJECTS) {
      await strapi.documents('api::project.project').create({
        data: project,
        status: 'published',
      });
    }
  }

  // 4. Experiences
  const expCount = await strapi.documents('api::experience.experience').count({});
  if (expCount === 0) {
    for (const exp of SEED_EXPERIENCES) {
      await strapi.documents('api::experience.experience').create({ data: exp });
    }
  }

  // 5. Services (Capabilities 01-04)
  const serviceCount = await strapi.documents('api::service.service').count({});
  if (serviceCount === 0) {
    for (const svc of SEED_SERVICES) {
      await strapi.documents('api::service.service').create({ data: svc });
    }
  }

  // 6. Skills
  const skillCount = await strapi.documents('api::skill.skill').count({});
  if (skillCount === 0) {
    for (const skill of SEED_SKILLS) {
      await strapi.documents('api::skill.skill').create({ data: skill });
    }
  }
}

async function upgradeLegacySeedsIfNeeded(strapi: Core.Strapi) {
  // 1. Upgrade legacy site-setting if still matching previous default seed
  const existingSetting = await strapi.documents('api::site-setting.site-setting').findFirst();
  if (existingSetting) {
    const record = existingSetting as unknown as Record<string, unknown>;
    const isLegacyHeadline = record.headlineTop === 'Crafting Digital Products';
    const hasLegacyPhone = record.phone === '(+62) 878 7170 4303';

    if (isLegacyHeadline) {
      await strapi.documents('api::site-setting.site-setting').update({
        documentId: existingSetting.documentId,
        data: {
          headlineTop: SEED_SITE_SETTING.headlineTop,
          headlineBottom: SEED_SITE_SETTING.headlineBottom,
          roleTitle: SEED_SITE_SETTING.roleTitle,
          shortBio: SEED_SITE_SETTING.shortBio,
          aboutHeading: SEED_SITE_SETTING.aboutHeading,
          aboutDescription: SEED_SITE_SETTING.aboutDescription,
          location: SEED_SITE_SETTING.location,
          yearsExp: SEED_SITE_SETTING.yearsExp,
          gpaLabel: '',
          phone: '',
        } as Record<string, unknown>,
      });
    } else if (hasLegacyPhone || record.gpaLabel || record.shortBio !== SEED_SITE_SETTING.shortBio) {
      await strapi.documents('api::site-setting.site-setting').update({
        documentId: existingSetting.documentId,
        data: {
          phone: '',
          gpaLabel: '',
          shortBio: SEED_SITE_SETTING.shortBio,
          aboutDescription: SEED_SITE_SETTING.aboutDescription,
        } as Record<string, unknown>,
      });
    }
  }

  // 2. Upgrade legacy seeded projects only when summary still matches old Indonesian seed
  const existingProjects = await strapi.documents('api::project.project').findMany({ limit: 100 });
  const seedProjectsBySlug = new Map(SEED_PROJECTS.map((p) => [p.slug, p]));
  for (const proj of existingProjects) {
    const p = proj as unknown as { documentId: string; slug?: string; summary?: string };
    if (!p.slug) continue;
    const legacySummary = LEGACY_PROJECT_SUMMARIES[p.slug];
    const targetSeed = seedProjectsBySlug.get(p.slug);
    if (legacySummary && targetSeed && p.summary === legacySummary) {
      await strapi.documents('api::project.project').update({
        documentId: p.documentId,
        data: {
          summary: targetSeed.summary,
          challenge: targetSeed.challenge,
          solution: targetSeed.solution,
          impact: targetSeed.impact,
        } as Record<string, unknown>,
        status: 'published',
      });
    }
  }

  // 3. Upgrade legacy seeded experiences & strip GPA if still present
  const existingExps = await strapi.documents('api::experience.experience').findMany({ limit: 100 });
  const seedExpsByCompany = new Map(SEED_EXPERIENCES.map((e) => [e.company, e]));
  for (const exp of existingExps) {
    const e = exp as unknown as {
      documentId: string;
      company?: string;
      role?: string;
      highlights?: string[];
    };
    if (e.company === 'Cakrawala University' && e.role && e.role.includes('GPA')) {
      await strapi.documents('api::experience.experience').update({
        documentId: e.documentId,
        data: { role: 'B.Sc. in Computer Science' } as Record<string, unknown>,
      });
    }
    if (!e.company || !Array.isArray(e.highlights)) continue;
    const legacyFirst = LEGACY_EXPERIENCE_FIRST_HIGHLIGHT[e.company];
    const targetSeed = seedExpsByCompany.get(e.company);
    if (legacyFirst && targetSeed && e.highlights[0] === legacyFirst) {
      await strapi.documents('api::experience.experience').update({
        documentId: e.documentId,
        data: {
          location: targetSeed.location,
          highlights: targetSeed.highlights,
        } as Record<string, unknown>,
      });
    }
  }

  // 4. Upgrade legacy seeded services only when description matches old Indonesian seed
  const existingServices = await strapi.documents('api::service.service').findMany({ limit: 100 });
  const seedServicesBySlug = new Map(SEED_SERVICES.map((s) => [s.slug, s]));
  for (const svc of existingServices) {
    const s = svc as unknown as { documentId: string; slug?: string; description?: string };
    if (!s.slug) continue;
    const legacyDesc = LEGACY_SERVICE_DESCRIPTIONS[s.slug];
    const targetSeed = seedServicesBySlug.get(s.slug);
    if (legacyDesc && targetSeed && s.description === legacyDesc) {
      await strapi.documents('api::service.service').update({
        documentId: s.documentId,
        data: {
          description: targetSeed.description,
        } as Record<string, unknown>,
      });
    }
  }

  // 5. Upgrade legacy Certification skill group only if it still has unverified 4th item
  const existingSkills = await strapi.documents('api::skill.skill').findMany({ limit: 100 });
  for (const skill of existingSkills) {
    const sk = skill as unknown as {
      documentId: string;
      category?: string;
      items?: Array<{ name?: string; detail?: string }>;
    };
    if (sk.category === 'Certification' && Array.isArray(sk.items)) {
      const hasLegacyExtra = sk.items.some((item) => item.name === 'Web Design & Creative Video');
      if (hasLegacyExtra && sk.items.length === 4) {
        await strapi.documents('api::skill.skill').update({
          documentId: sk.documentId,
          data: {
            items: VERIFIED_CERTIFICATION_ITEMS,
          } as Record<string, unknown>,
        });
      }
    }
  }
}

const TRACKED_UIDS = [
  'api::story.story',
  'api::project.project',
  'api::experience.experience',
  'api::service.service',
  'api::skill.skill',
  'api::site-setting.site-setting',
];

function registerOpenSourceProHooks(strapi: Core.Strapi) {
  strapi.db.lifecycles.subscribe({
    models: TRACKED_UIDS,
    async afterCreate(event) {
      const uid = event.model?.uid || 'unknown';
      const result = (event.result || {}) as Record<string, unknown>;
      try {
        await strapi.documents('api::audit-log.audit-log').create({
          data: {
            action: 'CREATE',
            entityUid: uid,
            recordId: String(result.documentId || result.id || ''),
            summary: String(result.title || result.company || result.siteName || uid),
            payloadSnapshot: { slug: result.slug, status: result.publishedAt ? 'published' : 'draft' },
            occurredAt: new Date().toISOString(),
          },
        });

        if (uid === 'api::story.story' && result.documentId) {
          await strapi.documents('api::story-revision.story-revision').create({
            data: {
              storyDocumentId: String(result.documentId),
              versionNumber: 1,
              title: String(result.title || ''),
              mood: String(result.mood || ''),
              excerpt: String(result.excerpt || ''),
              body: String(result.body || ''),
              savedAt: new Date().toISOString(),
            },
          });
        }
      } catch {
        // Non-blocking audit/revision logger
      }
    },
    async afterUpdate(event) {
      const uid = event.model?.uid || 'unknown';
      const result = (event.result || {}) as Record<string, unknown>;
      try {
        await strapi.documents('api::audit-log.audit-log').create({
          data: {
            action: 'UPDATE',
            entityUid: uid,
            recordId: String(result.documentId || result.id || ''),
            summary: String(result.title || result.company || result.siteName || uid),
            payloadSnapshot: { slug: result.slug, status: result.publishedAt ? 'published' : 'draft' },
            occurredAt: new Date().toISOString(),
          },
        });

        if (uid === 'api::story.story' && result.documentId) {
          const existingCount = await strapi.documents('api::story-revision.story-revision').count({
            filters: { storyDocumentId: String(result.documentId) },
          });
          await strapi.documents('api::story-revision.story-revision').create({
            data: {
              storyDocumentId: String(result.documentId),
              versionNumber: existingCount + 1,
              title: String(result.title || ''),
              mood: String(result.mood || ''),
              excerpt: String(result.excerpt || ''),
              body: String(result.body || ''),
              savedAt: new Date().toISOString(),
            },
          });
        }
      } catch {
        // Non-blocking audit/revision logger
      }
    },
    async afterDelete(event) {
      const uid = event.model?.uid || 'unknown';
      const result = (event.result || {}) as Record<string, unknown>;
      try {
        await strapi.documents('api::audit-log.audit-log').create({
          data: {
            action: 'DELETE',
            entityUid: uid,
            recordId: String(result.documentId || result.id || ''),
            summary: String(result.title || result.company || uid),
            occurredAt: new Date().toISOString(),
          },
        });
      } catch {
        // Non-blocking audit logger
      }
    },
  });
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    try {
      await ensurePublicPermissions(strapi);
      await seedIfEmpty(strapi);
      await upgradeLegacySeedsIfNeeded(strapi);
      registerOpenSourceProHooks(strapi);
      strapi.log.info('[denisptra-cms] Public permissions, seed data, audit logs & story revisions ready.');
    } catch (error) {
      strapi.log.error('[denisptra-cms] Bootstrap error:', error);
    }
  },
};
