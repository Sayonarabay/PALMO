// ===== Shared components =====
const { useState, useEffect, useRef, useMemo } = React;

// ---------- Router (hash-based, preserves scroll) ----------
function useHashRoute() {
  const parse = () => {
    const raw = window.location.hash.replace(/^#\/?/, "");
    if (!raw) return { name: "home", params: {} };
    const parts = raw.split("/");
    if (parts[0] === "work" && parts[1]) return { name: "project", params: { slug: parts[1] } };
    if (parts[0] === "work") return { name: "work", params: {} };
    if (parts[0] === "about") return { name: "about", params: {} };
    if (parts[0] === "contact") return { name: "contact", params: {} };
    return { name: "home", params: {} };
  };
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return [route, (href) => { window.location.hash = href; }];
}

// ---------- Placeholder (striped, with optional tint) ----------
function Placeholder({ label, corner, tint, aspect, className = "", style = {} }) {
  const tintClass = tint ? `placeholder-tinted-${tint}` : "";
  const s = { ...style };
  if (aspect) s.aspectRatio = aspect;
  return (
    <div className={`placeholder ${tintClass} ${className}`} style={s}>
      {label && <span className="label">{label}</span>}
      {corner && <span className="corner">{corner}</span>}
    </div>
  );
}

// ---------- Nav ----------
function Nav({ route }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const hh = String(d.getUTCHours() + 2).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      setTime(`${hh}:${mm} CET`);
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  const items = [
    { k: "work", label: "Work", href: "#/work" },
    { k: "about", label: "Studio", href: "#/about" },
    { k: "contact", label: "Contact", href: "#/contact" },
  ];
  return (
    <nav className="nav">
      <a href="#/" className="brand" style={{ justifySelf: "start" }}>
        <span className="dot" />
        <span>Palmo Studio</span>
      </a>
      <ul>
        {items.map((it) => {
          const active =
            it.k === route.name ||
            (it.k === "work" && route.name === "project");
          return (
            <li key={it.k}>
              <a href={it.href} className={active ? "active" : ""}>{it.label}</a>
            </li>
          );
        })}
      </ul>
      <div className="clock">
        <span>Barcelona</span>
        <span className="pulse" />
        <span>{time}</span>
      </div>
    </nav>
  );
}

// ---------- Footer ----------
function Footer() {
  return (
    <footer className="footer">
      <div className="big">
        <span>Working on something</span>
        <br />
        <span>thoughtful? </span>
        <a href="#/contact">
          Write to us
          <svg width="0.9em" height="0.9em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 17L17 7M17 7H9M17 7v8" />
          </svg>
        </a>
      </div>
      <div className="cols">
        <div>
          <h5>Studio</h5>
          <ul>
            <li>Carrer de Pallars 85</li>
            <li>08018 Barcelona, Spain</li>
            <li>—</li>
            <li>Rue de Flandre 46</li>
            <li>1000 Brussels, Belgium</li>
          </ul>
        </div>
        <div>
          <h5>Enquiries</h5>
          <ul>
            <li><a href="mailto:hello@palmostudio.com">hello@palmostudio.com</a></li>
            <li><a href="mailto:press@palmostudio.com">press@palmostudio.com</a></li>
            <li>+34 93 00 00 000</li>
          </ul>
        </div>
        <div>
          <h5>Index</h5>
          <ul>
            <li><a href="#/work">Selected work</a></li>
            <li><a href="#/about">Studio &amp; services</a></li>
            <li><a href="#/about">Recognition</a></li>
            <li><a href="#/about">Press</a></li>
          </ul>
        </div>
        <div>
          <h5>Elsewhere</h5>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Are.na</a></li>
            <li><a href="#">LinkedIn</a></li>
            <li><a href="#">Newsletter, quarterly</a></li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <span>®2026 Palmo Studio — Independent since MMXIX</span>
        <span>Designed and maintained in-house</span>
      </div>
    </footer>
  );
}

// ---------- Ticker ----------
function Ticker({ items, separator = "✱" }) {
  const loop = [...items, ...items, ...items];
  return (
    <div className="ticker">
      <div className="track">
        {loop.map((t, i) => (
          <React.Fragment key={i}>
            <span>{t}</span>
            <span className="sep">{separator}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ---------- Cursor preview (used on Work index) ----------
function CursorPreview({ active, project }) {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div ref={ref} className={`cursor-preview ${active ? "visible" : ""}`}>
      {project && (
        <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
          <img src={project.cover} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div style={{
            position: "absolute", left: 12, top: 12,
            fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.04em",
            color: "var(--ink)", background: "var(--paper)",
            padding: "4px 8px", border: "1px solid var(--rule)",
          }}>
            N° {project.num} / {project.title}
          </div>
          <div style={{
            position: "absolute", right: 12, bottom: 12,
            fontFamily: "var(--mono)", fontSize: 11,
            color: "var(--paper)", mixBlendMode: "difference",
          }}>
            {project.year}
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Export to window ----------
Object.assign(window, {
  useHashRoute, Placeholder, Nav, Footer, Ticker, CursorPreview,
});
