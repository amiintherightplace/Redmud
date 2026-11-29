const $ = id => document.getElementById(id);
if ($("y")) $("y").textContent = new Date().getFullYear();
const burger = $("burger"), nav = $("nav");
burger.addEventListener("click", () => {
  const o = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
  burger.setAttribute("aria-label", o ? "Close menu" : "Open menu");
});
const wa = t => `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(t)}`;

if ($("tabs")) {
  const tabs = $("tabs"), items = $("items");
  const show = cat => {
    tabs.querySelectorAll(".tab").forEach(b => b.setAttribute("aria-selected", b.dataset.c === cat));
    items.innerHTML = "";
    MENU[cat].forEach(i => {
      const d = document.createElement("div"), h = document.createElement("h3"), s = document.createElement("span");
      h.textContent = i.n; s.textContent = i.d; d.append(h, s); items.append(d);
    });
  };
  Object.keys(MENU).forEach((c, k) => {
    const b = document.createElement("button");
    b.className = "tab"; b.role = "tab"; b.dataset.c = c; b.textContent = c;
    b.addEventListener("click", () => show(c));
    tabs.append(b); if (k === 0) show(c);
  });
  $("orderbtn").href = wa("Hi Redmud, I'd like to ask about an order.");
}

if ($("grid")) {
  GALLERY.forEach(g => {
    const t = document.createElement("figure");
    t.className = "tile " + (g.cls || "");
    if (g.src) {
      const im = document.createElement("img");
      im.src = g.src; im.alt = g.alt || g.cap; im.loading = "lazy"; t.append(im);
    }
    const c = document.createElement("figcaption");
    c.textContent = g.cap;
    if (!g.src && g.hint) { const s = document.createElement("small"); s.textContent = g.hint; c.append(s); }
    t.append(c); $("grid").append(t);
  });
}

if ($("form")) {
  $("form").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("n").value.trim(), m = $("m").value.trim();
    $("en").textContent = n ? "" : "Enter your name.";
    $("em").textContent = m ? "" : "Write a short message.";
    if (!n || !m) return;
    window.open(wa(`Hi Redmud, I'm ${n}. ${$("t").value}: ${m}`), "_blank", "noopener");
  });
}
