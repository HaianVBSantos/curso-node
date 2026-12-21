const fs = require('fs').promises

async function read (){

    const data = await fs.readFile('utilarquivo.txt', 'utf8')
    return data

}

read()
    .then((data) => {console.log(data)})
    .catch((error) => {console.log('Erro ao ler o arquivo:', error.message)})
