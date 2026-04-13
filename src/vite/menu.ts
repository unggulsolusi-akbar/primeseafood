import Alpine from "alpinejs";

export default function menu() {
  Alpine.data("menu", () => ({
    open: false,

    toggle() {
      this.open = !this.open;
    },
  }));
}
