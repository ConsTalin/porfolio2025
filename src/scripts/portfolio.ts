import { projects } from "../data/projects";

/* Filtro de proyectos */
const cards = document.querySelectorAll<HTMLElement>("#grid .card");
document.querySelectorAll<HTMLButtonElement>(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filters button")
      .forEach((x) => x.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    const filter = btn.dataset.filter ?? "all";
    cards.forEach((card) => {
      const kind = card.dataset.kind ?? "";
      const show =
        filter === "all" ||
        (filter === "desarrollo" && kind.includes("codigo")) ||
        (filter === "diseno" && kind.includes("wordpress"));
      card.style.display = show ? "" : "none";
      // Yuxta solo va a todo ancho en la vista "Todos"
      card.classList.toggle("featured", card.classList.contains("yuxta") && filter === "all");
    });
  });
});

/* Modal de detalle */
const modal = document.getElementById("modal") as HTMLDialogElement | null;
function openModal(title: string) {
  const p = projects.find((x) => x.title === title);
  if (!p || !modal) return;
  const img = document.getElementById("mImg") as HTMLImageElement;
  img.src = p.img;
  img.alt = p.alt;
  const thumb = document.getElementById("mThumb") as HTMLElement;
  thumb.style.aspectRatio = p.featured ? "1375/847" : "";
  img.style.objectPosition = p.featured ? "center" : "top";
  document.getElementById("mMeta")!.textContent = p.label;
  document.getElementById("mTitle")!.textContent = p.title;
  document.getElementById("mDesc")!.textContent = p.desc;
  document.getElementById("mChips")!.innerHTML = p.stack
    .map((x) => `<span class="chip">${x}</span>`)
    .join("");
  (document.getElementById("mLink") as HTMLAnchorElement).href = p.url;
  modal.showModal();
}
document.querySelectorAll<HTMLElement>("[data-project]").forEach((el) => {
  el.addEventListener("click", () => openModal(el.dataset.project ?? ""));
});
document.getElementById("mClose")?.addEventListener("click", () => modal?.close());
modal?.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

/* Marquee de habilidades */
const marquee = document.getElementById("marquee");
if (marquee) {
  const skills = [
    "HTML", "CSS", "JavaScript", "React", "TypeScript", "Astro",
    "WordPress", "Elementor", "PHP", "Node.js", "Photoshop", "Illustrator",
  ];
  const seq = skills.map((s) => `<span>${s}</span><b>✦</b>`).join("");
  marquee.innerHTML = seq + seq;
}

/* Copiar email */
document.getElementById("copyBtn")?.addEventListener("click", () => {
  const msg = document.getElementById("copyMsg");
  if (!msg) return;
  if (navigator.clipboard) {
    navigator.clipboard.writeText("constanzatalin@gmail.com").then(
      () => (msg.textContent = "Email copiado: constanzatalin@gmail.com"),
      () => (msg.textContent = "constanzatalin@gmail.com"),
    );
  } else {
    msg.textContent = "constanzatalin@gmail.com";
  }
});

/* Formulario de contacto → Netlify Function (netlify/functions/contact.ts) */
const form = document.getElementById("contactForm") as HTMLFormElement | null;
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const status = document.getElementById("formStatus");
  const data = Object.fromEntries(new FormData(form).entries());
  if (status) status.textContent = "Enviando…";
  try {
    const res = await fetch("/.netlify/functions/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json().catch(() => ({}));
    if (res.ok && result.success) {
      if (status) status.textContent = "Mensaje enviado. Te respondo lo antes posible.";
      form.reset();
    } else if (status) {
      status.textContent =
        "No se pudo enviar. Escríbeme directamente a constanzatalin@gmail.com";
    }
  } catch {
    if (status)
      status.textContent =
        "No se pudo enviar. Escríbeme directamente a constanzatalin@gmail.com";
  }
});

/* Tema claro/oscuro */
document.getElementById("themeBtn")?.addEventListener("click", () => {
  const r = document.documentElement;
  const dark =
    r.dataset.theme === "dark" ||
    (!r.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  r.dataset.theme = dark ? "light" : "dark";
});

/* Animación de aparición */
const io = new IntersectionObserver(
  (es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
