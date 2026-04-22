// ===== Work index page =====
function WorkPage() {
  const [filter, setFilter] = React.useState("All");

  const fields = ["All", "Identity", "Editorial", "Visual System", "Signage", "Digital", "Packaging", "Campaign"];
  const filtered = window.PROJECTS.filter(p =>
    filter === "All" || p.field.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="page">
      <section className="edge" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <div className="grid12">
          <div className="col-span-12">
            <div className="eyebrow reveal">Selected projects · 2019 — present</div>
          </div>
          <h1 className="display display-l col-span-8 reveal delay-1" style={{ marginTop: 28, marginBottom: 0 }}>
            Index of <em>work</em><br />and preoccupations.
          </h1>
          <div className="col-span-4 body-m reveal delay-2" style={{ marginTop: 40, alignSelf: "end", color: "var(--ink-2)" }}>
            Thirty-one commissions since the studio opened. Eight are shown here;
            the remainder live in the archive or under non-disclosure — write to us.
          </div>
        </div>
      </section>

      {/* ---- Filters ---- */}
      <section className="edge" style={{ paddingBottom: 24 }}>
        <div className="grid12">
          <div className="col-span-12 flex justify-between items-baseline" style={{ paddingBottom: 18, borderBottom: "1px solid var(--rule)", flexWrap: "wrap", gap: 12 }}>
            <div className="flex gap-24" style={{ flexWrap: "wrap" }}>
              {fields.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "6px 0",
                    cursor: "pointer",
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    color: filter === f ? "var(--ink)" : "var(--ink-3)",
                    borderBottom: filter === f ? "1px solid var(--ink)" : "1px solid transparent",
                    transition: "color 0.2s var(--ease)",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="meta">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</span>
          </div>
        </div>
      </section>

      {/* ---- Rows (inline thumb appears on hover, right next to title) ---- */}
      <section className="edge" style={{ paddingBottom: 120 }}>
        <div className="grid12">
          <div className="col-span-12">
            {filtered.map((p, i) => (
              <a
                key={p.slug}
                href={`#/work/${p.slug}`}
                className={`work-row reveal delay-${(i % 3) + 1}`}
              >
                <span className="num">N° {p.num}</span>
                <span className="title">{p.title}</span>
                <span className="thumb">
                  <img src={p.cover} alt="" loading="lazy" />
                </span>
                <span className="field">{p.field}</span>
                <span className="year">{p.industry} / {p.year}</span>
                <span className="arrow">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <path d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                  </svg>
                </span>
              </a>
            ))}
            {filtered.length === 0 && (
              <div style={{
                padding: "80px 0",
                textAlign: "center",
                fontFamily: "var(--serif)",
                fontStyle: "italic",
                fontSize: 28,
                color: "var(--ink-3)",
              }}>
                Nothing in this category yet — the studio works slowly.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---- Footer band ---- */}
      <section className="edge" style={{ paddingTop: 80, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-8 display display-m reveal" style={{ margin: 0 }}>
            More in the <em>archive</em>, or under embargo.
          </div>
          <div className="col-span-4 flex" style={{ alignItems: "end", justifyContent: "flex-end" }}>
            <a href="#/contact" className="link-arrow">Request access</a>
          </div>
        </div>
      </section>
    </div>
  );
}

window.WorkPage = WorkPage;
