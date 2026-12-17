/* ==========================================================================
   ROM1DESIGN — interactions de la page
   ========================================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WORKS = window.WORKS || [];
  const CLIENTS = window.CLIENTS || [];
  const CATS = window.CATEGORIES || {};
  const byId = Object.fromEntries(WORKS.map((w) => [w.id, w]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const IMG = "assets/img/portfolio/";

  document.documentElement.classList.add("js");
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* Logo chromé : s'incline vers la souris, les reflets suivent, une lueur le traverse */
  const chromeLogo = $("[data-chrome-logo]");
  const chromeZone = $("[data-chrome-zone]");
  if (chromeLogo && chromeZone && finePointer && !reduceMotion) {
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = chromeLogo.getBoundingClientRect();
        const px = Math.min(Math.max((e.clientX - r.left) / r.width, -0.2), 1.2);
        const py = Math.min(Math.max((e.clientY - r.top) / r.height, -0.2), 1.2);
        chromeLogo.style.setProperty("--ry", `${(px - 0.5) * 18}deg`);
        chromeLogo.style.setProperty("--rx", `${(0.5 - py) * 16}deg`);
        chromeLogo.style.setProperty("--mx", `${px * 100}%`);
        chromeLogo.style.setProperty("--my", `${py * 100}%`);
        chromeLogo.style.setProperty("--by", `${20 + py * 45 + (px - 0.5) * 12}%`);
      });
    };
    chromeZone.addEventListener("pointerenter", () => {
      chromeLogo.classList.add("is-hover");
      chromeLogo.classList.remove("is-sweep");
      void chromeLogo.offsetWidth; // relance la lueur à chaque survol
      chromeLogo.classList.add("is-sweep");
    });
    chromeZone.addEventListener("pointermove", onMove);
    chromeZone.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      chromeLogo.classList.remove("is-hover");
      ["--rx", "--ry", "--mx", "--my", "--by"].forEach((p) => chromeLogo.style.removeProperty(p));
    });
  }

  // le titre apparaît dès que les polices sont prêtes (ou après 1,2 s au plus tard)
  const reveal = () => document.body.classList.add("is-loaded");
  Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1200))]).then(reveal);

  /* ------------------------------------------- Portfolio rangé par rubrique */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const grids = $$("[data-cat-grid]");
  const worksOf = (cat) => WORKS.filter((w) => w.cat === cat && w.grid !== false);

  const cardHTML = (w, eager) => `
    <figure class="card" data-cat="${w.cat}" data-id="${w.id}">
      <button class="card__btn" type="button" data-open="${w.id}" data-cursor="view" aria-label="Agrandir : ${esc(w.title)}">
        <div class="card__media" style="aspect-ratio:${w.w}/${w.h}">
          <img src="${IMG}${w.id}-sm.webp"
               srcset="${IMG}${w.id}-sm.webp 640w, ${IMG}${w.id}.webp ${w.w}w"
               sizes="(min-width:1280px) 24vw, (min-width:820px) 31vw, 48vw"
               width="${w.w}" height="${w.h}" alt="${esc(w.title)} — ${esc(CATS[w.cat] || "")}"
               loading="${eager ? "eager" : "lazy"}" decoding="async">
        </div>
      </button>
      <figcaption>
        <span class="card__title">${esc(w.title)}</span>
        <span class="card__note mono">${esc(w.note || CATS[w.cat] || "")}</span>
      </figcaption>
    </figure>`;

  grids.forEach((g) => {
    const cat = g.dataset.catGrid;
    g.innerHTML = worksOf(cat).map((w, i) => cardHTML(w, cat === "affiches" && i < 4)).join("");
  });

  /* Masonry « de gauche à droite » : chaque vignette va dans la colonne la plus courte */
  let colCount = 0;
  const colsFor = () => (innerWidth >= 1280 ? 4 : innerWidth >= 820 ? 3 : 2);
  const masonry = (force) => {
    const n = colsFor();
    if (!force && n === colCount) return;
    colCount = n;
    grids.forEach((g) => {
      const cards = $$(".card", g);
      const cols = Array.from({ length: n }, () => {
        const c = document.createElement("div");
        c.className = "grid__col";
        return c;
      });
      const heights = new Array(n).fill(0);
      cards.forEach((card) => {
        const w = byId[card.dataset.id];
        const i = heights.indexOf(Math.min(...heights));
        cols[i].appendChild(card);
        heights[i] += w.h / w.w + 0.16; // + légende
      });
      g.replaceChildren(...cols);
    });
  };
  masonry(true);
  addEventListener("resize", () => masonry(false));
  addEventListener("load", () => masonry(false));
  ["(min-width: 1280px)", "(min-width: 820px)"].forEach((q) => matchMedia(q).addEventListener("change", () => masonry(false)));

  // compteurs
  const counts = WORKS.reduce((acc, w) => ((acc[w.cat] = (acc[w.cat] || 0) + 1), acc), {});
  counts.clients = CLIENTS.length;
  $$("[data-count-for]").forEach((el) => (el.textContent = counts[el.dataset.countFor] || 0));
  $$("[data-count-label]").forEach((el) => {
    const n = counts[el.dataset.countLabel] || 0;
    el.textContent = `${String(n).padStart(2, "0")} création${n > 1 ? "s" : ""}`;
  });

  // onglets des réalisations : une seule rubrique visible, au clic ou au survol
  const tabs = $$("[data-tab]");
  const panels = tabs.map((t) => document.getElementById(t.dataset.tab));
  const showTab = (id, focus) => {
    tabs.forEach((t, i) => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      if (panels[i]) panels[i].hidden = !on;
    });
  };
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  let hoverTimer;
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => showTab(t.dataset.tab));
    if (canHover) {
      t.addEventListener("mouseenter", () => {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => showTab(t.dataset.tab), 120);
      });
      t.addEventListener("mouseleave", () => clearTimeout(hoverTimer));
    }
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      showTab(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  const fromHash = tabs.find((t) => "#" + t.dataset.tab === location.hash);
  if (fromHash) showTab(fromHash.dataset.tab);

  /* ----------------------------------------------------------- Visionneuse */
  const lb = $("[data-lightbox]");
  const lbImg = $("[data-lb-img]");
  const lbTitle = $("[data-lb-title]");
  const lbMeta = $("[data-lb-meta]");
  const lbCount = $("[data-lb-count]");
  let list = [];
  let index = 0;
  let lastFocus = null;

  const show = (i) => {
    index = (i + list.length) % list.length;
    const w = byId[list[index]];
    lbImg.classList.add("is-loading");
    const next = new Image();
    next.src = `${IMG}${w.id}.webp`;
    const swap = () => {
      lbImg.src = next.src;
      lbImg.width = w.w;
      lbImg.height = w.h;
      lbImg.alt = w.title;
      requestAnimationFrame(() => lbImg.classList.remove("is-loading"));
    };
    next.decode ? next.decode().then(swap, swap) : (next.onload = swap);
    lbTitle.textContent = w.title;
    lbMeta.textContent = [CATS[w.cat], w.note].filter(Boolean).join(" · ");
    lbCount.textContent = `${String(index + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    // précharge les voisines
    [index + 1, index - 1].forEach((j) => {
      const n = byId[list[(j + list.length) % list.length]];
      if (n) new Image().src = `${IMG}${n.id}.webp`;
    });
  };

  const open = (id, ids) => {
    list = ids && ids.length ? ids : [id];
    lastFocus = document.activeElement;
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add("is-open"));
    document.documentElement.style.overflow = "hidden";
    show(Math.max(0, list.indexOf(id)));
    $("[data-lb-close]").focus({ preventScroll: true });
  };
  const close = () => {
    lb.classList.remove("is-open");
    document.documentElement.style.overflow = "";
    setTimeout(() => (lb.hidden = true), 450);
    lastFocus && lastFocus.focus({ preventScroll: true });
  };

  // la visionneuse parcourt les créations de la même rubrique
  grids.forEach((g) => g.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    open(b.dataset.open, worksOf(g.dataset.catGrid).map((w) => w.id));
  }));

  $("[data-lb-close]").addEventListener("click", close);
  $("[data-lb-prev]").addEventListener("click", () => show(index - 1));
  $("[data-lb-next]").addEventListener("click", () => show(index + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__figure")) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "Tab") { // garde le focus dans la visionneuse
      const f = $$("button", lb);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // balayage tactile
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    sx = null;
  });

  /* --------------------------------------------------------------- Clients */
  const clientList = $("[data-clients]");
  clientList.innerHTML = CLIENTS.map((c, i) => {
    const works = c.works.filter((id) => byId[id]);
    return `
    <li class="client" data-client="${c.id}">
      <button class="client__row" type="button" aria-expanded="false" aria-controls="client-${c.id}" data-preview="${works[0] || ""}" data-cursor="link">
        <span class="client__n mono">${String(i + 1).padStart(2, "0")}</span>
        <span class="client__name">${esc(c.name)}</span>
        <span class="client__meta">
          <span class="client__kind mono">${esc(c.kind)}</span>
          <span class="client__services">${esc(c.services)}</span>
        </span>
        <span class="client__toggle" aria-hidden="true">+</span>
      </button>
      <div class="client__panel" id="client-${c.id}">
        <div class="client__inner">
          <div class="client__body">
            <p>${esc(c.text)}</p>
            <a class="client__more" href="/projets/${c.id}">Voir le projet ${esc(c.name)} →</a>
            <div class="client__gallery">
              ${works.map((id) => `
                <button type="button" data-client-open="${id}" data-cursor="view" aria-label="Agrandir : ${esc(byId[id].title)}" tabindex="-1">
                  <img src="${IMG}${id}-sm.webp" alt="${esc(byId[id].title)}" loading="lazy" decoding="async" width="${byId[id].w}" height="${byId[id].h}">
                </button>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </li>`;
  }).join("");

  const toggleClient = (li, force) => {
    const openNow = force ?? !li.classList.contains("is-open");
    li.classList.toggle("is-open", openNow);
    $(".client__row", li).setAttribute("aria-expanded", openNow);
    $$(".client__gallery button", li).forEach((b) => (b.tabIndex = openNow ? 0 : -1));
  };
  clientList.addEventListener("click", (e) => {
    const row = e.target.closest(".client__row");
    if (row) {
      const li = row.closest(".client");
      const willOpen = !li.classList.contains("is-open");
      $$(".client.is-open", clientList).forEach((o) => o !== li && toggleClient(o, false));
      toggleClient(li, willOpen);
      return;
    }
    const thumb = e.target.closest("[data-client-open]");
    if (thumb) {
      const ids = $$("[data-client-open]", thumb.closest(".client")).map((b) => b.dataset.clientOpen);
      open(thumb.dataset.clientOpen, ids);
    }
  });

  // aperçu flottant au survol (ordinateur)
  const preview = $("[data-client-preview]");
  const previewImg = $("img", preview);
  if (finePointer) {
    let px = 0, py = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (px - cx) * 0.14;
      cy += (py - cy) * 0.14;
      preview.style.left = `${cx}px`;
      preview.style.top = `${cy}px`;
      raf = Math.abs(px - cx) + Math.abs(py - cy) > 0.5 ? requestAnimationFrame(loop) : null;
    };
    clientList.addEventListener("pointermove", (e) => {
      px = e.clientX + 170; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    clientList.addEventListener("pointerover", (e) => {
      const row = e.target.closest(".client__row");
      if (!row || !row.dataset.preview || row.getAttribute("aria-expanded") === "true") {
        preview.classList.remove("is-visible");
        return;
      }
      previewImg.src = `${IMG}${row.dataset.preview}-sm.webp`;
      preview.classList.add("is-visible");
    });
    clientList.addEventListener("pointerleave", () => preview.classList.remove("is-visible"));
    clientList.addEventListener("click", () => preview.classList.remove("is-visible"));
  }

  /* ------------------------------------------------------------- Curseur */
  const cursor = $(".cursor");
  if (finePointer && cursor) {
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; cursor.classList.remove("is-hidden"); }, { passive: true });
    document.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(tick);
    };
    tick();
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor], a, button");
      cursor.classList.toggle("is-view", !!t && t.dataset.cursor === "view");
      cursor.classList.toggle("is-link", !!t && t.dataset.cursor !== "view");
    });
  }

  /* ------------------------------------------------------------- En-tête */
  const header = $("[data-header]");
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    const menuOpen = $("[data-menu]").classList.contains("is-open");
    header.classList.toggle("is-hidden", !menuOpen && y > lastY && y > innerHeight * 0.6);
    lastY = y;
  }, { passive: true });

  /* ---------------------------------------------------------------- Menu */
  const menu = $("[data-menu]");
  const menuBtn = $("[data-menu-btn]");
  const setMenu = (on) => {
    menuBtn.setAttribute("aria-expanded", on);
    $(".visually-hidden", menuBtn).textContent = on ? "Fermer le menu" : "Ouvrir le menu";
    if (on) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
      document.documentElement.style.overflow = "hidden";
    } else {
      menu.classList.remove("is-open");
      document.documentElement.style.overflow = "";
      setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 800);
    }
  };
  menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });

  /* ------------------------------------------------------- Apparitions */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal], .contact__title").forEach((el) => io.observe(el));
})();
