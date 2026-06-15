const { useState, useEffect, useMemo, useRef } = React;

/* ===================== ICONS ===================== */
const LungIcon = ({ size = 96, glow = true }) => (
  <svg className="lung-icon" viewBox="0 0 120 120" width={size} height={size}
       style={{ filter: glow ? "drop-shadow(0 0 24px rgba(110,231,255,0.7))" : "none" }}>
    <defs>
      <linearGradient id="lung-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6ee7ff" />
        <stop offset="1" stopColor="#3aa7ff" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#lung-grad)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M60 20 L60 64" />
      <path d="M60 30 Q44 32 38 44 Q30 60 32 78 Q34 92 46 96 Q56 98 56 86 L56 60" />
      <path d="M60 30 Q76 32 82 44 Q90 60 88 78 Q86 92 74 96 Q64 98 64 86 L64 60" />
      <path d="M44 52 Q40 56 40 62" opacity="0.6" />
      <path d="M76 52 Q80 56 80 62" opacity="0.6" />
      <path d="M42 72 Q38 76 38 82" opacity="0.5" />
      <path d="M78 72 Q82 76 82 82" opacity="0.5" />
      <circle cx="60" cy="20" r="3" fill="url(#lung-grad)" />
    </g>
  </svg>
);

const SparkleSVG = ({ size = 14, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
          fill={color} />
  </svg>
);

const CheckSVG = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const DownloadSVG = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const CalendarSVG = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const CartSVG = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h2l2.5 12.5a2 2 0 0 0 2 1.5h7a2 2 0 0 0 2-1.5L21 7H6" />
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
  </svg>
);

const SearchSVG = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserSVG = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const Chevron = ({ dir = "right", size = 14 }) => {
  const rotate = { right: 0, left: 180, up: -90, down: 90 }[dir];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
         style={{ transform: `rotate(${rotate}deg)` }}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
};

/* ===================== DATA ===================== */
const PRODUCTS = [
  {
    id: "slides",
    type: "Digital Download",
    title: "The Vent Whisperer Slide Vault",
    tagline: "Every concept I teach — distilled into the slides my students swear by.",
    price: 47,
    unit: "one-time",
    description:
      "A 280-slide masterwork covering NBRC-style logic, pathophysiology breakdowns, vent settings, ABG interpretation, and the WHY behind every right answer. Lifetime access. Instant download.",
    includes: [
      "280 hand-crafted slides, organized by exam domain",
      "The complete RRT$ thinking framework",
      "ABG, vent settings & PFT decision trees",
      "100+ NBRC-style case walkthroughs with my reasoning",
      "Quick-reference printable cheat cards",
      "Free lifetime updates as the exam evolves",
    ],
  },
  {
    id: "tutoring",
    type: "1:1 Live Class",
    title: "Hour with the Vent Whisperer",
    tagline: "Sit across from Angela. Bring your hardest questions. Leave with clarity.",
    price: 95,
    unit: "per hour",
    description:
      "A live, one-on-one tutoring session with Angela Reid, MRC RRT, RRT-ACCS. Work through the exam topics that are slowing you down. Get a personalized study plan and the confidence to pass.",
    includes: [
      "60 minutes of focused, distraction-free coaching",
      "Personalized review of your weakest topics",
      "Live walk-through of practice questions",
      "Custom study plan emailed within 24 hours",
      "Session recording available afterwards",
      "Direct text follow-up for 7 days",
    ],
  },
];

/* ===================== TWEAKS ===================== */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "pink",
  "intensity": 70,
  "starfield": true
}/*EDITMODE-END*/;

