
const fs = require('fs')    


fs.mkdir('projeto', (err) => {
    if (err && err.code === 'EEXIST') return console.log('A pasta já existe.')
    if (err) throw err;
    console.log('Diretório criado com sucesso!')
} )