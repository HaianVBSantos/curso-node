
const fs = require('fs')    
const assets = ['css', 'js', 'images', 'fonts', 'lib']





function make(dir) {

    dir.forEach((item) => {
        fs.mkdir('projeto/assets/' + item, { recursive: true }, (err) => {
            if (err && err.code === 'EEXIST') return console.log('A pasta já existe.')
            if (err) throw err;
            console.log('Diretório criado com sucesso!' ,item)
        })
    })
}   

make(assets)