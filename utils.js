const {promisify} = require('util')

const writeFile = promisify(require('fs').writeFile);
const conteudo = 'Conteúdo do arquivo'

writeFile('utilarquivo.txt', conteudo)
    .then(() => {console.log('Arquivo criado com sucesso!');})
    .catch((error) => {console.error('Erro ao criar o arquivo:', error);}) ;
