const locale = {
  zh: {
    brandLabel: "數位創意人",
    heroEyebrow: "關於我 / About Me",
    heroTitle: "跨界設計師 × 數位體驗策展人",
    heroDescription: "我用視覺、程式與故事，打造可以被觸摸的品牌體驗。擅長品牌策略、UI設計、動畫交互與內容規劃。",
    heroContact: "立即聯絡",
    heroLearn: "更多關於我",
    heroName: "陳艾唯",
    heroRole: "創意總監 · 動畫設計師",
    heroStat1: "年跨領域設計經驗",
    heroStat2: "國際提案與演講",
    heroStat3: "品牌策略企劃案",
    aboutLabel: "關於我",
    aboutTitle: "我是一個喜歡把科技轉成故事的人",
    aboutParagraph: "從平面設計到網頁互動，再到品牌影像內容，我的每一個專案都有一個引導情感的核心。喜歡把複雜概念拆解成簡潔又有溫度的視覺體驗，並搭配動畫與數位設計，讓使用者在探索中留下深刻印象。",
    aboutHighlight1Title: "虛擬展覽策展",
    aboutHighlight1Text: "為國際文創品牌設計沉浸式線上展館，單月互動人數突破 18 萬。",
    aboutHighlight2Title: "品牌策略重塑",
    aboutHighlight2Text: "協助新創團隊打造六感品牌概念，建立視覺識別與社群內容規劃。",
    aboutCardTitle: "專案亮點",
    aboutCardItem1: "跨國產品視覺整合",
    aboutCardItem2: "GSAP 動畫流程優化",
    aboutCardItem3: "品牌故事影像企劃",
    projectsLabel: "作品 & 成果",
    projectsTitle: "近期專案與故事節點",
    project1Title: "星空音樂會品牌重塑",
    project1Text: "透過動態視覺與聲音界面，打造沉浸式線上購票體驗。",
    project2Title: "智慧辦公室入口頁",
    project2Text: "設計企業內部溝通平台視覺，提升使用者操作與資訊呈現效率。",
    project3Title: "AI 助理品牌故事",
    project3Text: "將抽象科技概念轉化為溫暖的角色故事與互動式敘事。",
    contactLabel: "聯絡我",
    contactTitle: "合作、提案、或只是打招呼",
    contactCardTitle: "聯絡資訊",
    contactEmailLabel: "電子郵件：",
    contactPhoneLabel: "電話：",
    contactLocationLabel: "所在位置：",
    socialTitle: "社群連結",
    openText: "目前接受品牌設計、動態內容、數位展演與線上活動專案邀約。若你有奇想、願景，或想打造能說故事的產品，歡迎一起合作。",
    footerText: "© 2026 Avery Chen. All rights reserved. 虛擬個人作品展示。"
  },
  en: {
    brandLabel: "Digital Creative",
    heroEyebrow: "About Me",
    heroTitle: "Cross-Discipline Designer × Experience Curator",
    heroDescription: "I craft touchable brand experiences with visuals, code, and storytelling. Skilled in brand strategy, UI design, motion, and content planning.",
    heroContact: "Contact Me",
    heroLearn: "Learn More",
    heroName: "Avery Chen",
    heroRole: "Creative Director · Motion Designer",
    heroStat1: "Years of design experience",
    heroStat2: "International talks delivered",
    heroStat3: "Brand strategy projects",
    aboutLabel: "About",
    aboutTitle: "I love turning technology into memorable stories",
    aboutParagraph: "From print design to web interactions and brand content, every project centers on emotion. I enjoy distilling complex concepts into clean, warm experiences that leave an impression.",
    aboutHighlight1Title: "Virtual Exhibition Curation",
    aboutHighlight1Text: "Designed an immersive online gallery for an international creative brand, with 180k+ visits in a month.",
    aboutHighlight2Title: "Brand Strategy Refresh",
    aboutHighlight2Text: "Helped a startup craft a sensorial brand identity and social content framework.",
    aboutCardTitle: "Project Highlights",
    aboutCardItem1: "Global product visual integration",
    aboutCardItem2: "GSAP animation flow optimization",
    aboutCardItem3: "Brand storytelling production",
    projectsLabel: "Work & Impact",
    projectsTitle: "Recent projects and milestone stories",
    project1Title: "Starry Music Festival Rebrand",
    project1Text: "Built an immersive ticketing experience with motion and sound interface.",
    project2Title: "Smart Office Landing Page",
    project2Text: "Designed a clear visual system for internal collaboration tools.",
    project3Title: "AI Assistant Story",
    project3Text: "Turned abstract tech into a warm character-led narrative.",
    contactLabel: "Contact",
    contactTitle: "Collaborate, pitch, or just say hello",
    contactCardTitle: "Contact Details",
    contactEmailLabel: "Email:",
    contactPhoneLabel: "Phone:",
    contactLocationLabel: "Location:",
    socialTitle: "Social",
    openText: "Open to brand design, motion content, digital showcases, and online event collaborations. If you have bold ideas, let’s create a story-driven product together.",
    footerText: "© 2026 Avery Chen. All rights reserved. Fictional personal showcase."
  }
};

const i18nElements = document.querySelectorAll("[data-i18n]");
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

function setLanguage(language) {
  const data = locale[language];
  if (!data) return;
  i18nElements.forEach((element) => {
    const key = element.getAttribute("data-i18n");
    element.textContent = data[key] || element.textContent;
  });
  body.dataset.lang = language;
  langToggle.textContent = language === "zh" ? "EN" : "中文";
}

function setTheme(theme) {
  if (theme === "light") {
    body.classList.add("theme-light");
    body.classList.remove("theme-dark");
    themeToggle.textContent = "☀";
  } else {
    body.classList.add("theme-dark");
    body.classList.remove("theme-light");
    themeToggle.textContent = "☾";
  }
}

langToggle.addEventListener("click", () => {
  const nextLang = body.dataset.lang === "zh" ? "en" : "zh";
  setLanguage(nextLang);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = body.classList.contains("theme-dark") ? "light" : "dark";
  setTheme(nextTheme);
});

setLanguage("zh");
setTheme("dark");

window.addEventListener("load", () => {
  const heroItems = [
    ".eyebrow",
    ".hero-title",
    ".hero-description",
    ".hero-actions",
    ".hero-card",
    ".hero-stats"
  ];

  gsap.from(heroItems, {
    duration: 1,
    y: 40,
    opacity: 0,
    stagger: 0.15,
    ease: "power3.out",
  });

  const features = document.querySelectorAll(".section-head, .about-copy, .about-visual, .feature-card, .contact-card, .social-card, .open-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        gsap.to(entry.target, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          overwrite: true,
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  features.forEach((section) => {
    section.style.opacity = 0;
    section.style.transform = "translateY(40px)";
    observer.observe(section);
  });

  const floatingCards = document.querySelectorAll(".feature-card, .hero-card, .glass-card");
  floatingCards.forEach((card, index) => {
    gsap.to(card, {
      y: 10,
      x: index % 2 === 0 ? 8 : -8,
      duration: 4 + Math.random() * 2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  });
});
