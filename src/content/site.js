/**
 * All page copy and portfolio content, both locales.
 *
 * Content is carried over from the previous site (src/data, src/i18n). Employment
 * history, the short bio, project internals and education dates were removed from the
 * public site on confidentiality grounds (commit 29c5dbb) and stay out of here too.
 *
 * Optional fields: a project without `image` renders a type plate, without `challenge`
 * it has no details drawer; `about.portrait`, `cvHref`, `about.experience` and
 * `about.quotes` render only when present.
 */

const shared = {
  name: "Ahmet Akkoç",
  email: "ahmetakkoc.dev@gmail.com",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ahmetakkocdev" },
    { label: "GitHub", href: "https://github.com/AhmetAKKOC" },
  ],
  cvHref: null,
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
    role: "Bilgisayar mühendisi",
    title: ["Karmaşık sistemleri,", "net deneyimlere", "dönüştürüyorum."],
    accent: 1,
    localTime: "Yerel saat",
    city: "İzmir",
    timeZone: "Europe/Istanbul",
    line: "SaaS ürünleri, iş akışları ve entegrasyon odaklı platformlar için ölçeklenebilir sistemler tasarlıyor, geliştiriyor ve olgunlaştırıyorum.",
    availability: "Yeni projelere açık",
    primary: "Projeni anlat",
    secondary: "İşlere bak",
    dragHint: "Ayı sürükleyerek çevirebilirsin",
  },
  services: {
    title: "Neler yaparım",
    intro: "Arayüz, sistemin görünen yarısıdır. Tek bir ekrandan uçtan uca bir ürüne kadar, tasarım kararlarını ürün mantığı ve teknik gerçeklikle birlikte alıyorum.",
    items: [
      { name: "Web uygulaması / SaaS", text: "Yönetim panelleri, kullanıcı yönetimi, abonelik, başvuru ve operasyon ekranları.", deliver: ["Kimlik doğrulama ve yetki", "Veri yoğun tablolar ve formlar", "Çok dilli yapı"] },
      { name: "Kurumsal site / landing", text: "Hızlı açılan, aranınca bulunan, akılda kalan tanıtım siteleri.", deliver: ["SEO ve performans", "Erişilebilirlik", "Animasyon ve 3D"] },
      { name: "Mobil uygulama", text: "iOS ve Android için kullanıcı odaklı uygulamalar.", deliver: ["Tek kod tabanı", "Mağaza yayını"] },
      { name: "Backend / API / entegrasyon", text: "Frontend ve backend sistemleri arasında REST API, kimlik doğrulama ve servis entegrasyonları.", deliver: ["REST API", "Nest.js", "Üçüncü parti servisler"] },
    ],
    processTitle: "Nasıl çalışırım",
    process: [
      { name: "Ürün arayüzü", text: "Karmaşık iş akışlarını anlaşılır, ölçülebilir ve hızlı arayüzlere çeviriyorum. Çok adımlı formlar, filtrelenebilir tablolar ve yetki tabanlı ekranlar gibi veri yoğun yüzeylerde çalışıyorum. Hedef her zaman aynı: kullanıcının işini en az adımda ve en az tereddütle bitirmesi." },
      { name: "Sistem düşüncesi", text: "Kimlik doğrulama, ödeme, veri yönetimi ve operasyon ekranlarını tek ürün dili altında birleştiriyorum. Arayüz ile servis katmanı arasındaki sözleşmeyi erken netleştiriyorum." },
      { name: "Güvenilir teslim", text: "Performans, erişilebilirlik ve sürdürülebilir bileşen yapısını ilk günden ürünün parçası kabul ediyorum. Ertelendiklerinde maliyeti katlanarak büyüyen temel kararlardır." },
    ],
  },
  work: {
    title: "Seçili işler",
    intro: "Gerçek ürünler, gerçek akışlar. Biri telekom operatörlerinin trafiğini yönettiği bir B2B SaaS platformu, diğeri kamu başvurularının dijital ortamda yürütüldüğü bir sistem.",
    labels: { role: "Rolüm", stack: "Teknik", result: "Sonuç", open: "Detayları aç", close: "Detayları kapat", challenge: "Problem", approach: "Yaklaşım", visit: "Ürünü incele" },
    items: [
      {
        slug: "telrics", title: "Telrics", kind: "B2B Telekom SaaS Platformu", href: "https://telrics.com/en",
        summary: "Telrics, operatörlerin ve entegratörlerin SMS trafiğini yönetip gelire dönüştürdüğü bir B2B SaaS platformu. Ürün, SMPP ile SS7/SIGTRAN dünyasını birbirine bağlayarak mevcut telekom altyapısının IP ağları üzerinde çalışmasını sağlıyor.",
        role: "Frontend geliştirme", stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
      },
      {
        slug: "edevlet-onay", title: "eDevlet Onay Medium", kind: "E-Devlet entegrasyonlu dijital başvuru platformu", href: "https://edevletonay.medium.com.tr",
        summary: "E-devlet entegrasyonlu dijital başvuru platformu.",
        role: "Frontend geliştirme", stack: ["Next.js", "React", "TypeScript", "REST API"],
      },
    ],
  },
  about: {
    title: "Hakkımda",
    lead: "Arayüz, sistemin görünen yarısıdır.",
    body: [
      "İzmir'den çalışan bir bilgisayar mühendisi ve frontend geliştiriciyim. Uzmanlık alanım, yoğun iş akışı barındıran kurumsal ürünler için ölçeklenebilir kullanıcı arayüzleri kurmak: B2B SaaS panelleri, operasyon ekranları ve entegrasyon odaklı platformlar. Next.js, React ve TypeScript ile çalışıyorum; arayüz katmanının yanında REST API entegrasyonu, kimlik doğrulama akışları, çok dilli yapı ve tasarım sistemi kurulumu üzerinde yoğunlaşıyorum.",
      "Etkili bir ürün yalnızca iyi görünmez: doğru bilgiyi doğru zamanda verir, işi hızlandırır ve karmaşıklığı arka planda tutar. Bu yüzden tasarım kararlarını ürün mantığı ve teknik gerçeklikle birlikte alıyorum.",
      "Çalışma biçimim ölçmeye dayanır; bir arayüzün başarısını görünümü kadar yüklenme süresi, hata oranı ve kullanıcının işi kaç adımda bitirdiğiyle de değerlendiririm. Performansı, erişilebilirliği ve sürdürülebilir bileşen yapısını ilk günden ürünün parçası olarak görüyorum.",
    ],
    facts: [
      { k: "Konum", v: "İzmir, Türkiye" },
      { k: "Eğitim", v: "Bilgisayar Mühendisliği, Çanakkale Onsekiz Mart Üniversitesi" },
      { k: "Odak", v: "B2B SaaS, operasyonlar, entegrasyonlar" },
    ],
    portrait: null,
    portraitNote: "Fotoğraf",
    cv: "CV'yi indir",
    experienceTitle: "Deneyim",
    experience: [],
    stackTitle: "Kullandığım teknolojiler",
    stack: [
      { group: "Programlama dilleri", items: ["JavaScript (ES6+)", "TypeScript", "C#", "Python"] },
      { group: "Framework ve kütüphaneler", items: ["React.js", "Next.js", "Nest.js", "HTML5", "CSS3"] },
      { group: "Araçlar ve DevOps", items: ["Git", "GitHub", "Docker", "Postman", "DBeaver", "Vite"] },
    ],
    quotesTitle: "Birlikte çalıştıklarım ne diyor",
    quotes: [],
  },
  contact: {
    title: "Bir sonraki ürününü birlikte netleştirelim",
    text: "Yeni bir ürün, iyileştirilmesi gereken bir arayüz veya güçlü bir teknik ortaklık için.",
    copy: "Kopyala",
    copied: "Kopyalandı",
    or: "ya da",
  },
  footer: { moon: "Ay görüntüsü: NASA LRO / CGI Moon Kit" },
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
    role: "Computer engineer",
    title: ["Complex systems,", "made clear,", "and useful."],
    accent: 1,
    localTime: "Local time",
    city: "Izmir",
    timeZone: "Europe/Istanbul",
    line: "I design, build and evolve scalable systems for SaaS products, operational workflows and integration-led platforms.",
    availability: "Open to new projects",
    primary: "Tell me about your project",
    secondary: "See the work",
    dragHint: "Drag the moon to turn it",
  },
  services: {
    title: "What I build",
    intro: "The interface is the visible half of the system. From a single screen to an end-to-end product, I make design decisions alongside product logic and technical reality.",
    items: [
      { name: "Web app / SaaS", text: "Admin panels, user management, subscriptions, applications and operations screens.", deliver: ["Authentication and roles", "Data-dense tables and forms", "Multi-language structure"] },
      { name: "Company site / landing", text: "Fast, findable, memorable marketing sites.", deliver: ["SEO and performance", "Accessibility", "Motion and 3D"] },
      { name: "Mobile app", text: "User-focused apps for iOS and Android.", deliver: ["One codebase", "Store release"] },
      { name: "Backend / API / integration", text: "REST APIs, authentication and service integrations between frontend and backend systems.", deliver: ["REST API", "Nest.js", "Third-party services"] },
    ],
    processTitle: "How I work",
    process: [
      { name: "Product interface", text: "I turn complex workflows into understandable, measurable and fast interfaces. I work on data-dense surfaces: multi-step forms, filterable tables and permission-based screens. The goal never changes: let the user finish the job in the fewest steps and with the least hesitation." },
      { name: "System thinking", text: "I bring authentication, payments, data management and operational screens together in one product language, and settle the contract between interface and service layer early." },
      { name: "Reliable delivery", text: "I treat performance, accessibility and sustainable component architecture as part of the product from day one. Their cost compounds every time they are deferred." },
    ],
  },
  work: {
    title: "Selected work",
    intro: "Real products, real flows. One is a B2B SaaS platform where telecom operators manage their traffic; the other is a system for running public-sector applications online.",
    labels: { role: "My role", stack: "Stack", result: "Outcome", open: "Open details", close: "Close details", challenge: "Problem", approach: "Approach", visit: "View product" },
    items: [
      {
        slug: "telrics", title: "Telrics", kind: "B2B Telecom SaaS Platform", href: "https://telrics.com/en",
        summary: "Telrics is a B2B SaaS platform where carriers and integrators manage and monetize SMS traffic. The product bridges SMPP with the SS7/SIGTRAN world, letting existing telecom infrastructure operate over IP networks.",
        role: "Frontend development", stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
      },
      {
        slug: "edevlet-onay", title: "eDevlet Onay Medium", kind: "E-government integrated digital application platform", href: "https://edevletonay.medium.com.tr",
        summary: "An e-government integrated digital application platform.",
        role: "Frontend development", stack: ["Next.js", "React", "TypeScript", "REST API"],
      },
    ],
  },
  about: {
    title: "About",
    lead: "The interface is the visible half of the system.",
    body: [
      "I'm a computer engineer and frontend developer working from Izmir, Turkey. My specialisation is building scalable user interfaces for enterprise products with dense workflows: B2B SaaS dashboards, operations screens and integration-led platforms. I work with Next.js, React and TypeScript, and alongside the interface layer I focus on REST API integration, authentication flows, multi-language structure and design-system setup.",
      "An effective product does more than look good: it delivers the right information at the right moment, speeds up work and keeps complexity in the background. That is why I make design decisions alongside product logic and technical reality.",
      "My practice is measurement-led: I judge an interface by its load time, its error rate and how many steps a user needs to finish the job. I treat performance, accessibility and sustainable component architecture as part of the product from day one.",
    ],
    facts: [
      { k: "Based in", v: "Izmir, Turkey" },
      { k: "Education", v: "Computer Engineering, Çanakkale Onsekiz Mart University" },
      { k: "Focus", v: "B2B SaaS, operations, integrations" },
    ],
    portrait: null,
    portraitNote: "Photo",
    cv: "Download CV",
    experienceTitle: "Experience",
    experience: [],
    stackTitle: "Technologies I use",
    stack: [
      { group: "Programming languages", items: ["JavaScript (ES6+)", "TypeScript", "C#", "Python"] },
      { group: "Frameworks and libraries", items: ["React.js", "Next.js", "Nest.js", "HTML5", "CSS3"] },
      { group: "Tools and DevOps", items: ["Git", "GitHub", "Docker", "Postman", "DBeaver", "Vite"] },
    ],
    quotesTitle: "What clients say",
    quotes: [],
  },
  contact: {
    title: "Let's bring your next product into focus",
    text: "For a new product, an interface that needs improving, or a strong technical partnership.",
    copy: "Copy",
    copied: "Copied",
    or: "or",
  },
  footer: { moon: "Moon imagery: NASA LRO / CGI Moon Kit" },
};

export const site = { tr, en };
