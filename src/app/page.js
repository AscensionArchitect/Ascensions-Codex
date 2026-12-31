"use client";
import { useState, useEffect } from "react";

// =====================================================
// THE ARCHITECT CODEX - V2
// A living library: books, guides, community, research, and search.
// Single-file preview. All content lives in the DATA block below -
// add a book/guide/article = add one object. The pages build themselves.
// =====================================================

// ---------- BRAND / LINKS ----------
const BRAND = "The Architect Codex";
const AUTHOR = "Ascension Architect";
const TAGLINE = "A living library exploring consciousness, reality, meaning, and the unknown.";
const DISCORD_INVITE = "NMbRcZ2Peu";
const DISCORD_URL = `https://discord.gg/${DISCORD_INVITE}`;
const BMC_URL = "https://buymeacoffee.com/contactasc1";
const CONTACT_EMAIL = "Contact.ascensionarchitect@gmail.com";
const DOORWAYS_AMAZON_URL = "https://www.amazon.com/dp/B0HL1BCB71";

// MailerLite signup configuration.
const MAILERLITE = {
  account: "1878423",
  formId: "y1MQhA",
};

const AUTHOR_PHOTO = "/codex-art/author.jpg";

// ---------- CATEGORIES (the spine of the Library) ----------
const CATEGORIES = [
  { id: "consciousness", name: "Consciousness", blurb: "Awareness, mind, and the felt edge of being." },
  { id: "reality", name: "Reality", blurb: "What is actually here, and how we know it." },
  { id: "time", name: "Time", blurb: "Natural time, cycles, and synchronicity." },
  { id: "death", name: "Death", blurb: "Endings, thresholds, and what crosses them." },
  { id: "identity", name: "Identity", blurb: "The self before and after the shift." },
  { id: "intelligence", name: "Intelligence", blurb: "Pattern, signal, and emergent mind." },
  { id: "civilization", name: "Civilization", blurb: "Where the species is going, and why." },
  { id: "meaning", name: "Meaning", blurb: "The questions underneath the questions." },
  { id: "mystery", name: "Mystery", blurb: "The honest unknown, kept honest." },
  { id: "inquiry", name: "Personal Inquiry", blurb: "Practices for looking directly." },
];

// ---------- BOOKS (each one is an ecosystem) ----------
const BOOKS = [
  {
    slug: "awareness",
    image: "/codex-art/awareness.jpg",
    title: "Awareness: The Architecture of Reality",
    seal: "I",
    cover: ["#1a1410", "#0b0a09"],
    tagline: "The book that wrote itself after I died.",
    description:
      "Inspired by a near-death experience, explore consciousness, identity, ego and our relationship to existence through personal reflections, meditations and journaling.",
    status: "available",
    price: "Free",
    isFree: true,
    retailer: "Direct",
    url: "https://ascensionarchitect.gumroad.com/l/xssyqq",
    categories: ["consciousness", "reality", "identity"],
    companions: [
      { type: "Guide", title: "The Post-Awakening Integration Toolkit", url: "https://ascensionarchitect.gumroad.com/l/fblhz" },
      { type: "Workbook", title: "Awareness Workbook", url: null },
      { type: "Journal", title: "Awareness Journal", url: null },
    ],
    relatedGuides: ["if-different", "toolkit"],
    relatedArticles: ["after-nde", "identity-after"],
  },
  {
    slug: "doorways",
    image: "/codex-art/doorways.jpg",
    title: "The Doorways",
    seal: "II",
    cover: ["#101615", "#0b0a09"],
    tagline: "The real map, not the seven days to astral flight version.",
    description:
      "A practical field guide to out-of-body experience, astral projection, remote viewing, Hemi-Sync, and the Monroe Focus States. No seven-day promises. No mystical fog. Just the framework, the practices, and what I learned by actually doing the work.",
    status: "available",
    price: "On Amazon",
    isFree: false,
    retailer: "Amazon",
    url: DOORWAYS_AMAZON_URL,
    categories: ["consciousness", "mystery", "inquiry"],
    companions: [
      { type: "Workbook", title: "Doorways Field Workbook", url: null },
      { type: "Journal", title: "Focus States Journal", url: null },
    ],
    relatedGuides: ["mapping-focus-levels"],
    relatedArticles: ["map-territory"],
  },
  {
    slug: "big-questions",
    image: "/codex-art/big-questions.jpg",
    title: "The Big Questions",
    seal: "III",
    cover: ["#16100f", "#0b0a09"],
    tagline: "The ones that don't let go.",
    description:
      "What are we, what is reality, and what happens when we die? Explore consciousness, time, identity and the unknown through philosophy and scientific inquiry.",
    status: "available",
    price: "Free",
    isFree: true,
    retailer: "Direct",
    url: "https://ascensionarchitect.gumroad.com/l/jwgnqi",
    categories: ["meaning", "death", "reality", "civilization"],
    companions: [
      { type: "Workbook", title: "Big Questions Workbook", url: null },
      { type: "Journal", title: "Big Questions Journal", url: null },
    ],
    relatedGuides: [],
    relatedArticles: ["map-territory", "after-nde"],
  },
  {
    slug: "the-shift",
    image: "/codex-art/the-shift.jpg",
    title: "The Shift: Where Is Humanity Headed?",
    seal: "IV",
    cover: ["#141311", "#d8cdbb"],
    tagline: "The future isn't arriving. We're building it.",
    description:
      "From ancient prophecies to artificial intelligence, explore humanity’s transformation into a planetary force and what our increasingly connected world could become.",
    status: "available",
    price: "Free",
    isFree: true,
    retailer: "Direct",
    url: "https://ascensionarchitect.gumroad.com/l/uweri",
    categories: ["civilization", "consciousness", "intelligence", "reality"],
    companions: [],
    relatedGuides: [],
    relatedArticles: ["map-territory"],
  },
];

// ---------- GUIDES & RESOURCES ----------
const GUIDES = [
  {
    slug: "mapping-focus-levels",
    title: "Mapping the Focus Levels",
    image: "/mapping-the-focus-levels.jpg",
    kind: "Guide",
    format: "Free digital guide",
    description: "An independent guide to Robert Monroe’s Focus levels, with practical exercises, a twelve-week practice program, guided session scripts and journaling for grounded exploration.",
    url: "https://ascensionarchitect.gumroad.com/l/ycmau",
    categories: ["consciousness", "inquiry"],
    book: "doorways",
  },
  {
    slug: "if-different",
    title: "If Things Feel Different and You Can't Explain Why",
    image: "/codex-art/if-things-feel-different.jpg",
    kind: "Guide",
    format: "PDF · Start here",
    description: "A short, grounded guide for people whose inner world shifted quietly and nothing replaced it yet.",
    url: "https://ascensionarchitect.gumroad.com/l/nootx",
    categories: ["inquiry", "identity"],
  },
  {
    slug: "toolkit",
    image: "/codex-art/toolkit.jpg",
    title: "The Post-Awakening Integration Toolkit",
    kind: "Guide",
    format: "PDF · 7-pillar system",
    description: "A complete system for navigating the aftershocks of awakening, integrating a new identity, and embodying the shift.",
    url: "https://ascensionarchitect.gumroad.com/l/fblhz",
    categories: ["identity", "inquiry"],
    book: "awareness",
  },
  {
    slug: "activation-1320",
    image: "/codex-art/activation-1320.jpg",
    title: "The 13:20 Activation Guide",
    kind: "Guide",
    format: "PDF · 7-day protocol",
    description: "The 7-day protocol I used to shift from chaos to synchronicity after 2019.",
    url: "https://ascensionarchitect.gumroad.com/l/qkzksa",
    categories: ["time", "inquiry"],
  },
  {
    slug: "god-talks",
    image: "/codex-art/god-talks.jpg",
    title: "God Talks, You Forgot How To Listen",
    kind: "Guide",
    format: "PDF · The 7 Languages",
    description: "Learn to recognize the seven languages of divine communication: synchronicity, intuition, dreams, people, nature, the body, and direct downloads.",
    url: "https://ascensionarchitect.gumroad.com/l/zdbrm",
    categories: ["meaning", "mystery"],
  },
  {
    slug: "13-moon",
    image: "/codex-art/13-moon.jpg",
    title: "13 Moon Calendar & Synchronicity Tracker 2026–2027",
    kind: "Resource",
    format: "PDF · 221 pages",
    description: "A free 13 Moon Calendar with a daily synchronicity tracker for reflecting on time, patterns, and personal experience.",
    url: "https://ascensionarchitect.gumroad.com/l/xiuhbg",
    categories: ["time"],
  },
  {
    slug: "hard-problem",
    cover: "/codex-art/hard-problem.jpg",
    title: "The Hard Problem: A Field Guide to the Question No One Can Answer",
    kind: "Guide",
    format: "Guide · PDF",
    description: "Why subjective experience remains the one question science cannot dissolve, and what the honest attempts have actually found.",
    url: "https://ascensionarchitect.gumroad.com/l/arhvsd",
    categories: ["consciousness", "mystery"],
    book: "big-questions",
  },
  {
    slug: "death-evidence",
    cover: "/codex-art/death-evidence.jpg",
    title: "Death: What the Evidence Actually Shows",
    kind: "Guide",
    format: "Guide · PDF",
    description: "A clear eyed look at what the research on death and near-death experience really shows, and what it does not.",
    url: "https://ascensionarchitect.gumroad.com/l/rtfoii",
    categories: ["death", "mystery"],
    book: "big-questions",
  },
  {
    slug: "constructed-self",
    cover: "/codex-art/constructed-self.jpg",
    title: "The Constructed Self: What You Are When the Story Stops",
    kind: "Guide",
    format: "Guide · PDF",
    description: "The self as a process rather than a thing, and what remains when the story you tell about yourself goes quiet.",
    url: "https://ascensionarchitect.gumroad.com/l/gymuvy",
    categories: ["identity", "consciousness"],
    book: "big-questions",
  },
  {
    slug: "reality-physics",
    cover: "/codex-art/reality-physics.jpg",
    title: "Reality Is Not What It Seems: What a Hundred Years of Physics Has Quietly Told Us",
    kind: "Guide",
    format: "Guide · PDF",
    description: "What a century of physics has quietly revealed about the nature of reality, in plain language.",
    url: "https://ascensionarchitect.gumroad.com/l/vjfjry",
    categories: ["reality", "mystery"],
    book: "big-questions",
  },
  {
    slug: "remote-viewing",
    cover: "/codex-art/remote-viewing.jpg",
    title: "Remote Viewing: The Discipline of Non-Local Perception",
    kind: "Guide",
    format: "Guide · PDF",
    description: "The discipline of perceiving at a distance, treated as a trainable skill rather than a parlor trick.",
    url: "https://ascensionarchitect.gumroad.com/l/vczexh",
    categories: ["consciousness", "mystery", "inquiry"],
    book: "doorways",
  },
  {
    slug: "astral-travel",
    cover: "/codex-art/astral-travel.jpg",
    title: "Astral Travel: The Territory Beyond the Body",
    kind: "Guide",
    format: "Guide · PDF",
    description: "A practitioner's account of the territory beyond the body, and how to move through it with your wits intact.",
    url: "https://ascensionarchitect.gumroad.com/l/gohhzv",
    categories: ["consciousness", "mystery"],
    book: "doorways",
  },
  {
    slug: "focus-27",
    cover: "/codex-art/focus-27.jpg",
    title: "Focus 27: The Reception Center and What Practitioners Find There",
    kind: "Guide",
    format: "Guide · PDF",
    description: "Inside the Reception Center of Monroe's map: what practitioners report finding there, and how to reach it.",
    url: "https://ascensionarchitect.gumroad.com/l/adfeho",
    categories: ["consciousness", "mystery", "inquiry"],
    book: "doorways",
  },
  {
    slug: "iuoc-campbell",
    cover: "/codex-art/iuoc-campbell.jpg",
    title: "IUOC and the Larger Consciousness System: Thomas Campbell's Map of What We Are",
    kind: "Guide",
    format: "Guide · PDF",
    description: "Thomas Campbell's model of consciousness as information, and what it suggests we actually are.",
    url: "https://ascensionarchitect.gumroad.com/l/myhemz",
    categories: ["consciousness", "intelligence", "reality"],
    book: "doorways",
  },
];

