const http = require("http");
const { URL } = require("url");
const queryString = require("querystring");

const server = http.createServer((req, res) => {
  const baseURL = `http://${req.headers.host}`;
  const parsedUrl = new URL(req.url, baseURL);

  // Pegar query parameters
  // Transforma uma lista de pares de chave e valor em um objeto
  const params = Object.fromEntries(parsedUrl.searchParams);

  // Exemplo de construção de uma query string
  const queryObj = {
    name: "John Doe",
    age: 30,
    interests: ["progamming", "music"],
  };
  const queryStr = queryString.stringify(queryObj);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify(
      {
        path: parsedUrl.pathname,
        params,
        exampleQueryString: queryStr,
      },
      null,
      2,
    ),
  );
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
