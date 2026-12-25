"use strict";
/**
 * Planora — Life Planner
 * Dependency-free Node.js server (Render-ready).
 * Serves the static PWA in public/ with strict security headers.
 * Personal reminder/planner data never reaches this server:
 * the app stores it in the device's localStorage only.
 */
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const VERSION = "5.6.0";
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

const SECURITY_HEADERS = {
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
};

function send(res, status, body, contentType, extraHeaders) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    "Content-Type": contentType,
    "Content-Length": Buffer.byteLength(body),
    ...(extraHeaders || {}),
  });
  res.end(body);
}

function sendJson(res, status, payload) {
  send(res, status, JSON.stringify(payload), "application/json; charset=utf-8", {
    "Cache-Control": "no-store",
  });
}

function serveStatic(req, res, pathname) {
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  let decoded;
  try {
    decoded = decodeURIComponent(relative);
  } catch {
    return sendJson(res, 400, { ok: false, error: "Bad request" });
  }
  // Path-traversal protection: resolved path must stay inside public/.
  const filePath = path.resolve(PUBLIC_DIR, decoded);
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + path.sep)) {
    return sendJson(res, 403, { ok: false, error: "Forbidden" });
  }
  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      // No directory listing; unknown paths get a clean 404.
      return sendJson(res, 404, { ok: false, error: "Not found" });
    }
    const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    const isHtml = type.startsWith("text/html");
    const isImage = type.startsWith("image/");
    const base = path.basename(filePath);
    const noCache = isHtml || base === "sw.js" || base === "manifest.webmanifest";
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": type,
      "Content-Length": stats.size,
      "Cache-Control": noCache ? "no-cache"
        : isImage ? "public, max-age=604800"
        : "public, max-age=86400",
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(filePath).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }
  let pathname;
  try {
    pathname = new URL(req.url, "http://localhost").pathname;
  } catch {
    return sendJson(res, 400, { ok: false, error: "Bad request" });
  }
  if (pathname === "/health") {
    return sendJson(res, 200, { ok: true, app: "planora", version: VERSION });
  }
  serveStatic(req, res, pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`Planora v${VERSION} listening on http://${HOST}:${PORT}`);
});
