import staticPlugin from "@elysiajs/static";
import app, { serve as serveApp } from "@webco-modules/app";
import viteConnect from "@webco-modules/vite";
import type { Command } from "commander";
import strapiClient from "../../utils/strapi-client";

export default function serve(program: Command) {
  program
    .command("serve")
    .description("run development server")
    .option("-p, --port <char>", "running port", "3000")
    .action(async (options) => {
      await strapiClient.connect();
      app.use(staticPlugin());

      viteConnect(app);

      serveApp({ port: Number(options.port) });
    });
}
