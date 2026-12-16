document.addEventListener("DOMContentLoaded", function () {

    /* ---------- SLIDER ---------- */
    document.querySelectorAll("[data-slider]").forEach(function (slider) {

        const track = slider.querySelector(".slider__track");
        const slides = slider.querySelectorAll(".slider__slide");
        const prevBtn = slider.querySelector(".slider__btn--prev");
        const nextBtn = slider.querySelector(".slider__btn--next");
        const dotsBox = slider.querySelector(".slider__dots");

        let index = 0;

        // Yalnız 1 şəkil varsa ox və nöqtələr gizlənir
        if (slides.length < 2) {
            slider.classList.add("is-single");
            return;
        }

        // Nöqtələri yarat
        slides.forEach(function (_, i) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "slider__dot" + (i === 0 ? " is-active" : "");
            dot.setAttribute("aria-label", (i + 1) + ". şəkil");

            dot.addEventListener("click", function (e) {
                e.stopPropagation();
                goTo(i);
            });

            dotsBox.appendChild(dot);
        });

        const dots = dotsBox.querySelectorAll(".slider__dot");

        function goTo(i) {
            index = (i + slides.length) % slides.length;
            track.style.transform = "translateX(-" + index * 100 + "%)";

            dots.forEach(function (d, k) {
                d.classList.toggle("is-active", k === index);
            });
        }

        prevBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            goTo(index - 1);
        });

        nextBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            goTo(index + 1);
        });

        // Telefonda barmaqla sürüşdürmə (swipe)
        let startX = 0;
        let startY = 0;

        slider.addEventListener("touchstart", function (e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }, { passive: true });

        slider.addEventListener("touchend", function (e) {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;

            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                goTo(dx < 0 ? index + 1 : index - 1);
            }
        }, { passive: true });
    });


    /* ---------- TELEFONDA MƏTNİ AÇMAQ (toxunmaqla) ---------- */
    const cards = document.querySelectorAll(".classic-card");

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            // Yalnız hover olmayan cihazlarda (telefon/planşet)
            if (!window.matchMedia("(hover: none)").matches) return;

            const isOpen = card.classList.contains("is-open");

            cards.forEach(function (c) { c.classList.remove("is-open"); });

            if (!isOpen) card.classList.add("is-open");
        });
    });

});