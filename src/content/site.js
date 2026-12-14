// Shared project assets and links are kept separate from the localized contributions.
// Only public links and artwork belong here. The business applications use abstract covers.
const projects = {
  aiconnect: {
    slug: "aiconnect", title: "AIConnect V2", image: "/aiconnect-v2.webp",
    stack: ["Next.js", "TypeScript", "TanStack Query", "Socket.IO"],
  },
  telrics: {
    slug: "telrics", title: "Telrics", image: "/telrics.webp", href: "https://telrics.com/en",
    stack: ["Next.js", "React", "TypeScript", "REST API"],
  },
  edevlet: {
    slug: "edevlet-onay", title: "eDevlet Onay Medium", image: "/edevlet-onay.webp",
    href: "https://edevletonay.medium.com.tr",
    stack: ["Next.js", "React", "TypeScript", "REST API"],
  },
  ayarinda: {
    slug: "ayarinda", title: "Ayarında", href: "https://ayarinda.ahmetakkoc.com",
    screens: ["/projects/ayarinda-today.webp", "/projects/ayarinda-habits.webp"],
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
  },
  kelimo: {
    slug: "kelimo", title: "Kelimo", href: "https://kelimo.ahmetakkoc.com",
    screens: ["/projects/kelimo-decks.webp", "/projects/kelimo-review.webp"],
    stack: ["React Native", "Expo", "TypeScript", "FSRS"],
  },
};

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
    { id: "giris", label: "Giriş" },
    { id: "isler", label: "Projeler" },
    { id: "hakkimda", label: "Hakkımda" },
    { id: "iletisim", label: "İletişim" },
  ],
  hero: {
    role: "Bilgisayar mühendisi",
    title: ["Karmaşık sistemleri,", "net deneyimlere", "dönüştürüyorum."],
    accent: 1,
    localTime: "Yerel saat",
    city: "İzmir",
    timeZone: "Europe/Istanbul",
    line: "Çağrı merkezleri ve telekom operatörleri için web arayüzleri, günlük yaşam için mobil uygulamalar geliştiriyorum.",
    primary: "Projelerim",
    secondary: "Bana yaz",
    dragHint: "Ay’ı sürükleyerek döndür, tıklayarak evresini değiştir",
    sound: ["Ses kapalı", "Ses açık"],
    motion: ["Animasyonu duraklat", "Animasyonu başlat"],
    explore: "Keşfet",
  },
  work: {
    title: "Seçili projeler",
    groups: [
      {
        title: "Kurumsal projeler",
        items: [
          {
            ...projects.aiconnect,
            kind: "Çağrı merkezi",
            role: "Frontend geliştirme",
            summary: "AIConnect’in çağrı merkezi arayüzünü Next.js ile yenilerken tarayıcı üzerinden çağrı yönetimi, müşteri kayıtları ve canlı raporlama ekranları üzerinde çalıştım.",
          },
          {
            ...projects.telrics,
            kind: "Telekom",
            role: "Frontend geliştirme",
            summary: "Telrics’te operatörlerin SMPP ve SIGTRAN bağlantılarını yönettiği ekranları geliştirdim. SMS teslimat raporları ve ücretlendirme arayüzleri üzerinde çalıştım.",
          },
          {
            ...projects.edevlet,
            kind: "Dijital başvuru",
            role: "Frontend geliştirme",
            summary: "e-Devlet ile entegre çalışan başvuru platformunun kullanıcı arayüzünü geliştirdim. Başvuru adımlarını React ve TypeScript ile oluşturdum ve ekranları REST API üzerinden ilgili servislere bağladım.",
          },
        ],
      },
      {
        title: "Kişisel projeler",
        items: [
          {
            ...projects.ayarinda,
            kind: "Günlük planlama",
            role: "Tasarım ve geliştirme",
            alt: "Ayarında’nın günlük plan ve alışkanlık takibi ekranları",
            summary: "Görevleri, planları ve alışkanlıkları tek bir günlük görünümde topladım. Kayıtları cihazda tutarak hem ajandanın hem de hatırlatıcıların çevrimdışı çalışmasını sağladım.",
          },
          {
            ...projects.kelimo,
            kind: "Dil öğrenimi",
            role: "Tasarım ve geliştirme",
            alt: "Kelimo’nun kelime desteleri ve tekrar kartı ekranları",
            summary: "Her kelimenin tekrar tarihini kullanıcının hatırlama düzeyine göre belirlemek için FSRS algoritmasını kullandım. Kelimo’ya yapay zekâyla kelime destesi oluşturma özelliği ekledim.",
          },
        ],
      },
    ],
  },
  about: {
    title: "Hakkımda",
    lead: "İzmir’de yaşayan bir bilgisayar mühendisiyim.",
    body: [
      "Çalışmalarımın büyük kısmı, insanların gün boyu kullandığı operasyon ekranları üzerine. Bir çağrı sırasında müşteri kaydına ulaşmak ya da binlerce satır arasından doğru işlemi bulmak için gereken adımları azaltmaya çalışıyorum.",
      "Web tarafında Next.js, React ve TypeScript ile çalışıyorum. Çok adımlı formlar, filtrelenebilir tablolar ve yetkiye göre değişen ekranlar geliştiriyorum. Bir ekranı tasarlarken verinin nasıl geleceğini, yüklenirken ne görüneceğini ve işlem yarıda kalırsa kullanıcının nasıl devam edeceğini birlikte düşünüyorum.",
      "Kendi uygulamalarımda tasarımdan kodlamaya kadar tüm süreci yürütüyorum. Ayarında ve Kelimo’da özellikle çevrimdışı kullanım ve tekrar eden günlük etkileşimler üzerine çalıştım.",
    ],
    facts: [
      { k: "Konum", v: "İzmir, Türkiye" },
      { k: "Eğitim", v: "Bilgisayar Mühendisliği, Çanakkale Onsekiz Mart Üniversitesi" },
      { k: "Odak", v: "Kurumsal arayüzler ve mobil uygulamalar" },
    ],
    portrait: null,
    portraitNote: "Fotoğraf",
    cv: "CV'yi indir",
    experienceTitle: "Deneyim",
    experience: [],
    stackTitle: "Kullandığım teknolojiler",
    stack: [
      { group: "Programlama dilleri", items: ["JavaScript (ES6+)", "TypeScript", "C#", "Python"] },
      { group: "Framework ve kütüphaneler", items: ["React", "Next.js", "React Native", "Expo", "Nest.js"] },
      { group: "Araçlar ve DevOps", items: ["Git", "GitHub", "Docker", "Postman", "DBeaver", "Vite"] },
    ],
    quotesTitle: "Birlikte çalıştıklarım ne diyor",
    quotes: [],
  },
  contact: {
    title: "İletişim",
    text: "Projelerim hakkında soru sormak ya da tanışmak için bana yazabilirsin.",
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
    { id: "intro", label: "Intro" },
    { id: "work", label: "Projects" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    role: "Computer engineer",
    title: ["Complex systems,", "made clear,", "and useful."],
    accent: 1,
    localTime: "Local time",
    city: "Izmir",
    timeZone: "Europe/Istanbul",
    line: "I build web interfaces for contact centers and telecom operators, and mobile apps for everyday life.",
    primary: "My projects",
    secondary: "Email me",
    dragHint: "Drag the moon to rotate, click to change phase",
    sound: ["Sound off", "Sound on"],
    motion: ["Pause animation", "Play animation"],
    explore: "Explore",
  },
  work: {
    title: "Selected projects",
    groups: [
      {
        title: "Professional work",
        items: [
          {
            ...projects.aiconnect,
            kind: "Contact center",
            role: "Frontend development",
            summary: "I helped rebuild the AIConnect contact center interface in Next.js for its second release. I worked on browser-based calling, customer records and live reporting.",
          },
          {
            ...projects.telrics,
            kind: "Telecom",
            role: "Frontend development",
            summary: "I built the screens carriers use to manage SMPP and SIGTRAN connections in Telrics. I also worked on SMS delivery reports and pricing interfaces.",
          },
          {
            ...projects.edevlet,
            kind: "Digital applications",
            role: "Frontend development",
            summary: "I developed the frontend for an application portal integrated with Türkiye’s e-Devlet system. I built the application steps in React and TypeScript and connected the screens to the platform’s REST API.",
          },
        ],
      },
      {
        title: "Personal projects",
        items: [
          {
            ...projects.ayarinda,
            kind: "Daily planning",
            role: "Design and development",
            alt: "Daily planning and habit tracking screens in Ayarında",
            summary: "I combined tasks, plans and habits in a single daily view in Ayarında. I built reminders with local notifications and stored records on the device so the app works offline.",
          },
          {
            ...projects.kelimo,
            kind: "Language learning",
            role: "Design and development",
            alt: "Vocabulary decks and a review card in Kelimo",
            summary: "I built Kelimo to schedule each word’s next review based on how easily the learner recalls it. I integrated the FSRS scheduling algorithm into the flashcard flow and added AI-assisted deck creation.",
          },
        ],
      },
    ],
  },
  about: {
    title: "About",
    lead: "I’m a computer engineer based in Izmir, Türkiye.",
    body: [
      "Most of my work is on interfaces that operations teams use throughout the day. I look for ways to shorten the path to a customer record during a call or to the right transaction among thousands of rows.",
      "I use Next.js, React and TypeScript to build multi-step forms, filterable tables and role-based screens. When designing a screen, I think through how data arrives, what people see while it loads and how they can pick up where they left off if something fails.",
      "I take my personal apps from design through implementation. With Ayarında and Kelimo, I’ve focused on offline use and the small interactions people repeat every day.",
    ],
    facts: [
      { k: "Based in", v: "Izmir, Turkey" },
      { k: "Education", v: "Computer Engineering, Çanakkale Onsekiz Mart University" },
      { k: "Focus", v: "Enterprise interfaces and mobile apps" },
    ],
    portrait: null,
    portraitNote: "Photo",
    cv: "Download CV",
    experienceTitle: "Experience",
    experience: [],
    stackTitle: "Technologies I use",
    stack: [
      { group: "Programming languages", items: ["JavaScript (ES6+)", "TypeScript", "C#", "Python"] },
      { group: "Frameworks and libraries", items: ["React", "Next.js", "React Native", "Expo", "Nest.js"] },
      { group: "Tools and DevOps", items: ["Git", "GitHub", "Docker", "Postman", "DBeaver", "Vite"] },
    ],
    quotesTitle: "What clients say",
    quotes: [],
  },
  contact: {
    title: "Get in touch",
    text: "Feel free to email me about a project or just to say hello.",
    copy: "Copy",
    copied: "Copied",
    or: "or",
  },
  footer: { moon: "Moon imagery: NASA LRO / CGI Moon Kit" },
};

export const site = { tr, en };
