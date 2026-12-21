# curso-node

Exercícios que fiz enquanto estudava Node.js. Cada arquivo `.js` mostra um conceito básico da plataforma: módulos nativos, servidor HTTP, sistema de arquivos, eventos, `process` e código assíncrono.

## Requisitos

- [Node.js](https://nodejs.org/) 18 ou superior

## Como rodar

```bash
git clone https://github.com/HaianVBSantos/curso-node.git
cd curso-node
npm install
```

Cada exercício roda sozinho:

```bash
node <arquivo>.js
```

## Exercícios

| Arquivo | O que mostra | Como rodar |
|---|---|---|
| `ola-mundo.js` | Primeiro script: escreve no terminal | `node ola-mundo.js` |
| `server.js` | Servidor HTTP com o módulo `http`, respondendo texto puro na porta 3000 | `npm start` ou `node server.js` |
| `index.js` | Servidor HTTP que responde HTML na porta 3001 e abre o navegador com `child_process` | `node index.js` |
| `async.js` | `Promise`, `async/await` e tratamento de erro com `try/catch` | `node async.js` |
| `events.js` | Emitir e escutar eventos com `EventEmitter` | `node events.js` |
| `process.js` | Objeto `process`: variáveis de ambiente, plataforma e argumentos da linha de comando (`process.argv`). Também carrega o `sub.js` com `require` | `node process.js -a` (as opções são `-a`, `-b` e `-c`) |
| `sub.js` | Módulo carregado pelo `process.js`. Mostra `process.cwd()` | `node sub.js` |
| `readFile.js` | Leitura do `texto.txt` de dois jeitos: assíncrona (`fs.readFile`) e síncrona (`fs.readFileSync`) | `node readFile.js` |
| `readDir.js` | Lista o conteúdo da pasta de cima com `fs.readdir` | `node readDir.js` |
| `mkdir.js` | Cria a pasta `projeto` com `fs.mkdir` | `node mkdir.js` |

> O `mkdir.js` dá erro se a pasta `projeto` já existir. Apague a pasta antes de rodar de novo.

Os dois servidores ficam rodando até você parar com `Ctrl + C`.

## Tecnologias

- Node.js (módulos nativos `http`, `fs`, `events` e `child_process`)
- [nodemon](https://nodemon.io/) (dependência de desenvolvimento): reinicia o script sozinho quando o arquivo muda. Exemplo: `npx nodemon server.js`

## Licença

MIT
