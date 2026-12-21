# curso-node

Exercícios que fiz enquanto estudava Node.js. Cada arquivo `.js` mostra um conceito básico da plataforma: módulos nativos, servidor HTTP, sistema de arquivos, eventos, `process`, criptografia e código assíncrono.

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
| `fs-sync.js` | Leitura **síncrona** (`fs.readFileSync`): o código para e espera o arquivo ser lido | `node fs-sync.js` |
| `fs-wsync.js` | A mesma leitura, só que **assíncrona** (`fs.readFile`): o código segue sem esperar. Compare a saída com a do `fs-sync.js` | `node fs-wsync.js` |
| `un.js` | Lê um arquivo e depois apaga ele com `fs.unlink` | `node un.js` |
| `test.js` | Cinco hashes `crypto.pbkdf2` rodando ao mesmo tempo, para ver como o Node divide o trabalho pesado em threads | `node test.js` |
| `teste2.js` | Template string (texto com `${variavel}`) | `node teste2.js` |

> O `mkdir.js` dá erro se a pasta `projeto` já existir. Apague a pasta antes de rodar de novo.

> `fs-sync.js`, `fs-wsync.js` e `un.js` leem um arquivo `file.txt` que não vem no repositório. Crie um antes de rodar, por exemplo com `echo teste > file.txt`. O `un.js` **apaga** esse arquivo no final.

Os dois servidores ficam rodando até você parar com `Ctrl + C`.

## Tecnologias

- Node.js (módulos nativos `http`, `fs`, `events`, `crypto` e `child_process`)
- [nodemon](https://nodemon.io/) (dependência de desenvolvimento): reinicia o script sozinho quando o arquivo muda. Exemplo: `npx nodemon server.js`

## Licença

MIT
