(() => {
  const c = window.PAJE || {}, $ = s => document.querySelectorAll(s), $1 = s => document.querySelector(s);
  const num = (c.whatsapp || "").replace(/\D/g, "");
  $("[data-wa]").forEach(a => {
    if (num) {
      a.href = `https://wa.me/${num}?text=${encodeURIComponent(c.mensagem || "")}`;
      a.target = "_blank"; a.rel = "noopener";
    } else a.addEventListener("click", () => {
      $1("#aviso").textContent = "WhatsApp em breve. Por enquanto, chame no Instagram @paje97.motos.";
    });
  });
  $("[data-info]").forEach(e => { const v = c[e.dataset.info]; if (v) e.textContent = v; });
  if (c.mapa) {
    const f = Object.assign(document.createElement("iframe"), { src: c.mapa, title: "Mapa da oficina", loading: "lazy" });
    $1("#mapa").replaceChildren(f);
  }
  $1("#ano").textContent = new Date().getFullYear();

  // Menu mobile
  const b = $1(".burger"), m = $1("#menu");
  const toggle = o => {
    m.classList.toggle("open", o);
    b.setAttribute("aria-expanded", o);
    b.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
    document.documentElement.style.overflow = o ? "hidden" : "";
    $("main,footer,.float").forEach(e => e.inert = o);
  };
  b.addEventListener("click", () => toggle(!m.classList.contains("open")));
  m.addEventListener("click", e => { if (e.target.closest("a")) toggle(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && m.classList.contains("open")) { toggle(false); b.focus(); } });
  matchMedia("(min-width: 961px)").addEventListener("change", e => { if (e.matches) toggle(false); });

  // Entrada ao rolar: só fade, só no desktop e sem preferência por menos movimento
  if ("IntersectionObserver" in window && matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); }
    }), { threshold: .12 });
    $(".reveal").forEach(e => { e.classList.add("wait"); io.observe(e); });
  }

  // Cabeçalho e seção atual (1 cálculo por quadro, indicador só move quando a seção muda)
  const top = $1(".top"), links = [...$(".links a")], ind = $1(".ind"), secs = links.map(a => $1(a.hash));
  let cur, busy = false;
  const place = () => { if (cur) { ind.style.width = cur.offsetWidth - 24 + "px"; ind.style.translate = cur.offsetLeft + 12 + "px"; } };
  const update = () => {
    busy = false;
    top.classList.toggle("scrolled", scrollY > 30);
    let n = links[0];
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .4) n = links[i]; });
    if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) n = links.at(-1);
    if (n !== cur) { cur?.removeAttribute("aria-current"); cur = n; n.setAttribute("aria-current", "true"); place(); }
  };
  addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", () => { place(); update(); });
  document.fonts.ready.then(place);
  update();
})();
