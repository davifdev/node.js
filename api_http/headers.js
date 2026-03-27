const http = require("http");

const server = http.createServer((req, res) => {
  // Adicionando status code e múltiplos headers
  res.writeHead(200, {
    "Content-Type": "text/html",
    "X-Powered-By": "Node.js",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    "Set-Cookie": "sessionid=abc123; HttpOnly",
  });

  res.end(`<h1>Hello, World!</h1>`);
});

const PORT = 3001;

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
