import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { identifySnakeImage } from './src/server/identifyService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '8mb' }));

app.use((err: Error & { type?: string; status?: number }, _req: Request, res: Response, next: express.NextFunction) => {
  if (err?.type === 'entity.too.large') {
    res.status(413).json({
      ok: false,
      error: 'Uploaded image payload exceeds the 8 MB server limit. Please choose a smaller photograph.',
    });
    return;
  }
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ ok: false, error: 'Malformed JSON payload sent to identification API.' });
    return;
  }
  next(err);
});

// Security headers (no X-Frame-Options to preserve AI Studio iframe preview compatibility)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple per-IP in-memory rate limit for costly AI identification requests
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt < now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  existing.count += 1;
  return true;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: 'SarpaSaathi API',
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/identify', async (req: Request, res: Response) => {
  const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      ok: false,
      error: 'Too many identification requests. Please wait a few minutes and try again.',
    });
    return;
  }

  try {
    const body = req.body as { imageBase64?: unknown; mimeType?: unknown; language?: unknown };
    if (typeof body?.imageBase64 !== 'string' || typeof body?.mimeType !== 'string') {
      res.status(400).json({ ok: false, error: 'Invalid request body. Expected imageBase64 and mimeType.' });
      return;
    }

    const language = body.language === 'hi' ? 'hi' : 'en';
    const result = await identifySnakeImage({
      imageBase64: body.imageBase64,
      mimeType: body.mimeType,
      language,
    });

    res.json({ ok: true, result });
  } catch (error) {
    const err = error as Error & { statusCode?: number; status?: number };
    const statusCode = err.statusCode || err.status || 500;
    const message =
      err.statusCode
        ? err.message
        : 'Preliminary identification is temporarily unavailable. Please stay safe and contact a verified local rescuer.';
    console.error('[api/identify error]', statusCode, err.message);
    res.status(statusCode).json({ ok: false, error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SarpaSaathi server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
