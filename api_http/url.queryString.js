const http = require("http");

const server = http.createServer((req, res) => {
  // Pegar url e o método http
  const { url, method } = req;

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`You made a ${method} request to ${url}`);
});

const PORT = 3000;

server.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
