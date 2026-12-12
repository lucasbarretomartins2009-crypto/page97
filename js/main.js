(() => {
  const c = window.PAJE || {}, $ = s => document.querySelectorAll(s);
  const num = (c.whatsapp || "").replace(/\D/g, "");
  $("[data-wa]").forEach(a => {
    if (num) {
      a.href = `https://wa.me/${num}?text=${encodeURIComponent(c.mensagem || "")}`;
      a.target = "_blank"; a.rel = "noopener";
    } else a.addEventListener("click", () => {
      document.getElementById("aviso").textContent = "WhatsApp em breve. Por enquanto, chame no Instagram @paje97.motos.";
    });
  });
  $("[data-info]").forEach(e => { const v = c[e.dataset.info]; if (v) e.textContent = v; });
  if (c.mapa) {
    const f = Object.assign(document.createElement("iframe"), { src: c.mapa, title: "Mapa da oficina", loading: "lazy" });
    document.getElementById("mapa").replaceChildren(f);
  }
  const b = document.querySelector(".burger"), m = document.getElementById("menu");
  const toggle = o => { m.classList.toggle("open", o); b.setAttribute("aria-expanded", o); b.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu"); };
  b.addEventListener("click", () => toggle(!m.classList.contains("open")));
  m.addEventListener("click", e => { if (e.target.closest("a")) toggle(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && m.classList.contains("open")) { toggle(false); b.focus(); } });
  document.getElementById("ano").textContent = new Date().getFullYear();
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); }
    }), { threshold: .12 });
    $(".reveal").forEach(e => { e.classList.add("wait"); io.observe(e); });
  }
})();

(() => {
  const b = document.querySelector(".burger"), m = document.getElementById("menu");
  const veil = document.createElement("div");
  veil.className = "veil"; veil.setAttribute("aria-hidden", "true"); m.before(veil);
  new MutationObserver(() => {
    const o = m.classList.contains("open");
    veil.classList.toggle("open", o);
    document.documentElement.style.overflow = o ? "hidden" : "";
    document.querySelectorAll("main,footer,.float").forEach(e => e.inert = o);
  }).observe(m, { attributes: true, attributeFilter: ["class"] });
  matchMedia("(min-width: 961px)").addEventListener("change", e => { if (e.matches && m.classList.contains("open")) b.click(); });
  addEventListener("scroll", () => document.documentElement.style.setProperty("--sy", Math.min(scrollY, 900)), { passive: true });
})();

(() => {
  const top = document.querySelector(".top"), links = [...document.querySelectorAll(".links a")], ind = document.querySelector(".ind");
  const update = () => {
    top.classList.toggle("scrolled", scrollY > 30);
    let cur = links[0];
    links.forEach(a => { if (document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .4) cur = a; });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = links.at(-1);
    links.forEach(a => a === cur ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    ind.style.width = cur.offsetWidth - 24 + "px";
    ind.style.translate = cur.offsetLeft + 12 + "px";
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  document.fonts.ready.then(update);
  update();
})();
