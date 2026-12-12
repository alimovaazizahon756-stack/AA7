"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Atom, Blocks, Check,
  ChevronDown, Code2, Command, ExternalLink, Figma, Github, Globe2,
  Layers3, Linkedin, Mail, Menu, MessageCircle, MousePointer2, Palette,
  Send, Sparkles, X, Zap
} from "lucide-react";

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  type: string;
  description: string;
  tags: string[];
  visual: string;
  status: string;
};

const projects: Project[] = [
  {
    id: "commerce",
    number: "01",
    title: "NOVA / Commerce",
    category: "Internet-do‘kon",
    type: "E-COMMERCE EXPERIENCE",
    description: "Mahsulot katalogi, mahsulot sahifalari va xarid jarayoni uchun zamonaviy do‘kon konsepsiyasi.",
    tags: ["Next.js", "TypeScript", "Commerce UI"],
    visual: "visual-commerce",
    status: "DEMO KONSEPT"
  },
  {
    id: "atelier",
    number: "02",
    title: "ATELIER / Studio",
    category: "Biznes sayti",
    type: "CREATIVE BUSINESS WEBSITE",
    description: "Kreativ studiya uchun kuchli vizual til, xizmatlar taqdimoti va mijoz bilan aloqa tajribasi.",
    tags: ["Web design", "Responsive", "Motion"],
    visual: "visual-atelier",
    status: "DEMO KONSEPT"
  },
  {
    id: "pulse",
    number: "03",
    title: "PULSE / Dashboard",
    category: "Dashboard",
    type: "SAAS DASHBOARD",
    description: "Ma’lumotlarni tushunarli ko‘rsatadigan analitika va boshqaruv paneli konsepsiyasi.",
    tags: ["Dashboard", "Charts", "UI/UX"],
    visual: "visual-pulse",
    status: "DEMO KONSEPT"
  },
  {
    id: "forma",
    number: "04",
    title: "FORMA / Architecture",
    category: "Landing page",
    type: "ARCHITECTURE LANDING PAGE",
    description: "Arxitektura va ko‘chmas mulk loyihalari uchun premium taqdimot sahifasi.",
    tags: ["Landing page", "Art direction", "3D"],
    visual: "visual-forma",
    status: "DEMO KONSEPT"
  },
  {
    id: "learn",
    number: "05",
    title: "UPLIFT / Learning",
    category: "Platforma",
    type: "EDUCATION PLATFORM",
    description: "Kurslar, o‘quv jarayoni va shaxsiy kabinet uchun raqamli ta’lim platformasi g‘oyasi.",
    tags: ["Learning", "Platform", "UX"],
    visual: "visual-learn",
    status: "DEMO KONSEPT"
  },
  {
    id: "orbit",
    number: "06",
    title: "ORBIT / AI Lab",
    category: "AI loyiha",
    type: "AI PRODUCT CONCEPT",
    description: "AI imkoniyatlarini sodda va qulay interfeys orqali taqdim etuvchi mahsulot konsepsiyasi.",
    tags: ["AI", "Product design", "Next.js"],
    visual: "visual-orbit",
    status: "DEMO KONSEPT"
  }
];

const filters = ["Barchasi", "Internet-do‘kon", "Biznes sayti", "Dashboard", "Landing page", "Platforma", "AI loyiha"];

const services = [
  {
    n: "01", icon: Code2, title: "Veb-sayt yaratish",
    text: "Biznes, kompaniya va shaxsiy brendlar uchun tezkor, moslashuvchan va zamonaviy veb-saytlar."
  },
  {
    n: "02", icon: Palette, title: "UI/UX dizayn",
    text: "Foydalanuvchiga qulay, chiroyli va maqsadga yo‘naltirilgan interfeyslar."
  },
  {
    n: "03", icon: Blocks, title: "Web-platformalar",
    text: "Dashboard, shaxsiy kabinet, katalog va murakkab interaktiv tizimlar."
  },
  {
    n: "04", icon: Sparkles, title: "AI integratsiya",
    text: "Sun’iy intellekt imkoniyatlarini raqamli mahsulotlarga birlashtirish."
  }
];

