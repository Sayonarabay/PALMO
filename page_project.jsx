// ===== Case helpers: gallery, motion, palette =====
function CaseFigure({ item, ratio }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="case-fig">
      <div className="media" style={{ aspectRatio: ratio }}>
        {item.video ? (
          <video ref={ref} src={item.video} poster={item.poster} muted loop playsInline preload="metadata" aria-label={item.caption} />
        ) : (
          <img src={item.src} alt={item.caption} loading="lazy" />
        )}
      </div>
      <figcaption>
        <span className="fig-n">{item.fig}</span>
        <span>{item.caption}</span>
      </figcaption>
    </figure>
  );
}

function CaseGallery({ project }) {
  return (
    <section className="edge case-gallery">
      {project.gallery.map((block, i) =>
        block.layout === "pair" ? (
          <div key={i} className="case-pair reveal">
            {block.items.map((it, j) => <CaseFigure key={j} item={it} />)}
          </div>
        ) : (
          <div key={i} className="case-full reveal">
            <CaseFigure item={block} />
          </div>
        )
      )}
    </section>
  );
}

function CasePalette({ palette }) {
  return (
    <section className="edge case-palette">
      <div className="grid12">
        <div className="col-span-3">
          <div className="eyebrow">§ Chromatic score</div>
          <div className="meta" style={{ marginTop: 12 }}>
            One pair for the festival,<br />one dissonant pair<br />per concert.
          </div>
        </div>
        <div className="col-span-9 case-swatches">
          {palette.map(p => (
            <div key={p.name} className="swatch" title={`${p.a} / ${p.b}`}>
              <div className="bars" style={{ "--a": p.a, "--b": p.b }} />
              <div className="swatch-meta">
                <span>{p.name}</span>
                <span>{p.a.toUpperCase()}</span>
                <span>{p.b.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Project detail page =====
function ProjectPage({ slug, nav }) {
  const project = window.PROJECTS.find(p => p.slug === slug);
  if (!project) {
    return (
      <div className="page edge" style={{ padding: "120px var(--edge)" }}>
        <h1 className="display display-l">Not found.</h1>
        <p className="body-l mt-16">
          That project does not exist, or has been moved to the archive.
        </p>
        <div className="mt-32"><a href="#/work" className="link-arrow">Back to work</a></div>
      </div>
    );
  }

  const idx = window.PROJECTS.findIndex(p => p.slug === slug);
  const next = window.PROJECTS[(idx + 1) % window.PROJECTS.length];

  const dark = project.theme === "dark";
  const pageStyle = project.accent ? { "--accent": project.accent } : undefined;

  return (
    <div className={`page${dark ? " case-dark" : ""}`} style={pageStyle}>
      {/* ---- Header ---- */}
      <section className="edge project-hero">
        <div className="grid12">
          <div className="col-span-12" style={{ paddingBottom: 18, borderBottom: "1px solid var(--rule-soft)" }}>
            <div className="flex justify-between items-baseline">
              <a href="#/work" className="meta" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 12H5m0 0l6-6m-6 6l6 6" />
                </svg>
                Index
              </a>
              <span className="meta">Case N° {project.num} / {String(window.PROJECTS.length).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="col-span-12">
            <div className="eyebrow" style={{ marginTop: 40 }}>
              {project.field} · {project.industry} · {project.year}
            </div>
          </div>

          <h1 className="display display-xl col-span-12" style={{ marginTop: 20, marginBottom: 0, fontSize: "clamp(56px, 11vw, 200px)" }}>
            {project.title}
          </h1>

          <div className="col-span-6 body-l" style={{ marginTop: 40 }}>
            <span className="italic" style={{ fontSize: "1.05em" }}>{project.subtitle}</span>
          </div>
          <div className="col-span-4" />
          <div className="col-span-2" style={{ marginTop: 40 }}>
            <div className="meta">Deliverables</div>
            <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "grid", gap: 4 }}>
              {project.deliverables.map(d => (
                <li key={d} style={{ fontFamily: "var(--serif)", fontSize: 15 }}>— {d}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cover with parallax */}
        <div className="project-cover parallax-wrap" data-parallax="0.2" style={{ position: "relative" }}>
          <img src={project.cover} alt={project.title} className="parallax-img" style={{ display: "block" }} />
          <div style={{
            position: "absolute", left: 14, top: 14,
            fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.04em",
            color: "var(--ink)", background: "var(--paper)",
            padding: "4px 8px", border: "1px solid var(--rule)",
            textTransform: "uppercase", zIndex: 2,
          }}>{project.caption}</div>
          <div style={{
            position: "absolute", right: 14, bottom: 14,
            fontFamily: "var(--mono)", fontSize: 11,
            color: "var(--paper)", mixBlendMode: "difference", zIndex: 2,
          }}>{project.title} / cover</div>
        </div>
      </section>

      {/* ---- Body ---- */}
      <section className="edge project-body">
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ Essay</div>
            <div className="meta" style={{ marginTop: 12 }}>
              A note on the work.<br />
              14 minutes to read aloud.
            </div>
          </div>
          <div className="col-span-7 body-l" style={{ fontSize: 19, lineHeight: 1.6 }}>
            {project.essay ? (
              <>
                <p style={{ margin: 0 }}>
                  <span className="drop">{project.title.charAt(0)}</span>
                  {project.summary}
                </p>
                {project.essay.map((para, i) => (
                  <p key={i} style={{ marginTop: 24 }}>{para}</p>
                ))}
              </>
            ) : (
              <>
                <p style={{ margin: 0 }}>
                  <span className="drop">{project.title.charAt(0)}</span>
                  {project.summary} The project began with a week of reading and a careful
                  audit of what already existed — the studio's first move is always to
                  subtract rather than to add. From that reading, a set of constraints
                  emerged that would govern the rest of the work.
                </p>
                <p style={{ marginTop: 24 }}>
                  Typography is used here as structural material: not decoration laid on top
                  of a grid, but the grid itself. Each page is a negotiation between the
                  size of a paragraph, the weight of a heading, and the amount of air
                  needed to hold the two in equilibrium. Colour is almost absent — a
                  single accent, used sparingly.
                </p>
                <p style={{ marginTop: 24 }}>
                  The system is designed to be maintained by the institution itself. We
                  delivered a concise manual, a type licence, and a set of InDesign
                  templates that the in-house team has extended twice since.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {project.gallery ? (
        <>
          {project.palette && <CasePalette palette={project.palette} />}
          <CaseGallery project={project} />
        </>
      ) : (
        <>
      {/* ---- Pair spread ---- */}
      <section className="edge project-pair">
        <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden" }}>
          <img src={project.spreadImgA} alt={project.spreadA} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <span className="label" style={{ position: "absolute", left: 14, top: 14, fontFamily: "var(--mono)", fontSize: 11, background: "var(--paper)", padding: "4px 8px", border: "1px solid var(--rule)", textTransform: "uppercase" }}>{project.spreadA}</span>
          <span style={{ position: "absolute", right: 14, bottom: 14, fontFamily: "var(--mono)", fontSize: 11, color: "var(--paper)", mixBlendMode: "difference" }}>Fig. 01</span>
        </div>
        <div style={{ position: "relative", aspectRatio: "4 / 5", overflow: "hidden" }}>
          <img src={project.spreadImgB} alt={project.spreadB} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <span className="label" style={{ position: "absolute", left: 14, top: 14, fontFamily: "var(--mono)", fontSize: 11, background: "var(--paper)", padding: "4px 8px", border: "1px solid var(--rule)", textTransform: "uppercase" }}>{project.spreadB}</span>
          <span style={{ position: "absolute", right: 14, bottom: 14, fontFamily: "var(--mono)", fontSize: 11, color: "var(--paper)", mixBlendMode: "difference" }}>Fig. 02</span>
        </div>
      </section>

      {/* ---- Tall spread ---- */}
      <section className="edge" style={{ paddingBottom: 40 }}>
        <div className="grid12">
          <div className="col-span-2">
            <div className="eyebrow">Fig. 03</div>
            <div className="meta" style={{ marginTop: 12 }}>
              {project.spreadC}
            </div>
          </div>
          <div className="col-span-10" style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
            <img src={project.spreadImgC} alt={project.spreadC} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <span style={{ position: "absolute", right: 14, bottom: 14, fontFamily: "var(--mono)", fontSize: 11, color: "var(--paper)", mixBlendMode: "difference" }}>{project.title} / production</span>
          </div>
        </div>
      </section>

        </>
      )}

      {/* ---- Pullquote ---- */}
      <section className="edge" style={{ padding: "120px var(--edge)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-1">
            <span className="display" style={{ fontSize: 88, lineHeight: 0.8, color: "var(--accent)" }}>“</span>
          </div>
          <div className="col-span-10 display display-m" style={{ fontStyle: "italic", margin: 0 }}>
            {project.quote ? project.quote : (
              <>A system that treats its reader as an adult, and its subject with the
              seriousness it deserves — nothing more, and <em>nothing less</em>.</>
            )}
          </div>
          <div className="col-span-12 meta" style={{ marginTop: 32, textAlign: "right" }}>
            — {project.quoteBy || `Étapes, on the ${project.title} programme`}
          </div>
        </div>
      </section>

      {/* ---- Credits ---- */}
      <section className="edge" style={{ padding: "80px var(--edge) 120px" }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">Credits</div>
          </div>
          <div className="col-span-9">
            {(project.credits || [
              ["Creative direction", "Claire Marchand"],
              ["Design", "Benoît Deslandes, Inès Cortázar"],
              ["Production", "Juliette Bréan"],
              ["Photography", "Camille Moirenc"],
              ["Printing", "Escourbiac, Graulhet"],
              ["Paper", "Arjowiggins Rives Shetland 120gsm"],
              ["Typography", "Grilli Type GT Alpina, Commercial Type Söhne"],
            ]).map(([k, v]) => (
              <div key={k} style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                padding: "16px 0",
                borderBottom: "1px solid var(--rule-soft)",
                fontSize: 14,
              }}>
                <span className="meta">{k}</span>
                <span style={{ fontFamily: "var(--serif)", fontSize: 17 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Next project ---- */}
      <section className="edge" style={{ paddingTop: 80, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <a href={`#/work/${next.slug}`} className="grid12" style={{ display: "grid" }}>
          <div className="col-span-12 meta" style={{ marginBottom: 20 }}>
            Next, N° {next.num} →
          </div>
          <div className="col-span-8">
            <div className="display display-l" style={{ margin: 0 }}>
              {next.title}
            </div>
            <div className="meta" style={{ marginTop: 18 }}>{next.field} · {next.year}</div>
          </div>
          <div className="col-span-4">
            <div style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }}>
              <img src={next.cover} alt={next.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <span style={{ position: "absolute", right: 14, bottom: 14, fontFamily: "var(--mono)", fontSize: 11, color: "var(--paper)", mixBlendMode: "difference" }}>{next.year}</span>
            </div>
          </div>
        </a>
      </section>
    </div>
  );
}

window.ProjectPage = ProjectPage;
