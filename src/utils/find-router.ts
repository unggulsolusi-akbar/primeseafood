import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import Route from "route-parser";

export default async function findRouter(
  path: string,
): Promise<{ name: string; route: Route } | undefined> {
  const routes = (
    await readdir(resolve("src/templates/pages"), {
      recursive: true,
    })
  )
    .filter((el) => el.match(/\.edge$/))
    .sort((a, b) => {
      const normalize = (str: string) =>
        str
          .split("")
          .map((c) => {
            // Jika alfanumerik, beri prioritas normal (kode 0)
            if (/[a-zA-Z0-9]/.test(c)) return c;
            // Jika non-alfanumerik, ubah agar muncul di belakang huruf
            return String.fromCharCode(c.charCodeAt(0) + 1000);
          })
          .join("");

      const na = normalize(a);
      const nb = normalize(b);

      return na.localeCompare(nb);
    })
    .map((item) => {
      const name = "/" + item.replace("\\", "/").replace(/\.edge$/, "");

      const route = new Route(
        name
          .replace(/\[([A-Za-z0-9]+)\]/gm, ":$1")
          .replace(/\/index$/, "/")
          .replace(/([^\s])\/$/, "$1"),
      );

      return {
        name,
        route,
      };
    });

  return routes.find((el) => el.route.match(path));
}
