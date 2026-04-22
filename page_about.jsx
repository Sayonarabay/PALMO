// ===== About / Studio page =====
function AboutPage() {
  return (
    <div className="page">
      {/* ---- Hero ---- */}
      <section className="edge" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <div className="grid12">
          <div className="col-span-12">
            <div className="eyebrow">About the studio</div>
          </div>
          <h1 className="display display-xl col-span-12" style={{ marginTop: 28, marginBottom: 0, fontSize: "clamp(56px, 11vw, 200px)" }}>
            A <em>small</em> studio<br />
            doing <em>serious</em> work.
          </h1>
        </div>
      </section>

      {/* ---- Manifesto ---- */}
      <section className="edge" style={{ paddingTop: 64, paddingBottom: 120 }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 01 — Position</div>
          </div>
          <div className="col-span-8">
            <p className="manifesto" style={{ margin: 0 }}>
              Palmo Studio was founded in 2019 on the conviction that design work
              is most useful when it is <em>slow, literate and accountable</em>. We are
              six designers working from Barcelona and Brussels. We commission and
              publish our own journal once a year. We teach. We refuse more projects
              than we accept.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Stats ---- */}
      <section className="edge" style={{ paddingTop: 48, paddingBottom: 120, borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
        <div className="grid12 stagger">
          {[
            { n: "31", label: "Commissions", sub: "since 2019" },
            { n: "06", label: "Designers", sub: "in-house" },
            { n: "02", label: "Studios", sub: "Barcelona, Brussels" },
            { n: "14", label: "Awards", sub: "kept in a drawer" },
          ].map((s) => (
            <div key={s.label} className="col-span-3">
              <div className="display" style={{ fontSize: "clamp(80px, 10vw, 160px)", lineHeight: 0.9, letterSpacing: "-0.04em" }}>
                {s.n}
              </div>
              <div className="eyebrow" style={{ marginTop: 16 }}>{s.label}</div>
              <div className="meta" style={{ marginTop: 6 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Principles ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 120 }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 02 — Principles</div>
            <div className="meta" style={{ marginTop: 12 }}>
              Six commitments<br />to the work.
            </div>
          </div>
          <div className="col-span-9">
            {[
              { n: "01", h: "Read before drawing", b: "Every commission begins with a week of reading. The brief is a manuscript." },
              { n: "02", h: "Subtract first", b: "The first move on any system is to remove, not to add. Most problems are already there." },
              { n: "03", h: "Typography is structure", b: "Not decoration. We treat the type system as the armature of the work." },
              { n: "04", h: "Work in public", b: "We publish our process, teach at the ENSBA, and show our mistakes." },
              { n: "05", h: "Design for maintenance", b: "The institution has to live with it. We write manuals, and we pick up the phone." },
              { n: "06", h: "Commit for the long term", b: "Most of our clients have been with us for more than four years." },
            ].map(p => (
              <div key={p.n} style={{
                display: "grid",
                gridTemplateColumns: "80px 1fr 2fr",
                gap: "var(--gutter)",
                padding: "28px 0",
                borderTop: "1px solid var(--rule-soft)",
                alignItems: "baseline",
              }}>
                <span className="meta">N° {p.n}</span>
                <span className="display" style={{ fontSize: "clamp(20px, 2vw, 30px)", lineHeight: 1.1 }}>
                  {p.h}
                </span>
                <span className="body-m" style={{ color: "var(--ink-2)" }}>{p.b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Services ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 96, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12" style={{ marginBottom: 48 }}>
          <div className="col-span-3">
            <div className="eyebrow">§ 03 — Services</div>
          </div>
          <div className="col-span-9 display display-m" style={{ margin: 0 }}>
            What we <em>design</em>.
          </div>
        </div>
        <div className="grid12">
          {window.SERVICES.map((s) => (
            <div key={s.name} className="col-span-4" style={{
              padding: "28px 0",
              borderTop: "1px solid var(--rule-soft)",
            }}>
              <div className="flex justify-between items-baseline">
                <span className="display" style={{ fontSize: "clamp(24px, 2vw, 34px)", lineHeight: 1 }}>
                  {s.name}
                </span>
                <span className="meta">N° {s.n}</span>
              </div>
              <p className="body-m" style={{ marginTop: 14, color: "var(--ink-2)" }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Team ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 96, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12" style={{ marginBottom: 48 }}>
          <div className="col-span-3">
            <div className="eyebrow">§ 04 — People</div>
          </div>
          <div className="col-span-9 display display-m" style={{ margin: 0 }}>
            Six, for now.
          </div>
        </div>
        <div className="grid12">
          {window.TEAM.map((m) => (
            <div key={m.name} className="col-span-4">
              <Placeholder
                aspect="3 / 4"
                tint={((m.since.charCodeAt(3) % 5) + 1)}
                label={`Portrait — ${m.name.split(" ")[0]}`}
                corner={m.since}
              />
              <div style={{ marginTop: 18 }}>
                <div className="display" style={{ fontSize: "clamp(20px, 1.8vw, 26px)", lineHeight: 1 }}>
                  {m.name}
                </div>
                <div className="meta" style={{ marginTop: 8 }}>{m.role} · Since {m.since}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Recognition ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 96, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 05 — Recognition</div>
            <div className="meta" style={{ marginTop: 12 }}>
              Kept in a drawer.<br />Selected, 2022–2025.
            </div>
          </div>
          <div className="col-span-9">
            {window.RECOGNITION.map((r, i) => (
              <div key={i} style={{
                display: "grid",
                gridTemplateColumns: "80px 1.2fr 1fr",
                gap: "var(--gutter)",
                padding: "22px 0",
                borderTop: "1px solid var(--rule-soft)",
                alignItems: "baseline",
              }}>
                <span className="meta">{r.year}</span>
                <span className="display" style={{ fontSize: "clamp(18px, 1.5vw, 24px)", lineHeight: 1.1 }}>
                  {r.award}
                </span>
                <span className="meta" style={{ textAlign: "right" }}>for {r.for}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Press ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 06 — Press</div>
          </div>
          <div className="col-span-9">
            {window.PRESS.map((r, i) => (
              <div key={i} style={{
                display: "grid",
                gridTemplateColumns: "80px 180px 1fr 40px",
                gap: "var(--gutter)",
                padding: "22px 0",
                borderTop: "1px solid var(--rule-soft)",
                alignItems: "baseline",
                cursor: "pointer",
              }}>
                <span className="meta">{r.year}</span>
                <span className="meta" style={{ color: "var(--ink)" }}>{r.source}</span>
                <span className="italic" style={{ fontSize: 18 }}>"{r.piece}"</span>
                <span className="meta text-right">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- Contact ----------
function ContactPage() {
  const [sent, setSent] = React.useState(false);
  return (
    <div className="page">
      <section className="edge" style={{ paddingTop: 64, paddingBottom: 48 }}>
        <div className="grid12">
          <div className="col-span-12">
            <div className="eyebrow">Contact · In conversation since MMXIX</div>
          </div>
          <h1 className="display display-xl col-span-12" style={{ marginTop: 28, marginBottom: 0, fontSize: "clamp(56px, 11vw, 200px)" }}>
            Tell us about<br />
            your <em>project</em>.
          </h1>
        </div>
      </section>

      <section className="edge" style={{ paddingTop: 64, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-4">
            <div className="eyebrow">How we begin</div>
            <p className="body-m" style={{ marginTop: 18, color: "var(--ink-2)" }}>
              We read every enquiry ourselves. If the fit is right we'll propose a
              first conversation within a week — typically over coffee in Barcelona, or a
              video call. New commissions are accepted twice a year, in January and
              September.
            </p>

            <div className="eyebrow" style={{ marginTop: 48 }}>Studios</div>
            <div className="body-m" style={{ marginTop: 12, color: "var(--ink-2)" }}>
              Carrer de Pallars 85<br />
              08018 Barcelona, Spain<br /><br />
              Rue de Flandre 46<br />
              1000 Brussels, Belgium
            </div>

            <div className="eyebrow" style={{ marginTop: 48 }}>Direct</div>
            <div className="body-m" style={{ marginTop: 12 }}>
              <a href="mailto:hello@palmostudio.com" style={{ borderBottom: "1px solid var(--ink)" }}>
                hello@palmostudio.com
              </a>
              <br />+34 93 00 00 000
            </div>
          </div>

          <form
            className="col-span-8"
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            style={{ display: "grid", gap: 0 }}
          >
            {[
              { id: "name", label: "Your name", ph: "e.g. Claire Dubois" },
              { id: "org", label: "Institution or company", ph: "e.g. Fondation Cartier" },
              { id: "email", label: "Email", ph: "name@institution.org", type: "email" },
              { id: "budget", label: "Budget range", ph: "€20k, €60k, confidential…" },
            ].map((f, i) => (
              <label key={f.id} style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                gap: 24,
                padding: "24px 0",
                borderTop: i === 0 ? "1px solid var(--rule)" : "none",
                borderBottom: "1px solid var(--rule-soft)",
                alignItems: "baseline",
              }}>
                <span className="meta" style={{ color: "var(--ink)" }}>{f.label}</span>
                <input
                  type={f.type || "text"}
                  placeholder={f.ph}
                  style={{
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontFamily: "var(--serif)",
                    fontSize: 22,
                    letterSpacing: "-0.01em",
                    color: "var(--ink)",
                    padding: 0,
                  }}
                />
              </label>
            ))}

            <label style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr",
              gap: 24,
              padding: "24px 0",
              borderBottom: "1px solid var(--rule)",
              alignItems: "baseline",
            }}>
              <span className="meta" style={{ color: "var(--ink)" }}>Tell us about the work</span>
              <textarea
                rows={5}
                placeholder="What are you working on? Where does it live? Who is it for?"
                style={{
                  border: "none",
                  outline: "none",
                  background: "transparent",
                  fontFamily: "var(--serif)",
                  fontSize: 22,
                  letterSpacing: "-0.01em",
                  color: "var(--ink)",
                  padding: 0,
                  resize: "vertical",
                }}
              />
            </label>

            <div className="flex justify-between items-center" style={{ marginTop: 32 }}>
              <span className="meta">
                We'll reply within one working week, or not at all.
              </span>
              <button type="submit" style={{
                background: "var(--ink)",
                color: "var(--paper)",
                border: "none",
                padding: "18px 28px",
                fontFamily: "var(--mono)",
                fontSize: 12,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "inline-flex",
                gap: 12,
                alignItems: "center",
                transition: "background 0.2s var(--ease)",
              }}
                onMouseEnter={(e) => e.currentTarget.style.background = "var(--accent)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "var(--ink)"}
              >
                {sent ? "Received — thank you" : "Send enquiry"}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M7 17L17 7M17 7H9M17 7v8" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

window.AboutPage = AboutPage;
window.ContactPage = ContactPage;
