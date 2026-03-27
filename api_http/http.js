// Incluindo o módulo HTTP
const http = require("http");

// Cria um servidor
// A função callback é executada para cada solicitação com dois parâmetros
// req = Objeto de requisição, res = Objeto de resposta
const server = http.createServer((req, res) => {
  // Define o cabeçalho HTTP de resposta com o status HTTP e o tipo de conteúdo
  res.writeHead(200, { "Content-type": "text/plain" });

  // Define o corpo da resposta com Hello World!
  // Envia a resposta e encerra a conexão
  res.end("Hello World!\n");
});

// Define a porta na qual escutar
const PORT = 3000;

// Inicie o servidor e configure para escutar na porta especificada
server.listen(PORT, "localhost", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
