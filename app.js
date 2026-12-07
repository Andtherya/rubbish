
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 8308);
const INDEX_FILE = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' || (req.url || '/').split('?')[0] !== '/') {
    res.writeHead(404);
    return res.end();
  }

  fs.readFile(INDEX_FILE, (err, content) => {
    if (err) {
      res.writeHead(500);
      return res.end();
    }

    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err.message);
});
