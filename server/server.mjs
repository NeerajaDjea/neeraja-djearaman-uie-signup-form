import { createServer } from 'node:http';

const PORT = 3000;

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'POST' && req.url === '/api/signup') {
    req.on('end', () => {
      res.writeHead(200);
      res.end(JSON.stringify({ message: 'Signup successful' }));
    });

    req.resume();
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Not found' }));
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mock API running at http://127.0.0.1:${PORT}`);
});
