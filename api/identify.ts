import type { IncomingMessage, ServerResponse } from 'http';
import { identifySnakeImage } from '../src/server/identifyService.js';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(payload: unknown): void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  try {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as {
      imageBase64?: unknown;
      mimeType?: unknown;
      language?: unknown;
    };

    if (typeof body?.imageBase64 !== 'string' || typeof body?.mimeType !== 'string') {
      res.status(400).json({ ok: false, error: 'Expected imageBase64 and mimeType.' });
      return;
    }

    const result = await identifySnakeImage({
      imageBase64: body.imageBase64,
      mimeType: body.mimeType,
      language: body.language === 'hi' ? 'hi' : 'en',
    });

    res.status(200).json({ ok: true, result });
  } catch (error) {
    const err = error as Error & { statusCode?: number };
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      ok: false,
      error: err.message || 'Identification service error.',
    });
  }
}
