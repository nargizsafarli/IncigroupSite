/* ============================================================
   İNCİ BAROCCO GROUP — motion system
   Lenis smooth scroll + GSAP ScrollTrigger choreography
   ============================================================ */

(() => {
  "use strict";

  if (typeof gsap === "undefined") {
    console.warn("GSAP yüklənməyib: main.js animasiyaları işləməyəcək.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Avtomatik animasiya atributları (data-fade olmayan səhifələr üçün) ---------- */

  const autoFade = [
    ".section-label",
    ".about-content p",
    ".stat-item",
    ".contact-box",
    ".footer__inner",
  ];
  autoFade.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (!el.hasAttribute("data-fade")) el.setAttribute("data-fade", "");
    });
  });
  document
    .querySelectorAll(".about-left h2, .inci-hero-title, .inci-hero-subtitle")
    .forEach((el) => {
      if (!el.hasAttribute("data-split-lines") && !el.hasAttribute("data-hero-fade")) {
        el.setAttribute(el.matches(".about-left h2") ? "data-split-lines" : "data-hero-fade", "");
      }
    });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMobile = window.matchMedia("(max-width: 760px)").matches;

  /* ---------- Smooth scroll (Lenis) ---------- */

  let lenis = null;
  if (!reducedMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- Anchor navigation (delegated, works for injected header too) ---------- */

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute("href");
    if (!id || id.length < 2) return;
    let target = null;
    try {
      target = document.querySelector(id);
    } catch (err) {
      return;
    }
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Text splitting helpers ---------- */

  const makeMaskedWord = (text) => {
    const mask = document.createElement("span");
    mask.className = "word-mask";
    mask.style.cssText =
      "display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:0.08em;margin-bottom:-0.08em;";
    const inner = document.createElement("span");
    inner.className = "word-inner";
    inner.style.cssText = "display:inline-block;will-change:transform;";
    inner.textContent = text;
    mask.appendChild(inner);
    return mask;
  };

  const splitWordsMasked = (el) => {
    const nodes = [...el.childNodes];
    el.textContent = "";
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach((piece) => {
          if (!piece.trim()) {
            el.appendChild(document.createTextNode(" "));
            return;
          }
          el.appendChild(makeMaskedWord(piece));
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const wrapper = makeMaskedWord("");
        const inner = wrapper.firstChild;
        inner.appendChild(node.cloneNode(true));
        inner.firstChild.textContent = node.textContent;
        el.appendChild(wrapper);
        el.appendChild(document.createTextNode(" "));
      }
    });
    return el.querySelectorAll(".word-inner");
  };

  const splitWordsPlain = (el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = word;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return el.querySelectorAll(".word");
  };

  /* Splits text into .char spans, wrapping "birlikdə" in <em> */
  const splitCharsWithEm = (el, emWord) => {
    const full = el.textContent;
    el.textContent = "";
    full.split(new RegExp("(" + emWord + ")")).forEach((part) => {
      if (!part) return;
      if (part === emWord) {
        const em = document.createElement("em");
        [...part].forEach((ch) => {
          const span = document.createElement("span");
          span.className = "char";
          span.textContent = ch;
          em.appendChild(span);
        });
        el.appendChild(em);
      } else {
        [...part].forEach((ch) => {
          const span = document.createElement("span");
          span.className = "char";
          span.textContent = ch === " " ? "\u00A0" : ch;
          el.appendChild(span);
        });
      }
    });
    return [...el.querySelectorAll(".char")];
  };

  /* ---------- Initial states (hero / preloader exist only on the home page) ---------- */

  const preloader = document.getElementById("preloader");
  const heroFadeEls = document.querySelectorAll("[data-hero-fade]");
  const heroSlideActive = document.querySelector(".hero__slide.is-active");

  if (heroFadeEls.length) gsap.set(heroFadeEls, { opacity: 0, y: 26 });
  if (heroSlideActive) gsap.set(heroSlideActive, { opacity: 0, y: 28 });

  const signatureEl = document.querySelector("[data-signature]");
  let signatureChars = [];
  if (signatureEl) {
    signatureChars = splitCharsWithEm(signatureEl, "birlikdə");
    gsap.set(signatureChars, { opacity: 0, y: 10, rotate: 4 });
  }

  /* ---------- Hero rotator ---------- */

  const startHeroRotator = () => {
    const slides = gsap.utils.toArray("[data-hero-slide]");
    if (!slides.length) return;

    const hold = [4.0, 3.6, 4.0, 5.0];

    const setActive = (i) => {
      slides.forEach((slide, n) => {
        const active = n === i;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
    };

    const animateIn = (i) => {
      const slide = slides[i];
      setActive(i);

      if (reducedMotion) {
        gsap.set(slide, { opacity: 1, y: 0, visibility: "visible" });
        if (i === 3 && signatureChars.length) gsap.set(signatureChars, { opacity: 1, y: 0, rotate: 0 });
        return Promise.resolve();
      }

      if (i === 3 && signatureChars.length) {
        gsap.set(signatureChars, { opacity: 0, y: 16, rotate: 8, scale: 0.96 });
        gsap.set(slide, { opacity: 1, y: 0, visibility: "visible" });
        return gsap
          .to(signatureChars, {
            opacity: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 0.12,
            stagger: 0.042,
            ease: "power2.out",
          })
          .then();
      }

      gsap.set(slide, { opacity: 0, y: 28, visibility: "visible" });
      return gsap.to(slide, { opacity: 1, y: 0, duration: 1.05, ease: "expo.out" }).then();
    };

    const animateOut = (i) => {
      const slide = slides[i];
      if (reducedMotion) {
        gsap.set(slide, { opacity: 0, visibility: "hidden" });
        slide.classList.remove("is-active");
        return Promise.resolve();
      }
      return gsap.to(slide, { opacity: 0, y: -16, duration: 0.6, ease: "power2.in" }).then(() => {
        slide.classList.remove("is-active");
        slide.setAttribute("aria-hidden", "true");
        gsap.set(slide, { visibility: "hidden", y: 18 });
      });
    };

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    const loop = async () => {
      await wait(reducedMotion ? 2000 : hold[0] * 1000);
      await animateOut(0);
      let index = 1;

      while (true) {
        await animateIn(index);
        await wait(reducedMotion ? 2000 : hold[index] * 1000);
        await animateOut(index);
        index = (index + 1) % slides.length;
      }
    };

    loop();
  };

  /* ---------- Preloader (only if present on the page) ---------- */

  if (preloader) {
    const preloaderCount = document.getElementById("preloaderCount");
    const preloaderBar = document.getElementById("preloaderBar");

    const criticalAssets = [
      "assets/img/logo-full.png",
      "assets/img/hero.jpg",
      "assets/img/project-living-tv.jpg",
      "assets/img/project-kitchen-brass.jpg",
      "assets/img/project-bedroom-blue.jpg",
      "assets/img/project-bathroom-marble.jpg",
    ];

    let loaded = 0;
    const progress = { value: 0 };
    const totalAssets = criticalAssets.length;

    const renderProgress = () => {
      if (preloaderCount) preloaderCount.textContent = Math.round(progress.value);
      if (preloaderBar) gsap.set(preloaderBar, { scaleX: progress.value / 100 });
    };

    const assetLoaded = () => {
      loaded += 1;
      gsap.to(progress, {
        value: Math.round((loaded / totalAssets) * 100),
        duration: 0.5,
        ease: "power2.out",
        onUpdate: renderProgress,
      });
    };

    const assetPromises = criticalAssets.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = () => {
            assetLoaded();
            resolve();
          };
          img.src = src;
        })
    );

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const minDelay = new Promise((r) => setTimeout(r, reducedMotion ? 100 : 1400));
    const failsafe = new Promise((r) => setTimeout(r, 6000));

    if (document.querySelector(".preloader__logo")) {
      gsap.from(".preloader__logo", { opacity: 0, y: 16, duration: 0.9, ease: "power2.out" });
    }
    if (document.querySelector(".preloader__line")) {
      gsap.from(".preloader__line", { opacity: 0, y: 12, duration: 0.8, delay: 0.2, ease: "power2.out" });
    }

    Promise.race([Promise.all([...assetPromises, fontsReady, minDelay]), failsafe]).then(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => {
          preloader.remove();
          startHeroRotator();
        },
      });

      intro.to(progress, { value: 100, duration: 0.4, onUpdate: renderProgress });

      if (document.querySelector(".preloader__inner")) {
        intro.to(".preloader__inner", { opacity: 0, y: -24, duration: 0.55, ease: "power2.in" });
      }

      intro.to(preloader, {
        yPercent: -100,
        duration: reducedMotion ? 0.01 : 1.0,
        ease: "expo.inOut",
      });

      if (heroSlideActive) {
        intro.to(".hero__slide.is-active", { opacity: 1, y: 0, duration: 1.15, ease: "expo.out" }, "-=0.45");
      }
      if (heroFadeEls.length) {
        intro.to("[data-hero-fade]", { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, "-=0.75");
      }
    });
  } else {
    /* No preloader on this page: reveal hero content immediately, if any */
    if (heroFadeEls.length) gsap.to(heroFadeEls, { opacity: 1, y: 0, duration: 1, stagger: 0.12 });
    if (heroSlideActive) gsap.to(heroSlideActive, { opacity: 1, y: 0, duration: 1.15, ease: "expo.out" });
    startHeroRotator();
  }

  if (reducedMotion) {
    if (heroFadeEls.length) gsap.set(heroFadeEls, { opacity: 1, y: 0 });
    if (heroSlideActive) gsap.set(heroSlideActive, { opacity: 1, y: 0 });
  }

  /* ---------- Hero scroll parallax ---------- */

  if (!reducedMotion && document.querySelector("#hero")) {
    if (document.querySelector("[data-hero-media]")) {
      gsap.to("[data-hero-media]", {
        yPercent: 16,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
      });
    }
    if (document.querySelector(".hero__content")) {
      gsap.to(".hero__content", {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "75% top", scrub: true },
      });
    }
  }

  /* ---------- Marquee ---------- */

  const marqueeTrack = document.querySelector("[data-marquee]");
  if (marqueeTrack) {
    if (reducedMotion) {
      gsap.set(marqueeTrack, { x: 0 });
    } else {
      const marqueeTween = gsap.to(marqueeTrack, {
        xPercent: -50,
        duration: 26,
        ease: "none",
        repeat: -1,
      });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-2.4, 2.4, self.getVelocity() / 900);
          gsap.to(marqueeTween, { timeScale: 1 + Math.abs(v) * 0.9, duration: 0.4, overwrite: true });
        },
      });
    }
  }

  /* ---------- Section head rules ---------- */

  gsap.utils.toArray(".section-head__rule").forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: rule, start: "top 88%" },
    });
  });

  /* ---------- Masked word reveals for titles ---------- */

  document.querySelectorAll("[data-split-lines]").forEach((el) => {
    const words = splitWordsMasked(el);
    if (reducedMotion) return;
    gsap.from(words, {
      yPercent: 118,
      duration: 1.15,
      ease: "expo.out",
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: "top 86%" },
    });
  });

  /* ---------- About statement — scrub word reveal ---------- */

  const statement = document.querySelector("[data-words]");
  if (statement) {
    const words = splitWordsPlain(statement);
    if (reducedMotion) {
      gsap.set(words, { opacity: 1 });
    } else {
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 45%", scrub: true },
        }
      );
    }
  }

  /* ---------- Image clip reveals ---------- */

  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    if (reducedMotion) return;
    gsap.fromTo(
      el,
      { clipPath: "inset(14% 8% 14% 8%)", opacity: 0.35 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 82%" },
      }
    );
  });

  /* ---------- Inner image parallax ---------- */

  gsap.utils.toArray("[data-parallax-img]").forEach((img) => {
    if (reducedMotion) return;
    gsap.fromTo(
      img,
      { yPercent: -9 },
      {
        yPercent: 9,
        ease: "none",
        scrollTrigger: {
          trigger: img.closest("figure") || img,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  /* ---------- Quote band parallax ---------- */

  const band = document.querySelector("[data-band-parallax]");
  if (band && !reducedMotion && document.querySelector(".quoteband")) {
    gsap.fromTo(
      band,
      { yPercent: -12 },
      {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ".quoteband", start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  }

  /* ---------- Quote band premium text animation ---------- */

  const quoteLine = document.querySelector("[data-quote-line]");
  if (quoteLine) {
    const quoteChars = splitCharsWithEm(quoteLine, "birlikdə");
    if (reducedMotion) {
      gsap.set(quoteChars, { opacity: 1, y: 0 });
    } else {
      gsap.set(quoteChars, { opacity: 0, y: 40, rotateX: 55, transformOrigin: "50% 100%" });
      gsap.to(quoteChars, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1.05,
        stagger: 0.028,
        ease: "expo.out",
        scrollTrigger: { trigger: ".quoteband", start: "top 70%" },
      });
    }
  }

  /* ---------- Inline muted videos (about / craft) ---------- */

  document.querySelectorAll(".about__video, .craft__video").forEach((video) => {
    video.muted = true;
    video.playsInline = true;
    const tryPlay = () => video.play().catch(() => {});
    tryPlay();
    video.addEventListener("loadeddata", tryPlay, { once: true });
  });

  /* ---------- Horizontal projects ---------- */

  const pinWrap = document.querySelector("[data-horizontal]");
  const track = document.querySelector("[data-horizontal-track]");

  if (pinWrap && track) {
    if (reducedMotion || isMobile) {
      pinWrap.style.overflowX = "auto";
      pinWrap.style.webkitOverflowScrolling = "touch";
      pinWrap.style.paddingBottom = "2rem";
    } else {
      const getDistance = () => track.scrollWidth - window.innerWidth;
      const horizontalTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          start: "top top",
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray("[data-hparallax]").forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".project"),
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray(".project").forEach((card) => {
        gsap.from(card, {
          opacity: 0.3,
          y: 60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: horizontalTween,
            start: "left 92%",
          },
        });
      });
    }
  }

  /* ---------- Fade-up elements ---------- */
    /* ---------- Yanlardan / aşağıdan giriş (xidmətlər səhifəsi) ---------- */

  // const slideIn = (el, from) => {
  //   if (reducedMotion) return;
  //   const vars = {
  //     opacity: 0,
  //     duration: 1.1,
  //     ease: "power3.out",
  //     onStart: () => { el.style.transition = "none"; },        // CSS transition ilə toqquşmasın
  //     clearProps: "transform,opacity,transition",               // bitəndən sonra hover effektləri qayıtsın
  //     scrollTrigger: { trigger: el, start: "top 90%", once: true },
  //   };
  //   if (from === "left") vars.x = -90;
  //   else if (from === "right") vars.x = 90;
  //   else vars.y = 60;
  //   gsap.from(el, vars);
  // };
  /* ---------- Yanlardan / aşağıdan giriş (xidmətlər + modern/klassik səhifələr) ---------- */

  const slideIn = (el, from) => {
    if (reducedMotion) return;
    const vars = {
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      onStart: () => { el.style.transition = "none"; },   // CSS transition ilə toqquşmasın
      clearProps: "transform,opacity,transition",          // bitəndən sonra hover effektləri qayıtsın
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    };
    if (from === "left") vars.x = -90;
    else if (from === "right") vars.x = 90;
    else vars.y = 60;
    gsap.from(el, vars);
  };

  /* Kartın hansı sütunda olduğuna görə istiqamət seç */
  const cardDirection = (card) => {
    const r = card.getBoundingClientRect();
    if (r.width > window.innerWidth * 0.7) return "up";          // tək sütun (mobil)
    const center = (r.left + r.width / 2) / window.innerWidth;
    if (center < 0.4) return "left";
    if (center > 0.6) return "right";
    return "up";                                                  // 3 sütunda ortadakı
  };
  /* ---------- Fasad səhifəsi ---------- */

  /* Hero: yazılar ardıcıl yuxarı çıxır, statistika da arxasınca */
  if (!reducedMotion && document.querySelector(".fs-hero__content")) {
    gsap.from(".fs-hero__content > *", {
      opacity: 0,
      y: 40,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.14,
      delay: 0.2,
      clearProps: "transform,opacity",
    });
  }
    /* ---------- Əlaqə səhifəsi ---------- */

  /* Hero: overline → başlıq → düymə ardıcıl yuxarı çıxır */
  if (!reducedMotion && document.querySelector(".contact__hero-title")) {
    gsap.from(".contact__overline, .contact__hero-title, .contact .contact__actions", {
      opacity: 0,
      y: 44,
      duration: 1.2,
      ease: "power3.out",
      stagger: 0.18,
      delay: 0.2,
      clearProps: "transform,opacity",
    });
  }

  /* Bölmə başlıqları: aşağıdan */
  document.querySelectorAll(".social-title, .map-title, .map-container").forEach((el) => slideIn(el, "up"));

  /* Əlaqə kartları (Telefon / Ünvan / E-mail): soldan, ortadan aşağıdan, sağdan */
  document.querySelectorAll(".contact__card").forEach((el) => slideIn(el, cardDirection(el)));

  /* Sosial media kartları: biri soldan, biri sağdan (mobildə aşağıdan) */
  document.querySelectorAll(".social-card").forEach((el, i) => {
    const single = el.getBoundingClientRect().width > window.innerWidth * 0.7;
    slideIn(el, single ? "up" : i % 2 === 0 ? "left" : "right");
  });

  /* Bölmə başlıqları: aşağıdan */
  document.querySelectorAll(".fs-head, .fs-mat-head, .fs-ba-hint").forEach((el) => slideIn(el, "up"));

  /* Kartlar: sol sütun soldan, sağ sütun sağdan, mobil aşağıdan */
  document
    .querySelectorAll(".fs-card, .fs-vcard, .fs-mat, .fs-step")
    .forEach((el) => slideIn(el, cardDirection(el)));

  /* Əvvəl/Sonra bölməsi: mətn soldan, slider sağdan (mobildə aşağıdan) */
  document.querySelectorAll(".fs-ba-text, .fs-ba-demo").forEach((el) => {
    const dir = cardDirection(el);
    slideIn(el, el.classList.contains("fs-ba-text") ? dir : dir);
  });
  document.querySelectorAll(".fs-check").forEach((el) => slideIn(el, "left"));
  /* Başlıqlar, filtrlər, CTA: aşağıdan */
  document.querySelectorAll(".inci-filters, .inci-faq-title, .inci-cta-box").forEach((el) => slideIn(el, "up"));

  /* Kartlar: xidmətlər + modern/klassik/neoklassik/minimalist modellər */
  document.querySelectorAll(".inci-card, .classic-card").forEach((card) => slideIn(card, cardDirection(card)));

  /* FAQ: növbə ilə soldan / sağdan */
  document.querySelectorAll(".inci-faq-item").forEach((item, i) => slideIn(item, i % 2 === 0 ? "left" : "right"));

  /* Modellər səhifəsinin hero yazısı: yuxarıdan aşağı ardıcıl çıxır */
  if (!reducedMotion && document.querySelector(".classic-hero__content")) {
    gsap.from(".classic-hero__content > *", {
      opacity: 0,
      y: 40,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.15,
      delay: 0.2,
      clearProps: "transform,opacity",
    });
  }

  /* Filtr və FAQ açılanda səhifənin hündürlüyü dəyişir → trigger-ləri yenilə */
  document.querySelectorAll(".inci-filter-btn, .inci-faq-question").forEach((el) => {
    el.addEventListener("click", () => setTimeout(() => ScrollTrigger.refresh(), 60));
  });
  /* Filtr düymələri və sərlövhələr: aşağıdan */
  document.querySelectorAll(".inci-filters, .inci-faq-title, .inci-cta-box").forEach((el) => slideIn(el, "up"));

  /* Kartlar: sol sütun → soldan, sağ sütun → sağdan, tək sütun (mobil) → aşağıdan */
  document.querySelectorAll(".inci-card").forEach((card) => {
    const r = card.getBoundingClientRect();
    const singleColumn = r.width > window.innerWidth * 0.7;
    const center = r.left + r.width / 2;
    slideIn(card, singleColumn ? "up" : center < window.innerWidth / 2 ? "left" : "right");
  });

  /* FAQ: növbə ilə soldan / sağdan */
  document.querySelectorAll(".inci-faq-item").forEach((item, i) => {
    slideIn(item, i % 2 === 0 ? "left" : "right");
  });

  /* Filtr və FAQ açılanda səhifənin hündürlüyü dəyişir → trigger-ləri yenilə */
  document.querySelectorAll(".inci-filter-btn, .inci-faq-question").forEach((el) => {
    el.addEventListener("click", () => setTimeout(() => ScrollTrigger.refresh(), 60));
  });

  gsap.utils.toArray("[data-fade]").forEach((el) => {
    if (reducedMotion) return;
    gsap.from(el, {
      opacity: 0,
      y: 34,
      duration: 1.1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  /* ---------- Service rows ---------- */

  gsap.utils.toArray("[data-service]").forEach((row, i) => {
    if (reducedMotion) return;
    gsap.from(row, {
      opacity: 0,
      y: 44,
      duration: 1,
      delay: i * 0.06,
      ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 90%" },
    });
  });

  /* ---------- Process stack ---------- */

  const steps = gsap.utils.toArray("[data-step]");
  if (!reducedMotion && steps.length) {
    steps.forEach((step, i) => {
      if (i === steps.length - 1) return;
      gsap.to(step, {
        scale: 0.94,
        filter: "brightness(0.55)",
        transformOrigin: "center top",
        ease: "none",
        scrollTrigger: {
          trigger: steps[i + 1],
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
      });
    });
    steps.forEach((step) => {
      gsap.from(step, {
        opacity: 0,
        y: 70,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: step, start: "top 92%" },
      });
    });
  }

  /* ---------- Counters ---------- */

  gsap.utils.toArray("[data-counter]").forEach((el) => {
    const target = Number(el.dataset.counter);
    if (reducedMotion) {
      el.textContent = target;
      return;
    }
    const obj = { value: 0 };
    gsap.to(obj, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => (el.textContent = Math.round(obj.value)),
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  /* ---------- Contact premium monochrome title ---------- */

  const contactTitle = document.querySelector("[data-contact-title]");
  if (contactTitle && document.querySelector("#elaqe")) {
    const words = contactTitle.querySelectorAll("[data-contact-word]");
    const allChars = [];

    words.forEach((word) => {
      const text = word.textContent;
      word.textContent = "";
      [...text].forEach((ch) => {
        const span = document.createElement("span");
        span.className = "char";
        span.textContent = ch === " " ? "\u00A0" : ch;
        word.appendChild(span);
        allChars.push(span);
      });
    });

    const fades = gsap.utils.toArray("[data-contact-fade]");

    if (reducedMotion) {
      gsap.set(allChars, { opacity: 1, y: 0 });
      gsap.set(fades, { opacity: 1, y: 0 });
    } else {
      gsap.set(allChars, {
        opacity: 0,
        yPercent: 110,
        rotateX: 70,
        transformOrigin: "50% 100%",
      });
      gsap.set(fades, { opacity: 0, y: 28 });

      const contactTl = gsap.timeline({
        scrollTrigger: { trigger: "#elaqe", start: "top 68%" },
      });

      if (fades[0]) {
        contactTl.to(fades[0], { opacity: 0.78, y: 0, duration: 0.9, ease: "power3.out" });
      }
      contactTl.to(
        allChars,
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: 1.15,
          stagger: 0.032,
          ease: "expo.out",
        },
        "-=0.35"
      );
      if (fades.length > 1) {
        contactTl.to(
          fades.slice(1),
          { opacity: 1, y: 0, duration: 0.95, stagger: 0.12, ease: "power3.out" },
          "-=0.55"
        );
      }
    }
  }

  /* ---------- Header behaviour (header may be injected by layout.js) ---------- */

  let lastScroll = 0;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const header = document.getElementById("header") || document.querySelector("#site-header header");
      if (!header) return;
      const y = self.scroll();
      header.classList.toggle("is-scrolled", y > 60);
      if (y > 320 && y > lastScroll) header.classList.add("is-hidden");
      else header.classList.remove("is-hidden");
      lastScroll = y;
    },
  });

  /* ---------- Magnetic elements ---------- */

  if (isFinePointer && !reducedMotion) {
    document.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = 0.32;
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
        yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
      });
    });
  }

  /* ---------- Custom cursor ---------- */

  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const cursorLabel = document.getElementById("cursorLabel");

  if (isFinePointer && !reducedMotion && cursorDot && cursorRing) {
    const dotX = gsap.quickTo(cursorDot, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(cursorDot, "y", { duration: 0.12, ease: "power2.out" });
    const ringX = gsap.quickTo(cursorRing, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(cursorRing, "y", { duration: 0.45, ease: "power3.out" });

    window.addEventListener("mousemove", (e) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    });

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (cursorLabel) cursorLabel.textContent = el.dataset.cursor;
        cursorRing.classList.add("is-active");
      });
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("is-active"));
    });

    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (!el.closest("[data-cursor]")) cursorRing.classList.add("is-active");
      });
      el.addEventListener("mouseleave", () => {
        if (!el.closest("[data-cursor]")) cursorRing.classList.remove("is-active");
      });
    });
  }

  /* ---------- Design style windows ---------- */

  const styleWins = document.querySelectorAll("[data-style-win]");
  const styleTabs = document.querySelectorAll("[data-style-tab]");
  if (styleWins.length && styleTabs.length) {
    const activateStyle = (key) => {
      styleWins.forEach((win) => {
        win.classList.toggle("is-active", win.dataset.style === key);
      });
      styleTabs.forEach((tab) => {
        const on = tab.dataset.styleTab === key;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
    };
    styleTabs.forEach((tab) => {
      tab.addEventListener("click", () => activateStyle(tab.dataset.styleTab));
    });
  }

  /* ---------- Mobile menu (single implementation, delegated) ----------
     Elements are looked up at click time, so it also works when the
     header is injected later by layout.js.

     DÜZƏLİŞ: klik handler-i CAPTURE fazasında işləyir və hadisəni dayandırır.
     Beləliklə layout.js-də (və ya başqa yerdə) eyni düymə üçün yazılmış
     ikinci handler işləmir və menyu "açılıb dərhal bağlanmır".
     Backdrop elementi yoxdursa, avtomatik yaradılır. */

  const ensureBackdrop = () => {
    let backdrop = document.querySelector(".mobile-menu-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "mobile-menu-backdrop";
      document.body.appendChild(backdrop);
    }
    return backdrop;
  };

  const closeMobileMenu = () => {
    const navToggle = document.querySelector(".nav-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const mobileBackdrop = document.querySelector(".mobile-menu-backdrop");

    if (navToggle) {
      navToggle.classList.remove("is-active");
      navToggle.setAttribute("aria-expanded", "false");
    }
    if (mobileMenu) {
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
    if (mobileBackdrop) mobileBackdrop.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    if (lenis) lenis.start();
  };

  const openMobileMenu = () => {
    const navToggle = document.querySelector(".nav-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    if (!navToggle || !mobileMenu) return;
    const mobileBackdrop = ensureBackdrop();

    navToggle.classList.add("is-active");
    mobileMenu.classList.add("is-open");
    mobileBackdrop.classList.add("is-open");
    document.body.classList.add("menu-open");
    navToggle.setAttribute("aria-expanded", "true");
    mobileMenu.setAttribute("aria-hidden", "false");
     mobileMenu.setAttribute("data-lenis-prevent", "");   // <-- YENİ
    if (lenis) lenis.stop();
  };

  document.addEventListener(
    "click",
    (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest(".nav-toggle")) {
        e.stopPropagation();
        const mobileMenu = document.querySelector(".mobile-menu");
        if (mobileMenu && mobileMenu.classList.contains("is-open")) closeMobileMenu();
        else openMobileMenu();
        return;
      }

      if (target.closest(".mobile-menu__close") || target.closest(".mobile-menu-backdrop")) {
        e.stopPropagation();
        closeMobileMenu();
        return;
      }

      const stylesTrigger = target.closest(".mobile-menu__styles-trigger");
      if (stylesTrigger) {
        e.stopPropagation();
        const mobileStyles = document.querySelector(".mobile-menu__styles");
        if (mobileStyles) {
          const isOpen = mobileStyles.classList.toggle("is-open");
          stylesTrigger.setAttribute("aria-expanded", String(isOpen));
        }
        return;
      }

      if (
        target.closest(".mobile-menu__link") ||
        target.closest(".mobile-menu__subitem") ||
        target.closest(".mobile-menu__contact")
      ) {
        closeMobileMenu();
      }
    },
    true // capture: layout.js-dəki eyni handler-dən əvvəl işləsin
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  /* ---------- Videos ---------- */

  document.querySelectorAll("video").forEach((video) => {
    const tryPlay = () => video.play().catch(() => {});
    if (video.readyState >= 2) tryPlay();
    else video.addEventListener("canplay", tryPlay, { once: true });
  });

  /* ---------- Refresh after full load ---------- */

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();