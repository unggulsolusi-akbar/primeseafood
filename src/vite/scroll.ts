import Alpine from "alpinejs";

export default function scroll() {
  Alpine.store("scroll", {
    scrolled: window.scrollY > 0,

    init() {
      window.addEventListener("scroll", () => {
        (this as { scrolled: boolean }).scrolled = window.scrollY > 0;
      });
    },
  });

  (Alpine.store("scroll") as { init: () => void }).init();
}