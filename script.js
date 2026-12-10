/* Gerdau — script do site demonstrativo. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  /* ---------- Menu mobile ---------- */
  const toggle = $("#menuToggle");
  const nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Header ao rolar ---------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal + contadores ---------- */
  const animateCount = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1600;
    const step = (t) => {
      const k = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased).toLocaleString("pt-BR") + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      $$("[data-count]", en.target).forEach(animateCount);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });

  /* ---------- Depoimentos ---------- */
  const track = $("#sliderTrack");
  const dotsWrap = $("#sliderDots");
  const slides = track.children.length;
  let idx = 0;
  let timer;
  for (let i = 0; i < slides; i++) {
    dotsWrap.insertAdjacentHTML("beforeend", `<button aria-label="Depoimento ${i + 1}"></button>`);
  }
  const dots = $$("button", dotsWrap);
  const go = (i) => {
    idx = (i + slides) % slides;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("is-active", j === idx));
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(idx + 1), 5000); };
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
  go(0);
  auto();

  /* ---------- Modal "Fale conosco" ---------- */
  const modal = $("#modal");
  const openModal = () => { modal.hidden = false; $("#modalClose").focus(); };
  const closeModal = () => { modal.hidden = true; $("#floatBtn").focus(); };
  $("#floatBtn").addEventListener("click", openModal);
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalCta").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  $("#ano").textContent = new Date().getFullYear();
})();
