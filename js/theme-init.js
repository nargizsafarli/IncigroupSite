/* Səhifə çəkilməmiş temanı təyin edir (ağ/qara yanıb-sönmə olmasın deyə).
   Hər səhifənin <head> hissəsində, CSS-lərdən əvvəl yüklənməlidir. */
(function () {
  var theme = "dark"; // default: qara
  try {
    if (localStorage.getItem("theme") === "light") theme = "light";
  } catch (e) {}
  document.documentElement.setAttribute("data-theme", theme);
})();