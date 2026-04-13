import Alpine from "alpinejs";

export default function imageSlider() {
  Alpine.store("imageSlider", {
    showed: false,
    currentIndex: 0,
    images: [],
    show(images: string[]) {
      (this as any).images = images;
      (this as any).currentIndex = 0;
      (this as any).showed = true;
    },
    next() {
      const curr = (this as any).currentIndex;

      if (curr + 1 < (this as any).images.length) {
        (this as any).currentIndex = curr + 1;
      }
    },
    prev() {
      const curr = (this as any).currentIndex;

      if (curr - 1 >= 0) {
        (this as any).currentIndex = curr - 1;
      }
    },
    close() {
      (this as any).images = [];
      (this as any).currentIndex = 0;
      (this as any).showed = false;
    },
  });
}
