import { node } from "@elysiajs/node";
import { Elysia } from "elysia";
import ui from "./cliui";
import { edgeRouting } from "./edge";
import { cachedImageRouting } from "./image";

const app = new Elysia({ adapter: node() });

export const serve = ({ port }: { port: number }) => {
  cachedImageRouting(app);
  edgeRouting(app);

  app.listen(
    {
      port,
    },
    ({ hostname, port }) => {
      const sticker = ui.sticker();

      sticker
        .add("Started HTTP server")
        .add("")
        .add(`Address:    ${ui.colors.cyan(`http://${hostname}:${port}`)}`)
        .render();
    },
  );
};

export default app;
