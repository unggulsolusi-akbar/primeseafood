import Alpine from "alpinejs";
import Masonry from "masonry-layout";
import imagesLoaded from "imagesloaded";

export default function masonry() {
  Alpine.data("masonry", () => ({
    init() {
      imagesLoaded(this.$refs.container!, () => {
        new Masonry(this.$refs.container!, {
          itemSelector: ".masonry-item",
          columnWidth: ".masonry-item",
        });
      });
    },
  }));
}
