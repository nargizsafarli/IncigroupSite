document.getElementById("site-header").innerHTML = `
<header id="header" class="header">
  <div class="header__inner">
    <a href="index.html" class="header__brand">
      <span class="logo-glow logo-glow--header">
        <img src="assets/img/logo-full.png" alt="İNCİ GROUP" class="header__logo logo-glow__img" />
        <span class="logo-glow__shine" aria-hidden="true"></span>
      </span>
    </a>

    <nav class="header__nav" aria-label="Əsas naviqasiya">
      <a href="index.html" class="nav-link" data-i18n="nav.home"></a>

      <!-- INTERYER -->
      <div class="nav-dropdown">
        <a href="#" class="nav-link nav-dropdown__trigger" data-magnetic>
          <span data-i18n="nav.styles"></span>
          <span class="nav-dropdown__arrow"><i class="fa-solid fa-chevron-down icon-drp2"></i></span>
        </a>
        <div class="nav-dropdown__menu">
          <a href="modern.html" class="nav-dropdown__item" data-i18n="nav.modern"></a>
          <a href="minimalist.html" class="nav-dropdown__item" data-i18n="nav.minimalist"></a>
          <a href="neoklassik.html" class="nav-dropdown__item" data-i18n="nav.neoclassic"></a>
          <a href="klassik.html" class="nav-dropdown__item" data-i18n="nav.classic"></a>
        </div>
      </div>

      <!-- FASAD -->
      <a href="fasad.html" class="nav-link" data-i18n="nav.facade"></a>

      <a href="xidmetler.html" class="nav-link" data-i18n="nav.services"></a>
      <a href="haqqimizda.html" class="nav-link" data-i18n="nav.about"></a>
    </nav>

    <div class="header__right">
      <div class="header__social">
        <a href="https://www.instagram.com/incigroupdesign?stkn=ZThvOWlsdmRpdGVs" class="header__social-link" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
        <a href="https://wa.me/994101100781" class="header__social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
        <a href="https://www.tiktok.com/@incigroupdesign?_r=1&_t=ZS-9A016AlRzcK" class="header__social-link" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
      </div>
<button class="theme-toggle" type="button" aria-label="Rejimi dəyiş" data-i18n-aria="theme.toggle">
  <i class="fa-solid fa-sun icon-sun"></i>
  <i class="fa-solid fa-moon icon-moon"></i>
</button>
      <div class="language-dropdown">
        <div class="language-dropdown__current">
          <img src="./assets/img/classic/bayraq.png" alt="AZ" />
          <span>AZ</span>
          <i class="fa-solid fa-chevron-down icon-drp"></i>
        </div>
        <div class="language-dropdown__menu">
          <a href="#" class="language-dropdown__item" data-lang="az">
            <img src="./assets/img/classic/bayraq.png" alt="Azərbaycan" />
            <span data-i18n="lang.az">AZ</span>
          </a>
          <a href="#" class="language-dropdown__item" data-lang="ru">
            <img src="./assets/img/classic/rus-flag.png" alt="Русский" />
            <span data-i18n="lang.ru">RU</span>
          </a>
        </div>
      </div>

      <a href="elaqe.html" class="header__cta"><span data-i18n="nav.contact"></span></a>

      <button class="nav-toggle" type="button" aria-label="Menyunu aç" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>

<div class="mobile-menu-backdrop"></div>

<aside class="mobile-menu" aria-hidden="true">
  <button class="mobile-menu__close" type="button" aria-label="Menyunu bağla">
    <i class="fa-solid fa-xmark"></i>
  </button>

  <nav class="mobile-menu__nav">
   <a href="index.html" class="mobile-menu__link" data-i18n="nav.home"></a>
    <a href="haqqimizda.html" class="mobile-menu__link" data-i18n="nav.about"></a>

    <!-- INTERYER -->
    <div class="mobile-menu__styles">
      <button class="mobile-menu__styles-trigger" type="button" aria-expanded="false">
        <span data-i18n="nav.styles"></span>
        <i class="fa-solid fa-chevron-down mobile-menu__styles-arrow"></i>
      </button>
      <div class="mobile-menu__submenu">
        <div class="mobile-menu__submenu-inner">
          <a href="modern.html" class="mobile-menu__subitem" data-i18n="nav.modern"></a>
          <a href="minimalist.html" class="mobile-menu__subitem" data-i18n="nav.minimalist"></a>
          <a href="neoklassik.html" class="mobile-menu__subitem" data-i18n="nav.neoclassic"></a>
          <a href="klassik.html" class="mobile-menu__subitem" data-i18n="nav.classic"></a>
        </div>
      </div>
    </div>

    <!-- FASAD -->
    <a href="fasad.html" class="mobile-menu__link" data-i18n="nav.facade"></a>

    <a href="xidmetler.html" class="mobile-menu__link" data-i18n="nav.services"></a>
    <a href="proses.html" class="mobile-menu__link" data-i18n="nav.process"></a>
  </nav>

  <div class="mobile-menu__social">
    <a href="https://www.instagram.com/incigroupdesign?stkn=ZThvOWlsdmRpdGVs" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
    <a href="https://wa.me/994101100781" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
    <a href="https://www.tiktok.com/@incigroupdesign?_r=1&_t=ZS-9A016AlRzcK" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
  </div>
<button class="theme-toggle theme-toggle--menu" type="button" aria-label="Rejimi dəyiş" data-i18n-aria="theme.toggle">
  <i class="fa-solid fa-sun icon-sun"></i>
  <i class="fa-solid fa-moon icon-moon"></i>
  <span data-i18n="theme.toggle">Rejimi dəyiş</span>
</button>
  <a href="elaqe.html" class="mobile-menu__contact" data-i18n="nav.contact"></a>
</aside>
`;

/* =========================================
   MOBİL MENYU (hamburger)
========================================= */
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".mobile-menu");
  const backdrop = document.querySelector(".mobile-menu-backdrop");
  const closeBtn = document.querySelector(".mobile-menu__close");
  const styleBoxes = document.querySelectorAll(".mobile-menu__styles");

  if (!toggle || !menu) return;

  function openMenu() {
    menu.classList.add("is-open");
    backdrop.classList.add("is-open");
    toggle.classList.add("is-active");
    toggle.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
  }

  function closeMenu() {
    menu.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    toggle.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  toggle.addEventListener("click", function () {
    menu.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  closeBtn.addEventListener("click", closeMenu);
  backdrop.addEventListener("click", closeMenu);

  // Interyer dropdown-u (mobil)
  styleBoxes.forEach(function (box) {
    const btn = box.querySelector(".mobile-menu__styles-trigger");

    btn.addEventListener("click", function () {
      const willOpen = !box.classList.contains("is-open");

      styleBoxes.forEach(function (other) {
        other.classList.remove("is-open");
        other
          .querySelector(".mobile-menu__styles-trigger")
          .setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        box.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Linkə basanda menyu bağlansın
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
})();

/* =========================================
   SCROLL: header şəffafdan qaraya
========================================= */
(function () {
  const header = document.querySelector(".header");
  if (!header) return;

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 15);
  }

  window.addEventListener("scroll", onScroll);
  onScroll();
})();

/* =========================================
   DARK / LIGHT
========================================= */
(function () {
  const root = document.documentElement;

  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  });
})();