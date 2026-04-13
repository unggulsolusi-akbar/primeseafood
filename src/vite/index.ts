import "iconify-icon";

import Alpine from "alpinejs";
import scroll from "./scroll";
import menu from "./menu";
import virtual from "./virtual";
import whatsappForm from "./whatsapp-form";
import imageSlider from "./image-slider";
import productsFilter from "./products-filter";
import masonry from "./masonry";
import AOS from "aos";
import swipe from "./swipe";

window.Alpine = Alpine;

AOS.init({
  once: true,
  offset: 0,
  startEvent: "load",
});

document.addEventListener("alpine:init", () => {
  scroll();
  menu();
  virtual();
  whatsappForm();
  imageSlider();
  productsFilter();
  masonry();
  swipe();
});

window.addEventListener("load", AOS.refresh);

Alpine.start();
