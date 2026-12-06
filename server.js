import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

function findLocalModelUrl() {
  const candidates = [
    { dir: path.join(__dirname, 'assets'), prefix: '/assets' },
    { dir: path.join(__dirname, 'assets', 'models'), prefix: '/assets/models' }
  ];

  for (const { dir, prefix } of candidates) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir);
    const modelFile = files.find((name) => /\.(glb|gltf)$/i.test(name));
    if (modelFile) {
      return `${prefix}/${encodeURIComponent(modelFile)}`;
    }
  }
  return null;
}

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use(
  '/vendor/three',
  express.static(path.join(__dirname, 'vendor', 'three'), {
    maxAge: '1d'
  })
);
app.use(
  '/vendor/three',
  express.static(path.join(__dirname, 'node_modules', 'three'), {
    maxAge: '1d'
  })
);

app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

app.get('/api/model-info', (_req, res) => {
  res.json({
    url: findLocalModelUrl()
  });
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
