import Alpine from "alpinejs";
import Swiper from "swiper";
import { Autoplay } from "swiper/modules";

Swiper.use([Autoplay]);

export default function swipe() {
  Alpine.data("swipe", () => ({
    init() {
      const swiper = new Swiper(this.$refs.container!, {
        loop: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
      });
    },
  }));
}
