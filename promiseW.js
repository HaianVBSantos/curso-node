const{ writeFile } = require('fs')

function criaArquivo(nomeArquivo, conteudo) {
    return new Promise((resolve, reject) => { 

        writeFile(nomeArquivo, conteudo, (error) => {
            if (error) return  reject(error)
                resolve()
        })  



    })

}

criaArquivo('arquivo.txt', 'Conteúdo do arquivo')
    .then(() => {console.log('Arquivo criado com sucesso!');})
    .catch((error) => {console.error('Erro ao criar o arquivo:', error);}) ;    