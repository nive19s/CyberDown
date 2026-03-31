
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { getMetadata } from './extractor.js';
import { streamMedia } from './transcoder.js';
import rateLimit from './middleware/rateLimit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// --- Binary Path Resolver ---
function resolveBinary(name) {
  // 1. Try system PATH
  try {
    execSync(`${name} ${name === 'ffmpeg' ? '-version' : '--version'}`, { stdio: 'ignore' });
    return name;
  } catch (e) { }

  // 2. Try C:\CyberTools fallback (Windows)
  const winPath = `C:\\CyberTools\\${name}.exe`;
  if (fs.existsSync(winPath)) return winPath;

  // 3. Try current directory
  const localPath = path.join(__dirname, `${name}.exe`);
  if (fs.existsSync(localPath)) return localPath;

  return null;
}

const paths = {
  yt: resolveBinary('yt-dlp'),
  ff: resolveBinary('ffmpeg')
};

// Middlewares
app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(compression());
app.use(morgan('combined'));
app.use(cors());
app.use(express.json());

// Serve static files from 'dist' (production) or root (development)
const distPath = path.join(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
} else {
  app.use(express.static(__dirname));
}

// API Routes
app.get('/api/v1/status', (req, res) => {
  res.json({
    yt: !!paths.yt,
    ff: !!paths.ff,
    allClear: !!(paths.yt && paths.ff)
  });
});

app.post('/api/v1/metadata', rateLimit(5, 60), async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });
  if (!paths.yt) return res.status(500).json({ error: 'yt-dlp binary not found' });

  try {
    const metadata = await getMetadata(url, paths.yt);
    res.json(metadata);
  } catch (error) {
    console.error('[Metadata Error]:', error.message);
    res.status(502).json({
      error: 'Failed to extract metadata.',
      details: error.message
    });
  }
});

app.get('/api/v1/stream', async (req, res) => {
  const { url, format_id, mode } = req.query;
  if (!url || !mode) return res.status(400).json({ error: 'Missing parameters' });
  if (!paths.yt || !paths.ff) return res.status(500).json({ error: 'Binaries not configured' });

  try {
    await streamMedia(url, format_id, mode, res, paths.yt, paths.ff);
  } catch (error) {
    console.error('[Stream Error]:', error.message);
    if (!res.headersSent) res.status(500).json({ error: 'Streaming error' });
  }
});

// Fallback for SPA
app.get('*', (req, res) => {
  const indexPath = fs.existsSync(path.join(distPath, 'index.html'))
    ? path.join(distPath, 'index.html')
    : path.join(__dirname, 'index.html');
  res.sendFile(indexPath);
});

app.listen(PORT, () => {
  console.log('--------------------------------------------------');
  console.log(`CYBERDOWN CORE PROTOCOL ACTIVE`);
  console.log(`PORT: ${PORT}`);
  console.log(`YT-DLP: ${paths.yt || 'MISSING'}`);
  console.log(`FFMPEG: ${paths.ff || 'MISSING'}`);
  console.log(`STATUS: ${paths.yt && paths.ff ? 'OPERATIONAL' : 'SETUP REQUIRED'}`);
  console.log('--------------------------------------------------');
});
