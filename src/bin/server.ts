import app, { serve } from "@webco-modules/app";
import edge from "@webco-modules/edge";
import strapiClient from "../utils/strapi-client";

await strapiClient.connect();

app.onBeforeHandle(() => {
  edge.global("viteURL", "/index.js");
  edge.global("viteCSS", "/style.css");
});

serve({ port: Number(process.env.PORT || 3000) });
