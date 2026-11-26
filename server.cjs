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
  app.get("/api/config/public", (req, res) => {
    res.json({
      environment: process.env.NODE_ENV || "development",
      features: {
        ai_enabled: !!process.env.GEMINI_API_KEY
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
