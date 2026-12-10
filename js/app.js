/* ==========================================================================
   The Ultimate Nano Banana 3 Guide (Vietnamese Interactive Edition)
   Interactive Engine: Plate Prompt Swapper, Clipboard Copy (file:// safe),
   Search & Filter, Favorites (localStorage), Lightbox & Scrollspy
   ========================================================================== */

(function () {
  "use strict";

  const FAV_KEY = "nb3_guide_vi_favs_v1";
  const THEME_KEY = "nb3_guide_vi_theme_v1";

  let favorites = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    if (Array.isArray(saved)) favorites = new Set(saved);
  } catch (e) {
    favorites = new Set();
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(favorites)));
    } catch (e) {}
    updateFavCounter();
  }

  function updateFavCounter() {
    const el = document.getElementById("favCount");
    if (el) el.textContent = String(favorites.size);
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // ---------- Offline-safe Clipboard Copy (works on file://) ----------
  function copyText(text, btn) {
    const onSuccess = () => {
      showToast("Đã sao chép vào bộ nhớ tạm!");
      if (btn) {
        const orig = btn.innerHTML;
        btn.classList.add("copied");
        btn.innerHTML = "✓ Đã chép";
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.innerHTML = orig;
        }, 1600);
      }
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
    } else {
      fallbackCopy(text, onSuccess);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (err) {
      showToast("Không thể tự động sao chép — hãy bôi đen và nhấn Ctrl+C.");
    }
    document.body.removeChild(ta);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---------- Format template with highlighted keyword ----------
  function formatPromptHtml(template, kw) {
    return escapeHtml(template).replace("{kw}", `<span class="kw-hl">${escapeHtml(kw)}</span>`);
  }

  function formatPromptPlain(template, kw) {
    return template.replace("{kw}", kw);
  }

  // ---------- Render Interactive 9-Tile Style Plates ----------
  function renderPlates(containerId, plates) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(plates)) return;

    const frag = document.createDocumentFragment();
    plates.forEach((plate) => {
      const card = document.createElement("article");
      card.className = "plate-card searchable-item";
      card.id = plate.id;
      card.dataset.search = [
        plate.num,
        plate.titleEn,
        plate.titleVi,
        plate.templateEn,
        plate.templateVi,
        plate.noteVi,
        ...plate.items.map((it) => `${it.en} ${it.vi}`),
      ]
        .join(" ")
        .toLowerCase();
      card.dataset.favId = plate.id;

      const ratioClass = plate.ratioClass ? ` ${plate.ratioClass}` : "";
      const isFav = favorites.has(plate.id);

      const tilesHtml = plate.items
        .map(
          (item, idx) => `
        <div class="plate-tile${ratioClass}${idx === 0 ? " active" : ""}" data-idx="${idx}" title="Bấm để chèn từ khóa '${escapeHtml(item.en)}' vào câu lệnh">
          <img src="${item.img}" alt="${escapeHtml(item.en)} — ${escapeHtml(item.vi)}" loading="lazy" />
          <button type="button" class="tile-zoom-btn" data-zoom-src="${item.img}" data-zoom-cap="${escapeHtml(plate.num + ' · ' + item.en + ' (' + item.vi + ')')}" aria-label="Phóng to ảnh">🔍</button>
          <div class="tile-caption">
            <span class="tile-kw-en">${escapeHtml(item.en)}</span>
            <span class="tile-kw-vi">${escapeHtml(item.vi)}</span>
          </div>
        </div>`
        )
        .join("");

      const pillsHtml = plate.items
        .map(
          (item, idx) =>
            `<button type="button" class="kw-pill${idx === 0 ? " active" : ""}" data-idx="${idx}">${escapeHtml(item.en)}</button>`
        )
        .join("");

      const first = plate.items[0];
      const enHtml = formatPromptHtml(plate.templateEn, first.en);
      const viHtml = formatPromptHtml(plate.templateVi, first.vi);

      card.innerHTML = `
        <div class="plate-header">
          <div>
            <div class="kicker">${escapeHtml(plate.kicker)}</div>
            <h3 class="plate-title">${escapeHtml(plate.titleVi)} <span style="color:var(--text-dim);font-weight:500;font-size:0.9rem;">(${escapeHtml(plate.titleEn)})</span></h3>
          </div>
          <span class="plate-meta-badge">Trang ${escapeHtml(plate.page)} · ${plate.items.length} từ khóa</span>
        </div>

        <div class="plate-grid-9">${tilesHtml}</div>

        <div class="kw-pills-bar" aria-label="Chọn từ khóa để thay đổi câu lệnh">${pillsHtml}</div>

        <div class="prompt-block" data-plate-id="${plate.id}">
          <div class="prompt-header">
            <span class="prompt-label">Câu lệnh tương tác (bấm vào ảnh hoặc từ khóa ở trên để đổi)</span>
            <div class="prompt-actions">
              <button type="button" class="copy-btn js-copy-en">📋 Chép EN</button>
              <button type="button" class="copy-btn js-copy-both">📋 EN + VI</button>
              <button type="button" class="fav-btn js-fav-btn${isFav ? " favorited" : ""}" data-fav-id="${plate.id}" title="Lưu vào mục yêu thích">${isFav ? "★" : "☆"}</button>
            </div>
          </div>
          <p class="prompt-en js-prompt-en">${enHtml}</p>
          <p class="prompt-vi js-prompt-vi">🇻🇳 ${viHtml}</p>
        </div>

        <p class="plate-note">${escapeHtml(plate.noteVi)}</p>
        <div class="plate-footer-meta">${escapeHtml(plate.meta)}</div>
      `;

      // Wire interactive keyword switching inside this plate
      let currentIdx = 0;
      const tiles = card.querySelectorAll(".plate-tile");
      const pills = card.querySelectorAll(".kw-pill");
      const enEl = card.querySelector(".js-prompt-en");
      const viEl = card.querySelector(".js-prompt-vi");

      function selectKeyword(idx) {
        currentIdx = idx;
        tiles.forEach((t, i) => t.classList.toggle("active", i === idx));
        pills.forEach((p, i) => p.classList.toggle("active", i === idx));
        const item = plate.items[idx];
        enEl.innerHTML = formatPromptHtml(plate.templateEn, item.en);
        viEl.innerHTML = "🇻🇳 " + formatPromptHtml(plate.templateVi, item.vi);
      }

      tiles.forEach((tile) => {
        tile.addEventListener("click", (e) => {
          if (e.target.closest(".tile-zoom-btn")) return;
          selectKeyword(Number(tile.dataset.idx));
        });
      });

      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          selectKeyword(Number(pill.dataset.idx));
        });
      });

      card.querySelector(".js-copy-en").addEventListener("click", function () {
        const item = plate.items[currentIdx];
        copyText(formatPromptPlain(plate.templateEn, item.en), this);
      });

      card.querySelector(".js-copy-both").addEventListener("click", function () {
        const item = plate.items[currentIdx];
        const en = formatPromptPlain(plate.templateEn, item.en);
        const vi = formatPromptPlain(plate.templateVi, item.vi);
        copyText(`${en}\n${vi}`, this);
      });

      frag.appendChild(card);
    });

    container.appendChild(frag);
  }

  // ---------- Wire Static Prompt Blocks (Parts 03–08) ----------
  function initStaticPromptBlocks() {
    document.querySelectorAll(".prompt-block[data-en]").forEach((block, index) => {
      const en = block.dataset.en || "";
      const vi = block.dataset.vi || "";
      const favId = block.dataset.favId || `prompt-${index}`;
      const isFav = favorites.has(favId);

      const copyEnBtn = block.querySelector(".js-copy-en");
      const copyBothBtn = block.querySelector(".js-copy-both");
      const favBtn = block.querySelector(".js-fav-btn");

      if (copyEnBtn) {
        copyEnBtn.addEventListener("click", function () {
          copyText(en, this);
        });
      }
      if (copyBothBtn) {
        copyBothBtn.addEventListener("click", function () {
          copyText(`${en}\n${vi}`, this);
        });
      }
      if (favBtn) {
        favBtn.dataset.favId = favId;
        favBtn.classList.toggle("favorited", isFav);
        favBtn.textContent = isFav ? "★" : "☆";
      }
    });
  }

  // ---------- Global Favorites Handler ----------
  function initFavorites() {
    updateFavCounter();
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-fav-btn");
      if (!btn) return;
      const id = btn.dataset.favId;
      if (!id) return;
      if (favorites.has(id)) {
        favorites.delete(id);
        btn.classList.remove("favorited");
        btn.textContent = "☆";
        showToast("Đã bỏ khỏi mục yêu thích");
      } else {
        favorites.add(id);
        btn.classList.add("favorited");
        btn.textContent = "★";
        showToast("Đã lưu vào mục yêu thích ★");
      }
      saveFavorites();
      if (favOnlyMode) applyFilters();
    });
  }

  // ---------- Search & Favorites Filter ----------
  let favOnlyMode = false;
  function applyFilters() {
    const input = document.getElementById("globalSearch");
    const q = (input ? input.value : "").trim().toLowerCase();
    const banner = document.getElementById("searchBanner");
    const bannerText = document.getElementById("searchBannerText");

    const items = document.querySelectorAll(".searchable-item");
    let shown = 0;

    items.forEach((el) => {
      const text = (el.dataset.search || el.textContent || "").toLowerCase();
      const matchesQ = !q || text.includes(q);

      let matchesFav = true;
      if (favOnlyMode) {
        const directFav = el.dataset.favId && favorites.has(el.dataset.favId);
        const childFav = Array.from(el.querySelectorAll(".js-fav-btn")).some((b) =>
          favorites.has(b.dataset.favId)
        );
        matchesFav = directFav || childFav;
      }

      const visible = matchesQ && matchesFav;
      el.classList.toggle("hidden-by-filter", !visible);
      if (visible) shown++;
    });

    if (banner && bannerText) {
      if (q || favOnlyMode) {
        banner.classList.add("visible");
        const modeText = favOnlyMode ? " (chỉ hiện mục yêu thích ★)" : "";
        const qText = q ? ` cho "${q}"` : "";
        bannerText.textContent = `Hiển thị ${shown} mục phù hợp${qText}${modeText}.`;
      } else {
        banner.classList.remove("visible");
      }
    }
  }

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const favToggle = document.getElementById("favFilterBtn");
    const clearBtn = document.getElementById("clearSearchBtn");

    if (input) {
      input.addEventListener("input", applyFilters);
    }

    if (favToggle) {
      favToggle.addEventListener("click", () => {
        favOnlyMode = !favOnlyMode;
        favToggle.classList.toggle("active", favOnlyMode);
        applyFilters();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (input) input.value = "";
        favOnlyMode = false;
        if (favToggle) favToggle.classList.remove("active");
        applyFilters();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== input && !document.getElementById("lightbox").classList.contains("open")) {
        e.preventDefault();
        if (input) input.focus();
      }
    });
  }

  // ---------- Lightbox ----------
  let lbItems = [];
  let lbIdx = 0;

  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightboxImg");
    const capEl = document.getElementById("lightboxCaption");
    if (!lb || !img) return;

    // Collect all zoomable images currently visible
    lbItems = [];
    document.querySelectorAll("img").forEach((im) => {
      if (im.closest(".lightbox") || im.closest(".hidden-by-filter")) return;
      const s = im.getAttribute("src");
      if (!s) return;
      const c = im.getAttribute("alt") || "";
      lbItems.push({ src: s, cap: c });
    });

    lbIdx = lbItems.findIndex((it) => it.src === src);
    if (lbIdx < 0) {
      lbItems.unshift({ src, cap });
      lbIdx = 0;
    } else if (cap) {
      lbItems[lbIdx].cap = cap;
    }

    renderLightboxSlide();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderLightboxSlide() {
    const img = document.getElementById("lightboxImg");
    const capEl = document.getElementById("lightboxCaption");
    const item = lbItems[lbIdx];
    if (!item) return;
    img.src = item.src;
    img.alt = item.cap;
    capEl.textContent = `${item.cap} (${lbIdx + 1} / ${lbItems.length})`;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    document.addEventListener("click", (e) => {
      const zoomBtn = e.target.closest(".tile-zoom-btn");
      if (zoomBtn) {
        e.stopPropagation();
        openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCap);
        return;
      }

      const img = e.target.closest(".fig-card img, .hero-cover-frame img, .part-preview-grid img, .ref-thumb");
      if (img) {
        openLightbox(img.getAttribute("src"), img.getAttribute("alt") || "");
      }
    });

    const lb = document.getElementById("lightbox");
    if (!lb) return;

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", () => {
      if (!lbItems.length) return;
      lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
      renderLightboxSlide();
    });
    document.getElementById("lbNext").addEventListener("click", () => {
      if (!lbItems.length) return;
      lbIdx = (lbIdx + 1) % lbItems.length;
      renderLightboxSlide();
    });

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") {
        lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
        renderLightboxSlide();
      }
      if (e.key === "ArrowRight") {
        lbIdx = (lbIdx + 1) % lbItems.length;
        renderLightboxSlide();
      }
    });
  }

  // ---------- Theme Toggle & Mobile Sidebar ----------
  function initThemeAndSidebar() {
    const themeBtn = document.getElementById("themeToggle");
    try {
      if (localStorage.getItem(THEME_KEY) === "light") {
        document.body.classList.add("theme-light");
        if (themeBtn) themeBtn.textContent = "🌙";
      }
    } catch (e) {}

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("theme-light");
        themeBtn.textContent = isLight ? "🌙" : "☀️";
        try {
          localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
        } catch (e) {}
      });
    }

    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const menuBtn = document.getElementById("mobileMenuBtn");

    function closeDrawer() {
      sidebar && sidebar.classList.remove("open");
      backdrop && backdrop.classList.remove("open");
    }

    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        sidebar && sidebar.classList.toggle("open");
        backdrop && backdrop.classList.toggle("open");
      });
    }
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.querySelectorAll(".sidebar .nav-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    // Scrollspy
    const sections = Array.from(document.querySelectorAll("section[id], div.part-banner[id]"));
    const navLinks = Array.from(document.querySelectorAll(".sidebar .nav-link"));

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  // ---------- Boot ----------
  document.addEventListener("DOMContentLoaded", () => {
    if (window.NB3_DATA) {
      renderPlates("part01-plates", window.NB3_DATA.part01);
      renderPlates("part02-plates", window.NB3_DATA.part02);
      renderPlates("part03-sameface-plate", window.NB3_DATA.sameFace);
      renderPlates("part08-styles-plate", window.NB3_DATA.archStyles);
      renderPlates("part08-drawings-plate", window.NB3_DATA.archDrawings);
    }
    initStaticPromptBlocks();
    initFavorites();
    initSearch();
    initLightbox();
    initThemeAndSidebar();
  });
})();
