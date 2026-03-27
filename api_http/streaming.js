const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  // Obtenha o caminho do arquivo a partir da URL
  const filePath = path.join(__dirname, req.url);

  // Verifica se o arquivo existe
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      res.statusCode = 404;
      res.end("File not found");
      return;
    }
    // Obtenha estatísticas do arquivo
    fs.stat(filePath, (err, stats) => {
      if (err) {
        res.statusCode = 500;
        res.end("Server error");
        return;
      }

      // Defina os cabeçalhos apropiados
      res.setHeader("Content-Length", stats.size);
      res.setHeader("Content-Type", "application/octet-stream");

      // Criar fluxo de leitura e direcioná-lo para a resposta.
      const stream = fs.createReadStream(filePath);

      // Handle Errors
      stream.on("error", (err) => {
        console.error("Error reading file", err);
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end("Error reading file");
        }
      });

      stream.pipe(res);
    });
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`File server running at http://localhost:${PORT}`);
});
