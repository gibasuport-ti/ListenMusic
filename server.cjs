var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_vite = require("vite");
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_os = __toESM(require("os"), 1);
var import_crypto = __toESM(require("crypto"), 1);
var import_url = require("url");
var import_generative_ai = require("@google/generative-ai");
var import_module = require("module");
var import_dotenv = __toESM(require("dotenv"), 1);
var import_meta = {};
var require2 = (0, import_module.createRequire)(import_meta.url);
var { Ytdl, parseVideoId } = require2("@distube/ytdl-core");
var ytdl = new Ytdl();
var YOUTUBE_REGEX = /(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/;
function extractVideoId(input) {
  if (!input) return null;
  const match = input.match(YOUTUBE_REGEX);
  if (match && match[1]) return match[1];
  try {
    return parseVideoId(input) || null;
  } catch {
    return null;
  }
}
import_dotenv.default.config();
var __filename = (0, import_url.fileURLToPath)(import_meta.url);
var __dirname = import_path.default.dirname(__filename);
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json());
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, HEAD, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Range");
    res.header("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges");
    res.header("Cross-Origin-Resource-Policy", "cross-origin");
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY not configured on server" });
      }
      const { prompt } = req.body;
      if (!prompt) return res.status(400).json({ error: "Prompt is required" });
      const genAI = new import_generative_ai.GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      res.json({ text: response.text() });
    } catch (error) {
      console.error("AI Error:", error);
      res.status(500).json({ error: error.message });
    }
  });
  app.get("/api/video/info", async (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) return res.status(400).json({ error: "URL is required" });
    try {
      const videoId = extractVideoId(videoUrl);
      if (!videoId) return res.status(400).json({ error: "ID de v\xEDdeo inv\xE1lido" });
      const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;
      let title = `V\xEDdeo ${videoId}`;
      let author = "YouTube";
      let thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      let duration = 0;
      try {
        const oembedRes = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
        if (oembedRes.ok) {
          const data = await oembedRes.json();
          title = data.title || title;
          author = data.author_name || author;
          thumbnail = data.thumbnail_url || thumbnail;
        }
      } catch {
      }
      try {
        const info = await ytdl.getInfo(cleanUrl);
        if (info.videoDetails) {
          title = info.videoDetails.title || title;
          author = info.videoDetails.author?.name || author;
          duration = Number(info.videoDetails.lengthSeconds) || 0;
          if (info.videoDetails.thumbnails && info.videoDetails.thumbnails.length > 0) {
            thumbnail = info.videoDetails.thumbnails[info.videoDetails.thumbnails.length - 1].url || thumbnail;
          }
        }
      } catch {
      }
      res.json({
        videoId,
        title,
        author,
        thumbnail,
        duration
      });
    } catch (err) {
      res.status(500).json({ error: err.message || "N\xE3o foi poss\xEDvel obter dados do v\xEDdeo" });
    }
  });
  app.get("/api/video/proxy", async (req, res) => {
    const videoUrl = req.query.url;
    const shouldDownload = req.query.download === "true";
    const format = req.query.format || "audio";
    const requestedTitle = req.query.title;
    if (!videoUrl) return res.status(400).json({ error: "URL is required" });
    try {
      const videoId = extractVideoId(videoUrl);
      if (!videoId) {
        return res.status(400).json({ error: "URL do YouTube inv\xE1lida ou ID n\xE3o encontrado" });
      }
      const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;
      const safeTitle = (requestedTitle || `youtube_${videoId}`).replace(/[^a-zA-Z0-9_\-\s]/g, "").trim().replace(/\s+/g, "_");
      const isAudio = format === "audio";
      const fileExt = isAudio ? "m4a" : "mp4";
      const mimeType = isAudio ? "audio/mp4" : "video/mp4";
      if (shouldDownload) {
        res.header("Content-Disposition", `attachment; filename="${encodeURIComponent(safeTitle || "musica")}.${fileExt}"`);
      }
      res.header("Content-Type", mimeType);
      const downloadOptions = isAudio ? { filter: { hasAudio: true } } : { filter: (f) => f.hasVideo };
      let stream;
      try {
        stream = ytdl.download(cleanUrl, downloadOptions);
      } catch (e) {
        stream = ytdl.download(cleanUrl);
      }
      stream.on("error", (err) => {
        const errMsg = String(err?.message || err || "");
        const isBotCheck = errMsg.includes("Sign in to confirm you\u2019re not a bot") || errMsg.includes("BOT_CHECK") || errMsg.includes("LOGIN_REQUIRED") || errMsg.includes("Sign in");
        if (isBotCheck) {
          console.log(`[YouTube Proxy] Bot check detected for video ${videoId}. Informing client cleanly.`);
        } else {
          console.error("Stream error in proxy:", errMsg);
        }
        if (!res.headersSent) {
          if (isBotCheck) {
            res.status(403).json({
              error: "BOT_CHECK",
              message: "Este v\xEDdeo possui prote\xE7\xE3o antibot do YouTube que restringe o download de arquivos diretos.",
              videoId,
              canPlayOnline: true
            });
          } else {
            res.status(500).json({
              error: errMsg || "Erro no streaming do \xE1udio/v\xEDdeo",
              videoId
            });
          }
        }
      });
      stream.pipe(res);
    } catch (error) {
      const errMsg = String(error?.message || error || "");
      const isBotCheck = errMsg.includes("Sign in to confirm you\u2019re not a bot") || errMsg.includes("BOT_CHECK") || errMsg.includes("LOGIN_REQUIRED") || errMsg.includes("Sign in");
      if (!res.headersSent) {
        if (isBotCheck) {
          res.status(403).json({
            error: "BOT_CHECK",
            message: "Este v\xEDdeo possui prote\xE7\xE3o antibot do YouTube que restringe o download de arquivos diretos.",
            canPlayOnline: true
          });
        } else {
          res.status(500).json({
            error: errMsg || "Erro ao processar \xE1udio no servidor"
          });
        }
      }
    }
  });
  const TV_CODE_REGEX = /^\d{6}$/;
  const TV_SESSION_TTL_MS = 2 * 60 * 60 * 1e3;
  const TV_MAX_SESSIONS = 200;
  const tvSessions = /* @__PURE__ */ new Map();
  const purgeExpiredTvSessions = () => {
    const now = Date.now();
    for (const [code, s] of tvSessions.entries()) {
      if (now - s.updatedAt > TV_SESSION_TTL_MS) {
        for (const res of s.tvClients) {
          try {
            res.end();
          } catch {
          }
        }
        for (const res of s.controllerClients) {
          try {
            res.end();
          } catch {
          }
        }
        tvSessions.delete(code);
      }
    }
  };
  setInterval(purgeExpiredTvSessions, 10 * 60 * 1e3).unref();
  const createUniqueTvCode = () => {
    for (let i = 0; i < 40; i++) {
      const code = String(import_crypto.default.randomInt(1e5, 1e6));
      if (!tvSessions.has(code)) return code;
    }
    return String(Date.now()).slice(-6);
  };
  const getOrCreateTvSession = (preferredCode) => {
    purgeExpiredTvSessions();
    if (preferredCode && TV_CODE_REGEX.test(preferredCode)) {
      const existing = tvSessions.get(preferredCode);
      if (existing) {
        existing.updatedAt = Date.now();
        return existing;
      }
    }
    if (tvSessions.size >= TV_MAX_SESSIONS) {
      let oldestCode = null;
      let oldestTime = Infinity;
      for (const [k, v] of tvSessions.entries()) {
        if (v.updatedAt < oldestTime) {
          oldestTime = v.updatedAt;
          oldestCode = k;
        }
      }
      if (oldestCode) tvSessions.delete(oldestCode);
    }
    const code = preferredCode && TV_CODE_REGEX.test(preferredCode) ? preferredCode : createUniqueTvCode();
    const session = {
      code,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tvClients: /* @__PURE__ */ new Set(),
      controllerClients: /* @__PURE__ */ new Set(),
      lastLoad: null
    };
    tvSessions.set(code, session);
    return session;
  };
  const sendSse = (res, event, data) => {
    try {
      res.write(`event: ${event}
data: ${JSON.stringify(data)}

`);
    } catch {
    }
  };
  const sanitizeTvCommand = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const type = raw.type;
    if (!["load", "play", "pause", "seek", "volume", "rate", "stop"].includes(type)) return null;
    const cmd = { type };
    if (type === "load") {
      if (typeof raw.videoId === "string" && /^[\w-]{11}$/.test(raw.videoId)) {
        cmd.videoId = raw.videoId;
      }
      if (typeof raw.mediaUrl === "string" && /^https?:\/\//i.test(raw.mediaUrl) && raw.mediaUrl.length < 2048) {
        cmd.mediaUrl = raw.mediaUrl;
      }
      if (!cmd.videoId && !cmd.mediaUrl) return null;
      cmd.title = typeof raw.title === "string" ? raw.title.slice(0, 160) : "ListenMusic";
      cmd.artist = typeof raw.artist === "string" ? raw.artist.slice(0, 160) : "ListenMusic";
      if (typeof raw.currentTime === "number" && Number.isFinite(raw.currentTime) && raw.currentTime >= 0) {
        cmd.currentTime = raw.currentTime;
      }
      if (typeof raw.volume === "number" && Number.isFinite(raw.volume)) {
        cmd.volume = Math.max(0, Math.min(1, raw.volume));
      }
      if (typeof raw.muted === "boolean") cmd.muted = raw.muted;
    } else if (type === "seek") {
      if (typeof raw.time !== "number" || !Number.isFinite(raw.time)) return null;
      cmd.currentTime = Math.max(0, raw.time);
    } else if (type === "volume") {
      if (typeof raw.volume !== "number" || !Number.isFinite(raw.volume)) return null;
      cmd.volume = Math.max(0, Math.min(1, raw.volume));
      if (typeof raw.muted === "boolean") cmd.muted = raw.muted;
    } else if (type === "rate") {
      if (typeof raw.rate !== "number" || !Number.isFinite(raw.rate)) return null;
      cmd.rate = Math.max(0.25, Math.min(3, raw.rate));
    }
    return cmd;
  };
  app.post("/api/tv/session", (req, res) => {
    const requested = typeof req.body?.code === "string" ? req.body.code.trim() : void 0;
    const session = getOrCreateTvSession(requested);
    res.json({
      code: session.code,
      tvConnected: session.tvClients.size > 0,
      hasMedia: Boolean(session.lastLoad),
      expiresAt: session.updatedAt + TV_SESSION_TTL_MS
    });
  });
  app.get("/api/tv/session/:code", (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "C\xF3digo inv\xE1lido (use 6 d\xEDgitos)." });
    }
    const session = tvSessions.get(code);
    if (!session) {
      return res.status(404).json({ exists: false, tvConnected: false });
    }
    session.updatedAt = Date.now();
    res.json({
      exists: true,
      code: session.code,
      tvConnected: session.tvClients.size > 0,
      lastLoad: session.lastLoad
    });
  });
  app.get("/api/tv/session/:code/events", (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "C\xF3digo inv\xE1lido." });
    }
    const role = req.query.role === "controller" ? "controller" : "tv";
    const session = role === "tv" ? getOrCreateTvSession(code) : tvSessions.get(code);
    if (!session) {
      return res.status(404).json({ error: "Sess\xE3o de TV n\xE3o encontrada." });
    }
    session.updatedAt = Date.now();
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();
    const bucket = role === "tv" ? session.tvClients : session.controllerClients;
    bucket.add(res);
    sendSse(res, "connected", { code: session.code, role, tvConnected: session.tvClients.size > 0 });
    if (role === "tv") {
      for (const ctrl of session.controllerClients) {
        sendSse(ctrl, "tv_status", { code: session.code, tvConnected: true });
      }
      if (session.lastLoad) {
        sendSse(res, "command", session.lastLoad);
      }
    } else {
      sendSse(res, "tv_status", { code: session.code, tvConnected: session.tvClients.size > 0 });
    }
    const heartbeat = setInterval(() => {
      try {
        res.write(": ping\n\n");
      } catch {
      }
    }, 2e4);
    req.on("close", () => {
      clearInterval(heartbeat);
      bucket.delete(res);
      if (role === "tv") {
        const stillConnected = session.tvClients.size > 0;
        for (const ctrl of session.controllerClients) {
          sendSse(ctrl, "tv_status", { code: session.code, tvConnected: stillConnected });
        }
      }
    });
  });
  app.post("/api/tv/session/:code/command", (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "C\xF3digo inv\xE1lido." });
    }
    const session = getOrCreateTvSession(code);
    const cmd = sanitizeTvCommand(req.body);
    if (!cmd) {
      return res.status(400).json({ error: "Comando de TV inv\xE1lido." });
    }
    session.updatedAt = Date.now();
    if (cmd.type === "load") session.lastLoad = cmd;
    if (cmd.type === "stop") session.lastLoad = null;
    for (const tv of session.tvClients) {
      sendSse(tv, "command", cmd);
    }
    res.json({ ok: true, tvConnected: session.tvClients.size > 0, delivered: session.tvClients.size });
  });
  app.post("/api/tv/session/:code/feedback", (req, res) => {
    const code = String(req.params.code || "").trim();
    if (!TV_CODE_REGEX.test(code)) return res.status(400).json({ error: "C\xF3digo inv\xE1lido." });
    const session = tvSessions.get(code);
    if (!session) return res.status(404).json({ error: "Sess\xE3o n\xE3o encontrada." });
    session.updatedAt = Date.now();
    const evt = req.body?.event;
    if (!["ready", "progress", "ended", "error"].includes(evt)) {
      return res.status(400).json({ error: "Evento inv\xE1lido." });
    }
    const payload = {
      event: evt,
      currentTime: typeof req.body?.currentTime === "number" ? req.body.currentTime : void 0,
      duration: typeof req.body?.duration === "number" ? req.body.duration : void 0
    };
    for (const ctrl of session.controllerClients) {
      sendSse(ctrl, "tv_feedback", payload);
    }
    res.json({ ok: true });
  });
  app.post("/api/tv/session/:code/close", (req, res) => {
    const code = String(req.params.code || "").trim();
    const session = tvSessions.get(code);
    if (session) {
      for (const tv of session.tvClients) {
        sendSse(tv, "command", { type: "stop" });
        try {
          tv.end();
        } catch {
        }
      }
      for (const ctrl of session.controllerClients) {
        sendSse(ctrl, "tv_status", { code, tvConnected: false, closed: true });
        try {
          ctrl.end();
        } catch {
        }
      }
      tvSessions.delete(code);
    }
    res.json({ ok: true });
  });
  const TV_MEDIA_DIR = import_path.default.join(import_os.default.tmpdir(), "lm-cast-media");
  const TV_MEDIA_MAX_BYTES = 150 * 1024 * 1024;
  const TV_MEDIA_MAX_ITEMS = 20;
  const TV_MEDIA_TTL_MS = 60 * 60 * 1e3;
  const TV_MEDIA_ID_REGEX = /^[a-f0-9]{24}$/;
  const tvMediaStore = /* @__PURE__ */ new Map();
  try {
    import_fs.default.mkdirSync(TV_MEDIA_DIR, { recursive: true });
  } catch {
  }
  const deleteTvMediaEntry = (id) => {
    const entry = tvMediaStore.get(id);
    if (!entry) return;
    tvMediaStore.delete(id);
    import_fs.default.promises.unlink(entry.filePath).catch(() => {
    });
  };
  const purgeExpiredTvMedia = () => {
    const now = Date.now();
    for (const [id, entry] of tvMediaStore.entries()) {
      if (now - entry.createdAt > TV_MEDIA_TTL_MS) {
        deleteTvMediaEntry(id);
      }
    }
    while (tvMediaStore.size > TV_MEDIA_MAX_ITEMS) {
      let oldestId = null;
      let oldestAt = Infinity;
      for (const [id, entry] of tvMediaStore.entries()) {
        if (entry.createdAt < oldestAt) {
          oldestAt = entry.createdAt;
          oldestId = id;
        }
      }
      if (!oldestId) break;
      deleteTvMediaEntry(oldestId);
    }
  };
  setInterval(purgeExpiredTvMedia, 10 * 60 * 1e3).unref();
  app.post("/api/tv/media", (req, res) => {
    purgeExpiredTvMedia();
    const rawType = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    const isAllowed = rawType.startsWith("video/") || rawType.startsWith("audio/");
    if (!isAllowed) {
      return res.status(400).json({ error: "Envie um arquivo de v\xEDdeo ou \xE1udio v\xE1lido." });
    }
    const id = import_crypto.default.randomBytes(12).toString("hex");
    const filePath = import_path.default.join(TV_MEDIA_DIR, id);
    const out = import_fs.default.createWriteStream(filePath);
    let written = 0;
    let aborted = false;
    const fail = (status, msg) => {
      if (aborted) return;
      aborted = true;
      try {
        out.destroy();
      } catch {
      }
      import_fs.default.promises.unlink(filePath).catch(() => {
      });
      if (!res.headersSent) res.status(status).json({ error: msg });
    };
    req.on("data", (chunk) => {
      if (aborted) return;
      written += chunk.length;
      if (written > TV_MEDIA_MAX_BYTES) {
        fail(413, "Arquivo muito grande para transmiss\xE3o direta (m\xE1x. 150 MB).");
        req.destroy();
      }
    });
    req.on("error", () => fail(500, "Falha ao receber m\xEDdia."));
    out.on("error", () => fail(500, "Falha ao preparar m\xEDdia para a TV."));
    req.pipe(out);
    out.on("finish", () => {
      if (aborted) return;
      if (written === 0) {
        fail(400, "Arquivo de m\xEDdia vazio.");
        return;
      }
      tvMediaStore.set(id, {
        id,
        filePath,
        contentType: rawType,
        size: written,
        createdAt: Date.now()
      });
      res.json({
        mediaId: id,
        url: `/api/tv/media/${id}`,
        contentType: rawType,
        size: written
      });
    });
  });
  app.get("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || "");
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).end();
    const entry = tvMediaStore.get(id);
    if (!entry || !import_fs.default.existsSync(entry.filePath)) {
      if (entry) tvMediaStore.delete(id);
      return res.status(404).end();
    }
    entry.createdAt = Date.now();
    const total = entry.size;
    const range = req.headers.range;
    res.setHeader("Content-Type", entry.contentType);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges");
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (!m) {
        res.setHeader("Content-Range", `bytes */${total}`);
        return res.status(416).end();
      }
      const start = m[1] === "" ? 0 : parseInt(m[1], 10);
      const end = m[2] === "" ? total - 1 : Math.min(parseInt(m[2], 10), total - 1);
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
        res.setHeader("Content-Range", `bytes */${total}`);
        return res.status(416).end();
      }
      res.status(206);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
      res.setHeader("Content-Length", String(end - start + 1));
      import_fs.default.createReadStream(entry.filePath, { start, end }).pipe(res);
      return;
    }
    res.status(200);
    res.setHeader("Content-Length", String(total));
    import_fs.default.createReadStream(entry.filePath).pipe(res);
  });
  app.head("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || "");
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).end();
    const entry = tvMediaStore.get(id);
    if (!entry || !import_fs.default.existsSync(entry.filePath)) return res.status(404).end();
    res.setHeader("Content-Type", entry.contentType);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Length", String(entry.size));
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(200).end();
  });
  app.delete("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || "");
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).json({ error: "ID inv\xE1lido." });
    deleteTvMediaEntry(id);
    res.json({ ok: true });
  });
  app.get("/tv", (_req, res) => {
    const prodFile = import_path.default.join(process.cwd(), "dist", "tv-receiver.html");
    const devFile = import_path.default.join(process.cwd(), "public", "tv-receiver.html");
    const target = import_fs.default.existsSync(prodFile) && process.env.NODE_ENV === "production" ? prodFile : devFile;
    if (import_fs.default.existsSync(target)) {
      return res.sendFile(target);
    }
    return res.status(404).send("Receptor de TV n\xE3o encontrado.");
  });
  app.get("/api/config/public", (req, res) => {
    const rawCastId = String(process.env.CAST_RECEIVER_ID || process.env.VITE_CAST_RECEIVER_ID || "").trim();
    const castReceiverId = /^[A-Fa-f0-9]{8}$/.test(rawCastId) ? rawCastId.toUpperCase() : null;
    res.json({
      environment: process.env.NODE_ENV || "development",
      cast_receiver_id: castReceiverId,
      features: {
        ai_enabled: !!process.env.GEMINI_API_KEY,
        custom_cast_receiver: !!castReceiverId
      }
    });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Security: Gemini API Key is protected via server-side proxy.`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