/* ===================== HEADER ===================== */
function Header({ page, setPage, cartCount, openCart }) {
  const nav = [
    { id: "home", label: "Store" },
    { id: "slides", label: "Slide Vault" },
    { id: "tutoring", label: "Book a Class" },
    { id: "about", label: "About Angela" },
  ];
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand" style={{ cursor: "pointer" }} onClick={() => setPage("home")}>
          <div className="brand-mark">
            <LungIcon size={36} />
          </div>
          <div className="brand-text">
            <div className="brand-name">VENT WHISPERER</div>
            <div className="brand-sub">Institute</div>
          </div>
        </div>
        <nav className="nav">
          {nav.map(n => (
            <a key={n.id}
               className={page === n.id || (page === "home" && n.id === "home") ? "active" : ""}
               onClick={(e) => { e.preventDefault(); setPage(n.id); }}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" title="Search"><SearchSVG /></button>
          <button className="icon-btn" title="Account"><UserSVG /></button>
          <button className="icon-btn" title="Cart" onClick={openCart}>
            <CartSVG />
            {cartCount > 0 && <span className="cart-dot">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ===================== HERO ===================== */
function Hero({ setPage }) {
  return (
    <section className="hero">
      <div>
        <span className="eyebrow">Angela Reid · MRC RRT · RRT-ACCS</span>
        <h1>
          <span className="v-row gold">MASTER</span>
          <span className="v-row">THE <span className="script">vent.</span></span>
          <span className="v-row gold">SAVE LIVES.</span>
        </h1>
        <p className="lead">
          Two ways to learn. One promise — you'll finally understand the WHY
          behind every breath, every alarm, every answer.
        </p>
        <div className="hero-ctas">
          <button className="btn btn-primary" onClick={() => setPage("slides")}>
            <DownloadSVG size={16} /> Get the Slide Vault
          </button>
          <button className="btn btn-ghost" onClick={() => setPage("tutoring")}>
            <CalendarSVG size={16} /> Book a 1:1 Hour
          </button>
        </div>
        <div className="hero-trust">
          <div className="trust-stat">
            <div className="trust-num">2,400+</div>
            <div className="trust-label">RRTs Coached</div>
          </div>
          <div className="trust-stat">
            <div className="trust-num">94%</div>
            <div className="trust-label">First-Try Pass</div>
          </div>
          <div className="trust-stat">
            <div className="trust-num">★ 4.97</div>
            <div className="trust-label">Avg Rating</div>
          </div>
        </div>
      </div>

      <div className="hero-portrait">
        <div className="portrait-orbit"></div>
        <div className="portrait-glow"></div>
        <div className="portrait-frame">
          <LungIcon size={260} />
          <div className="portrait-label">
            <div className="script">Vent Whisperer</div>
            <div className="credentials">MRC RRT · RRT-ACCS</div>
          </div>
        </div>
        <div className="sparkle" style={{ top: "8%", right: "12%" }}></div>
        <div className="sparkle" style={{ top: "30%", left: "4%", animationDelay: "1s" }}></div>
        <div className="sparkle" style={{ bottom: "18%", right: "6%", animationDelay: "2s" }}></div>
        <div className="sparkle" style={{ top: "60%", left: "10%", animationDelay: "0.5s" }}></div>
      </div>
    </section>
  );
}

/* ===================== PRODUCT CARDS ===================== */
function SlidesVisual() {
  return (
    <div className="visual-slides product-visual">
      <div className="stack">
        <div className="stack-card s1">
          <div className="mini-title">CHAPTER 04</div>
          <div className="mini-h">ABG Logic</div>
          <div className="bar"></div>
          <div className="bar short"></div>
        </div>
        <div className="stack-card s2">
          <div className="mini-title">CHAPTER 07</div>
          <div className="mini-h">Vent Settings</div>
          <div className="bar"></div>
          <div className="bar short"></div>
        </div>
        <div className="stack-card s3">
          <div className="mini-title">CHAPTER 12 · LIVE LECTURE</div>
          <div className="mini-h">The RRT$ Method</div>
          <div className="bar"></div>
          <div className="bar short"></div>
          <div className="bullets">
            <div>Relevance — clinical fit</div>
            <div>Risk — life threats first</div>
            <div>Time — what & when</div>
            <div>Cost — least invasive that works</div>
          </div>
        </div>
      </div>
      <div className="sparkle" style={{ top: "10%", left: "12%" }}></div>
      <div className="sparkle" style={{ top: "20%", right: "10%", animationDelay: "1s" }}></div>
      <div className="sparkle" style={{ bottom: "12%", right: "20%", animationDelay: "1.6s" }}></div>
    </div>
  );
}

function BookingVisual() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const avail = new Set([4, 5, 8, 11, 12, 15, 18, 19, 22, 25, 26, 29]);
  const sel = 18;
  return (
    <div className="visual-booking product-visual">
      <div className="booking-card">
        <div className="month">
          <span>JUNE 2026</span>
          <span style={{ opacity: 0.6, fontSize: 10 }}>◀ ▶</span>
        </div>
        <div className="booking-grid">
          {["S","M","T","W","T","F","S"].map((d, i) => <div key={i} className="dow">{d}</div>)}
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 0; // start on Sun for June 1
            if (day < 1 || day > 30) return <div key={i}></div>;
            const cls = day === sel ? "day sel" : avail.has(day) ? "day avail" : "day";
            return <div key={i} className={cls}>{day}</div>;
          })}
        </div>
        <div className="timeslot">
          <span className="dot"></span>
          <span>JUN 18 · 3:00 PM EST — AVAILABLE</span>
        </div>
      </div>
      <div className="sparkle" style={{ top: "12%", right: "8%" }}></div>
      <div className="sparkle" style={{ bottom: "14%", left: "8%", animationDelay: "1.2s" }}></div>
    </div>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <article className="product-card" onClick={() => onOpen(product.id)}>
      {product.id === "slides" ? <SlidesVisual /> : <BookingVisual />}
      <div className="product-card-body">
        <span className="product-type">{product.type}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.tagline}</p>
        <div className="product-meta">
          <div className="product-price">
            <span className="currency">$</span>
            <span className="num">{product.price}</span>
            <span className="unit">{product.unit}</span>
          </div>
          <span className="product-cta">
            View Details <span className="arrow"><Chevron /></span>
          </span>
        </div>
      </div>
    </article>
  );
}

