import type { Command } from "commander";
import { loadConfigFromFile, build as viteBuild } from "vite";
import { cp } from "node:fs/promises";

export default function build(program: Command) {
  program
    .command("build")
    .description("build production")
    .action(async () => {
      const config = await loadConfigFromFile(
        { command: "build", mode: "production" },
        "./vite.config.ts",
      );

      await viteBuild(config!.config);

      await Bun.build({
        entrypoints: ["./src/bin/server.ts"],
        outdir: "./dist",
        target: "node",
        minify: true,
      });

      await cp("./src/templates", "./dist/src/templates", { recursive: true });

      process.exit(0);
    });
}
