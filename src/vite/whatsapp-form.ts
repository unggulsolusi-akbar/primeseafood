import Alpine from "alpinejs";

function template<T>(str: string, obj: T) {
  return str.replace(
    /%(\w+)%/g,
    (_, key) => (obj[key as keyof T] ?? "") as string,
  );
}

export default function whatsappForm() {
  Alpine.store("whatsappForm", {
    submit(e: SubmitEvent, to: string, text: string) {
      e.preventDefault();

      const form = e.target as HTMLFormElement;
      const data = Object.fromEntries(new FormData(form).entries());

      const body = encodeURIComponent(template(text, data));

      window.open(`https://wa.me/${to}?text=${body}`, "_blank");
    },
  });
}