/* ===================== HOME PAGE ===================== */
function Home({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />

      <section className="section" id="store">
        <div className="section-head">
          <div>
            <span className="eyebrow">The Apothecary</span>
            <h2 className="section-title">Choose your <span className="underline">path.</span></h2>
          </div>
          <p className="section-sub">
            Self-paced wisdom you keep forever, or a live hour with Angela.
            Some students take both — that's the magic combo.
          </p>
        </div>

        <div className="products-grid">
          {PRODUCTS.map(p => <ProductCard key={p.id} product={p} onOpen={setPage} />)}
        </div>
      </section>

      <Testimonials />
    </>
  );
}

/* ===================== TESTIMONIALS ===================== */
function Testimonials() {
  const items = [
    {
      quote: "I'd failed twice. After the slide vault and three hours with Angela, I passed with 18 to spare. She doesn't teach memorization — she rebuilds how you think.",
      name: "Marisol R.",
      role: "RRT · Houston, TX",
      initials: "MR",
    },
    {
      quote: "The slides aren't slides — they're a system. I keep going back to them at work, six months after the exam. Best $47 of my career.",
      name: "Devon A.",
      role: "RRT-ACCS · Atlanta, GA",
      initials: "DA",
    },
    {
      quote: "Angela's hour wasn't tutoring. It was a complete recalibration. I walked in scared. I walked out a clinician.",
      name: "Priya S.",
      role: "RT · Edison, NJ",
      initials: "PS",
    },
  ];
  return (
    <section className="testimonials">
      {items.map((t, i) => (
        <div key={i} className="testimonial">
          <div className="quote-mark">"</div>
          <p>{t.quote}</p>
          <div className="who">
            <div className="avatar">{t.initials}</div>
            <div>
              <div className="name">{t.name}</div>
              <div className="role">{t.role}</div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ===================== PRODUCT DETAIL — SLIDES ===================== */
function SlidesDetail({ addToCart, setPage }) {
  const p = PRODUCTS[0];
  const [qty, setQty] = useState(1);

  return (
    <div className="pd">
      <div>
        <a className="pd-back" onClick={(e) => { e.preventDefault(); setPage("home"); }}>
          <Chevron dir="left" /> Back to store
        </a>

        <div className="pd-visual" style={{
          background: "linear-gradient(180deg, rgba(20,28,72,0.6), rgba(8,12,38,0.95))",
          display: "grid", placeItems: "center", padding: "32px", position: "relative",
        }}>
          <div className="corner-mark tl"></div>
          <div className="corner-mark tr"></div>
          <div className="corner-mark bl"></div>
          <div className="corner-mark br"></div>

          <div style={{ position: "relative", width: "80%", aspectRatio: "4/5" }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, #ffffff 0%, #f4ecd8 100%)",
              borderRadius: "14px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(110,231,255,0.3)",
              transform: "rotate(-3deg) translate(-18px, 8px)",
              opacity: 0.75,
            }}></div>
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, #ffffff 0%, #f4ecd8 100%)",
              borderRadius: "14px",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(110,231,255,0.4)",
              transform: "rotate(2deg) translate(8px, -4px)",
              opacity: 0.9,
            }}></div>
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(180deg, #ffffff 0%, #f4ecd8 100%)",
              borderRadius: "14px",
              boxShadow: "0 40px 100px rgba(0,0,0,0.7), 0 0 60px rgba(230,192,104,0.4)",
              padding: "28px 26px",
              color: "#0a1132",
              display: "flex", flexDirection: "column",
              fontFamily: "Manrope",
            }}>
              <div style={{ fontFamily: "Cinzel", fontSize: 11, color: "#b48a2b", letterSpacing: "0.2em", fontWeight: 700 }}>CHAPTER 12 · LIVE LECTURE</div>
              <div style={{ fontFamily: "Cinzel", fontSize: 28, fontWeight: 700, marginTop: 8, lineHeight: 1.0 }}>The RRT$ Method</div>
              <div style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 13, color: "#4a5588", marginTop: 6 }}>Think like a clinician. Pass like a pro.</div>
              <div style={{ height: 3, background: "linear-gradient(90deg, #3aa7ff, #6ee7ff)", marginTop: 14, borderRadius: 2 }}></div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10, fontSize: 12, color: "#2a3568" }}>
                {[
                  ["R", "Relevance —", "what fits THIS patient"],
                  ["R", "Risk —", "what's most dangerous"],
                  ["T", "Time —", "what's needed first"],
                  ["$", "Cost —", "least invasive that works"],
                ].map(([k, h, t], i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
                    <span style={{
                      width: 22, height: 22, borderRadius: "50%",
                      background: "linear-gradient(135deg, #ff3a8c, #c11f63)",
                      color: "white", display: "grid", placeItems: "center",
                      fontFamily: "Cinzel", fontWeight: 700, fontSize: 11, flexShrink: 0,
                      boxShadow: "0 0 12px rgba(255,58,140,0.4)",
                    }}>{k}</span>
                    <span><strong>{h}</strong> {t}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "auto", paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.08)",
                            fontSize: 10, color: "#8a93b8", letterSpacing: "0.15em",
                            display: "flex", justifyContent: "space-between", textTransform: "uppercase" }}>
                <span>VENT WHISPERER INSTITUTE</span>
                <span>SLIDE 142 / 280</span>
              </div>
            </div>
            <div className="sparkle" style={{ top: "-10px", right: "10%" }}></div>
            <div className="sparkle" style={{ bottom: "5%", left: "-12px", animationDelay: "1.2s" }}></div>
          </div>
        </div>
      </div>

      <div className="pd-side">
        <span className="eyebrow">Digital Download · Instant Access</span>
        <h1>The Slide <span className="gold">Vault</span></h1>
        <p className="pd-tagline">{PRODUCTS[0].tagline}</p>

        <div className="pd-price-row">
          <span className="currency">$</span>
          <span className="num">47</span>
          <span className="unit">one-time · lifetime access</span>
        </div>

        <div className="pd-section">
          <h3>What's Inside</h3>
          <ul className="pd-includes">
            {p.includes.map((line, i) => (
              <li key={i}>
                <span className="check"><CheckSVG /></span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="qty-row">
          <span className="qty-label">Quantity</span>
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="v">{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <span style={{ fontSize: 11, color: "var(--ink-mute)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Gift extras to a study buddy ♡
          </span>
        </div>

        <div className="pd-cta-row">
          <button className="btn btn-primary" onClick={() => addToCart({
            id: "slides", title: "The Slide Vault", sub: "Digital · Lifetime", price: 47, qty,
          })}>
            <DownloadSVG size={16} /> Add to Cart — ${p.price * qty}
          </button>
          <button className="btn btn-ghost" onClick={() => setPage("tutoring")}>
            Pair with an Hour →
          </button>
        </div>

        <div style={{ marginTop: 28, padding: 18, borderRadius: 14,
                      background: "rgba(255,58,140,0.06)", border: "1px solid rgba(255,58,140,0.2)" }}>
          <div style={{ fontFamily: "JetBrains Mono", fontSize: 10, letterSpacing: "0.25em",
                        textTransform: "uppercase", color: "var(--pink)" }}>★ Bundle &amp; Save</div>
          <div style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 17,
                        color: "var(--ink)", marginTop: 6 }}>
            Pair the Vault with a 1:1 hour and get <strong style={{ color: "var(--gold)" }}>$20 off</strong> at checkout.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================== PRODUCT DETAIL — TUTORING ===================== */
function TutoringDetail({ addToCart, setPage }) {
  const p = PRODUCTS[1];
  const today = new Date(2026, 4, 19); // May 19, 2026 (zero-indexed month)
  const [viewMonth, setViewMonth] = useState({ year: 2026, month: 5 }); // June
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const monthName = new Date(viewMonth.year, viewMonth.month).toLocaleString("en", { month: "long", year: "numeric" });
  const firstDow = new Date(viewMonth.year, viewMonth.month, 1).getDay();
  const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();

  // pseudo-deterministic availability
  const availSet = useMemo(() => {
    const s = new Set();
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = new Date(viewMonth.year, viewMonth.month, d).getDay();
      if (dow === 0 || dow === 6) { if (d % 3 !== 0) s.add(d); }
      else { if (d % 2 === 0) s.add(d); }
    }
    return s;
  }, [viewMonth, daysInMonth]);

  const slots = ["8:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:30 PM", "9:00 PM"];
  const takenSlots = useMemo(() => {
    if (!selectedDate) return new Set();
    const seed = selectedDate;
    return new Set(slots.filter((_, i) => (seed * 7 + i * 13) % 5 === 0));
  }, [selectedDate]);

  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push({ empty: true, key: `e${i}` });
  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(viewMonth.year, viewMonth.month, d);
    const isPast = dateObj < today;
    cells.push({
      key: d, day: d, past: isPast,
      avail: !isPast && availSet.has(d),
      sel: selectedDate === d,
    });
  }

  const monthLabel = selectedDate
    ? new Date(viewMonth.year, viewMonth.month, selectedDate).toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" })
    : null;

  const canBook = selectedDate && selectedTime;

  return (
    <div className="pd">
      <div>
        <a className="pd-back" onClick={(e) => { e.preventDefault(); setPage("home"); }}>
          <Chevron dir="left" /> Back to store
        </a>

        <div className="pd-visual" style={{
          background: "linear-gradient(180deg, rgba(40,12,40,0.6), rgba(8,12,38,0.95))",
          padding: "40px 28px", position: "relative",
        }}>
          <div className="corner-mark tl"></div>
          <div className="corner-mark tr"></div>
          <div className="corner-mark bl"></div>
          <div className="corner-mark br"></div>

          <div style={{
            position: "absolute", inset: "10%",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,58,140,0.18), transparent 65%)",
            filter: "blur(20px)",
          }}></div>

          <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", gap: 24, textAlign: "center" }}>
            <div style={{ position: "relative" }}>
              <LungIcon size={140} />
              <div className="sparkle" style={{ top: "-8px", right: "-12px" }}></div>
              <div className="sparkle" style={{ bottom: "0", left: "-16px", animationDelay: "1s" }}></div>
            </div>
            <div>
              <div style={{ fontFamily: "Allura", fontSize: 48, color: "var(--cyan)",
                            textShadow: "0 0 20px rgba(110,231,255,0.5)", lineHeight: 1 }}>
                One hour.
              </div>
              <div style={{ fontFamily: "Cinzel", fontSize: 28, fontWeight: 700, marginTop: 4,
                            background: "linear-gradient(180deg, #fff2c0, #e6c068, #8b6a1f)",
                            WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
                EVERYTHING CHANGES.
              </div>
            </div>

            <div style={{
              border: "1px solid var(--line)", borderRadius: 16, padding: "20px 24px",
              background: "rgba(8,12,38,0.6)", maxWidth: 340,
            }}>
              <div style={{ fontFamily: "JetBrains Mono", fontSize: 10,
                            letterSpacing: "0.25em", color: "var(--gold)", textAlign: "center" }}>
                ANGELA REID · MRC RRT · RRT-ACCS
              </div>
              <p style={{ fontFamily: "Cormorant Garamond", fontStyle: "italic", fontSize: 17,
                          color: "var(--ink)", margin: "10px 0 0", lineHeight: 1.4 }}>
                "I don't teach memorization. I teach you how to think — so the
                exam, the patient, and the alarms all start to make sense."
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="pd-side">
        <span className="eyebrow">Live · 1:1 · 60 Minutes</span>
        <h1>An Hour with the <span className="gold">Whisperer</span></h1>
        <p className="pd-tagline">{p.tagline}</p>

        <div className="pd-price-row">
          <span className="currency">$</span>
          <span className="num">95</span>
          <span className="unit">per hour · book any time</span>
        </div>

        <div className="pd-section">
          <h3>The Hour Includes</h3>
          <ul className="pd-includes">
            {p.includes.map((line, i) => (
              <li key={i}>
                <span className="check"><CheckSVG /></span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pd-section">
          <h3>Pick Your Hour</h3>
          <div className="schedule">
            <div className="sch-head">
              <div className="sch-month">{monthName}</div>
              <div className="sch-nav">
                <button onClick={() => {
                  setSelectedDate(null); setSelectedTime(null);
                  setViewMonth(v => {
                    const m = v.month - 1; if (m < 0) return { year: v.year - 1, month: 11 };
                    return { ...v, month: m };
                  });
                }}><Chevron dir="left" /></button>
                <button onClick={() => {
                  setSelectedDate(null); setSelectedTime(null);
                  setViewMonth(v => {
                    const m = v.month + 1; if (m > 11) return { year: v.year + 1, month: 0 };
                    return { ...v, month: m };
                  });
                }}><Chevron /></button>
              </div>
            </div>

            <div className="cal">
              {["S","M","T","W","T","F","S"].map((d, i) => <div key={"h"+i} className="dow">{d}</div>)}
              {cells.map(c => {
                if (c.empty) return <div key={c.key} className="d empty"></div>;
                let cls = "d";
                if (c.past) cls += " past";
                else if (c.sel) cls += " sel";
                else if (c.avail) cls += " avail";
                return (
                  <div key={c.key} className={cls}
                       onClick={() => { if (c.avail) { setSelectedDate(c.day); setSelectedTime(null); } }}>
                    {c.day}
                  </div>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <>
              <div style={{ fontFamily: "JetBrains Mono", fontSize: 11, letterSpacing: "0.25em",
                            color: "var(--cyan)", textTransform: "uppercase", marginBottom: 12 }}>
                Times for {monthLabel} · EST
              </div>
              <div className="times">
                {slots.map(s => {
                  const taken = takenSlots.has(s);
                  return (
                    <button key={s}
                            className={`time-pill ${selectedTime === s ? "sel" : ""} ${taken ? "taken" : ""}`}
                            disabled={taken}
                            onClick={() => !taken && setSelectedTime(s)}>
                      {s}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <div className={`slot-summary ${canBook ? "" : "empty"}`}>
          <div>
            <div className="label">Your Session</div>
            <div className="v">
              {canBook ? `${monthLabel} · ${selectedTime} EST` : "Pick a date and time above"}
            </div>
          </div>
          <SparkleSVG size={20} color="var(--gold)" />
        </div>

        <div className="pd-cta-row">
          <button className="btn btn-pink"
                  style={{ opacity: canBook ? 1 : 0.4, pointerEvents: canBook ? "auto" : "none" }}
                  onClick={() => canBook && addToCart({
                    id: `tutoring-${selectedDate}-${selectedTime}`,
                    title: "1:1 Hour with Angela",
                    sub: `${monthLabel} · ${selectedTime} EST`,
                    price: 95,
                    qty: 1,
                  })}>
            <CalendarSVG size={16} /> {canBook ? "Reserve This Hour" : "Select a slot"}
          </button>
          <button className="btn btn-ghost" onClick={() => setPage("slides")}>
            Add the Slide Vault →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================== CART ===================== */
function CartDrawer({ open, onClose, items, removeItem, setPage }) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const hasSlides = items.some(i => i.id === "slides");
  const hasTutoring = items.some(i => i.id.startsWith("tutoring"));
  const bundleDiscount = hasSlides && hasTutoring ? 20 : 0;
  const total = subtotal - bundleDiscount;

  const [checkout, setCheckout] = useState(false);

  return (
    <>
      <div className={`cart-backdrop ${open ? "open" : ""}`} onClick={onClose}></div>
      <aside className={`cart-drawer ${open ? "open" : ""}`}>
        <div className="cart-head">
          <h3>Your Cart</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <SparkleSVG size={40} color="var(--gold)" />
            <div className="big">Your cart is quiet.</div>
            <div className="small">Add the Slide Vault or reserve an hour to begin.</div>
          </div>
        ) : (
          <div className="cart-items">
            {items.map(it => (
              <div className="cart-item" key={it.id}>
                <div className="cart-item-thumb">
                  {it.id === "slides" ? <DownloadSVG size={28} /> : <CalendarSVG size={28} />}
                </div>
                <div>
                  <h4 className="cart-item-title">{it.title}</h4>
                  <div className="cart-item-sub">{it.sub} {it.qty > 1 ? ` · ×${it.qty}` : ""}</div>
                  <button onClick={() => removeItem(it.id)}
                          style={{ background: "transparent", border: 0, color: "var(--ink-mute)",
                                   fontSize: 11, padding: 0, marginTop: 6, letterSpacing: "0.15em",
                                   textTransform: "uppercase" }}>
                    Remove
                  </button>
                </div>
                <div className="cart-item-price">${it.price * it.qty}</div>
              </div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-row"><span>Subtotal</span><span>${subtotal}</span></div>
            {bundleDiscount > 0 && (
              <div className="cart-row" style={{ color: "var(--pink)" }}>
                <span>★ Bundle discount</span><span>−${bundleDiscount}</span>
              </div>
            )}
            <div className="cart-total">
              <span className="label">Total</span>
              <span className="val">${total}</span>
            </div>
            <button className="btn btn-primary cart-checkout" onClick={() => setCheckout(true)}>
              Checkout — ${total}
            </button>
            <div style={{ marginTop: 12, textAlign: "center", fontFamily: "Cormorant Garamond",
                          fontStyle: "italic", fontSize: 14, color: "var(--ink-mute)" }}>
              Secure checkout · Stripe · Apple Pay · Klarna
            </div>
          </div>
        )}
      </aside>

      <SuccessOverlay open={checkout} onClose={() => { setCheckout(false); onClose(); }} setPage={setPage} />
    </>
  );
}

function SuccessOverlay({ open, onClose, setPage }) {
  return (
    <div className={`success-backdrop ${open ? "open" : ""}`}>
      <div className="success-card">
        <div className="success-glow"></div>
        <div className="success-mark">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a0f00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2>The breath is yours.</h2>
        <span className="script">Welcome, future RRT.</span>
        <p>
          Your order is confirmed. Slide Vault download links and your session details
          are headed to your inbox right now. Open them and let's get to work.
        </p>
        <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}
                onClick={() => { onClose(); setPage("home"); }}>
          Back to the Store
        </button>
      </div>
    </div>
  );
}

/* ===================== FOOTER ===================== */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="brand">
            <div className="brand-mark"><LungIcon size={36} /></div>
            <div className="brand-text">
              <div className="brand-name">VENT WHISPERER</div>
              <div className="brand-sub">Institute</div>
            </div>
          </div>
          <p>Master the vent. Protect the breath. Save lives.<br />
             — Angela Reid, MRC RRT · RRT-ACCS</p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><a href="#">Slide Vault</a></li>
            <li><a href="#">1:1 Tutoring</a></li>
            <li><a href="#">Bundle &amp; Save</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
        </div>
        <div>
          <h4>Learn</h4>
          <ul>
            <li><a href="#">Free Practice Q's</a></li>
            <li><a href="#">RRT$ Method</a></li>
            <li><a href="#">Pass Stories</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact Angela</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Vent Whisperer Institute</span>
        <span>Made with breath ♡</span>
      </div>
    </footer>
  );
}

/* ===================== TWEAKS ===================== */
function StoreTweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel>
      <TweakSection label="Aura">
        <TweakRadio label="Accent" value={tweaks.accent}
                    options={[
                      { label: "Pink", value: "pink" },
                      { label: "Cyan", value: "cyan" },
                      { label: "Gold", value: "gold" },
                    ]}
                    onChange={v => setTweak("accent", v)} />
        <TweakSlider label="Glow Intensity" value={tweaks.intensity}
                     min={20} max={100} step={5}
                     onChange={v => setTweak("intensity", v)} />
        <TweakToggle label="Starfield" value={tweaks.starfield}
                     onChange={v => setTweak("starfield", v)} />
      </TweakSection>
    </TweaksPanel>
  );
}

/* ===================== APP ===================== */
function App() {
  const [page, _setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [tweaksOpen, setTweaksOpen] = useState(false);

  const setPage = (p) => {
    _setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === item.id);
      if (existing) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + item.qty } : p);
      return [...prev, item];
    });
    setCartOpen(true);
  };
  const removeItem = (id) => setCart(prev => prev.filter(p => p.id !== id));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // Sync tweaks panel open/close state with window messages
  useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === "__activate_edit_mode") {
        setTweaksOpen(true);
      } else if (e.data?.type === "__deactivate_edit_mode" || e.data?.type === "__edit_mode_dismissed") {
        setTweaksOpen(false);
      }
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const toggleTweaks = () => {
    setTweaksOpen(prev => {
      const next = !prev;
      window.postMessage({ type: next ? "__activate_edit_mode" : "__deactivate_edit_mode" }, "*");
      return next;
    });
  };

  // Keyboard shortcut: Shift + T to toggle tweaks panel (when not typing in fields)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "T" && e.shiftKey && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        toggleTweaks();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // apply tweaks
  useEffect(() => {
    const root = document.documentElement;
    const accentMap = {
      pink: "#ff3a8c",
      cyan: "#6ee7ff",
      gold: "#e6c068",
    };
    root.style.setProperty("--pink", accentMap[tweaks.accent] || "#ff3a8c");
    const stars = document.querySelector(".stars");
    if (stars) stars.style.display = tweaks.starfield ? "" : "none";
    const intensity = (tweaks.intensity || 70) / 100;
    document.body.style.setProperty("--glow-intensity", intensity);
  }, [tweaks]);

  return (
    <div className="app">
      <Header page={page} setPage={setPage} cartCount={cartCount} openCart={() => setCartOpen(true)} />
      {page === "home" && <Home setPage={setPage} />}
      {page === "slides" && <SlidesDetail addToCart={addToCart} setPage={setPage} />}
      {page === "tutoring" && <TutoringDetail addToCart={addToCart} setPage={setPage} />}
      {page === "about" && <Home setPage={setPage} />}
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)}
                  items={cart} removeItem={removeItem} setPage={setPage} />
      <button 
        onClick={toggleTweaks}
        className="tweaks-toggle-btn"
        title="Toggle Tweaks Panel (Shift + T)"
        aria-label="Toggle Tweaks Panel"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" />
          <line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" />
          <line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" />
          <line x1="2" y1="14" x2="6" y2="14" /><line x1="10" y1="8" x2="14" y2="8" /><line x1="18" y1="16" x2="22" y2="16" />
        </svg>
      </button>
      <StoreTweaks tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
