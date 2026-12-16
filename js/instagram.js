(() => {
  "use strict";

  const HANDLE = "inci_barocco_design";
  const PROFILE = `https://www.instagram.com/${HANDLE}/`;
  const PAGE_SIZE = 6;

  const grid = document.getElementById("igGrid");
  const status = document.getElementById("igStatus");
  const sentinel = document.getElementById("igSentinel");
  const lightbox = document.getElementById("igLightbox");
  const lbFrame = document.getElementById("igLightboxFrame");
  const lbCap = document.getElementById("igLightboxCap");
  const btnClose = document.getElementById("igClose");
  const btnPrev = document.getElementById("igPrev");
  const btnNext = document.getElementById("igNext");

  let posts = [];
  let cursor = 0;
  let loading = false;
  let done = false;
  let active = -1;

  const setStatus = (t) => {
    if (status) status.textContent = t;
  };

  const embedSrc = (post, captioned = false) => {
    const path = post.type === "reel" ? "reel" : "p";
    const base = `https://www.instagram.com/${path}/${post.shortcode}/embed/`;
    return captioned ? `${base}captioned/` : base;
  };

  const cardHtml = (post, index) => {
    const type = post.type === "reel" ? "Reel" : "Post";
    const title = (post.alt || `@${HANDLE}`).replace(/</g, "&lt;").replace(/"/g, "&quot;");
    return `
      <article class="ig-card" data-index="${index}" style="animation-delay:${(index % PAGE_SIZE) * 40}ms">
        <button type="button" class="ig-card__hit" aria-label="${title}">
          <span class="ig-card__badge">${type}</span>
          <iframe
            class="ig-card__embed"
            src="${embedSrc(post, false)}"
            title="${title}"
            loading="lazy"
            allowtransparency="true"
            allow="encrypted-media; clipboard-write"
            scrolling="no"></iframe>
          <span class="ig-card__veil" aria-hidden="true"></span>
        </button>
      </article>`;
  };

  const renderBatch = () => {
    if (loading || done || !grid) return;
    loading = true;
    try {
      const slice = posts.slice(cursor, cursor + PAGE_SIZE);
      if (!slice.length) {
        done = true;
        setStatus("Hamısı göstərildi · Instagram-da daha çoxuna baxın");
        return;
      }
      const start = cursor;
      grid.insertAdjacentHTML(
        "beforeend",
        slice.map((p, i) => cardHtml(p, start + i)).join("")
      );
      cursor += slice.length;
      if (cursor >= posts.length) {
        done = true;
        setStatus(`${posts.length} post · Instagram embed`);
      } else {
        setStatus(`${cursor} / ${posts.length} · aşağı sürüşdür`);
      }
    } catch (err) {
      console.error(err);
      setStatus("Yükləmə xətası — Instagram-da açın");
    } finally {
      loading = false;
    }
  };

  const openLightbox = (index) => {
    const post = posts[index];
    if (!post || !lightbox || !lbFrame) return;
    active = index;
    lbFrame.src = embedSrc(post, true);
    lbCap.innerHTML = `${post.alt || "@" + HANDLE} <a href="${post.url}" target="_blank" rel="noopener">Instagram-da aç</a>`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lbFrame) lbFrame.src = "about:blank";
    active = -1;
  };

  if (grid) {
    grid.addEventListener("click", (e) => {
      const hit = e.target.closest(".ig-card__hit, .ig-card");
      if (!hit) return;
      const card = hit.closest(".ig-card");
      if (!card) return;
      e.preventDefault();
      openLightbox(Number(card.dataset.index));
    });
  }

  btnClose?.addEventListener("click", closeLightbox);
  btnPrev?.addEventListener("click", () => {
    if (active > 0) openLightbox(active - 1);
  });
  btnNext?.addEventListener("click", () => {
    if (active < posts.length - 1) openLightbox(active + 1);
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && active > 0) openLightbox(active - 1);
    if (e.key === "ArrowRight" && active < posts.length - 1) openLightbox(active + 1);
  });

  if (sentinel) {
    new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) renderBatch();
      },
      { rootMargin: "600px 0px" }
    ).observe(sentinel);
  }

  const normalize = (list) =>
    (list || [])
      .filter((p) => p && p.shortcode && p.url)
      .map((p) => ({
        url: p.url,
        shortcode: String(p.shortcode).trim(),
        type: p.type === "reel" ? "reel" : "post",
        alt: p.alt || "",
      }));

  (async () => {
    try {
      const res = await fetch("data/instagram-posts.json", { cache: "no-store" });
      if (!res.ok) throw new Error("missing json");
      const data = await res.json();
      posts = normalize(data.posts);
      if (!posts.length) throw new Error("empty");
      setStatus(`${posts.length} post · Instagram embed`);
      renderBatch();
      // Ensure first paint even if observer was late
      if (cursor === 0) renderBatch();
    } catch (err) {
      console.error(err);
      setStatus("Lent yüklənmədi — Instagram profilinə keçin");
      if (grid) {
        grid.innerHTML = `
          <article class="ig-card ig-card--fallback">
            <div class="ig-card__fallback">
              <p class="ig-card__fallback-handle">@${HANDLE}</p>
              <a class="ig-card__fallback-link" href="${PROFILE}" target="_blank" rel="noopener">Instagram-da aç</a>
            </div>
          </article>`;
      }
    }
  })();
})();
