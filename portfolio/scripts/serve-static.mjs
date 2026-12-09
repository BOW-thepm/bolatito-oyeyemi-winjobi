// Serves build/client the way Vercel will (cleanUrls, trailingSlash: false, the vercel.json
// redirects, 404.html for unknown paths). Used by Playwright so tests run against the
// production output rather than the dev server. Usage: node scripts/serve-static.mjs [port]
import { createReadStream, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..", "build", "client");
const { redirects = [] } = JSON.parse(
  readFileSync(resolve(import.meta.dirname, "..", "vercel.json"), "utf8"),
);
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon",
};

function isFile(p) {
  try {
    return statSync(p).isFile();
  } catch {
    return false;
  }
}

function send(res, status, file) {
  res.writeHead(status, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  let path = decodeURIComponent(url.pathname);

  const redirect = redirects.find((r) => r.source === path);
  if (redirect) {
    res.writeHead(redirect.permanent ? 308 : 307, { location: redirect.destination });
    return res.end();
  }
  if (path.length > 1 && path.endsWith("/")) {
    res.writeHead(308, { location: path.slice(0, -1) + url.search });
    return res.end();
  }

  path = normalize(path).replace(/^(\.\.[/\\])+/, "");
  const base = join(root, path);
  if (!base.startsWith(root)) {
    res.writeHead(400);
    return res.end();
  }
  for (const candidate of [base, `${base}.html`, join(base, "index.html")]) {
    if (isFile(candidate)) return send(res, 200, candidate);
  }
  send(res, 404, join(root, "404.html"));
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
