import fs from 'fs';
import path from 'path';
import express from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SUPPORT_FILE = '/tmp/nailwizrd_support.json';
const INQUIRIES_FILE = '/tmp/nailwizrd_inquiries.json';

interface CoffeeSupport {
  id: string;
  cups: number;
  amount: number;
  supporterName: string;
  message: string;
  createdAt: string;
}

interface BrandInquiry {
  id: string;
  brandName: string;
  contactEmail: string;
  partnershipType: string;
  budgetRange: string;
  campaignNotes: string;
  createdAt: string;
}

const DEFAULT_SUPPORTS: CoffeeSupport[] = [
  {
    id: 'sup_seed_1',
    cups: 3,
    amount: 15,
    supporterName: 'Maya R.',
    message: 'Your short French polygel tutorial saved my first home set!',
    createdAt: '2026-11-28T16:20:00.000Z',
  },
  {
    id: 'sup_seed_2',
    cups: 1,
    amount: 5,
    supporterName: 'Chloé T.',
    message: 'Love the zodiac Season 3 series — Pisces & Cancer sets are unreal.',
    createdAt: '2026-12-03T19:05:00.000Z',
  },
];

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore corrupted temp cache
  }
  return fallback;
}

function writeJsonFile<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // ignore write failure in read-only environments
  }
}

let cachedLiveMeta: {
  subscribers?: number;
  totalViews?: number;
  videoCount?: number;
  fetchedAt: number;
} | null = null;

async function fetchLiveChannelSnapshot() {
  const now = Date.now();
  if (cachedLiveMeta && now - cachedLiveMeta.fetchedAt < 15 * 60 * 1000) {
    return cachedLiveMeta;
  }
  try {
    const UA =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
    const res = await fetch('https://www.youtube.com/@thenailwizrd/about', {
      headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error('YouTube fetch failed');
    const html = await res.text();
    const subMatch = html.match(/"subscriberCountText":"([^"]+)"/);
    const viewMatch = html.match(/"viewCountText":"([\d,]+)\s+views"/);
    const vidMatch = html.match(/"videoCountText":"([\d,]+)\s+videos"/);

    let subscribers: number | undefined;
    if (subMatch?.[1]) {
      const raw = subMatch[1].replace(/\s*subscribers?/i, '').trim();
      if (raw.endsWith('K')) subscribers = Math.round(parseFloat(raw) * 1000);
      else if (raw.endsWith('M')) subscribers = Math.round(parseFloat(raw) * 1000000);
      else subscribers = parseInt(raw.replace(/,/g, ''), 10) || undefined;
    }
    const totalViews = viewMatch?.[1]
      ? parseInt(viewMatch[1].replace(/,/g, ''), 10)
      : undefined;
    const videoCount = vidMatch?.[1]
      ? parseInt(vidMatch[1].replace(/,/g, ''), 10)
      : undefined;

    cachedLiveMeta = { subscribers, totalViews, videoCount, fetchedAt: now };
    return cachedLiveMeta;
  } catch {
    return cachedLiveMeta || { fetchedAt: now };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, channel: '@thenailwizrd' });
  });

  app.get('/api/channel-live', async (_req, res) => {
    const snapshot = await fetchLiveChannelSnapshot();
    res.json({
      subscribers: snapshot.subscribers ?? 38300,
      totalViews: snapshot.totalViews ?? 2704659,
      videoCount: snapshot.videoCount ?? 199,
      syncedAt: new Date(snapshot.fetchedAt).toISOString(),
    });
  });

  app.get('/api/thumb/:videoId', async (req, res) => {
    const videoId = String(req.params.videoId || '').replace(/[^a-zA-Z0-9_-]/g, '');
    if (!videoId) {
      res.status(400).send('Invalid video ID');
      return;
    }
    const candidates = [
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    ];
    for (const url of candidates) {
      try {
        const upstream = await fetch(url, { signal: AbortSignal.timeout(5000) });
        if (upstream.ok) {
          const buf = Buffer.from(await upstream.arrayBuffer());
          res.setHeader('Content-Type', upstream.headers.get('content-type') || 'image/jpeg');
          res.setHeader('Cache-Control', 'public, max-age=86400');
          res.send(buf);
          return;
        }
      } catch {
        // try next candidate
      }
    }
    res.status(404).send('Thumbnail unavailable');
  });

  app.get('/api/coffee', (_req, res) => {
    const supports = readJsonFile<CoffeeSupport[]>(SUPPORT_FILE, DEFAULT_SUPPORTS);
    const totalCups = supports.reduce((sum, s) => sum + s.cups, 0);
    const totalAmount = supports.reduce((sum, s) => sum + s.amount, 0);
    res.json({
      totalCups,
      totalAmount,
      supporters: supports.slice(0, 12),
    });
  });

  app.post('/api/coffee', (req, res) => {
    const cups = Math.min(50, Math.max(1, Math.round(Number(req.body?.cups) || 1)));
    const supporterName = String(req.body?.supporterName || '').trim().slice(0, 60) || 'Anonymous Nail Bestie';
    const message = String(req.body?.message || '').trim().slice(0, 240);
    const entry: CoffeeSupport = {
      id: `sup_${Date.now().toString(36)}`,
      cups,
      amount: cups * 5,
      supporterName,
      message,
      createdAt: new Date().toISOString(),
    };
    const existing = readJsonFile<CoffeeSupport[]>(SUPPORT_FILE, DEFAULT_SUPPORTS);
    const updated = [entry, ...existing].slice(0, 50);
    writeJsonFile(SUPPORT_FILE, updated);
    res.status(201).json({
      support: entry,
      totalCups: updated.reduce((sum, s) => sum + s.cups, 0),
      totalAmount: updated.reduce((sum, s) => sum + s.amount, 0),
      supporters: updated.slice(0, 12),
    });
  });

  app.post('/api/inquiries', (req, res) => {
    const brandName = String(req.body?.brandName || '').trim().slice(0, 100);
    const contactEmail = String(req.body?.contactEmail || '').trim().slice(0, 120);
    const partnershipType = String(req.body?.partnershipType || 'Dedicated tutorial').trim().slice(0, 80);
    const budgetRange = String(req.body?.budgetRange || 'Discuss in brief').trim().slice(0, 60);
    const campaignNotes = String(req.body?.campaignNotes || '').trim().slice(0, 1200);

    if (!brandName) {
      res.status(400).json({ error: 'Please enter your brand or agency name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      res.status(400).json({ error: 'Please enter a valid contact email address.' });
      return;
    }
    if (campaignNotes.length < 10) {
      res.status(400).json({ error: 'Please share a brief note about your product or campaign timeline.' });
      return;
    }

    const inquiry: BrandInquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      brandName,
      contactEmail,
      partnershipType,
      budgetRange,
      campaignNotes,
      createdAt: new Date().toISOString(),
    };

    const existing = readJsonFile<BrandInquiry[]>(INQUIRIES_FILE, []);
    writeJsonFile(INQUIRIES_FILE, [inquiry, ...existing].slice(0, 100));

    res.status(201).json({
      ok: true,
      inquiry,
    });
  });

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
    console.log(`thenailwizrd media kit running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
