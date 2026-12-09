import { copyFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { prerenderPaths } from "./app/content/routes";

export default {
  // Static site: every public page is rendered to HTML at build time.
  ssr: false,
  prerender: prerenderPaths,
  async buildEnd({ reactRouterConfig }) {
    // The catch-all route is prerendered at /404; Vercel serves /404.html with a real 404 status.
    const client = path.join(reactRouterConfig.buildDirectory, "client");
    await copyFile(path.join(client, "404/index.html"), path.join(client, "404.html"));
  },
} satisfies Config;
