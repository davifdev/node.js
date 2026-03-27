# Módulo HTTP no Node.js

O node.js tem um poderoso módulo HTTP que permite criar servidores HTTP e fazer requisições HTTP.
Essencial para a criação de aplicações web e APIs em node.js.

## Principais características

- Crie servidores HTTP para lidar com solicitações e enviar resposta
- Fazer requisições HTTP para outros servidores
- Lidar com diferentes métodos HTTP (GET, POST, PUT, DELETE)
- Trabalhar com cabeçalhos de requisição e resposta
- Gerenciar fluxo de dados para grande volumes de dados

## Entendendo o código (http.js)

1. http.createServer() - Cria uma nova instância de servidor HTTP
2. A função callback é chamada e executada para cada solicitação com dois parâmetros
   2.1 req - O objeto de requisição
   2.2 res - O objeto de resposta
3. res.writeHead() - Define o código de status e os cabeçalhos de resposta
4. res.end() - Envia a resposta e encerra a conexão
5. server.listen() - Inicia o servidor na porta especificada

# Trabalhando com cabeçalhos HTTP (headers.js)

Os cabeçalhos HTTP permitem enviar informações adicionais com a sua resposta.

O res.writeHead() é utilizado para definir o código de status o tipo de conteúdo e os cabeçalhos de resposta

## Cabeçalhos de resposta comuns

- Content-Type: Especifica o tipo de mídia do conteúdo (text/html, application/json)
- Content-Length: O comprimento do corpo da resposta em bytes
- Location: Usado em redirecionamentos (com código de status 3xx)
- Set-Cookie: Define cookies HTTP no cliente
- Cache-Control Diretivas para mecanismos de armazenamento em cache
- Access-Control-Allow-Origin Para suporte a CORS

## Cabeçalhos de solicitação de leitura (headers.request.js)

É possível acessar os cabeçalhos da solicitação usando req.headers

# Trabalhando com URLs e string de consulta (url.queryString.js)

O Node.js fornece módulos para trabalhar com URLs e strings de consulta, facilitando o tratamento de diferentes partes de uma URL e a análise de parâmetros de consulta.

## Acessando a URL da solicitação

A req.url propiedade contém a string da URL que foi solicitada, incluindo quaisquer parâmetros de consulta.

# Analisando URLs com o módulo URL (urls.js)

O url módulo fornece utilitários para a resolução e análise de URLs
Ele consegue analisar uma string de URL e transformá-la em um objeto URL com propiedades para cada parte da URL

# Trabalhando com strings de consulta

Para manipulação mais avançada de strings de consulta, podemos uar o queryString módulo

## Métodos comuns de análise de URLs (queryString.js)

- url.parse(urlString, [parseQueryString], [slashesDenoteHost]): Analisar uma string de URL e transformá-la em um objeto
- url.format(urlObject): Formate um objeto URL em uma string de URL
- url.resolve(from, to): Resolver uma URL de destino relativo a uma URL base
- new URL(input, [base]): A API de URLs WHATWG (recomendada para novos códigos)
- querystring.parse(str, [sep], [eq], [options]): Analisar uma string de consulta e transformá-la em um objeto
- querystring.stringify(obj, [sep], [eq], [options]) Converter um objeto em uma string de consulta.

# Lidando com diferentes métodos HTTP (methods.js)

APIs RESTful geralmente usam diferentes métodos HTTP (GET, POST, PUT, DELETE, etc) para realizar diferentes operações em recursos

- req.on: é um método para escutar eventos no objeto de requisição (request), essencial para lidar com streams de dados. Ele é comumente usado com 'data' para receber partes do corpo da requisição e 'end' para saber quando todos os dados foram transmitidos.
- req.on('data'): Escuta eventos quando dados (chunks) chegam, permitindo processar o corpo da requisição em partes.
- req.on('end'): Executa uma ação quando a requisição de dados é totalmente finalizada.

📑 Em JavaScript, else if não existe sozinho, ele sempre pertence ao if anterior.

## Melhores práticas para métodos HTTP

- GET: Recupera um recurso ou uma coleção de recursos (deve ser idempotente)
- POST: Criar um novo recurso (não idempotente)
- PUT: Atualiza um recurso existente ou o cria se ele não existir (idempotente)
- PATCH: Atualizar parcialmente um recurso
- DELETE: Remover um recurso (idempotente)
- HEAD: Igual o GET, mas sem o corpo da resposta
- OPTIONS: Descreva as opções de comunicação para o recurso em questão

Os métodos podem ter duas características, seguros e idempotente, métodos seguros não alteram o servidor, são apenas leituras, não apresentam carga extra ao servidor e são mantidos seguros por ele. Métodos seguros são GET, HEAD e OPTIONS, os métodos idempotentes são todos os métodos seguros e PUT, DELETE.

## Tratamento de erros

Inclua sempre o tratamento adequado de erros e os códigos de status HTTP apropiados;

- 200 OK GET/PUT/PATCH concluído com sucesso
- 201 Created - Criação bem-sucedida de recursos
- 204 No Content - Exclusão bem-sucedida de recursos
- 400 Bad Request - Dados de solicitação inválidos
- 401 Unauthorized - Autenticação necessária
- 403 Forbidden - Permissões insuficientes
- 404 Not Found - O recurso não existe
- 500 Internal Server Error - Erro no servidor

# Streaming Responses (streaming.js)

Os fluxos (streams) do Node.js são poderosos para lidar com grandes quantidades de dados de forma eficiente. O módulo HTTP funciona bem com os fluxos tanto para ler corpos de requisição quanto para escrever respostas.

## Benefícios do streaming

- Eficiência de memória: Processa os dados em bloco em vez de carregar tudo na memória.
- Tempo até o primeiro byte mais rápido: Inicia o envio de dados assim que estiverem disponivéis.
- Gerenciamento de contrapressão: Lida automaticamente com clientes lentos pausando o fluxo de leitura.

## Casos de uso comuns para streaming

- Envio/donwload de arquivos
- Processamento de dados em tempo real
- Encaminhamento de solicitações
- Transmissão de vídeo/áudio
- Processamento de logs