// ---------- ARTICLES / RESEARCH NOTES (set published: true when an essay is real) ----------
const ARTICLES = [
  {
    slug: "after-nde",
    title: "What Actually Changes After a Near Death Experience",
    kind: "Research Note",
    published: false,
    categories: ["consciousness", "death", "identity"],
    excerpt: "The clichés sell the light at the end of the tunnel. The real shift is quieter, stranger, and harder to live with.",
    body: [
      "Most accounts stop at the threshold. The tunnel, the light, the return. What rarely gets described is the long tail, the months afterward when the world looks the same and you do not.",
      "A plain language inventory of what shifts: the relationship to fear, the collapse of certain ambitions, the strange new patience, and the parts that do not come back.",
    ],
  },
  {
    slug: "natural-time",
    title: "Living in Natural Time: A Primer on 13:20",
    kind: "Article",
    published: false,
    categories: ["time", "inquiry"],
    excerpt: "Why the calendar you live by quietly shapes the kind of mind you have.",
    body: [
      "The 12:60 frequency, twelve months and sixty minutes, is so familiar it feels like physics. It is not. It is an agreement.",
      "A walk through the 13:20 frequency as an alternate timing standard, and what changes when you track your days by it.",
    ],
  },
  {
    slug: "map-territory",
    title: "The Map Is Not the Territory: Reading Synchronicity Without Fooling Yourself",
    kind: "Research Note",
    published: false,
    categories: ["mystery", "meaning", "reality"],
    excerpt: "How to take synchronicity seriously and stay honest at the same time.",
    body: [
      "The fastest way to lose the thread is to either dismiss every coincidence or worship all of them. Both are lazy.",
      "A working discipline: how to notice pattern, hold it lightly, test it, and let the honest unknown stay unknown.",
    ],
  },
  {
    slug: "identity-after",
    title: "Identity After the Shift",
    kind: "Article",
    published: false,
    categories: ["identity", "inquiry"],
    excerpt: "Who are you when the person you were built your whole life around stops fitting?",
    body: [
      "Integration is not going back to normal. It is building a self that can hold what happened without being defined only by it.",
      "The practical work of reassembling an identity after a rupture, without bypassing, and without performing.",
    ],
  },
];

const LIVE_ARTICLES = ARTICLES.filter((a) => a.published);

// ---------- COLLECTIONS ----------
const COLLECTIONS = [
  { slug: "awareness", name: "Awareness Collection", book: "awareness", items: ["Book", "Workbook", "Journal"] },
  { slug: "doorways", name: "Doorways Collection", book: "doorways", items: ["Book", "Workbook", "Journal"] },
  { slug: "big-questions", name: "Big Questions Collection", book: "big-questions", items: ["Book", "Workbook", "Journal"] },
];

const SOCIALS = [
  { name: "Instagram", handle: "@ascension_architect", url: "https://www.instagram.com/ascension_architect", icon: "IG" },
  { name: "TikTok", handle: "@the.ascension.arc", url: "https://www.tiktok.com/@the.ascension.arc", icon: "TT" },
  { name: "YouTube", handle: "@theascensionarchitect", url: "https://youtube.com/@theascensionarchitect", icon: "YT" },
  { name: "Facebook", handle: "Ascension Architect", url: "https://www.facebook.com/profile.php?id=61581511754283", icon: "FB" },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "books", label: "Books" },
  { id: "community", label: "Community" },
  { id: "library", label: "Library" },
  { id: "privacy", label: "Privacy" },
];

// ---------- helpers ----------
const findBook = (slug) => BOOKS.find((b) => b.slug === slug);
const findGuide = (slug) => GUIDES.find((g) => g.slug === slug);
const findArticle = (slug) => LIVE_ARTICLES.find((a) => a.slug === slug);
const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;

// ---------- shareable hash routing ----------
const routeFromHash = () => {
  if (typeof window === "undefined") return { page: "home", param: null };
  const raw = (window.location.hash || "").replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  if (!parts.length) return { page: "home", param: null };
  const page = parts[0];
  const param = parts[1] ? decodeURIComponent(parts[1]) : null;
  const allowed = new Set(["home","about","books","book","community","library","category","guide","article","privacy","search"]);
  return allowed.has(page) ? { page, param } : { page: "home", param: null };
};

const hashForRoute = (page, param = null) => {
  if (page === "home") return "#/";
  return `#/${page}${param ? `/${encodeURIComponent(param)}` : ""}`;
};

// =====================================================
// SMALL COMPONENTS
// =====================================================

function Seal({ size = 64 }) {
  const cx = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
      <circle cx={cx} cy={cx} r={size * 0.46} fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.5" />
      <circle cx={cx} cy={cx} r={size * 0.34} fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.35" />
      <polygon
        points={Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3 - Math.PI / 2;
          const r = size * 0.34;
          return `${cx + Math.cos(a) * r},${cx + Math.sin(a) * r}`;
        }).join(" ")}
        fill="none"
        stroke="var(--gold)"
        strokeWidth="0.6"
        opacity="0.55"
      />
      <circle cx={cx} cy={cx} r="2.2" fill="var(--gold)" />
    </svg>
  );
}

function BookCover({ book, w = 150 }) {
  if (book.image) {
    return (
      <img
        className="coverArt"
        src={book.image}
        loading="lazy"
        alt={book.title}
        style={{ width: w, height: "auto", display: "block", border: "1px solid var(--line)", boxShadow: "0 18px 40px -22px rgba(23,38,55,.32)", flexShrink: 0 }}
      />
    );
  }
  const h = w * 1.5;
  return (
    <div
      className="coverArt"
      style={{
        width: w,
        height: h,
        background: `linear-gradient(155deg, ${book.cover[0]}, ${book.cover[1]})`,
        border: "1px solid var(--line)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: w * 0.11,
        flexShrink: 0,
        boxShadow: "0 18px 40px -22px rgba(23,38,55,.32)",
      }}
    >
      <div style={{ position: "absolute", inset: 6, border: "1px solid var(--lineSoft)", pointerEvents: "none" }} />
      <div style={{ fontFamily: "var(--mono)", fontSize: w * 0.05, letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>
        Codex · {book.seal}
      </div>
      <div>
        <div style={{ fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 400, fontSize: w * 0.12, lineHeight: 1.15, color: "var(--ink)" }}>
          {book.title.split(":")[0]}
        </div>
        <div style={{ width: w * 0.22, height: 1, background: "var(--gold)", margin: `${w * 0.06}px 0`, opacity: 0.6 }} />
        <div style={{ fontFamily: "var(--mono)", fontSize: w * 0.045, letterSpacing: "0.25em", color: "var(--inkFaint)", textTransform: "uppercase" }}>
          {AUTHOR}
        </div>
      </div>
    </div>
  );
}

function EmailCapture({ heading = "Join the Codex", compact = false }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = async () => {
    if (!email || !email.includes("@")) return;
    // Posts to the secure /api/subscribe route once deployed. Harmless no-op in preview.
    try {
      await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    } catch (e) {}
    setDone(true);
  };
  return (
    <div style={{ ...styles.emailBox, ...(compact ? { padding: "28px 24px" } : {}) }}>
      <div style={styles.sectionEyebrow}>{compact ? "The Codex Letter" : "Owned · Not Borrowed"}</div>
      <h3 style={{ ...styles.emailHeading, fontSize: compact ? 26 : 32 }}>{heading}</h3>
      {!compact && (
        <p style={styles.emailSub}>
          New books, new guides, research notes, early releases, and library updates. Sent when there is something real to send. No noise.
        </p>
      )}
      {done ? (
        <div style={styles.emailDone}>✦ You're in. Watch your inbox for the welcome note.</div>
      ) : (
        <div style={styles.emailRow}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="your@email.com"
            style={styles.emailInput}
          />
          <button onClick={submit} style={styles.emailBtn} className="emailBtnHover">
            Join
          </button>
        </div>
      )}
    </div>
  );
}

function EntryModal({ onClose }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = async () => {
    if (!email || !email.includes("@")) return;
    try {
      await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    } catch (e) {}
    setDone(true);
    setTimeout(onClose, 1500);
  };
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div style={styles.modalOverlay} className="modalOverlay" onClick={onClose}>
      <div style={styles.modalCard} className="modalCard" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}><Seal size={46} /></div>
        <div style={styles.modalEyebrow}>The Architect Codex</div>
        <h2 style={styles.modalTitle}>Enter The Codex</h2>
        {done ? (
          <div style={styles.modalDone}>✦ You are in. Watch your inbox.</div>
        ) : (
          <>
            <p style={styles.modalSub}>Join the private Codex list for new books, guides, research notes, and library updates.</p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="your@email.com"
              style={styles.modalInput}
            />
            <button onClick={submit} style={styles.modalBtn} className="btnPrimaryHover">Enter The Codex</button>
            <button onClick={onClose} style={styles.modalSkip} className="modalSkipHover">Continue Without Joining</button>
          </>
        )}
      </div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub }) {
  return (
    <div style={styles.sectionHeader}>
      <div style={styles.sectionEyebrow}>{eyebrow}</div>
      <h2 style={styles.sectionTitle}>{title}</h2>
      {sub && <p style={styles.sectionSubtitle}>{sub}</p>}
    </div>
  );
}

