// Backend of the visual editor: sign-in, draft, publish, history and photos.
import crypto from "crypto";
import express, { type Express, type NextFunction, type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { emptyContent, parseContent, phoneHref, SETTINGS, type SiteContent } from "../shared/content";

const isProduction = process.env.NODE_ENV === "production";
const PASSWORD = process.env.EDITOR_PASSWORD ?? "";
const MIN_PASSWORD = 10;
const COOKIE = "amj_editor";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const HISTORY_LIMIT = 40;

// Railway wipes the container's disk on every deploy; only a volume survives.
const volume = process.env.CONTENT_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH;
const root = path.resolve(volume || "data");
const uploadsDir = path.join(root, "uploads");
const historyDir = path.join(root, "history");
const draftFile = path.join(root, "draft.json");
const publishedFile = path.join(root, "published.json");

/** Why the editor can't be used, or null when it is ready. */
const unavailable =
  PASSWORD.length < MIN_PASSWORD ? "password" : isProduction && !volume ? "storage" : null;

function writeJson(file: string, data: unknown) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(data));
  fs.renameSync(temp, file);
}

function readContent(file: string): SiteContent | null {
  try {
    return parseContent(JSON.parse(fs.readFileSync(file, "utf-8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error(`[editor] could not read ${file}`, error);
    }
    return null;
  }
}

let published = readContent(publishedFile) ?? emptyContent();
let draft = readContent(draftFile) ?? published;
const revisionOf = (content: SiteContent) =>
  crypto.createHash("sha256").update(JSON.stringify(content)).digest("hex").slice(0, 16);

// --- Session -------------------------------------------------------------

// Derived from the password, so changing it signs everyone out.
const sessionKey = unavailable ? null : crypto.scryptSync(PASSWORD, "amj-editor-session", 32);
const sign = (value: string) =>
  crypto.createHmac("sha256", sessionKey!).update(value).digest("base64url");
const safeEqual = (a: string, b: string) => {
  const hash = (v: string) => crypto.createHash("sha256").update(v).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
};

function isSignedIn(req: Request) {
  if (!sessionKey) return false;
  const cookie = req.headers.cookie?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  const [expires, signature] = cookie?.slice(COOKIE.length + 1).split(".") ?? [];
  return !!expires && !!signature && safeEqual(sign(expires), signature) && Number(expires) > Date.now();
}

const cookieOptions = { httpOnly: true, sameSite: "strict", secure: isProduction, path: "/" } as const;

const attempts = new Map<string, { count: number; reset: number }>();
const MAX_ATTEMPTS = 8;
const ATTEMPT_WINDOW = 15 * 60 * 1000;

function attemptsFor(ip: string) {
  const now = Date.now();
  attempts.forEach((entry, key) => entry.reset < now && attempts.delete(key));
  const entry = attempts.get(ip) ?? { count: 0, reset: now + ATTEMPT_WINDOW };
  attempts.set(ip, entry);
  return entry;
}

// --- Photos --------------------------------------------------------------

/** Trust the bytes, not the declared type. SVG is left out on purpose: it can carry scripts. */
function imageExtension(data: Buffer): string | null {
  if (data.length < 12) return null;
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "jpg";
  if (data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (data.toString("latin1", 0, 4) === "RIFF" && data.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

// --- History -------------------------------------------------------------

const HISTORY_FILE = /^(\d{13})\.json$/;
const historyIds = () =>
  (fs.existsSync(historyDir) ? fs.readdirSync(historyDir) : [])
    .map((name) => HISTORY_FILE.exec(name)?.[1])
    .filter((id): id is string => !!id)
    .sort()
    .reverse();

// --- Page injection ------------------------------------------------------

/** Puts the published content in the page so visitors never see the old copy flash by. */
export function injectContent(html: string): string {
  // Keep the structured data Google reads in step with the contact details.
  const { "site.email": email, "site.phone": phone, "site.linkedin": linkedin } = published.text;
  if (email) html = html.split(SETTINGS["site.email"]).join(email);
  if (phone) html = html.split("+1-210-606-3073").join(phoneHref(phone).slice("tel:".length));
  if (linkedin) html = html.split(SETTINGS["site.linkedin"]).join(new URL(linkedin).href);
  const json = JSON.stringify(published).replace(/</g, "\\u003c");
  return html.replace(
    "</head>",
    () => `<script id="site-content" type="application/json">${json}</script>\n  </head>`,
  );
}

// --- Routes --------------------------------------------------------------

export function registerEditor(app: Express) {
  if (unavailable === "password") {
    console.log(`[editor] off: set EDITOR_PASSWORD (at least ${MIN_PASSWORD} characters)`);
  } else if (unavailable === "storage") {
    console.log("[editor] off: attach a Railway volume, or edits would be lost on the next deploy");
  }

  app.use(
    "/uploads",
    express.static(uploadsDir, { index: false, immutable: true, maxAge: "1y" }),
    (_req, res) => {
      res.status(404).end();
    },
  );

  app.use("/admin", (_req, res, next) => {
    res.setHeader("X-Robots-Tag", "noindex");
    next();
  });

  const api = express.Router();

  api.use((req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    // Browsers won't let another site send this header, which rules out forged requests.
    if (req.method !== "GET" && req.headers["x-amj-editor"] !== "1") {
      return res.status(403).json({ error: "forbidden" });
    }
    next();
  });

  api.post("/login", express.json({ limit: "2kb" }), (req, res) => {
    if (unavailable) return res.status(503).json({ error: unavailable });
    const entry = attemptsFor(req.ip ?? "unknown");
    if (entry.count >= MAX_ATTEMPTS) return res.status(429).json({ error: "attempts" });
    if (typeof req.body?.password !== "string" || !safeEqual(req.body.password, PASSWORD)) {
      entry.count += 1;
      return res.status(401).json({ error: "wrong" });
    }
    attempts.delete(req.ip ?? "unknown");
    const expires = String(Date.now() + SESSION_MS);
    res.cookie(COOKIE, `${expires}.${sign(expires)}`, { ...cookieOptions, maxAge: SESSION_MS });
    res.json({ ok: true });
  });

  api.post("/logout", (_req, res) => {
    res.clearCookie(COOKIE, cookieOptions);
    res.json({ ok: true });
  });

  api.use((req, res, next) => {
    if (!isSignedIn(req)) return res.status(401).json({ error: "session" });
    next();
  });

  api.get("/state", (_req, res) => {
    res.json({ draft, published, revision: revisionOf(draft) });
  });

  api.put("/draft", express.json({ limit: "1mb" }), (req, res) => {
    const content = parseContent(req.body?.content);
    if (!content) return res.status(400).json({ error: "invalid" });
    // Another tab or person saved in between: don't silently overwrite their work.
    if (req.body.revision !== revisionOf(draft)) return res.status(409).json({ error: "conflict" });
    writeJson(draftFile, content);
    draft = content;
    res.json({ revision: revisionOf(draft) });
  });

  api.post("/publish", express.json({ limit: "2kb" }), (req, res) => {
    if (req.body?.revision !== revisionOf(draft)) return res.status(409).json({ error: "conflict" });
    writeJson(path.join(historyDir, `${Date.now()}.json`), draft);
    writeJson(publishedFile, draft);
    published = draft;
    for (const id of historyIds().slice(HISTORY_LIMIT)) {
      fs.rmSync(path.join(historyDir, `${id}.json`), { force: true });
    }
    res.json({ ok: true });
  });

  api.get("/history", (_req, res) => {
    res.json({ versions: historyIds().map(Number) });
  });

  api.get("/history/:id", (req, res) => {
    const file = `${req.params.id}.json`;
    const content = HISTORY_FILE.test(file) ? readContent(path.join(historyDir, file)) : null;
    if (!content) return res.status(404).json({ error: "missing" });
    res.json({ content });
  });

  api.post("/photo", express.raw({ type: () => true, limit: "12mb" }), (req, res) => {
    const extension = Buffer.isBuffer(req.body) ? imageExtension(req.body) : null;
    if (!extension) return res.status(415).json({ error: "format" });
    const name = `${crypto.createHash("sha256").update(req.body).digest("hex").slice(0, 32)}.${extension}`;
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.writeFileSync(path.join(uploadsDir, name), req.body);
    res.json({ url: `/uploads/${name}` });
  });

  api.use((_req, res) => {
    res.status(404).json({ error: "missing" });
  });

  api.use((error: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = error.status || 500;
    if (status >= 500) console.error("[editor]", error);
    res.status(status).json({ error: status === 413 ? "size" : "server" });
  });

  app.use("/api/editor", api);
}
