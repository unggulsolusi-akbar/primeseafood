import Alpine from "alpinejs";

export default function productsFilter() {
  Alpine.store("productsFilter", {
    find(currentUrl: string, query: string, sort: string) {
      const curr = currentUrl.split("?")[0];

      window.location.href = `${curr}?${new URLSearchParams({
        q: query,
        sort,
      })}`;
    },
  });
}
