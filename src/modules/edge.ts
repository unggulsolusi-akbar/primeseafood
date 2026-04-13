import { Edge } from "edge.js";
import { resolve } from "node:path";
import findRouter from "../utils/find-router";
import strapiClient, { strapiMakeUrl } from "../utils/strapi-client";
import type app from "./app";
import moment from "moment";

const edge = (() => {
  const edge = Edge.create();
  edge.mount(resolve("src/templates"));

  edge.global("strapi", strapiClient);
  edge.global("strapiMakeUrl", strapiMakeUrl);
  edge.global("moment", (date: string) => moment(date));

  return edge;
})();

export class EdgeRendered {
  public html!: string;
  public statusCode!: number;

  constructor(html: string, statusCode: number = 200) {
    this.html = html;
    this.statusCode = statusCode;
  }
}

export type EdgeGlobal = {
  viteURL?: string;
  viteCSS?: string;
};

export function edgeRouting(elysia: typeof app) {
  elysia.get(
    "*",
    async ({ path, request, query }) => {
      const { name, route } = (await findRouter(path)) || {};

      try {
        return new EdgeRendered(
          await edge.render(name ? `pages/${name}` : "errors/_404", {
            context: {
              params: route?.match(path),
              query,
              url: request.url,
            },
          }),
          name ? 200 : 404,
        );
      } catch (error) {
        return new EdgeRendered(
          await edge.render("errors/_500", {
            error,
            context: {
              params: route?.match(path),
            },
          }),
          500,
        );
      }
    },
    {
      afterHandle: ({ responseValue }) => {
        return new Response((responseValue as EdgeRendered).html, {
          headers: {
            "Content-Type": "text/html",
          },
          status: (responseValue as EdgeRendered).statusCode,
        });
      },
    },
  );
}

export default edge;
