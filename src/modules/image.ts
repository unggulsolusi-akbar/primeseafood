import { createReadStream, existsSync, mkdir, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type app from "./app";
import axios from "axios";
import { Transformer } from "@napi-rs/image";

mkdir(resolve("./.cache"), () => {});

export function cachedImageRouting(elysia: typeof app) {
  elysia.get("/images/*", async function ({ path }) {
    const requestedFile = path.split("/").pop();
    const webpRequested = `${requestedFile?.split(".")[0]}.webp`;

    if (existsSync(resolve(".cache", webpRequested!))) {
      const nodeStream = createReadStream(resolve(".cache", webpRequested!));
      const webStream = new ReadableStream({
        start(controller) {
          nodeStream.on("data", (chunk) => controller.enqueue(chunk));
          nodeStream.on("end", () => controller.close());
          nodeStream.on("error", (err) => controller.error(err));
        },
      });

      return new Response(webStream, {
        headers: {
          "Content-Type": "image/webp",
          "Content-Disposition": `attachment; filename="${webpRequested}"`,
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    const url = new URL('https://primeseafood.nos.wjv-1.neo.id');
    url.pathname = requestedFile!;
    const { data } = await axios.get(url.toString(), {
      responseType: "arraybuffer",
    });
    const buffer = Buffer.from(data);

    const transformer = new Transformer(buffer);

    const meta = await transformer.metadata();
    const width = meta.width;
    const height = meta.height;

    if (Math.max(width, height) > 1080) {
      const newWidth =
        width >= height ? 1080 : Math.round((width / height) * 1080);
      const newHeight =
        height > width ? 1080 : Math.round((height / width) * 1080);
      transformer.resize(newWidth, newHeight);
    }

    const webpBuffer = await transformer.webp(75);

    writeFileSync(resolve(".cache", webpRequested!), webpBuffer);

    return new Response(webpBuffer as any, {
      headers: {
        "Content-Type": "image/webp",
        "Content-Disposition": `attachment; filename="${webpRequested}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  });
}
