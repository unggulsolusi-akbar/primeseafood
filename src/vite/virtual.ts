import "pannellum";
import Alpine from "alpinejs";

declare const pannellum: any;

export default function virtual() {
  Alpine.data("panoramaViewer", (config: { image: string; options: any }) => ({
    viewer: null,

    init() {
      this.viewer = pannellum.viewer(this.$refs.container, {
        type: "equirectangular",
        panorama: config.image,
        autoLoad: true,
        showControls: true,
        ...config.options,
      });
    },
  }));
}