const stack = ["Next.js", "React", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Figma", "AI Tools"];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("Barchasi");
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  const visibleProjects = useMemo(
    () => activeFilter === "Barchasi" ? projects : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  useEffect(() => {
    const saved = localStorage.getItem("aa7-theme");
    if (saved === "light") setLight(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.setItem("aa7-theme", light ? "light" : "dark");
  }, [light]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("hello@aa7.uz");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:hello@aa7.uz";
    }
  }

  return (
    <main className="site-shell">
      <div className="noise" aria-hidden="true" />
      <div className="ambient ambient-a" aria-hidden="true" />
      <div className="ambient ambient-b" aria-hidden="true" />

      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <a href="#home" className="brand" aria-label="AA7 bosh sahifa">
          <span className="brand-mark">AA<span>7</span><i>.</i></span>
          <span className="brand-caption">DIGITAL STUDIO</span>
        </a>

        <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Asosiy navigatsiya">
          <a href="#home" onClick={closeMenu}>Bosh sahifa</a>
          <a href="#services" onClick={closeMenu}>Xizmatlar</a>
          <a href="#work" onClick={closeMenu}>Loyihalar</a>
          <a href="#about" onClick={closeMenu}>Men haqimda</a>
          <a href="#contact" onClick={closeMenu}>Aloqa</a>
        </nav>

        <div className="header-actions">
          <button className="theme-toggle" onClick={() => setLight(!light)} aria-label="Mavzuni almashtirish">
            <span className="theme-icon">{light ? "☾" : "☼"}</span>
          </button>
          <a className="header-cta" href="#contact">Loyiha boshlash <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-topline">
          <span><i className="live-dot" /> MUSTAQIL DEVELOPER & AI CREATOR</span>
          <span className="hero-index">PORTFOLIO / 2026</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-overline"><span className="overline-line" /> SALOM, MEN ABDURAHMON</p>
            <h1>G‘oyangizga<br /> <span className="gradient-text">raqamli</span> <span className="serif-word">shakl</span><i>.</i></h1>
            <p className="hero-description">
              Men bizneslar va insonlar uchun zamonaviy veb-saytlar, raqamli mahsulotlar va o‘ziga xos web tajribalar yarataman.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Ishlarimni ko‘rish <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Men bilan bog‘lanish <ArrowRight size={16} /></a>
            </div>
            <div className="hero-footnote">
              <span>01 — G‘OYA</span><span className="footnote-line" /><span>02 — DIZAYN</span><span className="footnote-line" /><span>03 — NATIJA</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="AA7 vizual identifikatsiyasi">
            <div className="visual-top"><span>AA7 / DIGITAL EXPERIENCE</span><span>FIG. 001</span></div>
            <div className="visual-grid-lines" />
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-orbit orbit-three" />
            <div className="visual-core">
              <div className="core-glow" />
              <div className="core-symbol">A<span>7</span></div>
              <div className="core-cross">✳</div>
            </div>
            <div className="visual-coordinate coord-one">40° 22&apos; N<br />71° 47&apos; E</div>
            <div className="visual-coordinate coord-two">IDEAS<br />IN MOTION</div>
            <div className="visual-bottom"><span>CREATIVE TECHNOLOGY</span><span className="visual-bottom-mark">✳</span><span>EST. MMXXVI</span></div>
            <div className="floating-chip chip-one"><Code2 size={14} /> WEB DEVELOPMENT</div>
            <div className="floating-chip chip-two"><Sparkles size={14} /> AI CREATIVITY</div>
          </div>
        </div>

        <a href="#services" className="scroll-indicator"><span className="scroll-mouse"><i /></span><span>PASTGA O‘TING</span><ArrowDown size={13} /></a>
      </section>

      <section className="ticker" aria-label="AA7 yo‘nalishlari">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div className="ticker-group" key={i}>
              {["G‘OYALAR", "WEB DEVELOPMENT", "DIZAYN", "AI IJODKORLIK", "RAQAMLI TAJRIBA"].map((word) => (
                <span key={word}>{word}<Asterisk size={19} /></span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="section section-wrap" id="services">
        <div className="section-head" data-reveal>
          <div><p className="section-kicker">01 / XIZMATLAR</p><h2>G‘oyadan <span>natijagacha.</span></h2></div>
          <p className="section-intro">Har bir loyiha — o‘z maqsadi, auditoriyasi va xarakteriga ega. Men ularni bitta puxta raqamli tajribaga birlashtiraman.</p>
        </div>
        <div className="service-grid">
          {services.map(({ n, icon: Icon, title, text }) => (
            <article className="service-card" key={n} data-reveal>
              <div className="service-card-top"><span>{n}</span><Icon size={22} strokeWidth={1.5} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="service-arrow"><ArrowUpRight size={18} /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-wrap">
          <div className="section-head" data-reveal>
            <div><p className="section-kicker">02 / TANLANGAN ISHLAR</p><h2>Portfolio<span className="blue-dot">.</span></h2></div>
            <p className="section-intro">Turli biznes va g‘oyalar uchun yaratilgan veb-loyiha konsepsiyalari. Har bir loyiha alohida tajriba sifatida ishlab chiqiladi.</p>
          </div>

          <div className="work-toolbar" data-reveal>
            <div className="filter-list" role="group" aria-label="Loyihalarni turiga ko‘ra saralash">
              {filters.map((filter) => (
                <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>
                  {filter}
                </button>
              ))}
            </div>
            <span className="project-count">{String(visibleProjects.length).padStart(2, "0")} TA LOYIHA</span>
          </div>

          <div className="project-grid">
            {visibleProjects.map((project, index) => (
              <article className="project-card" key={project.id} data-reveal>
                <div className={`project-visual ${project.visual}`}>
                  <div className="project-visual-noise" />
                  <div className="mock-browser">
                    <div className="mock-browser-bar"><span /><span /><span /><i>{project.title.toLowerCase().replaceAll(" ", "")}.uz</i></div>
                    <div className="mock-browser-content">
                      {project.id === "commerce" && <><div className="mock-shop-nav">NOVA <span>COLLECTION&nbsp;&nbsp; ABOUT&nbsp;&nbsp; BAG ↗</span></div><div className="mock-shop-hero"><small>NEW SEASON / 2026</small><strong>Objects<br /><em>of desire.</em></strong><div className="mock-product-shape" /><b>EXPLORE COLLECTION ↗</b></div></>}
                      {project.id === "atelier" && <><div className="mock-atelier-nav">atelier<span>WORK&nbsp;&nbsp; STUDIO&nbsp;&nbsp; CONTACT</span></div><div className="mock-atelier-hero"><small>INDEPENDENT CREATIVE STUDIO</small><strong>We make<br /><i>meaningful</i><br />things.</strong><div className="atelier-sphere" /></div></>}
                      {project.id === "pulse" && <><div className="mock-dash-head">Overview <span>⌕ &nbsp; ◉ &nbsp; AD</span></div><div className="mock-dash-cards"><i><small>REVENUE</small><b>$24,680</b><em>↗ 12.8%</em></i><i><small>VISITORS</small><b>18,294</b><em>↗ 8.4%</em></i></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div></>}
                      {project.id === "forma" && <><div className="mock-forma-nav">FORMA <span>PROJECTS&nbsp;&nbsp; JOURNAL&nbsp;&nbsp; ↗</span></div><div className="forma-building" /><div className="mock-forma-title">Space for<br /><i>living.</i></div></>}
                      {project.id === "learn" && <><div className="mock-learn-nav">uplift<span>COURSES&nbsp;&nbsp; ABOUT&nbsp;&nbsp; LOGIN</span></div><div className="mock-learn-hero"><small>LEARN WITHOUT LIMITS</small><strong>Build your<br /><i>next skill.</i></strong><div className="learn-cube">U</div></div></>}
                      {project.id === "orbit" && <><div className="mock-orbit-nav">orbit<span>PRODUCT&nbsp;&nbsp; RESEARCH&nbsp;&nbsp; ↗</span></div><div className="orbit-planet" /><div className="mock-orbit-title">Imagine<br /><i>what&apos;s next.</i></div></>}
                    </div>
                  </div>
                  <span className="project-visual-label">AA7 / CONCEPT {project.number}</span>
                </div>
                <div className="project-info">
                  <div className="project-info-top"><span>{project.type}</span><span className="demo-label">{project.status}</span></div>
                  <div className="project-title-row"><h3>{project.title}</h3><span className="project-open"><ArrowUpRight size={19} /></span></div>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
          <div className="work-note"><span className="note-star">✳</span><p>Bu bo‘limdagi ishlar — portfolio uchun tayyorlangan demo konsepsiyalar. Yangi haqiqiy loyihalar bajarilgan sari shu yerda namoyish etiladi.</p></div>
        </div>
      </section>

      <section className="section section-wrap about-section" id="about">
        <div className="section-head" data-reveal>
          <div><p className="section-kicker">03 / MEN HAQIMDA</p><h2>Texnologiya va<br /><span>tasavvur kesishgan joy.</span></h2></div>
          <div className="about-aside"><span className="about-index">AA7 — 2026</span><p>Men uchun yaxshi sayt — shunchaki chiroyli sahifa emas. U foydalanuvchiga qulay, biznesga foydali va esda qoladigan tajriba bo‘lishi kerak.</p></div>
        </div>

        <div className="about-lower">
          <div className="about-monogram" data-reveal><span>AA</span><b>7</b><i>.</i><small>ADHAMOV<br />ABDURAHMON</small></div>
          <div className="about-details" data-reveal>
            <p className="about-lead">Men — Adhamov Abdurahmon. Web development va AI ijodkorligi yo‘nalishida o‘rganaman, tajriba qilaman va raqamli loyihalar yarataman.</p>
            <p className="about-body">AA7 — mening shaxsiy raqamli makonim. Bu yerda men yaratgan ishlar, yangi tajribalar va kelajakdagi loyihalar jamlanadi. Maqsadim — murakkab g‘oyalarni sodda, chiroyli va ishlaydigan mahsulotlarga aylantirish.</p>
            <div className="stack-block"><span className="stack-title">FOYDALANADIGAN TEXNOLOGIYALAR</span><div className="stack-list">{stack.map((item) => <span key={item}>{item}</span>)}</div></div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="section-wrap">
          <div className="section-head" data-reveal>
            <div><p className="section-kicker">04 / ISH JARAYONI</p><h2>Qanday <span>ishlaymiz?</span></h2></div>
            <p className="section-intro">Aniq reja, ochiq muloqot va bosqichma-bosqich natija. Buyurtma jarayoni tushunarli va tartibli bo‘ladi.</p>
          </div>
          <div className="process-grid">
            {[
              ["01", "Suhbat", "Sizning g‘oyangiz, maqsadingiz va talablaringizni tushunib olamiz."],
              ["02", "Rejalash", "Sayt tuzilmasi, sahifalar va kerakli funksiyalarni belgilaymiz."],
              ["03", "Dizayn va kod", "Interfeysni ishlab chiqamiz va saytni dasturlaymiz."],
              ["04", "Topshirish", "Tekshiruvdan o‘tkazamiz va tayyor loyihani taqdim etamiz."]
            ].map(([n, title, text]) => (
              <article className="process-step" key={n} data-reveal>
                <span className="process-number">{n}</span><div className="process-line" /><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-orb" aria-hidden="true"><div className="contact-orb-inner">AA<span>7</span></div></div>
        <div className="contact-content" data-reveal>
          <p className="section-kicker">05 / ALOQA</p>
          <h2>Keyingi yaxshi<br /><span>g‘oya sizniki.</span></h2>
          <p className="contact-text">Loyihangiz bormi? Keling, uni birgalikda raqamli haqiqatga aylantiramiz.</p>
          <div className="contact-actions">
            <button className="button button-primary" onClick={copyEmail}>{copied ? <Check size={17} /> : <Mail size={17} />}{copied ? "Email nusxalandi" : "Emailni nusxalash"}</button>
            <a className="button button-ghost" href="https://t.me/AA7_dev" target="_blank" rel="noreferrer"><Send size={16} /> Telegram</a>
          </div>
          <p className="contact-hint">Email manzili: hello@aa7.uz — ishga tushirishdan oldin o‘zingning haqiqiy emailing bilan almashtir.</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top section-wrap">
          <a href="#home" className="brand footer-brand"><span className="brand-mark">AA<span>7</span><i>.</i></span><span className="brand-caption">DIGITAL STUDIO</span></a>
          <p>G‘oyadan — raqamli tajribagacha.</p>
          <a className="back-top" href="#home">YUQORIGA <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-bottom section-wrap"><span>© 2026 AA7 / ADHAMOV ABDURAHMON</span><span>O‘ZBEKISTON · DIGITAL CREATION</span><span>MAQSAD BILAN YARATILDI <span className="footer-star">✳</span></span></div>
      </footer>
    </main>
  );
}
