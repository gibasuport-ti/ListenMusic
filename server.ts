import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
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

  // 3. Protection for App Metadata / Config (Optional but recommended)
  app.get("/api/config/public", (req, res) => {
    // We only expose non-sensitive public IDs if needed
    res.json({
      environment: process.env.NODE_ENV || 'development',
      features: {
        ai_enabled: !!process.env.GEMINI_API_KEY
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
