import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  ChartNoAxesCombined,
  PenTool,
  SquarePlay,
  Megaphone,
  Lightbulb,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";
const pages = [
  "Home",
  "About",
  "Services",
  "Our Work",
  "Our Vision",
  "Contact",
];
const paths = ["/", "/about", "/services", "/work", "/vision", "/contact"];
const titles = [
  "Digital Marketing & Social Media",
  "Brand Identity & Graphic Design",
  "Content Creation & Video Production",
  "Advertising & Marketing Strategy",
  "Creative Campaigns",
];
const icons = [ChartNoAxesCombined, PenTool, SquarePlay, Megaphone, Lightbulb];
const services = [
  [
    "Reach your audience where they spend time.",
    "Channel audits, monthly calendars, community management and reporting",
    "See which posts lead to conversations and adjust the next month’s plan.",
    5,
  ],
  [
    "Give your brand a recognizable visual language.",
    "Logo systems, typography, art direction and brand guidelines",
    "Keep every touchpoint consistent, from packaging to a phone screen.",
    1,
  ],
  [
    "Tell your story through stills and motion.",
    "Storyboards, photography, filming, editing and sound",
    "Build a library of assets ready for multiple formats.",
    4,
  ],
  [
    "Make each part of your media budget count.",
    "Audience research, media planning, paid ads and testing",
    "Compare creative directions before scaling your spend.",
    5,
  ],
  [
    "Bring people together around a single idea.",
    "Creative concepts, launch assets and event materials",
    "Give your launch a consistent voice across channels.",
    5,
  ],
];
const projectIds = [0, 1, 2, 4, 5];
const projects = [
  [
    "Atelier",
    "Branding",
    "A tactile identity for a design studio",
    "Make a small mark legible at any size.",
    "Pair fine gold geometry with deep olive cloth.",
    "Monogram, stationery and book cover",
    "One mark works on both the spine and the cover.",
  ],
  [
    "Ras Woodcraft",
    "Branding",
    "An identity rooted in craftsmanship",
    "Connect finished furniture to its origins.",
    "Echo the lines of natural wood grain in a branching tree.",
    "Wordmark, stamp and signage",
    "The tree doubles as a maker’s stamp.",
  ],
  [
    "Olive Branch",
    "Graphic Design",
    "A stationery collection for the agency",
    "Translate the digital identity into print.",
    "Balance a botanical mark with open cream space.",
    "Business cards and letterhead",
    "A compact print system carries the studio signature.",
  ],

  [
    "Behind the Lens",
    "Video Production",
    "A short studio portrait",
    "Show how a film takes shape.",
    "Follow the camera from setup to the final take in warm natural light.",
    "Short film and vertical edits",
    "The same sequence supports a trailer and a longer cut.",
  ],
  [
    "Open House",
    "Digital Marketing",
    "An architectural photo series for social media",
    "Introduce a home before the first visit.",
    "Move from wide exterior views to intimate material studies.",
    "Photography, carousel and launch calendar",
    "A guided social tour gives each room its own moment.",
  ],
];
const links = pages.map((p, i) => (
  <NavLink key={p} to={paths[i]}>
    {p}
  </NavLink>
));
function Logo() {
  return (
    <Link className="logo" to="/">
      <svg viewBox="0 0 50 60" fill="currentColor">
        <path d="M3 59Q17 30 45 5Q19 32 6 59M11 44Q0 18 32 9Q15 20 11 44M24 30Q28 9 49 2Q43 20 24 30M14 43Q23 26 46 26Q35 40 14 43M10 49Q21 40 40 43Q27 55 10 49" />
      </svg>
      Olive
      <br />
      Branch
    </Link>
  );
}
function Btn({ to = "/contact", children = "Let’s Talk" }) {
  return (
    <Link className="btn" to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
function Header() {
  const [open, set] = useState(false);
  return (
    <header
      onClick={(e) => {
        if ((e.target as Element).closest("a")) set(false);
      }}
    >
      <Logo />
      <nav className={open ? "open" : ""}>{links}</nav>
      <Btn />
      <button
        className="menu"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Art({ name }: { name: string }) {
  const [src, set] = useState(name === "hero" ? "" : "/" + name + ".webp");
  useEffect(() => {
    if (name === "hero")
      fetch("/art.json")
        .then((r) => r.json())
        .then((a) => set(a.hero));
  }, [name]);

  if (name === "hero") {
    return (
      <div className={"scrapbook scene-" + name} aria-hidden="true">
        {src && <img className={"art " + name} src={src} alt="" />}
      </div>
    );
  }
  return src ? <img className={"art " + name} src={src} alt="" /> : null;
}
function Home() {
  return (
    <>
      <section className="intro">
        <Art name="hero" />
        <div>
          <small>Digital Marketing · Creative Media · Storytelling</small>
          <h1>
            We turn ideas
            <br />
            into meaningful
            <br />
            <em>experiences.</em>
          </h1>
          <blockquote>
            “But I am like a green olive tree in the house of God: I trust in
            the mercy of God for ever and ever.”<cite>Psalm 52:8 · KJV</cite>
          </blockquote>
          <p>
            Olive Branch is a creative and digital marketing agency helping
            brands grow through strategy, design, and storytelling.
          </p>
          <div className="actions">
            <Btn to="/work">Explore Our Work</Btn>
            <Link className="outline" to="/about">
              About Us
            </Link>
          </div>
        </div>
        <a className="scroll" href="#services">
          <ArrowDown size={24} /> Scroll to explore
        </a>
      </section>
      <Services compact />
      <Work />
      <About compact />
      <Vision compact />
      <Process />
      <CTA />
    </>
  );
}
function Services({ compact = false }) {
  return (
    <>
      <section id="services">
        <Art name="slate" />
        <small>Our Services</small>
        <h2>
          Creative Solutions
          <br />
          for a <i>Growing World.</i>
        </h2>
      </section>
      <section className="light cards">
        {services.map(([desc, items, benefit, id], i) => {
          const Icon = icons[i];
          return (
            <article key={i}>
              <Icon />
              <h3>{titles[i]}</h3>
              <p>{desc}</p>
              {compact ? (
                <Link aria-label={titles[i]} to={"/services#s" + i}>
                  <ArrowUpRight />
                </Link>
              ) : (
                <details id={"s" + i}>
                  <summary>What’s included</summary>
                  <p>{items}</p>
                  <p>{benefit}</p>
                  <Link to={"/work/" + id}>
                    {projects[projectIds.indexOf(+id)][0]} ↗
                  </Link>
                  <p>
                    <Link to={"/contact?service=" + i}>Inquire ↗</Link>
                  </p>
                </details>
              )}
            </article>
          );
        })}
      </section>
      {!compact && (
        <>
          <Process />
          <section>
            <h2>Common questions</h2>
            <details>
              <summary>How do we start?</summary>Send a short brief with your
              audience, timeline and goals. We’ll discuss the scope before
              preparing a quote.
            </details>
            <details>
              <summary>Can we combine services?</summary>Yes. We can plan a
              brand identity, production and rollout together.
            </details>
            <Btn>Request a quotation</Btn>
          </section>
        </>
      )}
    </>
  );
}
function Work() {
  const [filter, set] = useState("All");
  return (
    <section>
      <small>Our Work</small>
      <h2>
        Ideas in <em>Action.</em>
      </h2>
      <p>Explore our approach through these concept projects.</p>
      <div className="filters">
        {[
          "All",
          "Branding",
          "Digital Marketing",
          "Graphic Design",
          "Photography",
          "Video Production",
        ].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid">
        {projects.map(([name, type, desc], index) => {
          const i = projectIds[index];
          return filter === "All" ||
            filter === type ||
            (filter === "Photography" && i === 5) ? (
            <Link key={i} to={"/work/" + i}>
              <img src={"/p" + i + ".webp"} alt="" />
              <h3>{name} ↗</h3>
              {type}
              {i === 5 ? " · Photography" : ""}
              <p>{desc}</p>
            </Link>
          ) : null;
        })}
      </div>
    </section>
  );
}
function Case() {
  const { id } = useParams();
  const project = projects[projectIds.indexOf(Number(id))];
  if (!project) return <Work />;
  return (
    <>
      <section className="split">
        <div>
          <Link to="/work">← Our Work</Link>
          <h2>{project[0]}</h2>
          <small>Concept · {project[1]}</small>
          <p>{project[2]}</p>
        </div>
        <img width="100%" src={"/p" + id + ".webp"} alt={project[0]} />
      </section>
      <section className="light cards">
        {project.slice(3).map((s, i) => (
          <article key={s}>
            <h3>
              {["Objective", "Creative approach", "Deliverables", "Outcome"][i]}
            </h3>
            {s}
          </article>
        ))}
      </section>
      <CTA />
    </>
  );
}
function About({ compact = false }) {
  return (
    <section className="light story">
      <Art name="about" />
      <small>About Olive Branch</small>
      <h2>
        {compact ? (
          <>
            Rooted in purpose.
            <br />
            Growing through
            <br />
            <i>creativity.</i>
          </>
        ) : (
          <>
            A creative journey
            <br />
            with a <i>greater purpose.</i>
          </>
        )}
      </h2>
      <p>
        We started Olive Branch in Addis Ababa to help brands tell stories that
        feel true to the people behind them.
      </p>
      <p>
        The olive branch stands for peace, hope and new beginnings. For us,
        every brief starts with listening.
      </p>
      <div className="row">
        {[
          ["Our Mission", "Create with purpose and build brands that inspire."],
          [
            "Our Values",
            "Creativity, integrity, excellence, purpose and impact.",
          ],
          ["Our Vision", "Become a leading African creative powerhouse."],
        ].map(([t, d]) => (
          <div key={t}>
            <h3>{t}</h3>
            {d}
          </div>
        ))}
      </div>
      {compact && <Btn to="/about">Our story</Btn>}
    </section>
  );
}
function Vision({ compact = false }) {
  return (
    <section className="story">
      <Art name={compact ? "desk" : "vision"} />
      <small>Our Vision</small>
      <h2>
        {compact ? (
          <>
            Rooted in purpose.
            <br />
            Built for <em>tomorrow.</em>
          </>
        ) : (
          <>
            Dream Bigger.
            <br />
            Create <em>Greater.</em>
          </>
        )}
      </h2>
      <p>
        Our ambition is to build an African creative powerhouse where
        storytelling, technology, animation, and education meet.
      </p>
      {compact ? (
        <Btn to="/vision">Our Vision</Btn>
      ) : (
        <>
          <p>
            We want African storytellers to take a story from a first sketch to
            a book, a screen and a classroom. Five future divisions will support
            that journey.
          </p>
          {[
            "Animation — Animated films and series",
            "Studios — Film and video production",
            "Stories — Comics and books",
            "Education — STEM and creative learning",
            "Technology — Tools for digital creators",
          ].map((t) => (
            <p key={t}>Olive Branch {t}</p>
          ))}
        </>
      )}
    </section>
  );
}
function Process() {
  return (
    <section className="light">
      <small>Our process</small>
      <h2>How we work</h2>
      <div className="row">
        {[
          "Discover your audience",
          "Define the brief",
          "Develop concepts",
          "Produce the work",
          "Launch and measure",
        ].map((t, i) => (
          <div key={t}>
            <small>0{i + 1}</small>
            <h3>{t}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
function CTA() {
  return (
    <section>
      <h2>
        Let’s create <em>together.</em>
      </h2>
      <Btn>Start a project</Btn>
    </section>
  );
}
const info = (
  <>
    <a href="mailto:hello@olivebranch.africa">
      <Mail /> hello@olivebranch.africa
    </a>
    <a href="tel:+251911123456">
      <Phone /> +251 911 123 456
    </a>
    <a href="https://wa.me/251911123456">WhatsApp ↗</a>
    <span>
      <MapPin /> Addis Ababa, Ethiopia
    </span>
  </>
);
function Contact() {
  const [status, set] = useState("");
  return (
    <section className="light split">
      <div className="info">
        <small>Get in touch</small>
        <h2>
          Let’s Create
          <br />
          Something Great
          <br />
          <i>Together.</i>
        </h2>
        {info}
        <Art name="leaf" />
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          set("Saving…");
          try {
            const res = await fetch(
              (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") +
                "/api/inquiries",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
              },
            );
            if (res.status !== 201) throw Error();
            form.reset();
            set("Thank you. Your inquiry has been received.");
          } catch {
            set(
              "Could not save your inquiry. Check the fields or email us directly.",
            );
          }
        }}
      >
        <input required pattern=".*\S.*" name="name" placeholder="Full name" />
        <input required type="email" name="email" placeholder="Email address" />
        <input name="company" placeholder="Company (optional)" />
        <select
          required
          aria-label="Service required"
          name="service"
          defaultValue={
            titles[
              Number(new URLSearchParams(location.search).get("service") ?? -1)
            ] || ""
          }
        >
          <option value="">Service required</option>
          {titles.map((t) => (
            <option key={t}>{t}</option>
          ))}
          <option>Collaboration</option>
        </select>
        <input name="budget" placeholder="Budget (optional)" />
        <textarea required name="message" placeholder="Your message" rows={5} />
        <button className="btn" disabled={status === "Saving…"}>
          Send Message ↗
        </button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
function App() {
  React.useLayoutEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
    });
    const observe = () =>
      document
        .querySelectorAll(
          "main .art:not(.entered), main article:not(.entered), main img:not(.entered)",
        )
        .forEach((el) => observer.observe(el));
    observe();
    const changes = new MutationObserver(observe);
    changes.observe(document.querySelector("main")!, {
      childList: true,
      subtree: true,
    });
    return () => {
      changes.disconnect();
      observer.disconnect();
    };
  }, [location.pathname]);

  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title =
      (projects[projectIds.indexOf(+pathname.split("/")[2])]?.[0] ||
        pages[paths.indexOf(pathname)] ||
        "Creative Studio") + " | Olive Branch";
    document
      .querySelector("meta[name=description]")
      ?.setAttribute(
        "content",
        document.querySelector("main")!.innerText.slice(0, 155),
      );
    const el = document.getElementById(hash.slice(1));
    if (el) {
      if (el instanceof HTMLDetailsElement) el.open = true;
      el.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <Header />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/about"
            element={
              <>
                <About />
                <Process />
                <CTA />
              </>
            }
          />
          <Route path="/services" element={<Services />} />
          <Route
            path="/work"
            element={
              <>
                <Work />
                <CTA />
              </>
            }
          />
          <Route path="/work/:id" element={<Case />} />
          <Route
            path="/vision"
            element={
              <>
                <Vision />
                <CTA />
              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/:legal"
            element={
              <section>
                <h2>{pathname === "/privacy" ? "Privacy" : "Terms"}</h2>
                {pathname === "/privacy"
                  ? "We store your inquiry on our server to respond to your project request. Email us to request deletion."
                  : "Portfolio concepts illustrate our approach. Contact us to agree on scope, rights and fees before starting a project."}
              </section>
            }
          />
        </Routes>
      </main>
      <footer>
        <div>
          <Logo />
          <p>
            <em>
              Rooted in purpose.
              <br />
              Growing through creativity.
            </em>
          </p>
        </div>
        <div>{links}</div>
        <div>{info}</div>
        <div>
          © 2026 Olive Branch<Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
