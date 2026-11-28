// ===== Home page — monumental, asymmetric, Folch-esque =====
const { useState: useStateH2, useEffect: useEffectH2 } = React;

// Unused legacy lookup removed (data.cover now used throughout).
const HERO_IMAGES = {};
window.HERO_IMAGES = HERO_IMAGES;

function RotatingWord({ words, interval = 1800 }) {
  const [i, setI] = useStateH2(0);
  useEffectH2(() => {
    const id = setInterval(() => setI(v => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words, interval]);
  return <span className="rotator">{words[i]}</span>;
}

function HomePage() {
  const P = window.PROJECTS;
  // Pick 6 for mosaic in a choreographed order
  const mosaicOrder = [0, 1, 2, 3, 4, 5];
  const tiles = mosaicOrder.map((idx, i) => ({
    ...P[idx],
    tileClass: `t-0${i + 1}`,
    img: P[idx].cover,
  }));

  return (
    <div className="page">
      {/* ---- Monumental hero ---- */}
      <section className="monument">
        <div className="monument-head">
          <div className="eyebrow">
            Palmo Studio ® &nbsp; — &nbsp; Est. MMXIX &nbsp; — &nbsp; Barcelona / Brussels
          </div>
          <div className="meta">Index of work · 2026</div>
        </div>

        <h1 className="monument-title">
          <span className="line"><span className="inner">Design</span></span>
          <span className="line"><span className="inner">as a form of&nbsp;
            <RotatingWord words={["reading.", "thinking.", "editing.", "research.", "argument."]} />
          </span></span>
        </h1>

        <div className="monument-foot">
          <div className="lead">
            Six designers. Thirty-two commissions. Independent since 2019,
            working slowly on identity, editorial and civic systems.
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>↓ Selected work</div>
            <div className="meta">{String(P.length).padStart(2, "0")} projects indexed</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <a href="#/contact" className="link-arrow">Book a conversation</a>
          </div>
        </div>
      </section>

      {/* ---- Marquee lockup ---- */}
      <div className="lockup">
        <div className="lockup-row">
          {Array.from({ length: 3 }).flatMap((_, k) => [
            <span key={`a${k}`}>Brand Identity</span>,
            <span key={`b${k}`} className="dot-sep">●</span>,
            <span key={`c${k}`}>Editorial</span>,
            <span key={`d${k}`} className="dot-sep">●</span>,
            <span key={`e${k}`}>Visual Systems</span>,
            <span key={`f${k}`} className="dot-sep">●</span>,
            <span key={`g${k}`}>Signage</span>,
            <span key={`h${k}`} className="dot-sep">●</span>,
            <span key={`i${k}`}>Digital</span>,
            <span key={`j${k}`} className="dot-sep">●</span>,
          ])}
        </div>
      </div>

      {/* ---- Asymmetric mosaic ---- */}
      <section>
        <div className="edge" style={{ padding: "80px var(--edge) 32px" }}>
          <div className="grid12">
            <div className="col-span-12 flex justify-between items-baseline" style={{ paddingBottom: 14, borderBottom: "1px solid var(--rule)" }}>
              <span className="eyebrow">§ 01 — Selected, MMXXII – MMXXVI</span>
              <a href="#/work" className="meta" style={{ borderBottom: "1px solid currentColor", paddingBottom: 2 }}>Complete index →</a>
            </div>
          </div>
        </div>

        <div className="mosaic stagger">
          {tiles.map((t, i) => (
            <a
              key={t.slug}
              href={`#/work/${t.slug}`}
              className={`tile ${t.tileClass} reveal delay-${(i % 3) + 1}`}
            >
              <div className="parallax-wrap" data-parallax="0.18" style={{ width: "100%", height: "100%" }}>
                <img src={t.img} alt={t.title} loading="lazy" className="parallax-img" />
              </div>
              <div className="cap">
                <span className="n">N° {t.num}</span>
                <span>{t.field}</span>
              </div>
              <div className="overlay">
                <div className="meta-card">
                  <em>{t.title}</em><br />
                  <span style={{ fontFamily: "var(--mono)", fontStyle: "normal", fontSize: 11, letterSpacing: "0.05em", opacity: 0.9 }}>
                    {t.year} · {t.industry}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---- Position / manifesto ---- */}
      <section className="edge" style={{ paddingTop: 96, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 02 — Position</div>
          </div>
          <div className="col-span-8">
            <p className="manifesto" style={{ margin: 0 }}>
              Design is a <em>form of reading</em>. We edit before we
              draw, we treat briefs as manuscripts, and we build systems
              for institutions that <em>measure their decisions in decades</em>.
            </p>
            <div className="flex gap-32 items-center" style={{ marginTop: 48, flexWrap: "wrap" }}>
              <a href="#/about" className="link-arrow">Six principles</a>
              <span className="meta">↳ No manifesto, just commitments</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Client index ---- */}
      <section className="edge" style={{ paddingTop: 80, paddingBottom: 120, borderTop: "1px solid var(--rule)" }}>
        <div className="grid12">
          <div className="col-span-3">
            <div className="eyebrow">§ 03 — Commissioned by</div>
            <div className="meta" style={{ marginTop: 12 }}>
              A partial index<br />of clients and<br />collaborators,<br />2019 — present.
            </div>
          </div>
          <div className="col-span-9">
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              columnGap: 40,
            }}>
              {window.CLIENTS.map((c, i) => (
                <div key={c} style={{
                  padding: "16px 0",
                  borderBottom: "1px solid var(--rule-soft)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(16px, 1.4vw, 22px)",
                  letterSpacing: "-0.01em",
                }}>
                  <span>{c}</span>
                  <span className="meta" style={{ fontSize: 11 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

window.HomePage = HomePage;
