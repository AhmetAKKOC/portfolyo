/**
 * All page copy and portfolio content, both locales.
 *
 * EVERYTHING MARKED `sample` IS PLACEHOLDER. Projects, clients, testimonials, roles and
 * dates were authored to fill the design; replace them with real material before
 * launch. Contact handles are placeholders too. The SEO metadata in src/lib/seo.js is
 * untouched and still carries the real titles/descriptions.
 */

const shared = {
  name: "Ahmet Akkoç",
  email: "merhaba@ornek.dev", // sample
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // sample
    { label: "GitHub", href: "https://github.com/" }, // sample
  ],
  cvHref: "#", // sample: link a real PDF in /public
};

const tr = {
  ...shared,
  locale: "tr",
  otherLocale: { label: "EN", href: "/en", lang: "en" },
  skip: "İçeriğe geç",
  nav: { aria: "Bölümler", mailLabel: "E-posta gönder" },
  cues: [
    { id: "giris", code: "Q1", light: "Gece", label: "Giriş" },
    { id: "hizmetler", code: "Q2", light: "İlk ışık", label: "Hizmetler" },
    { id: "isler", code: "Q3", light: "Şafak", label: "İşler" },
    { id: "hakkimda", code: "Q4", light: "Gün", label: "Hakkımda" },
    { id: "iletisim", code: "Q5", light: "Karartma", label: "İletişim" },
  ],
  hero: {
    role: "Yazılım geliştirici",
    line: "Web uygulamaları, kurumsal siteler, mobil uygulamalar ve backend. Fikirden yayına, tek elden.",
    availability: "Ocak 2027 için yeni projelere açığım", // sample
    primary: "Projeni anlat",
    secondary: "İşlere bak",
    dragHint: "Ayı sürükleyerek çevirebilirsin",
  },
  services: {
    title: "Neler yaparım",
    intro: "Tek bir ekrandan uçtan uca bir ürüne kadar. Tasarımı, kodu ve yayını aynı kişiyle konuşursunuz.",
    items: [
      { name: "Web uygulaması / SaaS", text: "Yönetim panelleri, abonelikli ürünler, müşteri portalları.", deliver: ["Kimlik ve yetki", "Ödeme ve abonelik", "Raporlama ekranları"], span: "6–12 hafta" },
      { name: "Kurumsal site / landing", text: "Hızlı açılan, aranınca bulunan, akılda kalan tanıtım siteleri.", deliver: ["İçerik yönetimi", "SEO ve performans", "Animasyon ve 3D"], span: "2–5 hafta" },
      { name: "Mobil uygulama", text: "iOS ve Android için tek kod tabanından yerel his veren uygulamalar.", deliver: ["React Native", "Bildirim ve çevrimdışı", "Mağaza yayını"], span: "6–10 hafta" },
      { name: "Backend / API / entegrasyon", text: "Sistemlerinizi konuşturan servisler, otomasyonlar ve AI entegrasyonları.", deliver: ["REST ve GraphQL", "Üçüncü parti entegrasyon", "AI ve otomasyon"], span: "2–8 hafta" },
    ],
    spanLabel: "Tipik süre",
    processTitle: "Nasıl çalışırım",
    process: [
      { name: "Keşif", text: "Hedefi, kullanıcıyı ve bütçeyi netleştiririz. Sonunda yazılı bir kapsam ve takvim olur." },
      { name: "Tasarım", text: "Akışlar ve ekranlar tıklanabilir prototip olarak gelir; kod yazılmadan onaylanır." },
      { name: "Geliştirme", text: "Haftalık canlı önizleme. Her cuma çalışan sürümü kendi gözünüzle görürsünüz." },
      { name: "Yayın ve bakım", text: "Yayına alır, izler ve ilk ay ücretsiz destek veririm." },
    ],
  },
  work: {
    title: "Seçili işler",
    intro: "Her biri farklı bir problem, aynı özen.",
    labels: { role: "Rolüm", stack: "Teknik", result: "Sonuç", open: "Detayları aç", close: "Detayları kapat", challenge: "Problem", approach: "Yaklaşım" },
    items: [
      {
        slug: "rota", title: "Rota", year: "2025", kind: "Mobil uygulama", client: "Orta ölçekli bir lojistik firması",
        image: "/work/rota.webp", alt: "Rota uygulamasının teslimat listesi ve harita ekranları",
        summary: "Sürücüleri ve operasyon ekibini tek ekranda buluşturan teslimat takibi.",
        role: "Ürün tasarımı, mobil ve backend geliştirme", stack: ["React Native", "Node.js", "PostgreSQL", "Mapbox"],
        result: "Teslimat başına telefon trafiği belirgin şekilde azaldı.",
        challenge: "Sürücüler teslimat durumunu telefonla bildiriyordu; operasyon ekibi gün boyu arama karşılıyordu.",
        approach: "Çevrimdışı çalışan bir sürücü uygulaması ve canlı haritalı bir operasyon paneli tasarlayıp ikisini tek API'de birleştirdim.",
      },
      {
        slug: "kasa", title: "Kasa", year: "2024", kind: "Web uygulaması / SaaS", client: "Bir D2C kahve markası",
        image: "/work/kasa.webp", alt: "Kasa yönetim panelinde ciro grafiği ve sipariş tablosu",
        summary: "Sipariş, stok ve iade akışlarını tek panelde toplayan yönetim uygulaması.",
        role: "Uçtan uca geliştirme", stack: ["Next.js", "tRPC", "Stripe", "Redis"],
        result: "Üç ayrı araç tek panele indi; ekip haftada saatler kazandı.",
        challenge: "Siparişler bir yerde, stok başka yerde, iadeler e-postadaydı.",
        approach: "Tüm akışları tek veri modelinde topladım, en sık yapılan beş işi tek tıkla yapılır hale getirdim.",
      },
      {
        slug: "kiyi", title: "Kıyı Mimarlık", year: "2024", kind: "Kurumsal site", client: "Bir mimarlık stüdyosu",
        image: "/work/kiyi.webp", alt: "Kıyı Mimarlık sitesinin denize bakan ev görselli giriş ekranı",
        summary: "Projeleri sinematik geçişlerle anlatan, hızlı açılan stüdyo sitesi.",
        role: "Tasarım ve geliştirme", stack: ["Next.js", "Headless CMS", "GSAP"],
        result: "Mobilde bir saniyenin altında ilk görüntü.",
        challenge: "Eski site ağır görsellerle yavaş açılıyor, projeler kayboluyordu.",
        approach: "Görselleri yeniden işleyip akıcı geçişlerle proje odaklı bir yapı kurdum; içeriği ekip kendisi yönetiyor.",
      },
      {
        slug: "kopru", title: "Köprü", year: "2023", kind: "Backend / entegrasyon", client: "Bir e-ticaret ajansı",
        image: "/work/kopru.webp", alt: "Köprü entegrasyon platformunun akış şeması ve istek kayıtları",
        summary: "Pazaryerleri, muhasebe ve kargo sistemlerini konuşturan entegrasyon katmanı.",
        role: "Mimari ve backend geliştirme", stack: ["Go", "PostgreSQL", "Kafka", "Docker"],
        result: "Elle aktarılan sipariş verisi sıfıra indi.",
        challenge: "Her pazaryeri farklı format konuşuyor, siparişler elle aktarılıyordu.",
        approach: "Tek bir olay akışı ve her sistem için ince bağlayıcılar yazdım; hata olan kayıtlar otomatik tekrar deneniyor.",
      },
    ],
    sampleNote: "Bu projeler örnek içeriktir; gerçek işlerle değiştirilecek.",
  },
  about: {
    title: "Hakkımda",
    lead: "Merhaba, ben Ahmet. İnsanların her gün kullandığı yazılımları yapmayı seviyorum.",
    body: [
      "Bir fikri çalışan bir ürüne dönüştürürken tasarım, kod ve iş hedefi arasında köprü kuruyorum. Küçük ekiplerle ve kurucularla doğrudan çalışmayı tercih ederim.",
      "İşimde en çok önemsediğim üç şey: hızlı açılan ekranlar, anlaşılır arayüzler ve sözünde durulan takvimler.",
    ],
    facts: [
      { k: "Konum", v: "İzmir, uzaktan çalışıyorum" },
      { k: "Deneyim", v: "6+ yıl" }, // sample
      { k: "Diller", v: "Türkçe, İngilizce" },
    ],
    portraitNote: "Fotoğrafın buraya gelecek",
    cv: "CV'yi indir",
    experienceTitle: "Deneyim",
    experience: [ // sample
      { years: "2023 — bugün", role: "Serbest yazılım geliştirici", org: "Kendi stüdyom", text: "Girişimler ve KOBİ'ler için web, mobil ve backend projeleri." },
      { years: "2020 — 2023", role: "Kıdemli frontend geliştirici", org: "Örnek Teknoloji A.Ş.", text: "B2B SaaS ürününün arayüz mimarisi ve tasarım sistemi." },
      { years: "2018 — 2020", role: "Full-stack geliştirici", org: "Örnek Ajans", text: "Kurumsal siteler, e-ticaret ve iç araçlar." },
    ],
    stackTitle: "Araçlar",
    stack: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Three.js", "GSAP"] },
      { group: "Mobil", items: ["React Native", "Expo"] },
      { group: "Backend", items: ["Node.js", "Go", "PostgreSQL", "Redis"] },
      { group: "Altyapı", items: ["Vercel", "Docker", "AWS", "CI/CD"] },
    ],
    quotesTitle: "Birlikte çalıştıklarım ne diyor",
    quotes: [ // sample
      { text: "Teknik konuları bizim dilimizle anlattı, her hafta söz verdiği şeyi gösterdi.", who: "Operasyon müdürü", org: "Lojistik firması" },
      { text: "Sitemiz hem çok daha hızlı hem de ilk kez gerçekten bize benziyor.", who: "Kurucu ortak", org: "Mimarlık stüdyosu" },
    ],
  },
  contact: {
    title: "Bir sonraki sahne senin",
    text: "Projeni iki üç cümleyle anlat; aynı gün içinde dönerim.",
    copy: "Kopyala",
    copied: "Kopyalandı",
    or: "ya da",
  },
  footer: { sample: "Bu sürümdeki projeler, referanslar ve deneyim bilgileri örnek içeriktir.", moon: "Ay görüntüsü: NASA LRO / CGI Moon Kit" },
};

