// Serve only the static site and keep desktop builds on the local machine.
import { createServer } from 'node:http';
import { realpathSync, readFileSync, statSync } from 'node:fs';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = realpathSync(fileURLToPath(new URL('../site/', import.meta.url)));
const port = Number(process.argv[2] || 8788);
const mime = {'.html':'text/html', '.css':'text/css', '.js':'text/javascript',
  '.json':'application/json', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp',
  '.txt':'text/plain', '.ao':'application/octet-stream', '.bin':'application/octet-stream'};
createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end();
    const url = new URL(req.url, 'http://localhost');
    const name = decodeURIComponent(url.pathname);
    if (name === '/' || name === '/downtown') {
      return res.writeHead(302, {Location: '/downtown/' + url.search}).end();
    }
    const path = realpathSync(join(root, name, name.endsWith('/') ? 'index.html' : ''));
    const type = mime[extname(path)];
    if (!path.startsWith(root + sep) || !type || !statSync(path).isFile()) throw Error();
    const bytes = readFileSync(path);
    res.writeHead(200, {'Content-Type':type, 'Content-Length':bytes.length, 'Cache-Control':'no-store'});
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch {
    res.writeHead(404).end('File not found');
  }
}).listen(port, '127.0.0.1', () => console.log('Princeton Walk  http://127.0.0.1:' + port + '/downtown/'));
