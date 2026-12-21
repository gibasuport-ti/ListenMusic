import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import os from "os";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { Ytdl, parseVideoId } = require("@distube/ytdl-core");
const ytdl = new Ytdl();
import dotenv from "dotenv";

const YOUTUBE_REGEX = /(?:youtu\.be\/|youtube(?:-nocookie|education)?\.com\/(?:embed\/|v\/|watch\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/;
function extractVideoId(input: string): string | null {
  if (!input) return null;
  const match = input.match(YOUTUBE_REGEX);
  if (match && match[1]) return match[1];
  try {
    return parseVideoId(input) || null;
  } catch {
    return null;
  }
}

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // CORS headers for offline video downloads and cache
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
  
  // 1. Protection for GEMINI_API_KEY
  // By using an Express proxy, the API key never leaves the server.
  // The client calls /api/ai instead of calling Google directly.
  app.post("/api/ai/generate", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY not configured on server" });
      }

      const { prompt } = req.body;
      if (!prompt) return res.status(400).json({ error: "Prompt is required" });

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      res.json({ text: response.text() });
    } catch (error: any) {
      console.error("AI Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // 2. YouTube Video Proxy for direct streaming & download
  app.get("/api/video/info", async (req, res) => {
    const videoUrl = req.query.url as string;
    if (!videoUrl) return res.status(400).json({ error: "URL is required" });
    try {
      const videoId = extractVideoId(videoUrl);
      if (!videoId) return res.status(400).json({ error: "ID de vídeo inválido" });
      const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;
      
      let title = `Vídeo ${videoId}`;
      let author = "YouTube";
      let thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      let duration = 0;

      // First attempt fast & unblocked oEmbed which never triggers bot check
      try {
        const oembedRes = await fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`);
        if (oembedRes.ok) {
          const data: any = await oembedRes.json();
          title = data.title || title;
          author = data.author_name || author;
          thumbnail = data.thumbnail_url || thumbnail;
        }
      } catch {}

      // Try ytdl for extra duration info if possible, ignoring errors gracefully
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
        // oEmbed already populated title, author, and thumbnail
      }

      res.json({
        videoId,
        title,
        author,
        thumbnail,
        duration,
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Não foi possível obter dados do vídeo" });
    }
  });

  app.get("/api/video/proxy", async (req, res) => {
    const videoUrl = req.query.url as string;
    const shouldDownload = req.query.download === 'true';
    const format = (req.query.format as string) || 'audio'; // Default to audio for offline music player
    const requestedTitle = req.query.title as string;

    if (!videoUrl) return res.status(400).json({ error: "URL is required" });

    try {
      const videoId = extractVideoId(videoUrl);
      if (!videoId) {
        return res.status(400).json({ error: "URL do YouTube inválida ou ID não encontrado" });
      }
      const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;

      const safeTitle = (requestedTitle || `youtube_${videoId}`)
        .replace(/[^a-zA-Z0-9_\-\s]/g, '')
        .trim()
        .replace(/\s+/g, '_');

      const isAudio = format === 'audio';
      const fileExt = isAudio ? 'm4a' : 'mp4';
      const mimeType = isAudio ? 'audio/mp4' : 'video/mp4';

      if (shouldDownload) {
        res.header('Content-Disposition', `attachment; filename="${encodeURIComponent(safeTitle || 'musica')}.${fileExt}"`);
      }
      res.header('Content-Type', mimeType);

      // Distube ytdl filter criteria
      const downloadOptions = isAudio
        ? { filter: { hasAudio: true } }
        : { filter: (f: any) => f.hasVideo };

      let stream: any;
      try {
        stream = ytdl.download(cleanUrl, downloadOptions);
      } catch (e) {
        stream = ytdl.download(cleanUrl);
      }
      
      stream.on('error', (err: any) => {
        const errMsg = String(err?.message || err || '');
        const isBotCheck = errMsg.includes("Sign in to confirm you’re not a bot") || 
                           errMsg.includes("BOT_CHECK") || 
                           errMsg.includes("LOGIN_REQUIRED") || 
                           errMsg.includes("Sign in");

        if (isBotCheck) {
          console.log(`[YouTube Proxy] Bot check detected for video ${videoId}. Informing client cleanly.`);
        } else {
          console.error("Stream error in proxy:", errMsg);
        }

        if (!res.headersSent) {
          if (isBotCheck) {
            res.status(403).json({ 
              error: "BOT_CHECK",
              message: "Este vídeo possui proteção antibot do YouTube que restringe o download de arquivos diretos.",
              videoId,
              canPlayOnline: true
            });
          } else {
            res.status(500).json({ 
              error: errMsg || "Erro no streaming do áudio/vídeo",
              videoId
            });
          }
        }
      });

      stream.pipe(res);
    } catch (error: any) {
      const errMsg = String(error?.message || error || '');
      const isBotCheck = errMsg.includes("Sign in to confirm you’re not a bot") || 
                         errMsg.includes("BOT_CHECK") || 
                         errMsg.includes("LOGIN_REQUIRED") || 
                         errMsg.includes("Sign in");

      if (!res.headersSent) {
        if (isBotCheck) {
          res.status(403).json({ 
            error: "BOT_CHECK",
            message: "Este vídeo possui proteção antibot do YouTube que restringe o download de arquivos diretos.",
            canPlayOnline: true
          });
        } else {
          res.status(500).json({ 
            error: errMsg || "Erro ao processar áudio no servidor"
          });
        }
      }
    }
  });

  // 3. Smart TV Direct Pairing Relay (works on Samsung, LG, Roku, Fire TV, Android TV, Chromecast, PC)
  type TvCommand = {
    type: 'load' | 'play' | 'pause' | 'seek' | 'volume' | 'rate' | 'stop';
    videoId?: string;
    mediaUrl?: string;
    title?: string;
    artist?: string;
    currentTime?: number;
    volume?: number;
    muted?: boolean;
    rate?: number;
  };
  type TvSession = {
    code: string;
    createdAt: number;
    updatedAt: number;
    tvClients: Set<express.Response>;
    controllerClients: Set<express.Response>;
    lastLoad: TvCommand | null;
  };
  const TV_CODE_REGEX = /^\d{6}$/;
  const TV_SESSION_TTL_MS = 2 * 60 * 60 * 1000;
  const TV_MAX_SESSIONS = 200;
  const tvSessions = new Map<string, TvSession>();

  const purgeExpiredTvSessions = () => {
    const now = Date.now();
    for (const [code, s] of tvSessions.entries()) {
      if (now - s.updatedAt > TV_SESSION_TTL_MS) {
        for (const res of s.tvClients) {
          try { res.end(); } catch {}
        }
        for (const res of s.controllerClients) {
          try { res.end(); } catch {}
        }
        tvSessions.delete(code);
      }
    }
  };
  setInterval(purgeExpiredTvSessions, 10 * 60 * 1000).unref();

  const createUniqueTvCode = (): string => {
    for (let i = 0; i < 40; i++) {
      const code = String(crypto.randomInt(100000, 1000000));
      if (!tvSessions.has(code)) return code;
    }
    return String(Date.now()).slice(-6);
  };

  const getOrCreateTvSession = (preferredCode?: string): TvSession => {
    purgeExpiredTvSessions();
    if (preferredCode && TV_CODE_REGEX.test(preferredCode)) {
      const existing = tvSessions.get(preferredCode);
      if (existing) {
        existing.updatedAt = Date.now();
        return existing;
      }
    }
    if (tvSessions.size >= TV_MAX_SESSIONS) {
      let oldestCode: string | null = null;
      let oldestTime = Infinity;
      for (const [k, v] of tvSessions.entries()) {
        if (v.updatedAt < oldestTime) {
          oldestTime = v.updatedAt;
          oldestCode = k;
        }
      }
      if (oldestCode) tvSessions.delete(oldestCode);
    }
    const code = preferredCode && TV_CODE_REGEX.test(preferredCode)
      ? preferredCode
      : createUniqueTvCode();
    const session: TvSession = {
      code,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      tvClients: new Set(),
      controllerClients: new Set(),
      lastLoad: null,
    };
    tvSessions.set(code, session);
    return session;
  };

  const sendSse = (res: express.Response, event: string, data: unknown) => {
    try {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    } catch {}
  };

  const sanitizeTvCommand = (raw: any): TvCommand | null => {
    if (!raw || typeof raw !== 'object') return null;
    const type = raw.type;
    if (!['load', 'play', 'pause', 'seek', 'volume', 'rate', 'stop'].includes(type)) return null;
    const cmd: TvCommand = { type };
    if (type === 'load') {
      if (typeof raw.videoId === 'string' && /^[\w-]{11}$/.test(raw.videoId)) {
        cmd.videoId = raw.videoId;
      }
      if (typeof raw.mediaUrl === 'string' && /^https?:\/\//i.test(raw.mediaUrl) && raw.mediaUrl.length < 2048) {
        cmd.mediaUrl = raw.mediaUrl;
      }
      if (!cmd.videoId && !cmd.mediaUrl) return null;
      cmd.title = typeof raw.title === 'string' ? raw.title.slice(0, 160) : 'ListenMusic';
      cmd.artist = typeof raw.artist === 'string' ? raw.artist.slice(0, 160) : 'ListenMusic';
      if (typeof raw.currentTime === 'number' && Number.isFinite(raw.currentTime) && raw.currentTime >= 0) {
        cmd.currentTime = raw.currentTime;
      }
      if (typeof raw.volume === 'number' && Number.isFinite(raw.volume)) {
        cmd.volume = Math.max(0, Math.min(1, raw.volume));
      }
      if (typeof raw.muted === 'boolean') cmd.muted = raw.muted;
    } else if (type === 'seek') {
      if (typeof raw.time !== 'number' || !Number.isFinite(raw.time)) return null;
      cmd.currentTime = Math.max(0, raw.time);
    } else if (type === 'volume') {
      if (typeof raw.volume !== 'number' || !Number.isFinite(raw.volume)) return null;
      cmd.volume = Math.max(0, Math.min(1, raw.volume));
      if (typeof raw.muted === 'boolean') cmd.muted = raw.muted;
    } else if (type === 'rate') {
      if (typeof raw.rate !== 'number' || !Number.isFinite(raw.rate)) return null;
      cmd.rate = Math.max(0.25, Math.min(3, raw.rate));
    }
    return cmd;
  };

  app.post("/api/tv/session", (req, res) => {
    const requested = typeof req.body?.code === 'string' ? req.body.code.trim() : undefined;
    const session = getOrCreateTvSession(requested);
    res.json({
      code: session.code,
      tvConnected: session.tvClients.size > 0,
      hasMedia: Boolean(session.lastLoad),
      expiresAt: session.updatedAt + TV_SESSION_TTL_MS,
    });
  });

  app.get("/api/tv/session/:code", (req, res) => {
    const code = String(req.params.code || '').trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "Código inválido (use 6 dígitos)." });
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
      lastLoad: session.lastLoad,
    });
  });

  app.get("/api/tv/session/:code/events", (req, res) => {
    const code = String(req.params.code || '').trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "Código inválido." });
    }
    const role = req.query.role === 'controller' ? 'controller' : 'tv';
    const session = role === 'tv' ? getOrCreateTvSession(code) : tvSessions.get(code);
    if (!session) {
      return res.status(404).json({ error: "Sessão de TV não encontrada." });
    }
    session.updatedAt = Date.now();

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const bucket = role === 'tv' ? session.tvClients : session.controllerClients;
    bucket.add(res);

    sendSse(res, 'connected', { code: session.code, role, tvConnected: session.tvClients.size > 0 });
    if (role === 'tv') {
      for (const ctrl of session.controllerClients) {
        sendSse(ctrl, 'tv_status', { code: session.code, tvConnected: true });
      }
      if (session.lastLoad) {
        sendSse(res, 'command', session.lastLoad);
      }
    } else {
      sendSse(res, 'tv_status', { code: session.code, tvConnected: session.tvClients.size > 0 });
    }

    const heartbeat = setInterval(() => {
      try { res.write(': ping\n\n'); } catch {}
    }, 20000);

    req.on('close', () => {
      clearInterval(heartbeat);
      bucket.delete(res);
      if (role === 'tv') {
        const stillConnected = session.tvClients.size > 0;
        for (const ctrl of session.controllerClients) {
          sendSse(ctrl, 'tv_status', { code: session.code, tvConnected: stillConnected });
        }
      }
    });
  });

  app.post("/api/tv/session/:code/command", (req, res) => {
    const code = String(req.params.code || '').trim();
    if (!TV_CODE_REGEX.test(code)) {
      return res.status(400).json({ error: "Código inválido." });
    }
    const session = getOrCreateTvSession(code);
    const cmd = sanitizeTvCommand(req.body);
    if (!cmd) {
      return res.status(400).json({ error: "Comando de TV inválido." });
    }
    session.updatedAt = Date.now();
    if (cmd.type === 'load') session.lastLoad = cmd;
    if (cmd.type === 'stop') session.lastLoad = null;

    for (const tv of session.tvClients) {
      sendSse(tv, 'command', cmd);
    }
    res.json({ ok: true, tvConnected: session.tvClients.size > 0, delivered: session.tvClients.size });
  });

  app.post("/api/tv/session/:code/feedback", (req, res) => {
    const code = String(req.params.code || '').trim();
    if (!TV_CODE_REGEX.test(code)) return res.status(400).json({ error: "Código inválido." });
    const session = tvSessions.get(code);
    if (!session) return res.status(404).json({ error: "Sessão não encontrada." });
    session.updatedAt = Date.now();
    const evt = req.body?.event;
    if (!['ready', 'progress', 'ended', 'error'].includes(evt)) {
      return res.status(400).json({ error: "Evento inválido." });
    }
    const payload = {
      event: evt,
      currentTime: typeof req.body?.currentTime === 'number' ? req.body.currentTime : undefined,
      duration: typeof req.body?.duration === 'number' ? req.body.duration : undefined,
    };
    for (const ctrl of session.controllerClients) {
      sendSse(ctrl, 'tv_feedback', payload);
    }
    res.json({ ok: true });
  });

  app.post("/api/tv/session/:code/close", (req, res) => {
    const code = String(req.params.code || '').trim();
    const session = tvSessions.get(code);
    if (session) {
      for (const tv of session.tvClients) {
        sendSse(tv, 'command', { type: 'stop' });
        try { tv.end(); } catch {}
      }
      for (const ctrl of session.controllerClients) {
        sendSse(ctrl, 'tv_status', { code, tvConnected: false, closed: true });
        try { ctrl.end(); } catch {}
      }
      tvSessions.delete(code);
    }
    res.json({ ok: true });
  });

  // 3b. Bounded Range-Capable Media Relay for Chromecast (CC1AD845) & Smart TV browsers
  // Allows local blob:/IndexedDB videos & audio to stream over HTTP(S) with seek support!
  const TV_MEDIA_DIR = path.join(os.tmpdir(), 'lm-cast-media');
  const TV_MEDIA_MAX_BYTES = 150 * 1024 * 1024; // 150 MB cap
  const TV_MEDIA_MAX_ITEMS = 20;
  const TV_MEDIA_TTL_MS = 60 * 60 * 1000; // 1 hour
  const TV_MEDIA_ID_REGEX = /^[a-f0-9]{24}$/;
  type TvMediaEntry = {
    id: string;
    filePath: string;
    contentType: string;
    size: number;
    createdAt: number;
  };
  const tvMediaStore = new Map<string, TvMediaEntry>();

  try { fs.mkdirSync(TV_MEDIA_DIR, { recursive: true }); } catch {}

  const deleteTvMediaEntry = (id: string) => {
    const entry = tvMediaStore.get(id);
    if (!entry) return;
    tvMediaStore.delete(id);
    fs.promises.unlink(entry.filePath).catch(() => {});
  };

  const purgeExpiredTvMedia = () => {
    const now = Date.now();
    for (const [id, entry] of tvMediaStore.entries()) {
      if (now - entry.createdAt > TV_MEDIA_TTL_MS) {
        deleteTvMediaEntry(id);
      }
    }
    while (tvMediaStore.size > TV_MEDIA_MAX_ITEMS) {
      let oldestId: string | null = null;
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
  setInterval(purgeExpiredTvMedia, 10 * 60 * 1000).unref();

  app.post("/api/tv/media", (req, res) => {
    purgeExpiredTvMedia();
    const rawType = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const isAllowed = rawType.startsWith('video/') || rawType.startsWith('audio/');
    if (!isAllowed) {
      return res.status(400).json({ error: "Envie um arquivo de vídeo ou áudio válido." });
    }
    const id = crypto.randomBytes(12).toString('hex');
    const filePath = path.join(TV_MEDIA_DIR, id);
    const out = fs.createWriteStream(filePath);
    let written = 0;
    let aborted = false;

    const fail = (status: number, msg: string) => {
      if (aborted) return;
      aborted = true;
      try { out.destroy(); } catch {}
      fs.promises.unlink(filePath).catch(() => {});
      if (!res.headersSent) res.status(status).json({ error: msg });
    };

    req.on('data', (chunk: Buffer) => {
      if (aborted) return;
      written += chunk.length;
      if (written > TV_MEDIA_MAX_BYTES) {
        fail(413, "Arquivo muito grande para transmissão direta (máx. 150 MB).");
        req.destroy();
      }
    });
    req.on('error', () => fail(500, "Falha ao receber mídia."));
    out.on('error', () => fail(500, "Falha ao preparar mídia para a TV."));

    req.pipe(out);
    out.on('finish', () => {
      if (aborted) return;
      if (written === 0) {
        fail(400, "Arquivo de mídia vazio.");
        return;
      }
      tvMediaStore.set(id, {
        id,
        filePath,
        contentType: rawType,
        size: written,
        createdAt: Date.now(),
      });
      res.json({
        mediaId: id,
        url: `/api/tv/media/${id}`,
        contentType: rawType,
        size: written,
      });
    });
  });

  app.get("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || '');
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).end();
    const entry = tvMediaStore.get(id);
    if (!entry || !fs.existsSync(entry.filePath)) {
      if (entry) tvMediaStore.delete(id);
      return res.status(404).end();
    }
    entry.createdAt = Date.now();
    const total = entry.size;
    const range = req.headers.range;

    res.setHeader('Content-Type', entry.contentType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges');

    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (!m) {
        res.setHeader('Content-Range', `bytes */${total}`);
        return res.status(416).end();
      }
      const start = m[1] === '' ? 0 : parseInt(m[1], 10);
      const end = m[2] === '' ? total - 1 : Math.min(parseInt(m[2], 10), total - 1);
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
        res.setHeader('Content-Range', `bytes */${total}`);
        return res.status(416).end();
      }
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Content-Length', String(end - start + 1));
      fs.createReadStream(entry.filePath, { start, end }).pipe(res);
      return;
    }

    res.status(200);
    res.setHeader('Content-Length', String(total));
    fs.createReadStream(entry.filePath).pipe(res);
  });

  app.head("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || '');
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).end();
    const entry = tvMediaStore.get(id);
    if (!entry || !fs.existsSync(entry.filePath)) return res.status(404).end();
    res.setHeader('Content-Type', entry.contentType);
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Length', String(entry.size));
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.status(200).end();
  });

  app.delete("/api/tv/media/:id", (req, res) => {
    const id = String(req.params.id || '');
    if (!TV_MEDIA_ID_REGEX.test(id)) return res.status(400).json({ error: "ID inválido." });
    deleteTvMediaEntry(id);
    res.json({ ok: true });
  });

  // Short friendly route for Smart TV browsers: https://<host>/tv
  app.get("/tv", (_req, res) => {
    const prodFile = path.join(process.cwd(), 'dist', 'tv-receiver.html');
    const devFile = path.join(process.cwd(), 'public', 'tv-receiver.html');
    const target = fs.existsSync(prodFile) && process.env.NODE_ENV === "production" ? prodFile : devFile;
    if (fs.existsSync(target)) {
      return res.sendFile(target);
    }
    return res.status(404).send("Receptor de TV não encontrado.");
  });

  // 4. Protection for App Metadata / Config (Optional but recommended)
  app.get("/api/config/public", (req, res) => {
    const rawCastId = String(process.env.CAST_RECEIVER_ID || process.env.VITE_CAST_RECEIVER_ID || "").trim();
    const castReceiverId = /^[A-Fa-f0-9]{8}$/.test(rawCastId) ? rawCastId.toUpperCase() : null;
    // We only expose non-sensitive public IDs if needed
    res.json({
      environment: process.env.NODE_ENV || 'development',
      cast_receiver_id: castReceiverId,
      features: {
        ai_enabled: !!process.env.GEMINI_API_KEY,
        custom_cast_receiver: !!castReceiverId,
      }
    });
  });

  // --- Vite Middleware Integration ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Security: Gemini API Key is protected via server-side proxy.`);
  });
}

startServer();