const en = {
  ...shared,
  locale: "en",
  otherLocale: { label: "TR", href: "/", lang: "tr" },
  skip: "Skip to content",
  nav: { aria: "Sections", mailLabel: "Send an email" },
  cues: [
    { id: "intro", code: "Q1", light: "Night", label: "Intro" },
    { id: "services", code: "Q2", light: "First light", label: "Services" },
    { id: "work", code: "Q3", light: "Dawn", label: "Work" },
    { id: "about", code: "Q4", light: "Day", label: "About" },
    { id: "contact", code: "Q5", light: "Blackout", label: "Contact" },
  ],
  hero: {
    role: "Software developer",
    line: "Web apps, company sites, mobile apps and backend. From idea to launch, one pair of hands.",
    availability: "Booking new projects for January 2027",
    primary: "Tell me about your project",
    secondary: "See the work",
    dragHint: "Drag the moon to turn it",
  },
  services: {
    title: "What I build",
    intro: "From a single screen to an end-to-end product. Design, code and launch, all with the same person.",
    items: [
      { name: "Web app / SaaS", text: "Admin panels, subscription products, customer portals.", deliver: ["Auth and roles", "Payments and billing", "Reporting"], span: "6–12 weeks" },
      { name: "Company site / landing", text: "Fast, findable, memorable marketing sites.", deliver: ["Content management", "SEO and performance", "Motion and 3D"], span: "2–5 weeks" },
      { name: "Mobile app", text: "iOS and Android apps from one codebase that still feel native.", deliver: ["React Native", "Push and offline", "Store release"], span: "6–10 weeks" },
      { name: "Backend / API / integration", text: "Services, automations and AI integrations that make your systems talk.", deliver: ["REST and GraphQL", "Third-party integrations", "AI and automation"], span: "2–8 weeks" },
    ],
    spanLabel: "Typical timeline",
    processTitle: "How I work",
    process: [
      { name: "Discovery", text: "We pin down the goal, the users and the budget. You get a written scope and schedule." },
      { name: "Design", text: "Flows and screens arrive as a clickable prototype, approved before any code." },
      { name: "Build", text: "A live preview every week. Every Friday you see a working version." },
      { name: "Launch and care", text: "I ship it, watch it, and support it free for the first month." },
    ],
  },
  work: {
    title: "Selected work",
    intro: "Different problems, the same care.",
    labels: { role: "My role", stack: "Stack", result: "Outcome", open: "Open details", close: "Close details", challenge: "Problem", approach: "Approach" },
    items: [
      { slug: "rota", title: "Rota", year: "2025", kind: "Mobile app", client: "A mid-sized logistics company", image: "/work/rota.webp", alt: "Rota app delivery list and map screens", summary: "Delivery tracking that puts drivers and the operations team on one screen.", role: "Product design, mobile and backend", stack: ["React Native", "Node.js", "PostgreSQL", "Mapbox"], result: "Phone traffic per delivery dropped sharply.", challenge: "Drivers reported every delivery by phone; operations answered calls all day.", approach: "An offline-first driver app and a live-map operations panel, joined behind one API." },
      { slug: "kasa", title: "Kasa", year: "2024", kind: "Web app / SaaS", client: "A D2C coffee brand", image: "/work/kasa.webp", alt: "Kasa admin panel with revenue chart and orders table", summary: "One admin app for orders, stock and returns.", role: "End-to-end development", stack: ["Next.js", "tRPC", "Stripe", "Redis"], result: "Three tools became one panel; the team won back hours every week.", challenge: "Orders lived in one tool, stock in another, returns in email.", approach: "One data model for every flow, with the five most common jobs a single click away." },
      { slug: "kiyi", title: "Kıyı Mimarlık", year: "2024", kind: "Company site", client: "An architecture studio", image: "/work/kiyi.webp", alt: "Kıyı Mimarlık site hero with a seaside house", summary: "A fast studio site that tells each project with cinematic transitions.", role: "Design and development", stack: ["Next.js", "Headless CMS", "GSAP"], result: "First paint under a second on mobile.", challenge: "The old site was slow with heavy images and projects got lost.", approach: "Reprocessed imagery and a project-first structure with fluid transitions; the team edits it themselves." },
      { slug: "kopru", title: "Köprü", year: "2023", kind: "Backend / integration", client: "An e-commerce agency", image: "/work/kopru.webp", alt: "Köprü integration flow diagram and request log", summary: "An integration layer connecting marketplaces, accounting and shipping.", role: "Architecture and backend", stack: ["Go", "PostgreSQL", "Kafka", "Docker"], result: "Manual order transfers went to zero.", challenge: "Every marketplace spoke a different format; orders were copied by hand.", approach: "One event stream with thin connectors per system; failed records retry automatically." },
    ],
    sampleNote: "These projects are sample content and will be replaced with real work.",
  },
  about: {
    title: "About",
    lead: "Hi, I'm Ahmet. I like building software people use every day.",
    body: [
      "Turning an idea into a working product, I bridge design, code and business goals. I prefer working directly with small teams and founders.",
      "Three things I care about most: screens that load fast, interfaces that explain themselves, and schedules that hold.",
    ],
    facts: [
      { k: "Based in", v: "Izmir, working remotely" },
      { k: "Experience", v: "6+ years" },
      { k: "Languages", v: "Turkish, English" },
    ],
    portraitNote: "Your photo goes here",
    cv: "Download CV",
    experienceTitle: "Experience",
    experience: [
      { years: "2023 — now", role: "Freelance software developer", org: "Own studio", text: "Web, mobile and backend projects for startups and SMEs." },
      { years: "2020 — 2023", role: "Senior frontend developer", org: "Sample Technology Inc.", text: "Front-end architecture and design system for a B2B SaaS product." },
      { years: "2018 — 2020", role: "Full-stack developer", org: "Sample Agency", text: "Company sites, e-commerce and internal tools." },
    ],
    stackTitle: "Tools",
    stack: [
      { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Three.js", "GSAP"] },
      { group: "Mobile", items: ["React Native", "Expo"] },
      { group: "Backend", items: ["Node.js", "Go", "PostgreSQL", "Redis"] },
      { group: "Infrastructure", items: ["Vercel", "Docker", "AWS", "CI/CD"] },
    ],
    quotesTitle: "What clients say",
    quotes: [
      { text: "He explained technical things in our language and showed what he promised every week.", who: "Operations manager", org: "Logistics company" },
      { text: "Our site is much faster, and for the first time it actually looks like us.", who: "Co-founder", org: "Architecture studio" },
    ],
  },
  contact: {
    title: "The next scene is yours",
    text: "Describe your project in two or three sentences; I reply the same day.",
    copy: "Copy",
    copied: "Copied",
    or: "or",
  },
  footer: { sample: "Projects, testimonials and experience in this version are sample content.", moon: "Moon imagery: NASA LRO / CGI Moon Kit" },
};

export const site = { tr, en };
