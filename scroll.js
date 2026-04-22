// ===== Scroll utilities: reveal on intersect + parallax =====
(function() {
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || els.length === 0) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  }

  function initParallax() {
    const imgs = document.querySelectorAll(".parallax-img");
    if (imgs.length === 0) return;
    let ticking = false;
    function update() {
      const vh = window.innerHeight;
      imgs.forEach((img) => {
        const wrap = img.closest(".parallax-wrap") || img.parentElement;
        if (!wrap) return;
        const r = wrap.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const progress = (r.top + r.height / 2) / vh - 0.5; // -0.5 .. 0.5
        const strength = parseFloat(wrap.getAttribute("data-parallax") || "0.15");
        const py = -progress * r.height * strength;
        img.style.setProperty("--py", py.toFixed(1) + "px");
      });
      ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Re-run after React paints
  function boot() {
    initReveal();
    initParallax();
  }

  // Trigger after each route change (React re-render)
  const mo = new MutationObserver(() => {
    clearTimeout(window.__revealTick);
    window.__revealTick = setTimeout(boot, 80);
  });
  mo.observe(document.getElementById("root"), { childList: true, subtree: true });
  window.addEventListener("load", boot);
})();
