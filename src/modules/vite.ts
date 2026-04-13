import { connect } from "elysia-connect-middleware";
import { createServer } from "vite";
import type app from "./app";
import edge, { EdgeRendered } from "./edge";

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});

export default function viteConnect(elysia: typeof app) {
  edge.global('viteURL', "/src/vite/index.ts");
  edge.global('viteCSS', "/src/assets/style.css");

  elysia.use(connect(vite.middlewares));

  elysia.onAfterHandle(async ({ responseValue, request }) => {
    if (responseValue instanceof EdgeRendered) {
      responseValue.html = await vite.transformIndexHtml(
        request.url,
        responseValue.html,
      );
    }
  });
}
