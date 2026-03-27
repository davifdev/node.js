const http = require("http");

const server = http.createServer((req, res) => {
  // Log de todas as request headers
  console.log("Request Headers", req.headers);

  // Pegar um header especifico
  const userAgent = req.headers["user-agent"];
  const acceptLanguage = req.headers["accept-language"];

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`User-Agent: ${userAgent}\n Accept-Language: ${acceptLanguage}`);
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost${PORT}`);
});