function ResourceRow({ item, onOpen }) {
  return (
    <button type="button" onClick={onOpen} style={styles.resRow} className="resRowHover resourceButton">
      {(item.cover || item.image) && <img src={item.cover || item.image} alt="" loading="lazy" className="resourceThumbnail" />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={styles.resKind} className="resourceLabel">{item.url?.startsWith("https://ascensionarchitect.gumroad.com/") ? "Free · " + item.kind : item.kind}</div>
        <div style={styles.resTitle}>{item.title}</div>
        <div style={styles.resDesc}>{item.excerpt || item.description}</div>
      </div>
      <div style={styles.resArrow} className="resArrow" aria-hidden="true">→</div>
    </button>
  );
}

// =====================================================
// PAGES
// =====================================================

function Home({ go }) {
  return (
    <>
      <section className="editorialHero" aria-labelledby="home-heading">
        <div className="editorialHeroCopy">
          <div className="editorialKicker"><span className="editorialSeal"><Seal size={36} /></span><span>THE ASCENSION ARCHITECT<br /><span className="kickerSub">Consciousness · Philosophy · Practice</span></span></div>
          <h1 id="home-heading" className="editorialHeroTitle">Awakening the world.<br /><em>One soul at a time.</em></h1>
        </div>
        <div className="editorialHeroActionPanel">
          <p className="editorialHeroLede">Explore consciousness, learn meditation with me, read my free books, and connect with people asking the same big questions.</p>
          <div className="editorialActions">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="editorialPrimary">Join The Architect’s Circle <span aria-hidden="true">↗</span></a>
            <a href="https://ascensionarchitect.gumroad.com/l/xssyqq" target="_blank" rel="noopener noreferrer" className="editorialSecondary">Get Awareness free <span aria-hidden="true">→</span></a>
          </div>
          <div className="editorialTrust">Always free to join · No membership required</div>
        </div>
      </section>

      <section style={styles.section} aria-label="Free books and guides">
        <div className="editorialSectionHead">
          <div>
            <div className="editorialSectionKicker">01 / THE FREE LIBRARY</div>
            <h2 className="editorialSectionTitle">Start with a question.</h2>
            <p>Free books &amp; guides. Enter $0 on Gumroad; paying more is always optional.</p>
          </div>
          <a className="editorialSectionLink" href="#/library" onClick={e => { e.preventDefault(); go("library"); }}>Explore the library <span aria-hidden="true">↗</span></a>
        </div>
        <div className="freeBookGrid">
          {[...BOOKS.filter(b => b.isFree), findGuide("mapping-focus-levels")].map(b => (
            <a key={b.slug} href={b.url} target="_blank" rel="noopener noreferrer" className="freeBookLink">
              <BookCover book={b} w={125} />
              <span style={styles.bookCardTitle}>{b.title.split(":")[0]}</span>
              <span className="freeBookDescription">{b.description}</span>
              <span className="editorialDownload" style={{marginTop:"auto"}}>Download free <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
        <a href="https://ascensionarchitect.gumroad.com/l/nootx" target="_blank" rel="noopener noreferrer" className="mediaFeature guideFeature">
          <img src="/codex-art/if-things-feel-different.jpg" alt="If Things Feel Different and You Can't Explain Why — guide cover" loading="lazy" width="750" height="500" className="mediaFeatureImage guideFeatureImage" />
          <div className="mediaFeatureCopy">
            <div style={styles.sectionEyebrow}>Free guide · Start here</div>
            <h3 className="mediaFeatureTitle">If Things Feel Different and You Can't Explain Why</h3>
            <p className="mediaFeatureDescription">{findGuide("if-different").description}</p>
            <span style={styles.btnPrimary} className="mediaFeatureCta">Download free →</span>
          </div>
        </a>
      </section>

      <section style={styles.section}>
        <div style={styles.amazonFeature} className="amazonFeature">
          <div style={styles.amazonFeatureCover} className="amazonFeatureCover">
            <BookCover book={findBook("doorways")} w={190} />
          </div>
          <div style={styles.amazonFeatureCopy} className="amazonFeatureCopy">
            <div style={styles.sectionEyebrow} className="amazonFeatureEyebrow">Bestselling book</div>
            <h2 style={{ ...styles.sectionTitle, textAlign: "left" }} className="amazonFeatureTitle">The Doorways</h2>
            <p style={styles.amazonFeatureLede} className="amazonFeatureLede">A practical field guide to out-of-body experience, astral projection, remote viewing, Hemi-Sync, and the Monroe Focus States. Built for people who want the map, the practice, and the hard-earned details without the mystical fog.</p>
            <div style={styles.amazonPriceRow} className="amazonPriceRow">
              <span style={styles.amazonEdition}>Kindle · Paperback · Hardcover</span>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }} className="amazonActions">
              <a href={DOORWAYS_AMAZON_URL} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary} className="btnPrimaryHover amazonPrimaryCta">View The Doorways on Amazon</a>
              <button onClick={() => go("book", "doorways")} style={styles.btnGhost} className="btnGhostHover amazonSecondaryCta">What’s Inside</button>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <a href="https://youtube.com/@theascensionarchitect" target="_blank" rel="noopener noreferrer" className="mediaFeature youtubeFeature">
          <div className="youtubeFeatureArt">
            <img src="/codex-art/youtube-channel.jpg" alt="The Ascension Architect YouTube channel profile" loading="lazy" width="600" height="600" className="mediaFeatureImage youtubeFeatureImage" />
            <span className="youtubeBadge" aria-hidden="true"><svg viewBox="0 0 36 25" width="36" height="25"><rect x="0" y="0" width="36" height="25" rx="6" fill="#F03"/><path d="M15 7l10 5.5L15 18z" fill="#fff"/></svg></span>
          </div>
          <div className="mediaFeatureCopy">
            <div style={styles.sectionEyebrow}>Watch The Architect</div>
            <h2 className="mediaFeatureTitle">Long-form exploration on YouTube</h2>
            <p className="mediaFeatureDescription">NDEs, Hemi-Sync, Focus States, astral projection, consciousness, and the experiments behind the books. Taught in full, not squeezed into thirty seconds.</p>
            <span style={styles.btnPrimary} className="mediaFeatureCta">Watch on YouTube →</span>
          </div>
        </a>
      </section>

      <section style={styles.section}>
        <div style={styles.aboutHome}>
          <img src={AUTHOR_PHOTO} alt="Ascension Architect" style={styles.aboutHomePhoto} />
          <div style={{ flex: 1 }}>
            <div style={styles.sectionEyebrow}>About The Architect</div>
            <h2 style={{ ...styles.sectionTitle, textAlign: "left" }}>Experience first. Interpretation second.</h2>
            <p style={{ ...styles.sectionSubtitle, textAlign: "left", margin: "14px 0 0", maxWidth: 620 }}>The Architect Codex grew out of a near-death experience in 2019 and years spent studying consciousness, testing practices, writing, and trying to separate what I experienced from what I merely believe about it.</p>
            <button onClick={() => go("about")} style={{ ...styles.btnGhost, marginTop: 24 }} className="btnGhostHover">Read My Story</button>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <SectionHeader eyebrow="The Living Community" title="The Architect’s Circle" sub="A free space where I teach meditation, share consciousness practices, and bring people together to talk, learn, share stories, or simply hang out. You don’t have to believe what I believe to belong." />
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" style={styles.discordCard} className="discordHover">
          <div>
            <div style={styles.discordTitle}>The Architect’s Circle</div>
            <div style={styles.discordSub}>Free community · Meditation · Discussion · Connection</div>
          </div>
          <div style={styles.discordCta}>Join the free community →</div>
        </a>
      </section>


      <section style={styles.section}>
        <SectionHeader eyebrow="If It Moves You" title="Support the work" sub="If the Codex has helped you think deeper, explore further, or ask better questions, you can help keep the work moving." />
        <div style={{ textAlign: "center" }}>
          <a href={BMC_URL} target="_blank" rel="noopener noreferrer" style={styles.supportBtn} className="btnGhostHover">
            <span style={{ fontSize: 18 }}>☕</span>
            <span>Buy me a coffee</span>
          </a>
        </div>
      </section>
    </>
  );
}

function Books({ go }) {
  return (
    <section style={styles.section}>
      <SectionHeader eyebrow="The Works" title="Books" sub="Start with the question that will not leave you alone. Each book opens into its own set of ideas, practices, and companion work." />
      <div style={styles.bookGrid}>
        {BOOKS.map((b) => (
          <div key={b.slug} onClick={() => go("book", b.slug)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go("book", b.slug); } }} role="button" tabIndex={0} style={styles.bookCard} className="bookCardHover">
            <BookCover book={b} w={150} />
            <div style={{ marginTop: 18 }}>
              <div style={styles.bookCardLabel}>{b.status === "coming" ? "Forthcoming" : b.price}</div>
              <div style={styles.bookCardTitle}>{b.title.split(":")[0]}</div>
              <div style={styles.bookCardTag}>{b.tagline}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function BookDetail({ slug, go }) {
  const b = findBook(slug);
  if (!b) return null;
  const companionGuides = GUIDES.filter((g) => g.book === b.slug);
  return (
    <section style={styles.section}>
      <button onClick={() => go("books")} style={styles.backLink} className="backHover">← All books</button>
      <div style={styles.bookHead}>
        <BookCover book={b} w={200} />
        <div style={{ flex: 1, minWidth: 260 }}>
          <div style={styles.sectionEyebrow}>{b.status === "coming" ? "Forthcoming" : b.retailer === "Amazon" ? "Available now on Amazon" : "Available now"}</div>
          <h1 style={{ ...styles.bookHeadTitle, textAlign: "left", overflowWrap: "anywhere" }}>{b.title}</h1>
          <p style={styles.bookHeadTag}>{b.tagline}</p>
          <p style={styles.bookHeadDesc}>{b.description}</p>
          <div style={styles.bookActions}>
            {b.status === "available" ? (
              <a href={b.url} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary} className="btnPrimaryHover">{b.isFree ? "Download free" : "View on Amazon"}</a>
            ) : (
              <span style={{ ...styles.btnGhost, opacity: 0.6, cursor: "default" }}>Coming soon</span>
            )}
          </div>
          {b.status === "available" && <div style={styles.pwyw}>{b.isFree ? "Enter $0 on Gumroad. Paying more is optional." : "Kindle · Paperback · Hardcover on Amazon"}</div>}
          <div style={styles.bookCats}>
            {b.categories.map((c) => (
              <span key={c} style={styles.catChip}>{catName(c)}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={styles.eco}>
        {companionGuides.length > 0 && (
          <div style={styles.ecoCol}>
            <div style={styles.ecoHead}>Companion Works</div>
            {companionGuides.map((g) => (
              <div key={g.slug} onClick={() => go("guide", g.slug)} style={styles.ecoItem} className="ecoItemHover">
                <span style={styles.ecoType}>{g.kind}</span>
                <span style={styles.ecoName}>{g.title}</span>
              </div>
            ))}
          </div>
        )}

      </div>

    </section>
  );
}

function Library({ go }) {
  return (
    <section style={styles.section}>
      <SectionHeader eyebrow="Books & Guides" title="The Library" sub="Explore the books and free guides. All Gumroad downloads are available at $0." />

      <div style={styles.subHead}>Books</div>
      <div style={styles.bookGridSmall}>
        {BOOKS.map((b) => (
          <div key={b.slug} onClick={() => go("book", b.slug)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go("book", b.slug); } }} role="button" tabIndex={0} style={styles.bookCard} className="bookCardHover">
            <BookCover book={b} w={120} />
            <div style={{ ...styles.bookCardTitle, fontSize: 17, marginTop: 14 }}>{b.title.split(":")[0]}</div>
            <div style={{ ...styles.bookCardLabel, marginTop: 7, marginBottom: 0 }}>{b.price}</div>
          </div>
        ))}
      </div>

      <div style={styles.subHead}>Free Guides & Resources</div>
      <div style={styles.resList}>
        {GUIDES.map((g) => <ResourceRow key={g.slug} item={g} onOpen={() => go("guide", g.slug)} />)}
      </div>

      {LIVE_ARTICLES.length > 0 && (
        <>
          <div style={styles.subHead}>Articles & Research Notes</div>
          <div style={styles.resList}>
            {LIVE_ARTICLES.map((a) => <ResourceRow key={a.slug} item={a} onOpen={() => go("article", a.slug)} />)}
          </div>
        </>
      )}
    </section>
  );
}

function Category({ id, go }) {
  const cat = CATEGORIES.find((c) => c.id === id);
  const books = BOOKS.filter((b) => b.categories.includes(id));
  const guides = GUIDES.filter((g) => g.categories.includes(id));
  const articles = LIVE_ARTICLES.filter((a) => a.categories.includes(id));
  return (
    <section style={styles.section}>
      <button onClick={() => go("library")} style={styles.backLink} className="backHover">← The Library</button>
      <SectionHeader eyebrow="Library Category" title={cat ? cat.name : id} sub={cat ? cat.blurb : ""} />

      {books.length > 0 && (
        <>
          <div style={styles.subHead}>Books</div>
          <div style={styles.bookGridSmall}>
            {books.map((b) => (
              <div key={b.slug} onClick={() => go("book", b.slug)} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go("book", b.slug); } }} role="button" tabIndex={0} style={styles.bookCard} className="bookCardHover">
                <BookCover book={b} w={120} />
                <div style={{ ...styles.bookCardTitle, fontSize: 17, marginTop: 14 }}>{b.title.split(":")[0]}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {guides.length > 0 && (
        <>
          <div style={styles.subHead}>Guides & Resources</div>
          <div style={styles.resList}>
            {guides.map((g) => <ResourceRow key={g.slug} item={g} onOpen={() => go("guide", g.slug)} />)}
          </div>
        </>
      )}

      {articles.length > 0 && (
        <>
          <div style={styles.subHead}>Articles & Research Notes</div>
          <div style={styles.resList}>
            {articles.map((a) => <ResourceRow key={a.slug} item={a} onOpen={() => go("article", a.slug)} />)}
          </div>
        </>
      )}
    </section>
  );
}

function GuideDetail({ slug, go }) {
  const g = findGuide(slug);
  if (!g) return null;
  return (
    <section style={styles.section}>
      <button onClick={() => go("library")} style={styles.backLink} className="backHover">← The Library</button>
      <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
        {(g.cover || g.image) && <img src={g.cover || g.image} alt={g.title} style={styles.guideCover} />}
        <div style={styles.sectionEyebrow}>Free download · {g.format.replace(/^Free /i, "")}</div>
        <h1 style={styles.bookHeadTitle}>{g.title}</h1>
        <p style={styles.bookHeadDesc}>{g.description}</p>
        <div style={{ ...styles.bookActions, justifyContent: "center" }}>
          <a href={g.url} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary} className="btnPrimaryHover">{g.url?.startsWith("https://ascensionarchitect.gumroad.com/") ? "Download free" : "Download"}</a>
        </div>
        <div style={{ ...styles.pwyw, textAlign: "center" }}>{g.url?.startsWith("https://ascensionarchitect.gumroad.com/") ? "Free digital guide on Gumroad. Enter $0 to download." : "Digital guide from The Architect Codex."}</div>
        <div style={{ ...styles.bookCats, justifyContent: "center" }}>
          {g.categories.map((c) => (
            <span key={c} style={styles.catChip}>{catName(c)}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleDetail({ slug, go }) {
  const a = findArticle(slug);
  if (!a) return null;
  return (
    <section style={styles.section}>
      <button onClick={() => go("library")} style={styles.backLink} className="backHover">← The Library</button>
      <article style={{ maxWidth: 640, margin: "0 auto" }}>
        <div style={styles.sectionEyebrow}>{a.kind} · {a.categories.map(catName).join(" · ")}</div>
        <h1 style={{ ...styles.bookHeadTitle, textAlign: "left" }}>{a.title}</h1>
        <div style={styles.byline}>By {AUTHOR}</div>
        {a.body.map((p, i) => (
          <p key={i} style={styles.articlePara}>{p}</p>
        ))}
      </article>
    </section>
  );
}

function Community({ go }) {
  return (
    <section style={styles.section}>
      <SectionHeader eyebrow="The Living Community" title="The Architect’s Circle" sub="A free space to explore consciousness, learn meditation, share experiences, and connect with people on their own journey." />
      <div className="communityIntro">
        <p style={styles.proseLead}>I wanted to create a place where we can go beyond the videos. I’ll share the meditation practices I use, lead guided sessions, and make room for honest conversations about consciousness and the questions we don’t have answers to.</p>
        <p style={styles.proseP}>You don’t need any experience with meditation, and you don’t have to believe what I believe to belong. Come to learn, share your own story, or simply hang out.</p>
        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" style={styles.btnPrimary} className="btnPrimaryHover">Join the free community on Discord →</a>
      </div>
      <div className="communityActivities">
        {[
          ["Meditate together", "Learn foundational meditation techniques, participate in guided sessions, and reflect on your practice."],
          ["Explore big questions", "Talk about consciousness, identity, near-death experiences, dreams, and the nature of reality."],
          ["Share your story", "Exchange personal experiences in a respectful space without needing to prove or defend what you experienced."],
          ["Find your people", "Join casual conversations, voice rooms, book discussions, and get to know the community."]
        ].map(([title,description]) => (
          <div key={title} className="communityActivity">
            <h2 className="mediaFeatureTitle">{title}</h2>
            <p className="mediaFeatureDescription">{description}</p>
          </div>
        ))}
      </div>
      <div style={styles.subHead}>Find me on social media</div>
      <div style={styles.socialGrid}>
        {SOCIALS.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={styles.socialCard} className="socialHover">
            <div style={styles.socialIcon}>{s.icon}</div>
            <div style={styles.socialName}>{s.name}</div>
            <div style={styles.socialHandle}>{s.handle}</div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Search({ go, query, setQuery }) {
  const q = query.trim().toLowerCase();
  const match = (x) =>
    !q ||
    x.title.toLowerCase().includes(q) ||
    (x.description || x.excerpt || "").toLowerCase().includes(q) ||
    (x.categories || []).some((c) => catName(c).toLowerCase().includes(q));
  const books = BOOKS.filter(match);
  const guides = GUIDES.filter(match);
  const articles = LIVE_ARTICLES.filter(match);
  const total = books.length + guides.length + articles.length;
  return (
    <section style={styles.section}>
      <SectionHeader eyebrow="Search the Codex" title="Find anything" />
      <input
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search books, guides, articles, and categories"
        placeholder="Search books, guides, articles, categories…"
        style={styles.searchBig}
      />
      <div style={styles.searchCount}>{q ? `${total} result${total === 1 ? "" : "s"}` : "Start typing"}</div>
      {q && total === 0 && (
        <div style={styles.searchEmpty}>No results found. Try another word.</div>
      )}
      {books.length > 0 && <div style={styles.subHead}>Books</div>}
      <div style={styles.resList}>
        {books.map((b) => (
          <div key={b.slug} onClick={() => go("book", b.slug)} style={styles.resRow} className="resRowHover">
            <div style={styles.resKind}>Book</div>
            <div style={{ flex: 1, minWidth: 0 }}><div style={styles.resTitle}>{b.title}</div><div style={styles.resDesc}>{b.tagline}</div></div>
            <div style={styles.resArrow} className="resArrow">→</div>
          </div>
        ))}
      </div>
      {guides.length > 0 && <div style={styles.subHead}>Guides & Resources</div>}
      <div style={styles.resList}>
        {guides.map((g) => <ResourceRow key={g.slug} item={g} onOpen={() => go("guide", g.slug)} />)}
      </div>
      {articles.length > 0 && <div style={styles.subHead}>Articles & Notes</div>}
      <div style={styles.resList}>
        {articles.map((a) => <ResourceRow key={a.slug} item={a} onOpen={() => go("article", a.slug)} />)}
      </div>
    </section>
  );
}

function About({ go }) {
  return (
    <section style={styles.section}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 26 }}>
        <img src={AUTHOR_PHOTO} alt="Ascension Architect" style={styles.authorPhoto} />
      </div>
      <SectionHeader eyebrow="About" title="Ascension Architect" />
      <div style={styles.prose}>
        <p style={styles.proseLead}>In 2019, I died. Not as a figure of speech. For a stretch of time the line between this life and whatever sits on the other side went thin, and I crossed it. The person who came back was not the person who left.</p>
        <p style={styles.proseP}>I did not return with a religion or a tidy system. I returned with a set of questions that would not let go, and the unshakable sense that consciousness, time, and reality are stranger and more alive than I had been taught. The years since have been one long attempt to understand what happened, honestly, without dressing it up.</p>
        <p style={styles.proseP}>So I read. Campbell, Monroe, Bohm, Kastrup, and many others. I tested what they said against what I had lived, kept what held up, and let the rest go. The Architect Codex is where that work lives. It is a library, a body of work that grows one book, one experiment, and one question at a time.</p>
        <blockquote style={styles.pullQuote}>I am not here to tell you what to believe. I am here to show you what I found, and to hand you the tools to look for yourself.</blockquote>
        <p style={styles.proseP}>If your own inner world has shifted and nothing has replaced it yet, you are not alone in that experience. These books are field notes from further down the same road. Take what serves you. Leave the rest.</p>
        <div style={styles.proseSignoff}>Awakening the world, one soul at a time.</div>
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <section style={styles.section}>
      <SectionHeader eyebrow="The Fine Print" title="Privacy" sub="Plain language. No surprises." />
      <div style={styles.prose}>
        <div style={styles.privSection}>
          <div style={styles.privHead}>What is collected</div>
          <p style={styles.proseP}>If you join the Codex list, your email address is stored with the service that powers the list so updates can reach you. That is the only personal information this site asks you for directly. Anonymous visit data, such as which pages are opened, may be measured to understand what is useful. No tracking that identifies you personally is used.</p>
        </div>
        <div style={styles.privSection}>
          <div style={styles.privHead}>How it is used</div>
          <p style={styles.proseP}>Your email is used to send new books, guides, research notes, and library updates. Nothing else. Your information is never sold, rented, or traded.</p>
        </div>
        <div style={styles.privSection}>
          <div style={styles.privHead}>Purchases and community</div>
          <p style={styles.proseP}>Books may be purchased through Amazon or delivered directly through Gumroad. Each service handles its own payment and delivery under its own privacy terms. The community lives on Discord, governed by Discord's own terms. This site never sees or stores payment details.</p>
        </div>
        <div style={styles.privSection}>
          <div style={styles.privHead}>Your choices</div>
          <p style={styles.proseP}>You can leave the list at any time using the unsubscribe link at the bottom of any email. To have your information removed entirely, send a note to the address below and it will be deleted.</p>
        </div>
        <div style={styles.privSection}>
          <div style={styles.privHead}>Contact</div>
          <p style={styles.proseP}>Questions about privacy can go to <a href={`mailto:${CONTACT_EMAIL}`} style={styles.privLink}>{CONTACT_EMAIL}</a>. This policy may be updated as the library grows.</p>
        </div>
      </div>
    </section>
  );
}

// =====================================================
// SHELL
// =====================================================

export default function ArchitectCodex() {
  const [route, setRoute] = useState({ page: "home", param: null });
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const go = (page, param = null) => {
    const next = { page, param };
    setRoute(next);
    setMenu(false);
    if (typeof window !== "undefined") {
      const nextHash = hashForRoute(page, param);
      if (window.location.hash !== nextHash) window.location.hash = nextHash;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const dismissModal = () => {
    setModalOpen(false);
    try { localStorage.setItem("codex_entry_seen", "1"); } catch (e) {}
  };

  useEffect(() => {
    const syncRoute = () => {
      setRoute(routeFromHash());
      setMenu(false);
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "instant" });
    };
    syncRoute();
    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  let body;
  switch (route.page) {
    case "books": body = <Books go={go} />; break;
    case "book": body = <BookDetail slug={route.param} go={go} />; break;
    case "library": body = <Library go={go} />; break;
    case "category": body = <Category id={route.param} go={go} />; break;
    case "guide": body = <GuideDetail slug={route.param} go={go} />; break;
    case "article": body = <ArticleDetail slug={route.param} go={go} />; break;
    case "community": body = <Community go={go} />; break;
    case "about": body = <About go={go} />; break;
    case "privacy": body = <Privacy />; break;
    case "search": body = <Search go={go} query={query} setQuery={setQuery} />; break;
    default: body = <Home go={go} />;
  }

  return (
    <div style={styles.app}>
      <style>{globalStyles}</style>
      <div style={styles.bgGradient} />
      <div style={styles.bgNoise} />

      {/* NAV */}
      <header style={styles.nav}>
        <div style={styles.navInner}>
          <a href="#/" onClick={e => { e.preventDefault(); go("home"); }} style={{...styles.navBrand,textDecoration:"none"}} className="navBrandHover">
            <Seal size={26} />
            <span style={styles.navBrandText}>{BRAND}</span>
          </a>
          <nav style={styles.navLinks} className="navLinksDesktop">
            {NAV.map((n) => (
              <a href={hashForRoute(n.id)}
                key={n.id}
                onClick={e => { e.preventDefault(); go(n.id); }}
                aria-current={route.page === n.id ? "page" : undefined}
                style={{ ...styles.navLink, ...(route.page === n.id ? styles.navLinkActive : {}) }}
                className="navLinkHover"
              >
                {n.label}
              </a>
            ))}
            <a href="#/search" onClick={e => {e.preventDefault();go("search");}} style={styles.navSearch} className="navLinkHover">⌕ Search</a>
          </nav>
          <button onClick={() => setMenu(!menu)} style={styles.menuBtn} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} className="navLinksMobile">{menu ? "✕" : "☰"}</button>
        </div>
        {menu && (
          <div style={styles.mobileMenu}>
            {NAV.map((n) => (
              <a key={n.id} href={hashForRoute(n.id)} onClick={e => {e.preventDefault();go(n.id);}} style={styles.mobileLink} aria-current={route.page === n.id ? "page" : undefined}>{n.label}</a>
            ))}
            <a href="#/search" onClick={e => {e.preventDefault();go("search");}} style={styles.mobileLink}>⌕ Search</a>
          </div>
        )}
      </header>

      <main style={styles.main} key={route.page + (route.param || "")}>
        <div className="pageFade">{body}</div>
      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerCols}>
          <div style={styles.footerCol}>
            <div style={styles.footerHead}>Codex</div>
            <span onClick={() => go("home")} style={styles.footerLink} className="footerLinkHover">Home</span>
            <span onClick={() => go("about")} style={styles.footerLink} className="footerLinkHover">About</span>
            <span onClick={() => go("books")} style={styles.footerLink} className="footerLinkHover">Books</span>
            <span onClick={() => go("community")} style={styles.footerLink} className="footerLinkHover">Community</span>
            <span onClick={() => go("library")} style={styles.footerLink} className="footerLinkHover">Library</span>
            <span onClick={() => go("privacy")} style={styles.footerLink} className="footerLinkHover">Privacy</span>
          </div>
          <div style={styles.footerCol}>
            <div style={styles.footerHead}>Find Me</div>
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={styles.footerLink} className="footerLinkHover">{s.name}</a>
            ))}
          </div>
        </div>
        <div style={styles.footerBottom}>
          <Seal size={22} />
          <a href={`mailto:${CONTACT_EMAIL}`} style={styles.footerEmail}>{CONTACT_EMAIL}</a>
          <div style={styles.footerDisclaimer}>The Architect Codex explores consciousness, reality, meaning, and human experience. It is not medical, psychological, legal, or psychiatric advice.</div>
          <div style={styles.footerCopy}>© {new Date().getFullYear()} {BRAND} · All rights reserved</div>
        </div>
      </footer>
    </div>
  );
}

// =====================================================
// STYLES
// =====================================================
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap');
  :root {
    --bg:#f4f1eb; --bg2:#ffffff; --ink:#253244; --inkSoft:#46556a; --inkFaint:#58677b;
    --gold:#355779; --goldBright:#597f9c;
    --line:rgba(53,87,121,0.20); --lineSoft:rgba(53,87,121,0.10);
    --display:'Cormorant Garamond',serif; --body:'EB Garamond',serif; --mono:'JetBrains Mono',monospace;
  }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:var(--bg); color:var(--ink); font-family:var(--body); overflow-x:hidden; }
  ::selection { background:var(--gold); color:var(--bg); }
  @keyframes pageFade { from{opacity:0;transform:translateY(10px);} to{opacity:1;transform:translateY(0);} }
  .pageFade { animation:pageFade 0.6s cubic-bezier(0.16,1,0.3,1) both; }

  .btnPrimaryHover{transition:all .35s cubic-bezier(.16,1,.3,1);}
  .btnPrimaryHover:hover{background:var(--gold)!important;color:#fff!important;transform:translateY(-2px);box-shadow:0 14px 36px -14px rgba(53,87,121,.45);}
  .btnGhostHover{transition:all .35s cubic-bezier(.16,1,.3,1);}
  .btnGhostHover:hover{border-color:var(--gold)!important;color:var(--gold)!important;transform:translateY(-2px);}
  .emailBtnHover{transition:all .3s ease;}
  .emailBtnHover:hover{background:var(--gold)!important;color:#fff!important;}
  .bookCardHover{transition:all .4s cubic-bezier(.16,1,.3,1);cursor:pointer;}
  .bookCardHover:hover{transform:translateY(-6px);}
  .coverArt{transition:box-shadow .4s ease;}
  .bookCardHover:hover .coverArt{box-shadow:0 26px 55px -20px rgba(53,87,121,0.32);}
  .collCardHover,.catCardHover,.discordHover,.socialHover,.resRowHover,.ecoItemHover,.faqHover{transition:all .35s cubic-bezier(.16,1,.3,1);cursor:pointer;}
  .collCardHover:hover,.catCardHover:hover{border-color:var(--line)!important;background:rgba(53,87,121,.04)!important;transform:translateY(-2px);}
  .discordHover:hover,.socialHover:hover{border-color:var(--gold)!important;background:rgba(53,87,121,.05)!important;transform:translateY(-2px);}
  .resRowHover:hover{border-color:var(--line)!important;background:rgba(53,87,121,.03)!important;}
  .resRowHover:hover .resArrow{transform:translateX(6px);}
  .ecoItemHover:hover{color:var(--gold)!important;}
  .catChipHover{transition:all .25s ease;cursor:pointer;}
  .catChipHover:hover{border-color:var(--gold)!important;color:var(--gold)!important;}
  .navLinkHover{transition:color .25s ease;cursor:pointer;}
  .navLinkHover:hover{color:var(--gold)!important;}
  .navBrandHover{cursor:pointer;}
  .footerLinkHover{transition:color .25s ease;cursor:pointer;}
  .footerLinkHover:hover{color:var(--gold)!important;}
  .backHover{transition:color .25s ease;}
  .backHover:hover{color:var(--gold)!important;}
  .faqHover:hover{border-color:var(--line)!important;}
  @keyframes overlayIn{from{opacity:0}to{opacity:1}}
  @keyframes modalIn{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:none}}
  .modalOverlay{animation:overlayIn .4s ease both;}
  .modalCard{animation:modalIn .55s cubic-bezier(.16,1,.3,1) both;}
  .modalSkipHover{transition:color .25s ease;}
  .modalSkipHover:hover{color:var(--ink)!important;}
  .startHereHover{transition:all .35s cubic-bezier(.16,1,.3,1);}
  .startHereHover:hover{border-color:var(--line)!important;background:rgba(53,87,121,.06)!important;transform:translateY(-2px);}
  .startHereHover:hover .startHereArrow{transform:translateX(6px);}
  input::placeholder{color:var(--inkFaint);}
  input:focus{outline:none;border-color:var(--gold)!important;}
  .navLinksMobile{display:none;}
  .freeBookGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;}
  .freeBookLink{min-width:0;display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center;padding:20px 10px;color:var(--ink);text-decoration:none;border:1px solid var(--line);background:rgba(255,255,255,.42);border-radius:8px;}
  .freeBookLink .coverArt{max-width:100%!important;}.freeBookDescription{font-family:var(--body);font-size:15px;line-height:1.45;color:var(--inkSoft);}
  .navLinkHover,a[aria-current],.navLinksMobile+div a{ text-decoration:none; }
  .resourceButton{font:inherit;color:inherit;width:100%;text-align:left;border:0;background:transparent;}
  .resourceThumbnail{height:94px;width:74px;object-fit:contain;flex:0 0 74px;background:rgba(255,255,255,.55);border-radius:4px;}
  .resourceLabel{width:auto!important;margin-bottom:6px;}
  .communityIntro{max-width:700px;text-align:center;margin:0 auto 36px;}
  .communityActivities{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:36px 0;}
  .communityActivity{padding:24px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.44);}
  .communityActivity .mediaFeatureTitle{font-size:27px;margin:0 0 10px;}
  .communityActivity .mediaFeatureDescription{margin-bottom:0;}
  @media(max-width:600px){.communityActivities{grid-template-columns:1fr;}.communityIntro a{max-width:100%;padding:15px 12px!important;letter-spacing:.12em!important;}.resourceThumbnail{height:75px;width:58px;flex-basis:58px;}.resourceButton{gap:12px!important;}}
  .mediaFeature{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);align-items:center;gap:28px;padding:20px;border:1px solid var(--line);border-radius:8px;background:rgba(255,255,255,.44);color:var(--ink);text-decoration:none;transition:border-color .2s,background .2s;}
  .mediaFeature:hover{border-color:var(--gold);background:rgba(53,87,121,.05);}
  .guideFeature{margin-top:18px;}
  .mediaFeatureImage{display:block;width:100%;height:auto;object-fit:contain;border-radius:5px;}
  .mediaFeatureCopy{min-width:0;}
  .mediaFeatureTitle{font-family:var(--display);font-size:clamp(25px,3.5vw,34px);font-weight:500;line-height:1.16;color:var(--ink);margin:6px 0 12px;}
  .mediaFeatureDescription{font-family:var(--body);font-size:17px;line-height:1.55;color:var(--inkSoft);margin:0 0 20px;}
  .mediaFeatureCta{display:inline-block!important;text-align:center;max-width:100%;box-sizing:border-box;}
  .youtubeFeature{grid-template-columns:minmax(0,185px) minmax(0,1fr);}
  .youtubeFeatureArt{position:relative;width:100%;max-width:185px;justify-self:center;}
  .youtubeFeatureImage{aspect-ratio:1;object-fit:cover;}
  .youtubeBadge{position:absolute;bottom:8px;right:8px;padding:4px;background:rgba(10,9,8,.9);border-radius:8px;display:flex;}
  @media(max-width:600px){.mediaFeature{grid-template-columns:minmax(0,1fr)!important;gap:17px;padding:16px;text-align:center;}.guideFeatureImage{max-width:420px;justify-self:center;}.youtubeFeatureArt{max-width:148px;}.mediaFeatureTitle{font-size:28px;}.mediaFeatureCta{width:100%;padding:15px 12px!important;letter-spacing:.12em!important;}}
  a:focus-visible,button:focus-visible,[role="button"]:focus-visible{outline:2px solid var(--goldBright);outline-offset:4px;}
  @media(max-width:600px){.homeHero{padding:38px 0 40px!important;}.homeHeroTitle{font-size:clamp(35px,10vw,48px)!important;line-height:1.1!important;}.homeHeroActions a{width:100%;text-align:center;letter-spacing:.12em!important;padding:15px 18px!important;}.freeBookGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}.freeBookLink{padding:16px 8px;}.freeGuideRow a{width:100%;}.freeBookLink .coverArt{width:min(125px,100%)!important;}.bookHead{min-width:0!important;}}
  ::-webkit-scrollbar{width:6px;} ::-webkit-scrollbar-track{background:transparent;}
  ::-webkit-scrollbar-thumb{background:rgba(53,87,121,.2);border-radius:3px;}
  @media (max-width:780px){
    .amazonFeature{
      grid-template-columns:minmax(0,1fr)!important;
      gap:26px!important;
      padding:28px 22px!important;
      width:100%!important;
    }
    .amazonFeatureCover{width:100%!important;justify-content:center!important;}
    .amazonFeatureCover .coverArt{width:min(190px,62vw)!important;max-width:190px!important;}
    .amazonFeatureCopy{width:100%!important;min-width:0!important;text-align:center!important;}
    .amazonFeatureEyebrow{text-align:center!important;}
    .amazonFeatureTitle{text-align:center!important;margin-left:auto!important;margin-right:auto!important;}
    .amazonFeatureLede{text-align:center!important;max-width:560px!important;margin-left:auto!important;margin-right:auto!important;}
    .amazonPriceRow{justify-content:center!important;}
    .amazonActions{width:100%!important;justify-content:center!important;}
    .amazonPrimaryCta,.amazonSecondaryCta{width:100%!important;text-align:center!important;justify-content:center!important;box-sizing:border-box!important;}
    .navLinksDesktop{display:none!important;}
    .navLinksMobile{display:block!important;}
  }

  /* IVORY / MIDNIGHT editorial direction */
  .editorialHero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.72fr);gap:clamp(28px,5vw,68px);align-items:center;padding:62px 0 50px;margin:0 auto 40px;border-bottom:1px solid var(--line);min-height:0;}
  .editorialHeroCopy{min-width:0;}.editorialHeroActionPanel{min-width:0;padding:8px 0 8px 28px;border-left:1px solid var(--line);}
  .editorialKicker{display:flex;align-items:center;gap:12px;font-family:var(--mono);font-size:10px;letter-spacing:.16em;font-weight:600;color:var(--ink);line-height:1.5;margin-bottom:25px;}
  .editorialSeal{display:flex;flex-shrink:0;align-items:center;justify-content:center;width:46px;height:46px;border:1px solid var(--line);border-radius:50%;}
  .kickerSub{font-family:var(--body);font-weight:400;font-size:14px;letter-spacing:0;text-transform:none;color:var(--inkSoft);}
  .editorialHeroTitle{font-family:var(--display);font-weight:600;font-size:clamp(43px,5.6vw,75px);line-height:.99;letter-spacing:-.039em;color:var(--ink);margin:0;text-wrap:balance;}
  .editorialHeroTitle em{font-weight:400;color:#355779;}
  .editorialHeroLede{font:400 clamp(18px,2.1vw,21px)/1.5 var(--body);color:var(--inkSoft);max-width:490px;margin:0 0 28px;}
  .editorialActions{display:flex;flex-direction:column;gap:12px;max-width:420px;}
  .editorialPrimary,.editorialSecondary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:15px 20px;border:1px solid #355779;border-radius:3px;font:500 15px/1.35 var(--mono);letter-spacing:-.025em;text-decoration:none;transition:background .2s,color .2s;}
  .editorialPrimary{background:#243f5a;color:#fff;}
  .editorialPrimary:hover{background:#355779;}
  .editorialSecondary{background:transparent;color:#243f5a;}
  .editorialSecondary:hover{background:rgba(53,87,121,.08);}
  .editorialTrust{color:var(--inkFaint);font:400 14px/1.4 var(--body);margin-top:15px;}
  .editorialHeroArt{margin:0;position:relative;align-self:stretch;min-height:0;display:flex;flex-direction:column;justify-content:center;}
  .editorialHeroArt img{width:100%;height:auto;display:block;box-shadow:0 24px 52px -25px rgba(21,38,61,.62);border-radius:3px;}
  .editorialHeroArt figcaption{display:flex;justify-content:space-between;gap:8px;margin-top:12px;color:var(--inkSoft);font:500 9px/1.3 var(--mono);letter-spacing:.13em;}
  .editorialSectionHead{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;margin:0 0 28px;}
  .editorialSectionKicker{font:600 10px/1.5 var(--mono);letter-spacing:.18em;color:var(--gold);margin-bottom:7px;}
  .editorialSectionTitle{font-family:var(--display);font-weight:600;font-size:clamp(35px,5vw,56px);line-height:1.06;letter-spacing:-.025em;color:var(--ink);}
  .editorialSectionHead p{font:400 17px/1.5 var(--body);color:var(--inkSoft);margin-top:8px;}
  .editorialSectionLink{font:500 12px/1.45 var(--mono);color:var(--gold);text-decoration:none;border-bottom:1px solid var(--gold);padding-bottom:5px;flex-shrink:0;}
  .freeBookGrid{gap:10px;}
  .freeBookLink{border:1px solid rgba(53,87,121,.16);background:#fffdf9!important;border-radius:3px!important;padding:22px 14px!important;gap:13px!important;transition:box-shadow .2s,border-color .2s;text-align:left!important;align-items:stretch!important;}
  .freeBookLink:hover{border-color:#6f92b0;box-shadow:0 10px 25px -16px rgba(39,57,74,.45);}
  .freeBookLink .coverArt{width:clamp(95px,12vw,145px)!important;height:200px!important;object-fit:contain!important;object-position:center!important;align-self:center;box-shadow:none!important;border:0!important;}
  .freeBookLink .freeBookDescription{font-size:16px;color:var(--inkSoft);}
  .editorialDownload{display:flex;justify-content:space-between;align-items:center;gap:6px;border-top:1px solid var(--line);padding-top:12px;font:600 11px/1.3 var(--mono);color:var(--gold);}
  .mediaFeature,.communityActivity{background:#fffdf9!important;border-radius:3px!important;border-color:var(--line);}
  .amazonFeature{--ink:#f4f1eb;--inkSoft:#d4dce7;--gold:#b8cde3;--goldBright:#e1efff;--line:rgba(225,239,255,.26);background:linear-gradient(135deg,#1d3852,#10243b)!important;border-radius:3px!important;box-shadow:0 20px 45px -25px rgba(21,35,52,.52);}
  .amazonFeature .amazonFeatureTitle,.amazonFeature .amazonFeatureLede{color:var(--ink)!important;}
  .amazonFeature .amazonFeatureLede{color:var(--inkSoft)!important;}
  .amazonPrimaryCta{background:#f4f1eb!important;color:#1d3852!important;border-color:#f4f1eb!important;font-weight:600;}
  .amazonSecondaryCta{color:var(--ink)!important;border-color:var(--line)!important;}
  .coverArt{box-shadow:0 18px 35px -22px rgba(25,40,60,.38)!important;}
  @media(max-width:780px){
    .editorialHero{grid-template-columns:1fr;gap:19px;min-height:0;padding:30px 0 28px;margin-bottom:30px;}.editorialHeroActionPanel{padding:0;border:0;}
    .editorialHeroArt{grid-row:1;max-height:235px;overflow:hidden;display:block;border-radius:3px;}
    .editorialHeroArt img{width:100%;height:235px;object-fit:cover;object-position:50% 49%;border-radius:3px;box-shadow:none!important;}
    .editorialHeroArt figcaption{display:none;}
    .editorialKicker{margin-bottom:17px;font-size:9px;}
    .editorialHeroTitle{font-size:clamp(39px,10vw,59px);line-height:.99;margin-bottom:15px;}
    .editorialHeroLede{font-size:18px;margin-bottom:20px;}
    .editorialActions{max-width:none;}
    .editorialPrimary,.editorialSecondary{padding:14px 15px;font-size:13px;letter-spacing:-.025em;}
    .editorialSectionHead{display:block;margin-bottom:20px;}
    .editorialSectionLink{display:inline-block;margin-top:15px;}
    .freeBookLink{padding:15px 10px!important;}
    .freeBookLink .coverArt{height:145px!important;width:min(102px,100%)!important;}
    .freeBookLink .freeBookDescription{font-size:15px;line-height:1.42;}
  }
  @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation:none!important;transition:none!important;}}

  @media (max-width:420px){
    .amazonFeature{padding:24px 18px!important;gap:22px!important;}
    .amazonFeatureCover .coverArt{width:min(176px,58vw)!important;}
    .amazonFeatureTitle{font-size:34px!important;line-height:1.08!important;}
    .amazonFeatureLede{font-size:16px!important;line-height:1.65!important;}
  }
`;

const styles = {
  app: { minHeight: "100vh", background: "var(--bg)", color: "var(--ink)", fontFamily: "var(--body)", position: "relative", overflow: "hidden" },
  bgGradient: { position: "fixed", inset: 0, background: "radial-gradient(ellipse at top, rgba(53,87,121,0.05) 0%, transparent 55%)", pointerEvents: "none", zIndex: 0 },
  bgNoise: { position: "fixed", inset: 0, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`, pointerEvents: "none", opacity: 0.5, mixBlendMode: "overlay", zIndex: 0 },

  modalOverlay: { position: "fixed", inset: 0, zIndex: 200, background: "rgba(20,36,56,.65)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 },
  modalCard: { position: "relative", width: "100%", maxWidth: 440, background: "linear-gradient(160deg, rgba(53,87,121,0.07), rgba(250,248,244,.97))", border: "1px solid var(--line)", padding: "46px 38px", textAlign: "center", boxShadow: "0 40px 90px -30px rgba(23,38,55,.32)" },
  modalEyebrow: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.4em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 14 },
  modalTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 300, fontSize: 38, color: "var(--ink)", marginBottom: 16, lineHeight: 1.05 },
  modalSub: { fontFamily: "var(--body)", fontSize: 16, color: "var(--inkSoft)", lineHeight: 1.6, marginBottom: 26 },
  modalInput: { width: "100%", background: "rgba(255,255,255,.85)", border: "1px solid var(--line)", color: "var(--ink)", padding: "14px 18px", fontFamily: "var(--body)", fontSize: 16, marginBottom: 14, textAlign: "center" },
  modalBtn: { width: "100%", background: "transparent", color: "var(--gold)", border: "1px solid var(--gold)", padding: "15px 0", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer" },
  modalSkip: { display: "block", width: "100%", background: "none", border: "none", color: "var(--inkFaint)", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", cursor: "pointer", marginTop: 18 },
  modalDone: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 19, color: "var(--gold)", padding: "22px 0" },

  nav: { position: "sticky", top: 0, zIndex: 50, background: "rgba(244,241,235,.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid var(--lineSoft)" },
  navInner: { maxWidth: 1080, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  navBrand: { display: "flex", alignItems: "center", gap: 12 },
  navBrandText: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 22, color: "var(--ink)", letterSpacing: "0.01em" },
  navLinks: { display: "flex", alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap", gap: 22, rowGap: 8 },
  navLink: { textDecoration: "none", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--inkSoft)" },
  navLinkActive: { color: "var(--gold)" },
  navSearch: { textDecoration: "none", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--inkSoft)", borderLeft: "1px solid var(--lineSoft)", paddingLeft: 28 },
  menuBtn: { background: "none", border: "none", color: "var(--gold)", fontSize: 22, cursor: "pointer" },
  mobileMenu: { display: "flex", flexDirection: "column", gap: 4, padding: "8px 24px 20px", borderTop: "1px solid var(--lineSoft)" },
  mobileLink: { textDecoration: "none", fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--inkSoft)", padding: "12px 0", cursor: "pointer", borderBottom: "1px solid var(--lineSoft)" },

  main: { position: "relative", zIndex: 1, maxWidth: 1080, margin: "0 auto", padding: "20px 24px 40px" },

  hero: { textAlign: "center", padding: "70px 0 60px" },
  heroEyebrow: { fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.5em", color: "var(--gold)", marginBottom: 28, textTransform: "uppercase" },
  heroTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(48px,9vw,92px)", lineHeight: 1.02, color: "var(--ink)", marginBottom: 26, letterSpacing: "-0.01em" },
  heroLede: { fontFamily: "var(--body)", fontSize: "clamp(17px,2.4vw,21px)", fontStyle: "italic", color: "var(--inkSoft)", maxWidth: 540, margin: "0 auto 40px", lineHeight: 1.6 },
  heroCtas: { display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" },
  heroNote: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.35em", color: "var(--inkFaint)", marginTop: 30, textTransform: "uppercase" },

  btnPrimary: { display: "inline-block", background: "transparent", color: "var(--gold)", border: "1px solid var(--gold)", padding: "15px 34px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer", textDecoration: "none" },
  btnGhost: { display: "inline-block", background: "transparent", color: "var(--inkSoft)", border: "1px solid var(--line)", padding: "15px 34px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer", textDecoration: "none" },

  section: { marginBottom: 80 },
  sectionHeader: { textAlign: "center", marginBottom: 44 },
  sectionEyebrow: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.4em", color: "var(--gold)", marginBottom: 14, textTransform: "uppercase" },
  sectionTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(30px,4.5vw,46px)", color: "var(--ink)", lineHeight: 1.1 },
  sectionSubtitle: { fontFamily: "var(--body)", fontSize: 16, color: "var(--inkSoft)", fontStyle: "italic", maxWidth: 480, margin: "14px auto 0", lineHeight: 1.6 },
  subHead: { fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", margin: "44px 0 18px" },

  prose: { maxWidth: 640, margin: "0 auto" },
  authorPhoto: { width: 168, height: 168, objectFit: "cover", borderRadius: 18, border: "1px solid var(--line)", boxShadow: "0 20px 46px -20px rgba(23,38,55,.28)" },
  guideCover: { display: "block", width: "100%", maxWidth: 300, height: "auto", margin: "0 auto 28px", border: "1px solid var(--line)", boxShadow: "0 22px 50px -20px rgba(23,38,55,.32)" },
  proseLead: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 21, lineHeight: 1.7, color: "var(--ink)", marginBottom: 24 },
  proseP: { fontFamily: "var(--body)", fontSize: 18, lineHeight: 1.8, color: "var(--inkSoft)", marginBottom: 22 },
  pullQuote: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 26, lineHeight: 1.4, color: "var(--gold)", borderLeft: "2px solid var(--line)", paddingLeft: 24, margin: "34px 0" },
  proseSignoff: { fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", textAlign: "center", marginTop: 40 },
  privSection: { marginBottom: 28 },
  privHead: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 23, color: "var(--ink)", marginBottom: 8 },
  privLink: { color: "var(--gold)", textDecoration: "none" },
  startHere: { display: "flex", alignItems: "center", justifyContent: "center", gap: 14, maxWidth: 580, margin: "0 auto", border: "1px solid var(--lineSoft)", background: "rgba(255,255,255,0.4)", padding: "16px 26px", cursor: "pointer", flexWrap: "wrap", textAlign: "center" },
  startHereLabel: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)" },
  startHereText: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 16, color: "var(--inkSoft)" },
  startHereArrow: { color: "var(--gold)", fontSize: 18, transition: "transform .35s ease" },

  amazonFeature: { display: "grid", gridTemplateColumns: "minmax(190px,260px) minmax(0,1fr)", gap: 38, alignItems: "center", border: "1px solid var(--line)", background: "linear-gradient(145deg, rgba(53,87,121,0.07), rgba(255,255,255,0.58))", padding: "32px clamp(22px,4vw,46px)" },
  amazonFeatureCover: { display: "flex", justifyContent: "center", alignItems: "center" },
  amazonFeatureCopy: { minWidth: 0 },
  amazonFeatureLede: { fontFamily: "var(--body)", fontSize: 17, lineHeight: 1.7, color: "var(--inkSoft)", margin: "14px 0 20px", maxWidth: 640 },
  amazonPriceRow: { display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap", marginBottom: 22 },
  amazonPrice: { fontFamily: "var(--display)", fontSize: 44, color: "var(--ink)", lineHeight: 1 },
  amazonEdition: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.18em", color: "var(--gold)", textTransform: "uppercase" },
  youtubeCard: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30, flexWrap: "wrap", borderTop: "1px solid var(--lineSoft)", borderBottom: "1px solid var(--lineSoft)", padding: "38px 4px" },
  aboutHome: { display: "flex", alignItems: "center", gap: 34, flexWrap: "wrap", border: "1px solid var(--lineSoft)", background: "rgba(255,255,255,0.38)", padding: 30 },
  aboutHomePhoto: { width: 150, height: 150, objectFit: "cover", borderRadius: 16, border: "1px solid var(--line)", boxShadow: "0 20px 46px -20px rgba(23,38,55,.28)" },

  bookGrid: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 40 },
  bookGridSmall: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 28 },
  bookCard: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: 200 },
  bookCardLabel: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.3em", color: "var(--inkFaint)", textTransform: "uppercase", marginBottom: 8 },
  bookCardTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 400, fontSize: 21, color: "var(--ink)", lineHeight: 1.2 },
  bookCardTag: { fontFamily: "var(--body)", fontSize: 14, fontStyle: "italic", color: "var(--inkSoft)", marginTop: 6, lineHeight: 1.5 },

  collGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 },
  collCard: { border: "1px solid var(--lineSoft)", background: "rgba(255,255,255,0.5)", padding: "28px 26px" },
  collName: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 24, color: "var(--ink)", marginBottom: 16 },
  collItems: { display: "flex", gap: 8, flexWrap: "wrap" },
  collChip: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.2em", color: "var(--inkSoft)", border: "1px solid var(--lineSoft)", padding: "5px 11px", textTransform: "uppercase" },

  emailBox: { border: "1px solid var(--line)", background: "linear-gradient(160deg, rgba(53,87,121,0.05), rgba(255,255,255,0.4))", padding: "48px 40px", textAlign: "center" },
  emailHeading: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 300, color: "var(--ink)", marginBottom: 14 },
  emailSub: { fontFamily: "var(--body)", fontSize: 15, color: "var(--inkSoft)", fontStyle: "italic", maxWidth: 460, margin: "0 auto 28px", lineHeight: 1.6 },
  emailRow: { display: "flex", gap: 10, maxWidth: 440, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" },
  emailInput: { flex: 1, minWidth: 200, background: "rgba(255,255,255,.85)", border: "1px solid var(--line)", color: "var(--ink)", padding: "14px 18px", fontFamily: "var(--body)", fontSize: 16 },
  emailBtn: { background: "transparent", color: "var(--gold)", border: "1px solid var(--gold)", padding: "14px 30px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", cursor: "pointer" },
  emailDone: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 17, color: "var(--gold)" },

  discordCard: { display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16, border: "1px solid var(--line)", background: "rgba(255,255,255,0.5)", padding: "34px 32px", textDecoration: "none", color: "inherit" },
  discordTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 26, color: "var(--ink)" },
  discordSub: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 14, color: "var(--inkSoft)", marginTop: 6 },
  discordCta: { fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" },
  supportBtn: { display: "inline-flex", alignItems: "center", gap: 12, background: "transparent", color: "var(--gold)", border: "1px solid var(--line)", padding: "16px 34px", fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.25em", textTransform: "uppercase", textDecoration: "none", cursor: "pointer" },

  backLink: { background: "none", border: "none", color: "var(--inkSoft)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", cursor: "pointer", marginBottom: 30, display: "inline-block" },

  bookHead: { display: "flex", gap: 44, alignItems: "flex-start", flexWrap: "wrap", marginBottom: 20 },
  bookHeadTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontWeight: 300, fontSize: "clamp(32px,5vw,52px)", color: "var(--ink)", lineHeight: 1.08, margin: "10px 0 14px", textAlign: "center" },
  bookHeadTag: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 18, color: "var(--gold)", marginBottom: 18 },
  bookHeadDesc: { fontFamily: "var(--body)", fontSize: 17, color: "var(--inkSoft)", lineHeight: 1.7, marginBottom: 28 },
  bookActions: { display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 14 },
  pwyw: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 14, color: "var(--inkFaint)", marginBottom: 22 },
  bookCats: { display: "flex", gap: 8, flexWrap: "wrap" },
  catChip: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.2em", color: "var(--inkSoft)", border: "1px solid var(--lineSoft)", padding: "5px 11px", textTransform: "uppercase" },

  eco: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 36, marginTop: 50, paddingTop: 44, borderTop: "1px solid var(--lineSoft)" },
  ecoCol: {},
  ecoHead: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 18 },
  ecoItem: { display: "block", padding: "10px 0", borderBottom: "1px solid var(--lineSoft)", color: "var(--ink)", textDecoration: "none", cursor: "pointer" },
  ecoType: { display: "block", fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.2em", color: "var(--inkFaint)", textTransform: "uppercase", marginBottom: 3 },
  ecoName: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 17 },

  catGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 },
  catCard: { border: "1px solid var(--lineSoft)", background: "rgba(255,255,255,0.4)", padding: "28px 24px" },
  catCardName: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 26, color: "var(--ink)", marginBottom: 10 },
  catCardBlurb: { fontFamily: "var(--body)", fontSize: 14, color: "var(--inkSoft)", fontStyle: "italic", lineHeight: 1.5, marginBottom: 16, minHeight: 42 },
  catCardCount: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase" },

  resList: { display: "flex", flexDirection: "column" },
  resRow: { display: "flex", alignItems: "center", gap: 20, padding: "20px 4px", borderBottom: "1px solid var(--lineSoft)", cursor: "pointer" },
  resKind: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", width: 96, flexShrink: 0 },
  resTitle: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 21, color: "var(--ink)", lineHeight: 1.2 },
  resDesc: { fontFamily: "var(--body)", fontSize: 14, color: "var(--inkSoft)", marginTop: 4, lineHeight: 1.5 },
  resArrow: { fontSize: 20, color: "var(--gold)", transition: "transform .35s ease", flexShrink: 0 },

  byline: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.2em", color: "var(--inkFaint)", textTransform: "uppercase", margin: "0 0 30px" },
  articlePara: { fontFamily: "var(--body)", fontSize: 18, lineHeight: 1.8, color: "var(--inkSoft)", marginBottom: 22 },

  futureGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 14, marginBottom: 24 },
  futureCard: { border: "1px solid var(--lineSoft)", padding: "26px 20px", textAlign: "center", background: "rgba(255,255,255,0.4)" },
  futureTag: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 10 },
  futureName: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 20, color: "var(--ink)" },

  socialGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12 },
  socialCard: { border: "1px solid var(--lineSoft)", padding: "22px 16px", textAlign: "center", color: "inherit", textDecoration: "none", background: "rgba(255,255,255,0.4)" },
  socialIcon: { fontFamily: "var(--mono)", fontSize: 15, letterSpacing: "0.15em", color: "var(--gold)", marginBottom: 10 },
  socialName: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: 17, color: "var(--ink)" },
  socialHandle: { fontFamily: "var(--mono)", fontSize: 10, color: "var(--inkFaint)", marginTop: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },

  topicWrap: { display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", maxWidth: 600, margin: "0 auto 36px" },
  topicChip: { fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.15em", color: "var(--inkSoft)", border: "1px solid var(--line)", padding: "10px 18px", textTransform: "uppercase" },
  framing: { fontFamily: "var(--display)", fontStyle: "italic", fontSize: "clamp(20px,3vw,26px)", color: "var(--gold)", textAlign: "center", maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.45 },
  boundaries: { maxWidth: 640, margin: "0 auto", border: "1px solid var(--lineSoft)", padding: "22px 26px", fontFamily: "var(--body)", fontSize: 14, fontStyle: "italic", color: "var(--inkFaint)", lineHeight: 1.6, textAlign: "center" },
  faqItem: { borderBottom: "1px solid var(--lineSoft)", padding: "20px 4px", cursor: "pointer" },
  faqQ: { display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--display)", fontStyle: "italic", fontSize: 21, color: "var(--ink)" },
  faqA: { fontFamily: "var(--body)", fontSize: 16, color: "var(--inkSoft)", lineHeight: 1.6, marginTop: 12 },

  searchBig: { width: "100%", maxWidth: 640, display: "block", margin: "0 auto", background: "rgba(255,255,255,.85)", border: "1px solid var(--line)", color: "var(--ink)", padding: "18px 22px", fontFamily: "var(--body)", fontSize: 20, fontStyle: "italic" },
  searchCount: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.2em", color: "var(--inkFaint)", textTransform: "uppercase", textAlign: "center", margin: "16px 0 30px" },
  searchEmpty: { fontFamily: "var(--body)", fontStyle: "italic", fontSize: 18, color: "var(--inkSoft)", textAlign: "center", padding: "30px 0 10px" },

  footer: { position: "relative", zIndex: 1, borderTop: "1px solid var(--lineSoft)", marginTop: 40, padding: "56px 24px 40px", maxWidth: 1080, margin: "40px auto 0" },
  footerCols: { display: "flex", gap: 40, flexWrap: "wrap", marginBottom: 48 },
  footerCol: { display: "flex", flexDirection: "column", gap: 12, minWidth: 130 },
  footerHead: { fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 6 },
  footerLink: { fontFamily: "var(--body)", fontSize: 16, color: "var(--inkSoft)", textDecoration: "none", cursor: "pointer" },
  footerBottom: { textAlign: "center", paddingTop: 36, borderTop: "1px solid var(--lineSoft)", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 },
  footerEmail: { fontFamily: "var(--mono)", fontSize: 12, color: "var(--inkSoft)", textDecoration: "none", letterSpacing: "0.03em" },
  footerDisclaimer: { fontFamily: "var(--body)", fontSize: 13, color: "var(--inkFaint)", lineHeight: 1.6, maxWidth: 520, fontStyle: "italic" },
  footerCopy: { fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.3em", color: "var(--inkFaint)", textTransform: "uppercase" },
};
