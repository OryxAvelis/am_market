// Throwaway dev server for local visual checks; delete when done.
const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

http.createServer((req, res) => {
  let fp = path.join(__dirname, decodeURIComponent(req.url.split('?')[0]));
  if (fp.endsWith(path.sep)) fp = path.join(fp, 'index.html');
  fs.readFile(fp, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('not found');
    } else {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
      res.end(data);
    }
  });
}).listen(8641, () => console.log('listening on http://localhost:8641'));
