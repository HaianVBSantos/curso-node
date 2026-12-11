
const fs = require('fs')    


fs.mkdir('projeto', (err) => {
    if (err) throw err;
    console.log('Diretório criado com sucesso!')
} )